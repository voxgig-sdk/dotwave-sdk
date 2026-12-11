"use strict";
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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_path_1 = __importDefault(require("node:path"));
const Fs = __importStar(require("node:fs"));
const node_test_1 = require("node:test");
const node_assert_1 = __importDefault(require("node:assert"));
const live_runner_1 = require("../../live-runner");
const live_entity_1 = require("../../live-entity");
const __1 = require("../../..");
const utility_1 = require("../../utility");
const index_1 = require("../../utility/index");
(0, utility_1.loadEnvLocal)(__dirname + '/../../../../.env.local');
(0, node_test_1.describe)('SessionEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when DOTWAVE_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('DOTWAVE_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.DotwaveSDK.test();
        const ent = testsdk.Session();
        (0, node_assert_1.default)(null != ent);
    });
    class FailHook extends __1.BaseFeature {
        name = 'failhook';
        version = '0.0.1';
        active = true;
        unexpected = 0;
        init() { }
        PreSpec() { throw new Error('session hook failed'); }
        PreUnexpected() { this.unexpected++; }
    }
    (0, node_test_1.test)('stream-error', async () => {
        const offline = { net: { offline: true } };
        await node_assert_1.default.rejects(async () => {
            for await (const _item of __1.DotwaveSDK.test(offline).Session().stream('list')) { }
        }, /offline/);
        for await (const _item of __1.DotwaveSDK.test(offline).Session()
            .stream('list', undefined, { ctrl: { throw: false } })) { }
        if (null != __1.config.feature?.rbac) {
            const denied = __1.DotwaveSDK.test(undefined, (0, index_1.atPath)({ feature: { rbac: { active: true, deny: true } } }));
            await node_assert_1.default.rejects(async () => {
                for await (const _item of denied.Session().stream('list')) { }
            }, (err) => 'rbac_denied' === err.code);
        }
    });
    (0, node_test_1.test)('stream-ctrl', async () => {
        const explain = {};
        const ctrl = { explain };
        for await (const _item of __1.DotwaveSDK.test().Session().stream('list', undefined, { ctrl })) { }
        node_assert_1.default.deepStrictEqual(Object.keys(ctrl), ['explain']);
        (0, node_assert_1.default)(explain === ctrl.explain && 0 < Object.keys(explain).length);
    });
    (0, node_test_1.test)('unexpected', async () => {
        const hook = new FailHook();
        const client = (0, index_1.extendedClient)({ feature: { test: { active: true } }, extend: [hook] });
        await node_assert_1.default.rejects(client.Session().list(), /hook failed/);
        (0, node_assert_1.default)(0 < hook.unexpected);
        const fired = hook.unexpected;
        node_assert_1.default.strictEqual(await client.Session().list(undefined, { throw: false }), undefined);
        (0, node_assert_1.default)(fired < hook.unexpected);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.DotwaveSDK.test(undefined, (0, index_1.atPath)({ feature: { validate: { active: true } } }));
        await node_assert_1.default.rejects(client.Session().load({ "id": 1 }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.DOTWAVE_TEST_LIVE;
        for (const op of ['list', 'load']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'session.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "admitted_at": { "a": true, "h": "Admitted At", "n": "admitted_at", "r": true, "t": "`$ANY`", "key$": "admitted_at", "index$": 0 }, "close_reason": { "a": true, "h": "Close Reason", "n": "close_reason", "r": true, "t": "`$ANY`", "key$": "close_reason", "index$": 1 }, "closed_at": { "a": true, "h": "Closed At", "n": "closed_at", "r": true, "t": "`$ANY`", "key$": "closed_at", "index$": 2 }, "configuration": { "a": true, "h": "Configuration", "n": "configuration", "r": true, "t": "`$OBJECT`", "key$": "configuration", "index$": 3 }, "connected_at": { "a": true, "h": "Connected At", "n": "connected_at", "r": true, "t": "`$ANY`", "key$": "connected_at", "index$": 4 }, "created_at": { "a": true, "h": "Created At", "n": "created_at", "r": true, "t": "`$INTEGER`", "key$": "created_at", "index$": 5 }, "expires_at": { "a": true, "h": "Expires At", "n": "expires_at", "r": true, "t": "`$INTEGER`", "key$": "expires_at", "index$": 6 }, "id": { "a": true, "h": "Id", "n": "id", "r": true, "t": "`$STRING`", "key$": "id", "index$": 7 }, "metadata": { "a": true, "h": "Metadata", "n": "metadata", "r": true, "t": "`$OBJECT`", "key$": "metadata", "index$": 8 }, "model": { "a": true, "h": "Model", "n": "model", "r": true, "t": "`$STRING`", "key$": "model", "index$": 9 }, "object": { "a": true, "h": "Object", "n": "object", "r": true, "t": "`$STRING`", "key$": "object", "index$": 10 }, "pool": { "a": true, "h": "Pool", "n": "pool", "r": true, "t": "`$STRING`", "key$": "pool", "index$": 11 }, "project_id": { "a": true, "h": "Project Id", "n": "project_id", "r": true, "t": "`$STRING`", "key$": "project_id", "index$": 12 }, "region": { "a": true, "h": "Region", "n": "region", "r": true, "t": "`$STRING`", "key$": "region", "index$": 13 }, "status": { "a": true, "h": "Status", "n": "status", "r": true, "t": "`$STRING`", "key$": "status", "index$": 14 }, "usage": { "a": true, "h": "Usage", "n": "usage", "r": true, "t": "`$OBJECT`", "union": { "branches": 2, "count": 1, "depth": 1 }, "key$": "usage", "index$": 15 } }, "id": { "field": "id", "name": "id" }, "name": "session", "op": { "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /v1/sessions", "source": "openapi3", "version": 2 }, "cr": "required", "g": { "header": [{ "a": true, "explode": false, "k": "header", "n": "x_api_key", "or": "x-api-key", "r": false, "style": "simple", "t": "`$ANY`", "index$": 0 }], "query": [{ "a": true, "explode": true, "k": "query", "n": "cursor", "or": "cursor", "r": false, "style": "form", "t": "`$ANY`", "index$": 0 }, { "a": true, "explode": true, "k": "query", "n": "from", "or": "from", "r": false, "style": "form", "t": "`$ANY`", "index$": 1 }, { "a": true, "explode": true, "k": "query", "n": "status", "or": "status", "r": false, "style": "form", "t": "`$ANY`", "index$": 2 }, { "a": true, "explode": true, "k": "query", "n": "to", "or": "to", "r": false, "style": "form", "t": "`$ANY`", "index$": 3 }] }, "k": "http", "m": "GET", "o": "/v1/sessions", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "sessions" }], "t": { "page": { "cursor": "`body.next_cursor`", "more": "`body.has_more`" }, "req": "`reqdata`", "res": "`body.data`" }, "index$": 0 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /v1/sessions/{session_id}", "source": "openapi3", "version": 2 }, "cr": "required", "g": { "header": [{ "a": true, "explode": false, "k": "header", "n": "x_api_key", "or": "x-api-key", "r": false, "style": "simple", "t": "`$ANY`", "index$": 0 }], "params": [{ "a": true, "k": "param", "n": "id", "or": "session_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/v1/sessions/{session_id}", "q": { "exist": ["id"] }, "r": { "param": { "session_id": "id" } }, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "sessions" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "load" }, "remove": { "input": "data", "name": "remove", "points": [{ "a": true, "co": { "id": "DELETE /v1/sessions/{session_id}", "source": "openapi3", "version": 2 }, "cr": "required", "g": { "header": [{ "a": true, "explode": false, "k": "header", "n": "x_api_key", "or": "x-api-key", "r": false, "style": "simple", "t": "`$ANY`", "index$": 0 }], "params": [{ "a": true, "k": "param", "n": "id", "or": "session_id", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "DELETE", "o": "/v1/sessions/{session_id}", "q": { "exist": ["id"] }, "r": { "param": { "session_id": "id" } }, "s": [{ "lit": "v1" }, { "lit": "sessions" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "remove" } }, "relations": { "ancestors": [[{ "entity": "$.main.kit.entity.project", "kind": "field", "via": "project_id" }]] }, "key$": "session", "fact": { "desc": { "cell": "The record of one session, with its status, timings, close reason and usage: list them by time and status, read one, or delete one.", "code": "`The record of one session, with its status, timings, close reason and usage: list them by time and status, read one, or delete one.`", "codecell": "`The record of one session, with its status, timings, close reason and usage: list them by time and status, read one, or delete one.`", "flat": "The record of one session, with its status, timings, close reason and usage: list them by time and status, read one, or delete one.", "inline": "The record of one session, with its status, timings, close reason and usage: list them by time and status, read one, or delete one.", "label": "The record of one session, with its status, timings, close reason and usage: list them by time and status, read one, or delete one.", "link": "The%20record%20of%20one%20session,%20with%20its%20status,%20timings,%20close%20reason%20and%20usage:%20list%20them%20by%20time%20and%20status,%20read%20one,%20or%20delete%20one.", "raw": "The record of one session, with its status, timings, close reason and usage: list them by time and status, read one, or delete one.", "text": "The record of one session, with its status, timings, close reason and usage: list them by time and status, read one, or delete one.", "vendor": false } }, "name__orig": "session", "Name": "Session", "name_": "session", "name-": "session", "NAME": "SESSION", "index$": 6 }, { "active": true, "entity": "session", "key$": "BasicSessionFlow", "kind": "basic", "name": "BasicSessionFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": {}, "m": {}, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "session_ref01" } }], "index$": 0 }, { "a": true, "d": {}, "i": { "ref": "session_ref01", "srcdatavar": "session_ref01_data", "suffix": "_dt0" }, "m": { "id": "session01" }, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-session_ref01" } }], "index$": 1, "route": "GET /v1/sessions/{session_id}", "record": {} }] }, 'Session', { "GET /v1/sessions": { "protocol": "http", "parameters": [{ "in": "query", "name": "from", "required": false, "schema": { "anyOf": [{ "type": "integer" }, { "type": "null" }], "title": "From" }, "index$": 0 }, { "in": "query", "name": "to", "required": false, "schema": { "anyOf": [{ "type": "integer" }, { "type": "null" }], "title": "To" }, "index$": 1 }, { "in": "query", "name": "status", "required": false, "schema": { "anyOf": [{ "type": "string" }, { "type": "null" }], "title": "Status" }, "index$": 2 }, { "in": "query", "name": "cursor", "required": false, "schema": { "anyOf": [{ "type": "string" }, { "type": "null" }], "title": "Cursor" }, "index$": 3 }, { "description": "The same API key, in place of the Authorization header.", "in": "header", "name": "x-api-key", "required": false, "schema": { "anyOf": [{ "type": "string" }, { "type": "null" }], "description": "The same API key, in place of the Authorization header.", "title": "X-Api-Key" }, "index$": 4 }] }, "GET /v1/sessions/{session_id}": { "protocol": "http", "parameters": [{ "in": "path", "name": "session_id", "required": true, "schema": { "title": "Session Id", "type": "string" }, "index$": 0 }, { "description": "The same API key, in place of the Authorization header.", "in": "header", "name": "x-api-key", "required": false, "schema": { "anyOf": [{ "type": "string" }, { "type": "null" }], "description": "The same API key, in place of the Authorization header.", "title": "X-Api-Key" }, "index$": 1 }] }, "DELETE /v1/sessions/{session_id}": { "protocol": "http", "parameters": [{ "in": "path", "name": "session_id", "required": true, "schema": { "title": "Session Id", "type": "string" }, "index$": 0 }, { "description": "The same API key, in place of the Authorization header.", "in": "header", "name": "x-api-key", "required": false, "schema": { "anyOf": [{ "type": "string" }, { "type": "null" }], "description": "The same API key, in place of the Authorization header.", "title": "X-Api-Key" }, "index$": 1 }] } }, { strict: LIVE_STRICT, t });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        let session_ref01_data = Object.values(setup.data.existing.session)[0];
        // LIST
        const session_ref01_ent = client.Session();
        const session_ref01_match = {};
        const session_ref01_list = (await session_ref01_ent.list(session_ref01_match)).map((e) => e.data());
        // LOAD
        const session_ref01_match_dt0 = {};
        session_ref01_match_dt0.id = session_ref01_data.id;
        const session_ref01_data_dt0 = (await session_ref01_ent.load(session_ref01_match_dt0)).data();
        (0, node_assert_1.default)(session_ref01_data_dt0.id === session_ref01_data.id);
    });
    // <[SLOT:file]>
});
// main.kit.test.live.strict is true (the default is true): a live
// request that fails, or a live test missing an input it needs,
// fails the test.
// An account with no record for a test to read skips it either way.
const LIVE_STRICT = true;
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/session/SessionTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.DotwaveSDK.test(options, (0, index_1.atPath)(extra));
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['session01', 'session02', 'session03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'DOTWAVE_TEST_SESSION_ENTID': idmap,
        'DOTWAVE_TEST_LIVE': 'FALSE',
        'DOTWAVE_TEST_EXPLAIN': 'FALSE',
        'DOTWAVE_APIKEY': '',
    });
    idmap = env['DOTWAVE_TEST_SESSION_ENTID'];
    const live = 'TRUE' === env.DOTWAVE_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['DOTWAVE_TEST_SESSION_ENTID'];
        idmap = rawIds && rawIds.trim() ? JSON.parse(rawIds) : {};
        if (!idmap || Array.isArray(idmap) || typeof idmap !== 'object') {
            throw new Error('Live ENTID must be a JSON object');
        }
        client = new __1.DotwaveSDK((0, index_1.atPath)(merge([
            // FIRST, so the generated fields below win: sdk-test-control.json's
            // test.client.options adds to the live client, it does not redirect it.
            (0, utility_1.liveClientOptions)(),
            {
                apikey: env.DOTWAVE_APIKEY,
            },
            // 'extra || {}', not a bare 'extra': struct.merge returns UNDEFINED when the
            // last entry is undefined, and basicSetup is normally called with no
            // argument at all - so a bare 'extra' silently discarded the apikey
            // and server values above and handed the SDK undefined. Harmless
            // while there was nothing in that object; not harmless now.
            extra || {},
            { system: { fetch: transport.fetch } }
        ])));
    }
    const setup = {
        idmap,
        env,
        options,
        client,
        struct,
        data: entityData,
        explain: 'TRUE' === env.DOTWAVE_TEST_EXPLAIN,
        live,
        transport,
        now: Date.now(),
    };
    return setup;
}
//# sourceMappingURL=SessionEntity.test.js.map