# Dotwave SDK

from dotwave_sdk.utility.voxgig_struct import voxgig_struct as vs
from dotwave_sdk.core.utility_type import DotwaveUtility
from dotwave_sdk.core.spec import DotwaveSpec
from dotwave_sdk.core import helpers
from dotwave_sdk.utility.option import (
    DERIVED, OPTION, allows, feature_option, feature_path, option)
from dotwave_sdk.utility.param import direct_params
from dotwave_sdk.utility.result_body import unreadable_body
from dotwave_sdk.utility.media import header_value, is_binary_response
from dotwave_sdk.core.binary_source import BinarySource, ClientBinary, binary

# Load utility registration (populates Utility._registrar)
from dotwave_sdk.utility import register

# Load features
from dotwave_sdk.feature.base_feature import DotwaveBaseFeature
from dotwave_sdk.features import _has_feature, _make_feature


class DotwaveSDK:
    # The options hold the credential. A slot keeps them reachable as
    # `client.options` and out of `vars(client)` and every attribute dump;
    # the dict entry keeps the instance open for everything else.
    __slots__ = ("_options", "__dict__")

    def __init__(self, options=None):
        self.mode = "live"
        # Builds the file sources a binary field or a raw body takes, per client:
        # the stream and path sources belong to the binary feature.
        self.binary = ClientBinary(self)
        self.features = []
        self._options = None

        utility = DotwaveUtility()
        self._utility = utility

        from dotwave_sdk.config import shared_config
        config = shared_config()

        self._rootctx = utility.make_context({
            "client": self,
            "utility": utility,
            "config": config,
            "options": options if options is not None else {},
            "shared": {},
        }, None)

        self.options = utility.make_options(self._rootctx)

        rootctx = self._rootctx

        if feature_option(rootctx, "test", "active") is True:
            self.mode = "test"

        self._rootctx.options = self.options

        # Add features in the resolved order (make_options puts an explicit
        # list order first, else defaults to test-first). Ordering matters: the
        # `test` feature installs the base mock transport and the features
        # whose model declares `transport: 'wrap'` wrap whatever is
        # current, so `test` must be added before them to sit at the base.
        # Extension feature INSTANCES are held by the option table as the
        # caller gave them: make_options keeps them out of self.options, as
        # vs.clone flattens arbitrary objects.
        extend = option(rootctx, OPTION.get("extend"))
        if not isinstance(extend, list):
            extend = []
        def fname_of(f):
            return f.get("name") if isinstance(f, dict) else getattr(f, "name", None)

        placed = []
        featureorder = option(rootctx, DERIVED["featureorder"])
        for fname in featureorder if isinstance(featureorder, list) else []:
            if feature_option(rootctx, fname, "active") is True:
                # An active name with no generated feature class is
                # legal when an extend-supplied instance carries that
                # name (station's adopt path): the instance takes the
                # slot the order gives its name.
                carried = None if _has_feature(fname) else next(
                    (f for f in extend if fname == fname_of(f)), None)
                if carried is not None:
                    placed.append(carried)
                    utility.feature_add(self._rootctx, carried)
                    continue
                utility.feature_add(self._rootctx, _make_feature(fname))

        # An extend feature is active by its option, else by its own flag.
        def ext_active(f):
            name = fname_of(f)
            fa = None if name is None else feature_option(rootctx, name, "active")
            if fa is not None:
                return fa is True
            own = f.get("active") if isinstance(f, dict) else getattr(f, "active", None)
            return own is True

        for f in extend:
            if any(f is p for p in placed) or not ext_active(f):
                continue
            if isinstance(f, dict) or (hasattr(f, "get_name") and callable(f.get_name)):
                utility.feature_add(self._rootctx, f)

        # A signer wraps the base transport wherever it sits in the order: it
        # inits after the last base feature and before every wrapping one.
        def role(f):
            name = f.get("name") if isinstance(f, dict) else getattr(f, "name", None)
            return None if name is None else vs.getpath(config, ["feature", name, "transport"])
        rest = [f for f in self.features if "sign" != role(f)]
        roles = [role(f) for f in rest]
        at = len(roles) - roles[::-1].index("base") if "base" in roles else 0
        signers = [f for f in self.features if "sign" == role(f)]
        for f in rest[:at] + signers + rest[at:]:
            utility.feature_init(self._rootctx, f)

        utility.feature_hook(self._rootctx, "PostConstruct")

    @property
    def options(self):
        """The options as construction validated them. The client reads each
        one once, at construction: a change written into this map, or a new map
        assigned here, changes no request, so build another client for other
        options."""
        return self._options

    @options.setter
    def options(self, value):
        self._options = value

    def __repr__(self):
        return "DotwaveSDK(mode=" + repr(self.mode) + ")"

    def options_map(self):
        out = vs.clone(self.options)
        if isinstance(out, dict):
            return out
        return {}

    def get_utility(self):
        return DotwaveUtility.copy(self._utility)

    def get_root_ctx(self):
        return self._rootctx

    def secrets(self):
        _s = getattr(self, "_secrets", None)
        return None if _s is None else _s.sekreto()

    def prepare(self, fetchargs=None):
        utility = self._utility

        if fetchargs is None:
            fetchargs = {}

        ctrl = helpers.to_map(vs.getprop(fetchargs, "ctrl"))
        if ctrl is None:
            ctrl = {}

        ctx = utility.make_context({
            "opname": "prepare",
            "ctrl": ctrl,
        }, self._rootctx)

        if getattr(self, "_secrets", None) is not None:
            self._secrets.resolve()


        path = vs.getprop(fetchargs, "path") or ""
        if not isinstance(path, str):
            path = ""

        method = vs.getprop(fetchargs, "method") or "GET"
        if not isinstance(method, str):
            method = "GET"
        method = method.upper()

        if not allows(option(ctx, DERIVED["allowmethod"]), method):
            raise ctx.make_error("spec_method_allow",
                'Method "' + method + '" not allowed by SDK option ' +
                OPTION["allow.method"]["path"] + ' value: "' +
                str(option(ctx, OPTION["allow.method"])) + '"')

        params = direct_params(ctx, path, helpers.to_map(vs.getprop(fetchargs, "params")))
        query = helpers.to_map(vs.getprop(fetchargs, "query"))
        if query is None:
            query = {}

        headers = utility.prepare_headers(ctx)

        base = option(ctx, OPTION["base"]) or ""
        if not isinstance(base, str):
            base = ""
        prefix = option(ctx, OPTION["path.prefix"]) or ""
        if not isinstance(prefix, str):
            prefix = ""
        suffix = option(ctx, OPTION["path.suffix"]) or ""
        if not isinstance(suffix, str):
            suffix = ""

        ctx.spec = DotwaveSpec({
            "base": base,
            "prefix": prefix,
            "suffix": suffix,
            "path": path,
            "method": method,
            "params": params,
            "query": query,
            "headers": headers,
            "body": vs.getprop(fetchargs, "body"),
            "step": "start",
        })

        # Merge user-provided headers.
        uh = vs.getprop(fetchargs, "headers")
        if isinstance(uh, dict):
            for k, v in uh.items():
                ctx.spec.headers[k] = v

        # A raw request has no point to declare its response type, so it asks
        # for the JSON it reads: an API that negotiates on Accept otherwise
        # answers in its own default format. A caller's own accept wins.
        if not any(str(k).lower() == "accept" for k in ctx.spec.headers):
            ctx.spec.headers["accept"] = "application/json"

        _, err = utility.prepare_auth(ctx)
        if err is not None:
            raise err

        fetchdef, err = utility.make_fetch_def(ctx)
        if err is not None:
            raise err

        return fetchdef

    # Raw endpoint access is operator-controllable, like every entity op.
    # Blocking it means denying BOTH the 'direct' and 'graphql' tokens, since
    # either one reaches the same endpoint.
    def direct(self, fetchargs=None):
        if not self._op_allowed("direct"):
            return self._op_denied("direct")

        return self._raw_request(fetchargs)

    # Is this raw-access op permitted by the SDK's allow.op option?
    def _op_allowed(self, op):
        return allows(option(self._rootctx, DERIVED["allowop"]), op)

    def _op_denied(self, op):
        allow_op = option(self._rootctx, OPTION["allow.op"])
        return {
            "ok": False,
            "err": Exception(
                "DotwaveSDK: " + op + ": operation not allowed by"
                " SDK option " + OPTION["allow.op"]["path"] +
                ' value: "' + str(allow_op) + '"'),
        }

    # Ungated request path shared by direct and graphql, each of which checks
    # its own allow.op token first. Private, rather than a flag on fetchargs:
    # a caller-supplied marker would let anyone opt straight back out of the
    # gate by passing it.
    def _raw_request(self, fetchargs=None):
        utility = self._utility

        try:
            fetchdef = self.prepare(fetchargs)
        except Exception as err:
            # direct() is the raw-HTTP escape hatch: it never raises, it
            # returns a result object callers branch on via result["ok"].
            # That error never passes through make_error, so it is cleaned.
            return {"ok": False, "err": utility.clean(self._rootctx, err)}

        if fetchargs is None:
            fetchargs = {}
        ctrl = helpers.to_map(vs.getprop(fetchargs, "ctrl"))
        if ctrl is None:
            ctrl = {}

        ctx = utility.make_context({
            "opname": "direct",
            "ctrl": ctrl,
        }, self._rootctx)

        url = fetchdef.get("url", "")
        fetched, fetch_err = utility.fetcher(ctx, url, fetchdef)

        if fetch_err is not None:
            return {"ok": False, "err": utility.clean(ctx, fetch_err)}

        if fetched is None:
            return {
                "ok": False,
                "err": ctx.make_error("direct_no_response", "response: undefined"),
            }

        if isinstance(fetched, dict):
            status = helpers.to_int(vs.getprop(fetched, "status"))
            headers = vs.getprop(fetched, "headers") or {}

            # No-body responses (204, 304) and explicit zero content-length
            # must skip JSON parsing — calling json() on an empty body raises.
            content_length = None
            if isinstance(headers, dict):
                content_length = headers.get("content-length")
            no_body = status in (204, 304) or str(content_length) == "0"

            json_data = None
            body_err = None
            if not no_body:
                jf = vs.getprop(fetched, "json")
                if callable(jf):
                    try:
                        json_data = jf()
                    except Exception:
                        # Non-JSON body (e.g. text/plain, text/html). Surface
                        # status + headers but leave data as None.
                        json_data = None
                if vs.getprop(fetched, "unreadable") is True:
                    failed = None if 200 <= status < 300 else ctx.make_error(
                        "request_status",
                        "request: " + str(status) + ": " + str(vs.getprop(fetched, "statusText")))
                    body_err = unreadable_body(ctx, status, headers, vs.getprop(fetched, "body"),
                                               fetchdef.get("headers"), failed)

            out = {
                "ok": body_err is None and status >= 200 and status < 300,
                "status": status,
                "headers": headers,
                "data": json_data,
            }
            # Bytes are not text: decoding them would invent characters.
            text = "" if no_body else vs.getprop(fetched, "body")
            if isinstance(text, str) and \
                    not is_binary_response(None, header_value(headers, "content-type")):
                out["text"] = text
            if body_err is not None:
                out["err"] = utility.clean(ctx, body_err)
            return out

        return {
            "ok": False,
            "err": ctx.make_error("direct_invalid", "invalid response type"),
        }

    # Raw GraphQL access: the pressure valve that makes the generated
    # surface's deliberate omissions (per-call selection sets, typed filter
    # builders, batching, subscriptions) livable — the whole schema stays
    # reachable.
    #
    # Thin wrapper over the same prepare/fetch path direct uses, with the one
    # thing raw direct cannot do for GraphQL: a GraphQL failure rides HTTP 200
    # as a top-level `errors` array, so status alone would report a failed
    # query as ok.
    #
    # NOTE: like direct, this bypasses the feature pipeline: no feature
    # hook runs on this path.
    def graphql(self, query, variables=None, ctrl=None):
        if not self._op_allowed("graphql"):
            return self._op_denied("graphql")

        res = self._raw_request({
            "method": "POST",
            "headers": {"content-type": "application/json"},
            "body": {"query": query, "variables": variables or {}},
            "ctrl": ctrl or {},
        })

        # Errors are read BEFORE any status check: a GraphQL parse or
        # validation failure comes back as HTTP 400 carrying the standard
        # { errors: [...] } body, and the raw path represents a non-2xx as
        # ok:False with no err — so returning early on status would discard
        # the server's own diagnostics, which are the only useful part of
        # that response.
        errors = vs.getpath(res, "data.errors")

        if isinstance(errors, list) and 0 < len(errors):
            first = errors[0] if isinstance(errors[0], dict) else {}
            msg = first.get("message") or "graphql error"
            res["ok"] = False
            res["err"] = Exception("DotwaveSDK: graphql: " + str(msg))
            res["graphql"] = errors

        return res


    def ClientSecret(self, data=None) -> "ClientSecretEntity":
        """Entity factory: client.ClientSecret().list() / client.ClientSecret().load({"id": ...})."""
        from dotwave_sdk.entity.client_secret_entity import ClientSecretEntity
        return ClientSecretEntity(self, data)


    def Completion(self, data=None) -> "CompletionEntity":
        """Entity factory: client.Completion().list() / client.Completion().load({"id": ...})."""
        from dotwave_sdk.entity.completion_entity import CompletionEntity
        return CompletionEntity(self, data)


    def Model(self, data=None) -> "ModelEntity":
        """Entity factory: client.Model().list() / client.Model().load({"id": ...})."""
        from dotwave_sdk.entity.model_entity import ModelEntity
        return ModelEntity(self, data)


    def NormalizedMeterEvent(self, data=None) -> "NormalizedMeterEventEntity":
        """Entity factory: client.NormalizedMeterEvent().list() / client.NormalizedMeterEvent().load({"id": ...})."""
        from dotwave_sdk.entity.normalized_meter_event_entity import NormalizedMeterEventEntity
        return NormalizedMeterEventEntity(self, data)


    def Openapi(self, data=None) -> "OpenapiEntity":
        """Entity factory: client.Openapi().list() / client.Openapi().load({"id": ...})."""
        from dotwave_sdk.entity.openapi_entity import OpenapiEntity
        return OpenapiEntity(self, data)


    def Project(self, data=None) -> "ProjectEntity":
        """Entity factory: client.Project().list() / client.Project().load({"id": ...})."""
        from dotwave_sdk.entity.project_entity import ProjectEntity
        return ProjectEntity(self, data)


    def Session(self, data=None) -> "SessionEntity":
        """Entity factory: client.Session().list() / client.Session().load({"id": ...})."""
        from dotwave_sdk.entity.session_entity import SessionEntity
        return SessionEntity(self, data)


    def Usage(self, data=None) -> "UsageEntity":
        """Entity factory: client.Usage().list() / client.Usage().load({"id": ...})."""
        from dotwave_sdk.entity.usage_entity import UsageEntity
        return UsageEntity(self, data)



    @classmethod
    def test(cls, testopts=None, sdkopts=None) -> "DotwaveSDK":
        if sdkopts is None:
            sdkopts = {}
        sdkopts = vs.clone(sdkopts)
        if not isinstance(sdkopts, dict):
            sdkopts = {}

        if testopts is None:
            testopts = {}
        testopts = vs.clone(testopts)
        if not isinstance(testopts, dict):
            testopts = {}
        testopts["active"] = True

        # Each test option goes where the model puts it.
        vs.setpath(sdkopts, OPTION["feature"]["path"] + ".test", {})
        for key, val in testopts.items():
            vs.setpath(sdkopts, feature_path("test", key), val)

        sdk = cls(sdkopts)
        sdk.mode = "test"

        return sdk


from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from dotwave_sdk.entity.client_secret_entity import ClientSecretEntity
    from dotwave_sdk.entity.completion_entity import CompletionEntity
    from dotwave_sdk.entity.model_entity import ModelEntity
    from dotwave_sdk.entity.normalized_meter_event_entity import NormalizedMeterEventEntity
    from dotwave_sdk.entity.openapi_entity import OpenapiEntity
    from dotwave_sdk.entity.project_entity import ProjectEntity
    from dotwave_sdk.entity.session_entity import SessionEntity
    from dotwave_sdk.entity.usage_entity import UsageEntity
