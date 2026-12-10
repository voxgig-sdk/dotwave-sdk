package main

import (
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"strings"

	"github.com/google/jsonschema-go/jsonschema"
	"github.com/modelcontextprotocol/go-sdk/mcp"
	sdk "github.com/voxgig-sdk/dotwave-sdk/go"
)

// ListArgs is what an agent sends to dotwave_list.
type ListArgs struct {
	Entity string         `json:"entity" jsonschema:"one of: model | session | usage"`
	Query  map[string]any `json:"query,omitempty" jsonschema:"optional filter map; omit it for the first page"`
}

// LoadArgs is what an agent sends to dotwave_load.
type LoadArgs struct {
	Entity string         `json:"entity" jsonschema:"one of: openapi | project | session"`
	Query  map[string]any `json:"query" jsonschema:"match map naming the record by its identifying fields"`
}

func registerTools(server *mcp.Server, client *sdk.DotwaveSDK) {
	mcp.AddTool(server, &mcp.Tool{
		Name:        "dotwave_list",
		Description: "List records from Dotwave. Args: entity, query (optional filter map; omit it for the first page). Returns the first page of records under `items` as JSON.",
		Annotations: &mcp.ToolAnnotations{ReadOnlyHint: true},
		InputSchema: entitySchema[ListArgs]("model", "session", "usage"),
	}, func(ctx context.Context, req *mcp.CallToolRequest, args ListArgs) (*mcp.CallToolResult, any, error) {
		return runOp(ctx, client, "list", args.Entity, args.Query)
	})
	mcp.AddTool(server, &mcp.Tool{
		Name:        "dotwave_load",
		Description: "Load one record from Dotwave. Args: entity, query (match map naming the record by its identifying fields). Returns the record as JSON.",
		Annotations: &mcp.ToolAnnotations{ReadOnlyHint: true},
		InputSchema: entitySchema[LoadArgs]("openapi", "project", "session"),
	}, func(ctx context.Context, req *mcp.CallToolRequest, args LoadArgs) (*mcp.CallToolResult, any, error) {
		return runOp(ctx, client, "load", args.Entity, args.Query)
	})
}

// entitySchema is the schema inferred from In, its entity limited to the
// entities the tool serves.
func entitySchema[In any](names ...string) *jsonschema.Schema {
	schema, err := jsonschema.For[In](nil)
	if err != nil {
		panic(err)
	}
	enum := make([]any, len(names))
	for i, name := range names {
		enum[i] = name
	}
	schema.Properties["entity"].Enum = enum
	return schema
}

func runOp(_ context.Context, client *sdk.DotwaveSDK, op string, entity string, input map[string]any) (*mcp.CallToolResult, any, error) {
	ent, err := entityFor(client, entity)
	if err != nil {
		return opError(err)
	}

	var result any
	switch op {
	case "list":
		result, err = ent.List(input, nil)
	case "load":
		result, err = ent.Load(input, nil)
	case "create":
		result, err = ent.Create(input, nil)
	case "update":
		result, err = ent.Update(input, nil)
	case "patch":
		result, err = ent.Patch(input, nil)
	case "remove":
		result, err = ent.Remove(input, nil)
	default:
		return toolError(fmt.Sprintf("unknown op %q", op))
	}
	if err != nil {
		return opError(err)
	}

	// SDK returns *Entity wrappers; unwrap each via .Data() to get a
	// plain map[string]any (or []any of maps for list) suitable for
	// JSON marshalling.
	data := extractData(result)
	// MCP requires structuredContent to be an object, so a list is wrapped.
	switch items := data.(type) {
	case []any:
		data = map[string]any{"items": items}
	case nil:
		if "list" == op {
			data = map[string]any{"items": []any{}}
		}
	}
	body, err := json.MarshalIndent(data, "", "  ")
	if err != nil {
		return toolError(fmt.Sprintf("marshal: %v", err))
	}
	return &mcp.CallToolResult{
		Content: []mcp.Content{
			&mcp.TextContent{Text: string(body)},
		},
	}, data, nil
}

// entityFor dispatches on the lowercase entity name. The generator
// emits one `case "<name>":` per entity defined in the SDK model.
func entityFor(client *sdk.DotwaveSDK, name string) (sdk.DotwaveEntityBase, error) {
	switch strings.ToLower(name) {
	case "client_secret":
		return client.ClientSecret(nil), nil
	case "completion":
		return client.Completion(nil), nil
	case "model":
		return client.Model(nil), nil
	case "normalized_meter_event":
		return client.NormalizedMeterEvent(nil), nil
	case "openapi":
		return client.Openapi(nil), nil
	case "project":
		return client.Project(nil), nil
	case "session":
		return client.Session(nil), nil
	case "usage":
		return client.Usage(nil), nil
	}
	return nil, fmt.Errorf("unknown entity %q", name)
}

func extractData(x any) any {
	switch v := x.(type) {
	case sdk.Entity:
		return extractData(v.Data())
	case []any:
		out := make([]any, len(v))
		for i, e := range v {
			out[i] = extractData(e)
		}
		return out
	case map[string]any:
		out := make(map[string]any, len(v))
		for k, vv := range v {
			out[k] = extractData(vv)
		}
		return out
	}
	return x
}

// The variables the credential is read from.
var credentialVars = []string{"DOTWAVE_APIKEY"}

// opError is an operation's error as the SDK made it, and, after a 401 or 403,
// a sentence naming the credential variables that are unset.
func opError(err error) (*mcp.CallToolResult, any, error) {
	if line := unsetLine(err); "" != line {
		return toolError(err.Error() + "\n" + line + ".")
	}
	return toolError(err.Error())
}

// unsetLine names the credential variables that are unset, after a 401 or 403
// or a client refused for want of its credential; empty otherwise.
func unsetLine(err error) string {
	var sdkErr *sdk.DotwaveError
	if !errors.As(err, &sdkErr) ||
		(401 != sdkErr.Status && 403 != sdkErr.Status && "auth_required" != sdkErr.Code) {
		return ""
	}
	unset := []string{}
	for _, name := range credentialVars {
		if os.Getenv(name) == "" {
			unset = append(unset, name)
		}
	}
	switch len(unset) {
	case 0:
		return ""
	case 1:
		return unset[0] + " is not set"
	}
	return strings.Join(unset, " and ") + " are not set"
}

func toolError(msg string) (*mcp.CallToolResult, any, error) {
	return &mcp.CallToolResult{
		IsError: true,
		Content: []mcp.Content{
			&mcp.TextContent{Text: msg},
		},
	}, nil, nil
}

// hint is an MCP annotation that defaults to true unless stated.
func hint(b bool) *bool {
	return &b
}
