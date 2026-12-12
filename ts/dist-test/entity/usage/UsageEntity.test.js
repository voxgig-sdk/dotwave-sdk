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
(0, node_test_1.describe)('UsageEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when DOTWAVE_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('DOTWAVE_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.DotwaveSDK.test();
        const ent = testsdk.Usage();
        (0, node_assert_1.default)(null != ent);
    });
    class FailHook extends __1.BaseFeature {
        name = 'failhook';
        version = '0.0.1';
        active = true;
        unexpected = 0;
        init() { }
        PreSpec() { throw new Error('usage hook failed'); }
        PreUnexpected() { this.unexpected++; }
    }
    (0, node_test_1.test)('stream-error', async () => {
        const offline = { net: { offline: true } };
        await node_assert_1.default.rejects(async () => {
            for await (const _item of __1.DotwaveSDK.test(offline).Usage().stream('list')) { }
        }, /offline/);
        for await (const _item of __1.DotwaveSDK.test(offline).Usage()
            .stream('list', undefined, { ctrl: { throw: false } })) { }
        if (null != __1.config.feature?.rbac) {
            const denied = __1.DotwaveSDK.test(undefined, (0, index_1.atPath)({ feature: { rbac: { active: true, deny: true } } }));
            await node_assert_1.default.rejects(async () => {
                for await (const _item of denied.Usage().stream('list')) { }
            }, (err) => 'rbac_denied' === err.code);
        }
    });
    (0, node_test_1.test)('stream-ctrl', async () => {
        const explain = {};
        const ctrl = { explain };
        for await (const _item of __1.DotwaveSDK.test().Usage().stream('list', undefined, { ctrl })) { }
        node_assert_1.default.deepStrictEqual(Object.keys(ctrl), ['explain']);
        (0, node_assert_1.default)(explain === ctrl.explain && 0 < Object.keys(explain).length);
    });
    (0, node_test_1.test)('unexpected', async () => {
        const hook = new FailHook();
        const client = (0, index_1.extendedClient)({ feature: { test: { active: true } }, extend: [hook] });
        await node_assert_1.default.rejects(client.Usage().list(), /hook failed/);
        (0, node_assert_1.default)(0 < hook.unexpected);
        const fired = hook.unexpected;
        node_assert_1.default.strictEqual(await client.Usage().list(undefined, { throw: false }), undefined);
        (0, node_assert_1.default)(fired < hook.unexpected);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.DotwaveSDK.test(undefined, (0, index_1.atPath)({ feature: { validate: { active: true } } }));
        await node_assert_1.default.rejects(client.Usage().list({ "group_by": 1 }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.DOTWAVE_TEST_LIVE;
        for (const op of ['list']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'usage.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "cost_usd": { "a": true, "h": "Cost Usd", "n": "cost_usd", "r": true, "t": "`$NUMBER`", "key$": "cost_usd", "index$": 0 }, "key": { "a": true, "h": "Key", "n": "key", "r": true, "t": "`$STRING`", "key$": "key", "index$": 1 }, "usage": { "a": true, "h": "Usage", "n": "usage", "r": true, "t": "`$OBJECT`", "key$": "usage", "index$": 2 } }, "name": "usage", "op": { "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /v1/usage", "source": "openapi3", "version": 2 }, "cr": "required", "g": { "header": [{ "a": true, "explode": false, "k": "header", "n": "x_api_key", "or": "x-api-key", "r": false, "style": "simple", "t": "`$ANY`", "index$": 0 }], "query": [{ "a": true, "explode": true, "k": "query", "n": "from", "or": "from", "r": false, "style": "form", "t": "`$ANY`", "index$": 0 }, { "a": true, "ex": "day", "explode": true, "k": "query", "n": "group_by", "or": "group_by", "r": false, "style": "form", "t": "`$STRING`", "index$": 1 }, { "a": true, "explode": true, "k": "query", "n": "to", "or": "to", "r": false, "style": "form", "t": "`$ANY`", "index$": 2 }] }, "k": "http", "m": "GET", "o": "/v1/usage", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "usage" }], "t": { "req": "`reqdata`", "res": "`body.data`" }, "index$": 0 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /v1/usage/export", "source": "openapi3", "version": 2 }, "cr": "required", "g": { "header": [{ "a": true, "explode": false, "k": "header", "n": "x_api_key", "or": "x-api-key", "r": false, "style": "simple", "t": "`$ANY`", "index$": 0 }], "query": [{ "a": true, "explode": true, "k": "query", "n": "from", "or": "from", "r": false, "style": "form", "t": "`$ANY`", "index$": 0 }, { "a": true, "explode": true, "k": "query", "n": "to", "or": "to", "r": false, "style": "form", "t": "`$ANY`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/v1/usage/export", "q": { "$action": "export" }, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "usage" }, { "lit": "export" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "GET /v1/usage/llm", "source": "openapi3", "version": 2 }, "cr": "required", "g": { "header": [{ "a": true, "explode": false, "k": "header", "n": "x_api_key", "or": "x-api-key", "r": false, "style": "simple", "t": "`$ANY`", "index$": 0 }], "query": [{ "a": true, "explode": true, "k": "query", "n": "since", "or": "since", "r": false, "style": "form", "t": "`$ANY`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/v1/usage/llm", "q": { "$action": "llm" }, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "usage" }, { "lit": "llm" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }], "key$": "load" } }, "relations": { "ancestors": [] }, "key$": "usage", "fact": { "desc": { "cell": "The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.", "code": "`The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.`", "codecell": "`The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.`", "flat": "The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.", "inline": "The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.", "label": "The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.", "link": "The%20project's%20usage%20totals%20and%20cost,%20grouped%20by%20day%20or%20by%20model:%20list%20them,%20or%20take%20the%20raw%20export%20and%20the%20LLM%20usage%20through%20the%20export%20and%20llm%20actions.", "raw": "The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.", "text": "The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.", "vendor": false } }, "name__orig": "usage", "Name": "Usage", "name_": "usage", "name-": "usage", "NAME": "USAGE", "index$": 6 }, { "active": true, "entity": "usage", "key$": "BasicUsageFlow", "kind": "basic", "name": "BasicUsageFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": {}, "m": {}, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "usage_ref01" } }], "index$": 0 }, { "a": false, "d": {}, "i": { "ref": "usage_ref01", "srcdatavar": "usage_ref01_data", "suffix": "_dt0" }, "m": {}, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-usage_ref01" } }], "unreachable": true }] }, 'Usage', { "GET /v1/usage": { "protocol": "http", "parameters": [{ "in": "query", "name": "group_by", "required": false, "schema": { "default": "day", "enum": ["day", "model"], "title": "Group By", "type": "string" }, "index$": 0 }, { "in": "query", "name": "from", "required": false, "schema": { "anyOf": [{ "type": "integer" }, { "type": "null" }], "title": "From" }, "index$": 1 }, { "in": "query", "name": "to", "required": false, "schema": { "anyOf": [{ "type": "integer" }, { "type": "null" }], "title": "To" }, "index$": 2 }, { "description": "The same API key, in place of the Authorization header.", "in": "header", "name": "x-api-key", "required": false, "schema": { "anyOf": [{ "type": "string" }, { "type": "null" }], "description": "The same API key, in place of the Authorization header.", "title": "X-Api-Key" }, "index$": 3 }] }, "GET /v1/usage/export": { "protocol": "http", "parameters": [{ "in": "query", "name": "from", "required": false, "schema": { "anyOf": [{ "type": "integer" }, { "type": "null" }], "title": "From" }, "index$": 0 }, { "in": "query", "name": "to", "required": false, "schema": { "anyOf": [{ "type": "integer" }, { "type": "null" }], "title": "To" }, "index$": 1 }, { "description": "The same API key, in place of the Authorization header.", "in": "header", "name": "x-api-key", "required": false, "schema": { "anyOf": [{ "type": "string" }, { "type": "null" }], "description": "The same API key, in place of the Authorization header.", "title": "X-Api-Key" }, "index$": 2 }] }, "GET /v1/usage/llm": { "protocol": "http", "parameters": [{ "in": "query", "name": "since", "required": false, "schema": { "anyOf": [{ "minimum": 0, "type": "number" }, { "type": "null" }], "title": "Since" }, "index$": 0 }, { "description": "The same API key, in place of the Authorization header.", "in": "header", "name": "x-api-key", "required": false, "schema": { "anyOf": [{ "type": "string" }, { "type": "null" }], "description": "The same API key, in place of the Authorization header.", "title": "X-Api-Key" }, "index$": 1 }] } }, { strict: LIVE_STRICT, t });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        let usage_ref01_data = Object.values(setup.data.existing.usage)[0];
        // LIST
        const usage_ref01_ent = client.Usage();
        const usage_ref01_match = {};
        const usage_ref01_list = (await usage_ref01_ent.list(usage_ref01_match)).map((e) => e.data());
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
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/usage/UsageTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.DotwaveSDK.test(options, (0, index_1.atPath)(extra));
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['usage01', 'usage02', 'usage03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'DOTWAVE_TEST_USAGE_ENTID': idmap,
        'DOTWAVE_TEST_LIVE': 'FALSE',
        'DOTWAVE_TEST_EXPLAIN': 'FALSE',
        'DOTWAVE_APIKEY': '',
    });
    idmap = env['DOTWAVE_TEST_USAGE_ENTID'];
    const live = 'TRUE' === env.DOTWAVE_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['DOTWAVE_TEST_USAGE_ENTID'];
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
//# sourceMappingURL=UsageEntity.test.js.map