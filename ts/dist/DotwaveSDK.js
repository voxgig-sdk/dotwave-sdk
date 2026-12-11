"use strict";
// Dotwave TypeScript SDK
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.SDK = exports.binary = exports.DotwaveSDK = exports.DotwaveEntityBase = exports.BinarySource = exports.BaseFeature = exports.sekreto = exports.config = exports.stdutil = void 0;
const ClientSecretEntity_1 = require("./entity/ClientSecretEntity");
const CompletionEntity_1 = require("./entity/CompletionEntity");
const ModelEntity_1 = require("./entity/ModelEntity");
const NormalizedMeterEventEntity_1 = require("./entity/NormalizedMeterEventEntity");
const OpenapiEntity_1 = require("./entity/OpenapiEntity");
const ProjectEntity_1 = require("./entity/ProjectEntity");
const SessionEntity_1 = require("./entity/SessionEntity");
const UsageEntity_1 = require("./entity/UsageEntity");
const node_util_1 = require("node:util");
const Config_1 = require("./Config");
Object.defineProperty(exports, "config", { enumerable: true, get: function () { return Config_1.config; } });
const DotwaveEntityBase_1 = require("./DotwaveEntityBase");
Object.defineProperty(exports, "DotwaveEntityBase", { enumerable: true, get: function () { return DotwaveEntityBase_1.DotwaveEntityBase; } });
const Utility_1 = require("./utility/Utility");
const ResultBodyUtility_1 = require("./utility/ResultBodyUtility");
const MediaUtility_1 = require("./utility/MediaUtility");
const MakeRequestUtility_1 = require("./utility/MakeRequestUtility");
const OptionUtility_1 = require("./utility/OptionUtility");
const ParamUtility_1 = require("./utility/ParamUtility");
const BinaryUtility_1 = require("./utility/BinaryUtility");
Object.defineProperty(exports, "BinarySource", { enumerable: true, get: function () { return BinaryUtility_1.BinarySource; } });
Object.defineProperty(exports, "binary", { enumerable: true, get: function () { return BinaryUtility_1.binary; } });
const BaseFeature_1 = require("./feature/base/BaseFeature");
Object.defineProperty(exports, "BaseFeature", { enumerable: true, get: function () { return BaseFeature_1.BaseFeature; } });
const sekreto = __importStar(require("./feature/secrets/sekreto"));
exports.sekreto = sekreto;
const stdutil = new Utility_1.Utility();
exports.stdutil = stdutil;
class DotwaveSDK {
    _mode = 'live';
    _options;
    _utility = new Utility_1.Utility();
    _features;
    _rootctx;
    _secrets;
    // Builds the file sources a binary field or a raw body takes.
    binary = (0, BinaryUtility_1.makeBinary)(this);
    constructor(options) {
        this._rootctx = this._utility.makeContext({
            client: this,
            utility: this._utility,
            config: Config_1.config,
            options,
            shared: new WeakMap()
        });
        this._options = this._utility.makeOptions(this._rootctx);
        for (const key of ['_options', '_rootctx', '_features']) {
            Object.defineProperty(this, key, {
                value: this[key], enumerable: false, writable: true, configurable: true
            });
        }
        const rootctx = this._rootctx;
        if (true === (0, OptionUtility_1.featureOption)(rootctx, 'test', 'active')) {
            this._mode = 'test';
        }
        this._rootctx.options = this._options;
        this._features = [];
        const featureAdd = this._utility.featureAdd;
        const featureInit = this._utility.featureInit;
        // Add features in the resolved order (makeOptions puts an explicit
        // array order first, else defaults to test-first). Ordering matters:
        // the `test` feature installs the base mock transport and the features
        // whose model declares `transport: 'wrap'` wrap whatever is current,
        // so `test` must be added before them to sit at the base of the chain.
        const extend = (0, OptionUtility_1.option)(rootctx, OptionUtility_1.OPTION.extend) || [];
        const featureorder = (0, OptionUtility_1.option)(rootctx, OptionUtility_1.DERIVED.featureorder) || [];
        const placed = new Set();
        for (const fname of featureorder) {
            if ((0, OptionUtility_1.featureOption)(rootctx, fname, 'active')) {
                // An active name with no generated class is legal when an
                // extend-supplied instance carries that name (station's adopt
                // path): the instance takes the slot the order gives its name.
                const carried = this._rootctx.config.hasFeature(fname) ? undefined :
                    extend.find((f) => fname === f.name);
                if (null != carried) {
                    placed.add(carried);
                    featureAdd(this._rootctx, carried);
                    continue;
                }
                featureAdd(this._rootctx, this._rootctx.config.makeFeature(fname));
            }
        }
        // An extend feature is active by its option, else by its own flag.
        for (let f of extend) {
            const fa = (0, OptionUtility_1.featureOption)(rootctx, f.name, 'active');
            if (!placed.has(f) && (true === fa || (null == fa && true === f.active))) {
                featureAdd(this._rootctx, f);
            }
        }
        // A signer wraps the base transport wherever it sits in the order: it
        // inits after the last base feature and before every wrapping one.
        const role = (f) => this._rootctx.config.feature[f.name]?.transport;
        const rest = this._features.filter((f) => 'sign' !== role(f));
        const at = rest.map(role).lastIndexOf('base') + 1;
        const signers = this._features.filter((f) => 'sign' === role(f));
        for (let f of [...rest.slice(0, at), ...signers, ...rest.slice(at)]) {
            featureInit(this._rootctx, f);
        }
        const featureHook = this._utility.featureHook;
        featureHook(this._rootctx, 'PostConstruct');
    }
    options() {
        return this._utility.struct.clone(this._options);
    }
    utility() {
        return this._utility.struct.clone(this._utility);
    }
    secrets() {
        return this._secrets && this._secrets.sekreto();
    }
    async prepare(fetchargs) {
        const utility = this._utility;
        const struct = utility.struct;
        const clone = struct.clone;
        const { makeContext, makeFetchDef, prepareHeaders, prepareAuth, } = utility;
        fetchargs = fetchargs || {};
        let ctx = makeContext({
            opname: 'prepare',
            ctrl: fetchargs.ctrl || {},
        }, this._rootctx);
        const method = String(fetchargs.method || 'GET').toUpperCase();
        if (!(0, OptionUtility_1.allows)((0, OptionUtility_1.option)(ctx, OptionUtility_1.DERIVED.allowmethod), method)) {
            return ctx.error('spec_method_allow', 'Method "' + method +
                '" not allowed by SDK option ' + OptionUtility_1.OPTION['allow.method'].path + ' value: "' +
                (0, OptionUtility_1.option)(ctx, OptionUtility_1.OPTION['allow.method']) + '"');
        }
        const spec = {
            base: (0, OptionUtility_1.option)(ctx, OptionUtility_1.OPTION.base),
            prefix: (0, OptionUtility_1.option)(ctx, OptionUtility_1.OPTION['path.prefix']),
            suffix: (0, OptionUtility_1.option)(ctx, OptionUtility_1.OPTION['path.suffix']),
            path: fetchargs.path || '',
            method,
            params: (0, ParamUtility_1.directParams)(ctx, fetchargs.path, fetchargs.params),
            query: fetchargs.query || {},
            headers: prepareHeaders(ctx),
            body: fetchargs.body,
            step: 'start',
        };
        ctx.spec = spec;
        if (fetchargs.headers) {
            const uheaders = fetchargs.headers;
            for (let key in uheaders) {
                spec.headers[key] = uheaders[key];
            }
        }
        // A raw request has no point to declare its response type, so it asks
        // for the JSON it reads: an API that negotiates on Accept otherwise
        // answers in its own default format. A caller's own accept wins.
        if (!Object.keys(spec.headers).some((key) => 'accept' === key.toLowerCase())) {
            spec.headers.accept = 'application/json';
        }
        if (null != this._secrets) {
            try {
                await this._secrets.resolve();
            }
            catch (err) {
                return err instanceof Error ? err : new Error(String(err));
            }
        }
        const authResult = prepareAuth(ctx);
        if (authResult instanceof Error) {
            return authResult;
        }
        return makeFetchDef(ctx);
    }
    // Raw endpoint access is operator-controllable, like every entity op.
    // Blocking it means denying BOTH the 'direct' and 'graphql' tokens, since
    // either one reaches the same endpoint.
    async direct(fetchargs) {
        if (!(0, OptionUtility_1.allows)((0, OptionUtility_1.option)(this._rootctx, OptionUtility_1.DERIVED.allowop), 'direct')) {
            return {
                ok: false,
                err: new Error('DotwaveSDK: direct: operation not allowed by' +
                    ' SDK option ' + OptionUtility_1.OPTION['allow.op'].path + ' value: "' +
                    (0, OptionUtility_1.option)(this._rootctx, OptionUtility_1.OPTION['allow.op']) + '"'),
            };
        }
        return this._rawRequest(fetchargs);
    }
    // Ungated request path shared by direct() and graphql(), each of which
    // checks its own allow.op token first. Private, rather than a flag on
    // fetchargs: a caller-supplied marker would let anyone opt straight back
    // out of the gate by passing it.
    async _rawRequest(fetchargs) {
        const utility = this._utility;
        const fetcher = utility.fetcher;
        const makeContext = utility.makeContext;
        const fetchdef = await this.prepare(fetchargs);
        if (fetchdef instanceof Error) {
            return { ok: false, err: utility.clean(this._rootctx, fetchdef) };
        }
        let ctx = makeContext({
            opname: 'direct',
            ctrl: (fetchargs || {}).ctrl || {},
        }, this._rootctx);
        try {
            if (true === fetchdef.signal?.aborted) {
                throw fetchdef.signal.reason;
            }
            const fetched = await fetcher(ctx, fetchdef.url, fetchdef);
            if (null == fetched) {
                return { ok: false, err: ctx.error('direct_no_response', 'response: undefined') };
            }
            else if (fetched instanceof Error) {
                return { ok: false, err: utility.clean(ctx, (0, MakeRequestUtility_1.abortError)(ctx, fetched)) };
            }
            const status = fetched.status;
            // No body responses (204 No Content, 304 Not Modified) and explicit
            // zero content-length must skip JSON parsing — fetched.json() would
            // throw `Unexpected end of JSON input` on an empty body.
            const headers = fetched.headers;
            const empty = (0, ResultBodyUtility_1.noBody)(status, headers);
            let json = undefined;
            let text = empty ? '' : undefined;
            let err = undefined;
            if (!empty) {
                try {
                    const raw = fetched;
                    if ('function' === typeof raw.text) {
                        text = await raw.text();
                        json = '' === text.trim() ? undefined : JSON.parse(text);
                    }
                    else {
                        json = 'function' === typeof fetched.json ? await fetched.json() : fetched.json;
                    }
                }
                catch (parseErr) {
                    if ('SyntaxError' !== parseErr?.name) {
                        throw parseErr;
                    }
                    text = text ?? parseErr.text;
                    err = (0, ResultBodyUtility_1.unreadableBody)(ctx, {
                        status, headers, text, sent: fetchdef.headers,
                        failed: 200 <= status && status < 300 ? undefined :
                            ctx.error('request_status', 'request: ' + status + ': ' + fetched.statusText),
                    });
                }
            }
            // Bytes are not text: decoding them would invent characters.
            const verbatim = 'string' === typeof text &&
                !(0, MediaUtility_1.isBinaryResponse)(undefined, (0, MediaUtility_1.headerValue)(headers, 'content-type'));
            return {
                ok: null == err && status >= 200 && status < 300,
                status,
                headers: fetched.headers,
                data: json,
                ...(verbatim ? { text } : {}),
                ...(null == err ? {} : { err: utility.clean(ctx, err) }),
            };
        }
        catch (err) {
            return { ok: false, err: utility.clean(ctx, (0, MakeRequestUtility_1.abortError)(ctx, err)) };
        }
    }
    async graphql(query, variables, ctrl) {
        if (!(0, OptionUtility_1.allows)((0, OptionUtility_1.option)(this._rootctx, OptionUtility_1.DERIVED.allowop), 'graphql')) {
            return {
                ok: false,
                err: new Error('DotwaveSDK: graphql: operation not allowed by' +
                    ' SDK option ' + OptionUtility_1.OPTION['allow.op'].path + ' value: "' +
                    (0, OptionUtility_1.option)(this._rootctx, OptionUtility_1.OPTION['allow.op']) + '"'),
            };
        }
        const res = await this._rawRequest({
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: { query, variables: variables || {} },
            ctrl,
        });
        // Errors are read BEFORE any status check: a GraphQL parse or validation
        // failure comes back as HTTP 400 carrying the standard { errors: [...] }
        // body, and the raw path represents a non-2xx as { ok: false } with no
        // err — so returning early on status would discard the server's own
        // diagnostics, which are the only useful part of that response.
        const errors = null == res.data ? undefined : res.data.errors;
        if (null != errors && Array.isArray(errors) && 0 < errors.length) {
            const first = errors[0] || {};
            const err = new Error('DotwaveSDK: graphql: ' +
                (first.message || 'graphql error'));
            err.graphql = errors;
            return {
                ok: false, status: res.status, headers: res.headers, err, data: res.data,
                ...(null == res.text ? {} : { text: res.text }),
            };
        }
        return res;
    }
    // Entity access: `client.ClientSecret().list()` / `client.ClientSecret().load({ id })`.
    // The argument holds the entity option `active` and, under any other
    // name, the match the entity starts with: a parent path parameter.
    ClientSecret(entopts) {
        const self = this;
        return new ClientSecretEntity_1.ClientSecretEntity(self, entopts);
    }
    // Entity access: `client.Completion().list()` / `client.Completion().load({ id })`.
    // The argument holds the entity option `active` and, under any other
    // name, the match the entity starts with: a parent path parameter.
    Completion(entopts) {
        const self = this;
        return new CompletionEntity_1.CompletionEntity(self, entopts);
    }
    // Entity access: `client.Model().list()` / `client.Model().load({ id })`.
    // The argument holds the entity option `active` and, under any other
    // name, the match the entity starts with: a parent path parameter.
    Model(entopts) {
        const self = this;
        return new ModelEntity_1.ModelEntity(self, entopts);
    }
    // Entity access: `client.NormalizedMeterEvent().list()` / `client.NormalizedMeterEvent().load({ id })`.
    // The argument holds the entity option `active` and, under any other
    // name, the match the entity starts with: a parent path parameter.
    NormalizedMeterEvent(entopts) {
        const self = this;
        return new NormalizedMeterEventEntity_1.NormalizedMeterEventEntity(self, entopts);
    }
    // Entity access: `client.Openapi().list()` / `client.Openapi().load({ id })`.
    // The argument holds the entity option `active` and, under any other
    // name, the match the entity starts with: a parent path parameter.
    Openapi(entopts) {
        const self = this;
        return new OpenapiEntity_1.OpenapiEntity(self, entopts);
    }
    // Entity access: `client.Project().list()` / `client.Project().load({ id })`.
    // The argument holds the entity option `active` and, under any other
    // name, the match the entity starts with: a parent path parameter.
    Project(entopts) {
        const self = this;
        return new ProjectEntity_1.ProjectEntity(self, entopts);
    }
    // Entity access: `client.Session().list()` / `client.Session().load({ id })`.
    // The argument holds the entity option `active` and, under any other
    // name, the match the entity starts with: a parent path parameter.
    Session(entopts) {
        const self = this;
        return new SessionEntity_1.SessionEntity(self, entopts);
    }
    // Entity access: `client.Usage().list()` / `client.Usage().load({ id })`.
    // The argument holds the entity option `active` and, under any other
    // name, the match the entity starts with: a parent path parameter.
    Usage(entopts) {
        const self = this;
        return new UsageEntity_1.UsageEntity(self, entopts);
    }
    static test(testoptsarg, sdkoptsarg) {
        const struct = stdutil.struct;
        const setpath = struct.setpath;
        const getdef = struct.getdef;
        const clone = struct.clone;
        const setprop = struct.setprop;
        const isnode = struct.isnode;
        const sdkopts = getdef(clone(sdkoptsarg), {});
        const testopts = getdef(clone(testoptsarg), {});
        setprop(testopts, 'active', true);
        setpath(sdkopts, OptionUtility_1.OPTION.feature.path + '.test', isnode(testopts) ? {} : testopts);
        for (const key of isnode(testopts) ? Object.keys(testopts) : []) {
            setpath(sdkopts, (0, OptionUtility_1.featurePath)('test', key), testopts[key]);
        }
        const testsdk = new DotwaveSDK(sdkopts);
        testsdk._mode = 'test';
        return testsdk;
    }
    tester(testopts, sdkopts) {
        return DotwaveSDK.test(testopts, sdkopts);
    }
    toJSON() {
        return { name: 'Dotwave' };
    }
    toString() {
        return 'Dotwave ' + this._utility.struct.jsonify(this.toJSON());
    }
    [node_util_1.inspect.custom]() {
        return this.toString();
    }
}
exports.DotwaveSDK = DotwaveSDK;
const SDK = DotwaveSDK;
exports.SDK = SDK;
//# sourceMappingURL=DotwaveSDK.js.map