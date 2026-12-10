package utility

import (
	"strings"

	vs "github.com/voxgig-sdk/dotwave-sdk/go/utility/struct"

	"github.com/voxgig-sdk/dotwave-sdk/go/core"
)

const credName = "x-api-key"
const optionApikey = "apikey"
const notFound = "__NOTFOUND__"

// The client's auth.name option, when set, replaces the name the API declares.
func authName(options map[string]any) string {
	if name, ok := vs.GetPath(options, []any{"auth", "name"}).(string); ok && name != "" {
		return strings.ToLower(name)
	}
	return credName
}

// A header the caller set under the scheme's name in another case is not
// cleared, and goes out.
func ownSpelled(headers map[string]any, options map[string]any) bool {
	declared := authName(options)
	for key := range headers {
		if lower := strings.ToLower(key); lower == credName || lower == declared {
			return true
		}
	}
	return false
}

// Whether a credential went onto this request under the scheme's name, kept on
// the call's context for the error a 401 or 403 becomes. None where the secrets
// feature places the credential, later and perhaps on another thread.
func credentialMark(ctx *core.Context, options map[string]any, sent bool) {
	if ctx.Out == nil || secretsActive(options) {
		return
	}
	if !sent && ownSpelled(ctx.Spec.Headers, options) {
		return
	}
	if sent {
		ctx.Out["credential"] = map[string]any{"sent": sent}
		return
	}
	needs, listed := vs.GetPath(options, []any{"__derived__", "scheme", "needs"}).([]any)
	if !listed {
		needs, _ = ctx.Config["needs"].([]any)
	}
	unset := []any{}
	for _, need := range needs {
		name, _ := need.(string)
		if value, _ := options[name].(string); "" == value {
			unset = append(unset, need)
		}
	}
	ctx.Out["credential"] = map[string]any{
		"sent": sent, "off": options["auth"] == nil, "needs": append([]any{}, needs...), "unset": unset,
	}
}

func prepareAuthUtil(ctx *core.Context) (*core.Spec, error) {
	spec := ctx.Spec
	if spec == nil {
		return nil, ctx.MakeError("auth_no_spec",
			"Expected context spec property to be defined.")
	}

	headers := spec.Headers
	options := ctx.Client.OptionsMap()

	// A call passing the credential header as an argument its operation
	// declares sends that value, under the declared or the run-time name.
	declared := authName(options)
	own := false
	for _, arg := range callArgs(ctx, "header") {
		wire := strings.ToLower(arg.wire)
		if arg.val != nil && (wire == credName || wire == declared) {
			// A redirect to another origin drops what the registry knows.
			ctx.Utility.CleanAdd(ctx, vs.Stringify(arg.val))
			own = true
		}
	}
	if own {
		credentialMark(ctx, options, true)
		return spec, nil
	}

	// Public APIs that need no auth omit the options.auth block entirely.
	if options["auth"] == nil {
		delete(headers, credName)
		credentialMark(ctx, options, false)
		return spec, nil
	}

	name := authName(options)

	// A credential left under the declared name would travel beside the renamed one.
	if name != credName {
		delete(headers, credName)
	}

	apikey := vs.GetProp(options, optionApikey, notFound)

	skip := false
	if apikey == nil {
		skip = true
	} else if apikeyStr, ok := apikey.(string); ok &&
		(apikeyStr == notFound || apikeyStr == "") {
		skip = true
	}

	if skip {
		delete(headers, name)
	} else {
		authPrefix := ""
		if ap := vs.GetPath(options, []any{"auth", "prefix"}); ap != nil {
			authPrefix, _ = ap.(string)
		}
		apikeyVal := ""
		if av, ok := apikey.(string); ok {
			apikeyVal = av
		}
		// Empty prefix (raw apiKey credential) must not add a leading space.
		if authPrefix == "" {
			headers[name] = apikeyVal
		} else {
			headers[name] = authPrefix + " " + apikeyVal
		}
	}

	credentialMark(ctx, options, !skip)
	return spec, nil
}
