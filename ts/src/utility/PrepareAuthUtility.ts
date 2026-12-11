
import { Context, Spec } from '../types'
import { callArgs } from './ParamUtility'
import { DERIVED, OPTION, option, optionAt, secretsActive } from './OptionUtility'


const CRED_name = 'x-api-key'

// The client's `auth.name` option, when set, replaces the name the API declares.
function credName(name: any): string {
  return 'string' === typeof name && '' !== name ? name.toLowerCase() : CRED_name
}



// A header the caller set under the scheme's name in another case is not
// cleared, and goes out.
function ownSpelled(ctx: Context, headers: any): boolean {
  const named = [CRED_name, credName(option(ctx, OPTION['auth.name']))]
  return Object.keys(headers ?? {}).some((key) => named.includes(key.toLowerCase()))
}

// Whether a credential went onto this request under the scheme's name, kept on
// the call's context for the error a 401 or 403 becomes. None where the secrets
// feature places the credential, later and perhaps on another thread.
function credentialMark(ctx: Context, sent: boolean): void {
  if (null == ctx.out || secretsActive(ctx) || (!sent && ownSpelled(ctx, ctx.spec?.headers))) {
    return
  }
  const listed = option(ctx, DERIVED.scheme)?.needs ?? ctx.config?.needs
  const needs: string[] = Array.isArray(listed) ? [...listed] : []
  ctx.out.credential = sent ? { sent } : {
    sent, off: null == option(ctx, OPTION.auth), needs,
    unset: needs.filter((need) => 'string' !== typeof optionAt(ctx, need) || '' === optionAt(ctx, need)),
  }
}


function prepareAuth(ctx: Context): Spec | Error {
  const utility = ctx.utility

  const struct = utility.struct
  const getprop = struct.getprop
  const setprop = struct.setprop
  const delprop = struct.delprop

  const client = ctx.client
  const spec = ctx.spec

  if (null == spec) {
    return ctx.error('auth_no_spec', 'Expected context spec property to be defined.')
  }

  const headers = spec.headers

  const named = [CRED_name, credName(option(ctx, OPTION['auth.name']))]
  const own = callArgs(ctx, 'header')
    .filter((arg) => null != arg.val && named.includes(arg.wire.toLowerCase()))
    .map((arg) => arg.val)
  // A call's own header of that name is the caller's credential too.
  const call = ctx.ctrl?.headers
  for (const key of Object.keys(call ?? {})) {
    if (null != call[key] && named.includes(key.toLowerCase())) own.push(call[key])
  }
  if (0 < own.length) {
    // A redirect to another origin drops what the registry knows.
    for (const val of own) utility.cleanAdd(ctx, struct.stringify(val))
    credentialMark(ctx, true)
    return spec
  }

  // Public APIs that need no auth omit the options.auth block entirely.
  if (null == option(ctx, OPTION.auth)) {
    delprop(headers, CRED_name)
    credentialMark(ctx, false)
    return spec
  }

  const prefix = option(ctx, OPTION['auth.prefix'])
  const name = credName(option(ctx, OPTION['auth.name']))

  // A credential left under the declared name would travel beside the renamed one.
  if (CRED_name !== name) {
    delprop(headers, CRED_name)
  }

  // The secrets feature holds what it resolved or bought; the options hold what the caller set.
  const held = client._secrets?.credential()
  const apikey = null == held || '' === held ? option(ctx, OPTION.apikey) : held

  const sent = !(null == apikey || '' === apikey)
  if (sent) {
    // A raw credential (empty prefix, e.g. an apiKey scheme) must go in
    // as-is; only a non-empty prefix (Bearer/Basic/OAuth) is space-joined.
    setprop(headers, name, prefix ? prefix + ' ' + apikey : apikey)
  }
  else {
    delprop(headers, name)
  }

  credentialMark(ctx, sent)
  return spec
}


export {
  prepareAuth
}
