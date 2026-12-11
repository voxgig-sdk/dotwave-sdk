# Dotwave SDK utility: prepare_auth

from __future__ import annotations
from typing import TYPE_CHECKING, Any
from dotwave_sdk.utility.voxgig_struct import voxgig_struct as vs
from dotwave_sdk.utility.option import DERIVED, OPTION, option, option_at, secrets_active
from dotwave_sdk.utility.param import call_args

if TYPE_CHECKING:
    from dotwave_sdk.core.context import DotwaveContext
    from dotwave_sdk.core.spec import DotwaveSpec


HEADER_AUTH = "x-api-key"


def _auth_name(ctx: DotwaveContext) -> str:
    name = option(ctx, OPTION["auth.name"])
    if isinstance(name, str) and name != "":
        return name.lower()
    return HEADER_AUTH


def _credential(ctx: DotwaveContext) -> Any:
    """What the secrets feature resolved or bought, else what the caller set."""
    secrets = getattr(ctx.client, "_secrets", None)
    held = None if secrets is None else secrets.credential()
    if isinstance(held, str) and "" != held:
        return held
    return option(ctx, OPTION["apikey"])


# A header the caller set under the scheme's name in another case is not
# cleared, and goes out.
def _own_spelled(ctx: DotwaveContext, headers: Any) -> bool:
    named = (HEADER_AUTH, _auth_name(ctx))
    return isinstance(headers, dict) and any(str(key).lower() in named for key in headers)


def _credential_mark(ctx: DotwaveContext, sent: bool) -> None:
    if not isinstance(getattr(ctx, "out", None), dict) or secrets_active(ctx):
        return
    if not sent and _own_spelled(ctx, getattr(ctx.spec, "headers", None)):
        return
    if sent:
        ctx.out["credential"] = {"sent": True}
        return
    needs = vs.getprop(option(ctx, DERIVED["scheme"]), "needs")
    if not isinstance(needs, list):
        needs = vs.getprop(ctx.config, "needs")
    needs = list(needs) if isinstance(needs, list) else []
    unset = [need for need in needs
             if not isinstance(option_at(ctx, need), str) or "" == option_at(ctx, need)]
    ctx.out["credential"] = {"sent": False, "off": option(ctx, OPTION["auth"]) is None,
                             "needs": needs, "unset": unset}


def prepare_auth_util(ctx: DotwaveContext) -> tuple[DotwaveSpec | None, Any]:
    spec = ctx.spec
    if spec is None:
        return None, ctx.make_error("auth_no_spec",
            "Expected context spec property to be defined.")

    headers = spec.headers

    # A call passing the credential header as an argument its operation
    # declares sends that value, under the declared or the run-time name.
    named = (HEADER_AUTH, _auth_name(ctx))
    own = [val for _name, orig, val in call_args(ctx, "header")
           if val is not None and orig.lower() in named]
    # A call's own header of that name is the caller's credential too.
    call = getattr(getattr(ctx, "ctrl", None), "headers", None)
    if isinstance(call, dict):
        own += [val for key, val in call.items() if val is not None and str(key).lower() in named]
    if own:
        # A redirect to another origin drops what the registry knows.
        for val in own:
            ctx.utility.clean_add(ctx, vs.stringify(val))
        _credential_mark(ctx, True)
        return spec, None

    # Public APIs that need no auth omit the options.auth block entirely.
    if option(ctx, OPTION["auth"]) is None:
        headers.pop(HEADER_AUTH, None)
        _credential_mark(ctx, False)
        return spec, None

    name = _auth_name(ctx)

    # A credential left under the declared name would travel beside the renamed one.
    if name != HEADER_AUTH:
        headers.pop(HEADER_AUTH, None)

    apikey = _credential(ctx)

    sent = not (apikey is None or apikey == "")
    if sent:
        auth_prefix = ""
        ap = option(ctx, OPTION["auth.prefix"])
        if isinstance(ap, str):
            auth_prefix = ap
        apikey_val = ""
        if isinstance(apikey, str):
            apikey_val = apikey
        # Empty prefix (raw apiKey credential) must not add a leading space.
        headers[name] = (
            auth_prefix + " " + apikey_val if auth_prefix else apikey_val
        )
    else:
        headers.pop(name, None)

    _credential_mark(ctx, sent)
    return spec, None
