package utility

import (
	"strings"

	vs "github.com/voxgig-sdk/dotwave-sdk/go/utility/struct"

	"github.com/voxgig-sdk/dotwave-sdk/go/core"
)

const credName = "x-api-key"

// The client's auth.name option, when set, replaces the name the API declares.
func authName(ctx *core.Context) string {
	if name, ok := core.Option(ctx, core.OPTION["auth.name"]).(string); ok && name != "" {
		return strings.ToLower(name)
	}
	return credName
}

// A header the caller set under the scheme's name in another case is not
// cleared, and goes out.
func ownSpelled(ctx *core.Context, headers map[string]any) bool {
	declared := authName(ctx)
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
func credentialMark(ctx *core.Context, sent bool) {
	if ctx.Out == nil || core.SecretsActive(ctx) {
		return
	}
	if !sent && ownSpelled(ctx, ctx.Spec.Headers) {
		return
	}
	if sent {
		ctx.Out["credential"] = map[string]any{"sent": sent}
		return
	}
	needs, listed := core.ToMapAny(core.Option(ctx, core.DERIVED.Scheme))["needs"].([]any)
	if !listed {
		needs, _ = ctx.Config["needs"].([]any)
	}
	unset := []any{}
	for _, need := range needs {
		name, _ := need.(string)
		if value, _ := core.OptionAt(ctx, name).(string); "" == value {
			unset = append(unset, need)
		}
	}
	ctx.Out["credential"] = map[string]any{
		"sent": sent, "off": nil == core.Option(ctx, core.OPTION["auth"]),
		"needs": append([]any{}, needs...), "unset": unset,
	}
}

func prepareAuthUtil(ctx *core.Context) (*core.Spec, error) {
	spec := ctx.Spec
	if spec == nil {
		return nil, ctx.MakeError("auth_no_spec",
			"Expected context spec property to be defined.")
	}

	headers := spec.Headers

	// A call passing the credential header as an argument its operation
	// declares, or in its own headers, sends that value, under the declared
	// or the run-time name.
	declared := authName(ctx)
	own := []any{}
	for _, arg := range callArgs(ctx, "header") {
		wire := strings.ToLower(arg.wire)
		if arg.val != nil && (wire == credName || wire == declared) {
			own = append(own, arg.val)
		}
	}
	if ctx.Ctrl != nil {
		for key, val := range ctx.Ctrl.Headers {
			if lower := strings.ToLower(key); val != nil && (lower == credName || lower == declared) {
				own = append(own, val)
			}
		}
	}
	if 0 < len(own) {
		// A redirect to another origin drops what the registry knows.
		for _, val := range own {
			ctx.Utility.CleanAdd(ctx, vs.Stringify(val))
		}
		credentialMark(ctx, true)
		return spec, nil
	}

	// Public APIs that need no auth omit the options.auth block entirely.
	if nil == core.Option(ctx, core.OPTION["auth"]) {
		delete(headers, credName)
		credentialMark(ctx, false)
		return spec, nil
	}

	name := authName(ctx)

	// A credential left under the declared name would travel beside the renamed one.
	if name != credName {
		delete(headers, credName)
	}

	apikey := core.Option(ctx, core.OPTION["apikey"])
	skip := nil == apikey || "" == apikey

	if skip {
		delete(headers, name)
	} else {
		authPrefix, _ := core.Option(ctx, core.OPTION["auth.prefix"]).(string)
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

	credentialMark(ctx, !skip)
	return spec, nil
}
