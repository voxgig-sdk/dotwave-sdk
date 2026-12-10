"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prepareAuth = prepareAuth;
const ParamUtility_1 = require("./ParamUtility");
const MakeOptionsUtility_1 = require("./MakeOptionsUtility");
const CRED_name = 'x-api-key';
const OPTION_apikey = 'apikey';
const OPTION_secret = 'secret';
const NOTFOUND = '__NOTFOUND__';
// The client's `auth.name` option, when set, replaces the name the API declares.
function credName(name) {
    return 'string' === typeof name && '' !== name ? name.toLowerCase() : CRED_name;
}
// A header the caller set under the scheme's name in another case is not
// cleared, and goes out.
function ownSpelled(headers, options) {
    const named = [CRED_name, credName(options.auth?.name)];
    return Object.keys(headers ?? {}).some((key) => named.includes(key.toLowerCase()));
}
// Whether a credential went onto this request under the scheme's name, kept on
// the call's context for the error a 401 or 403 becomes. None where the secrets
// feature places the credential, later and perhaps on another thread.
function credentialMark(ctx, options, sent) {
    if (null == ctx.out || (0, MakeOptionsUtility_1.secretsActive)(options) || (!sent && ownSpelled(ctx.spec?.headers, options))) {
        return;
    }
    const listed = options.__derived__?.scheme?.needs ?? ctx.config?.needs;
    const needs = Array.isArray(listed) ? [...listed] : [];
    ctx.out.credential = sent ? { sent } : {
        sent, off: null == options.auth, needs,
        unset: needs.filter((need) => 'string' !== typeof options[need] || '' === options[need]),
    };
}
function prepareAuth(ctx) {
    const utility = ctx.utility;
    const struct = utility.struct;
    const getprop = struct.getprop;
    const setprop = struct.setprop;
    const delprop = struct.delprop;
    const client = ctx.client;
    const spec = ctx.spec;
    if (null == spec) {
        return ctx.error('auth_no_spec', 'Expected context spec property to be defined.');
    }
    const headers = spec.headers;
    const options = client.options();
    const named = [CRED_name, credName(options.auth?.name)];
    const own = (0, ParamUtility_1.callArgs)(ctx, 'header')
        .filter((arg) => null != arg.val && named.includes(arg.wire.toLowerCase()));
    if (0 < own.length) {
        // A redirect to another origin drops what the registry knows.
        for (const arg of own)
            utility.cleanAdd(ctx, struct.stringify(arg.val));
        credentialMark(ctx, options, true);
        return spec;
    }
    // Public APIs that need no auth omit the options.auth block entirely.
    if (null == options.auth) {
        delprop(headers, CRED_name);
        credentialMark(ctx, options, false);
        return spec;
    }
    const prefix = options.auth.prefix;
    const name = credName(options.auth.name);
    // A credential left under the declared name would travel beside the renamed one.
    if (CRED_name !== name) {
        delprop(headers, CRED_name);
    }
    // The secrets feature holds what it resolved or bought; the options hold what the caller set.
    const held = client._secrets?.credential();
    const apikey = null == held || '' === held ? getprop(options, OPTION_apikey, NOTFOUND) : held;
    const sent = !(NOTFOUND === apikey || null == apikey || '' === apikey);
    if (sent) {
        // A raw credential (empty prefix, e.g. an apiKey scheme) must go in
        // as-is; only a non-empty prefix (Bearer/Basic/OAuth) is space-joined.
        setprop(headers, name, prefix ? prefix + ' ' + apikey : apikey);
    }
    else {
        delprop(headers, name);
    }
    credentialMark(ctx, options, sent);
    return spec;
}
//# sourceMappingURL=PrepareAuthUtility.js.map