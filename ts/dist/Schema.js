"use strict";
// Dotwave TypeScript SDK: generated schemas. Do not edit.
//
// Generated from the model: `main.kit.optspec` and each feature's
// `config.options` for OPTSPEC; the option records for OPTION; entity
// `fields{}.type` for ENTITYSPEC.
Object.defineProperty(exports, "__esModule", { value: true });
exports.OPTION = exports.ENTITYSPEC = exports.OPTSPEC = void 0;
const OPTSPEC = {
    "allow": {
        "method": "GET,PUT,POST,PATCH,DELETE,OPTIONS",
        "op": "create,update,patch,load,list,remove,command,direct,graphql"
    },
    "apikey": "",
    "auth": {
        "basic": false,
        "in": "",
        "name": "",
        "prefix": "",
        "scheme": ""
    },
    "base": "http://localhost:8000",
    "clean": {
        "active": true,
        "hint": "0",
        "keys": "key,secret,token,refresh,password,passwd,authorization,cookie,credential,signature",
        "mask": "[redacted]",
        "min": "4",
        "values": ""
    },
    "entity": {
        "`$CHILD`": {
            "`$OPEN`": true,
            "active": false,
            "alias": {}
        }
    },
    "extend": "`$ANY`",
    "headers": {
        "`$CHILD`": "`$STRING`"
    },
    "maxBuffer": [
        "`$NOF`",
        {
            "min": 1
        },
        "`$NUMBER`",
        "`$NIL`"
    ],
    "params": {
        "`$CHILD`": [
            "`$NOF`",
            {
                "min": 1
            },
            "`$STRING`",
            "`$NUMBER`"
        ]
    },
    "prefix": "",
    "secret": "",
    "server": [
        "`$NOF`",
        {
            "min": 1
        },
        "`$STRING`",
        {
            "`$CHILD`": ""
        },
        "`$NIL`"
    ],
    "suffix": "",
    "system": {
        "fetch": "`$ANY`",
        "nonce": [
            "`$NOF`",
            {
                "min": 1
            },
            "`$STRING`",
            "`$NIL`"
        ],
        "now": [
            "`$NOF`",
            {
                "min": 1
            },
            "`$NUMBER`",
            "`$NIL`"
        ]
    },
    "test": {
        "active": false,
        "entity": {
            "`$OPEN`": true
        }
    },
    "tls": {
        "ca": "",
        "fingerprint": ""
    },
    "utility": {},
    "feature": {
        "`$CHILD`": {
            "`$OPEN`": true,
            "active": [
                "`$NOF`",
                {
                    "min": 1
                },
                "`$BOOLEAN`",
                "`$NIL`"
            ]
        },
        "debug": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "max": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "redact": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$LIST`",
                    "`$NIL`"
                ],
                "trace": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "now": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ],
                "onEntry": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ],
        "idempotency": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "header": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "methods": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$LIST`",
                    "`$NIL`"
                ],
                "ops": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$LIST`",
                    "`$NIL`"
                ],
                "keygen": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ],
        "metrics": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "now": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ],
                "sink": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ],
        "paging": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "afterVar": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "cursorParam": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "firstVar": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "limitParam": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "next": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "pageParam": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "startPage": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "limit": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "ops": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$LIST`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ],
        "ratelimit": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "rate": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "burst": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "now": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ],
                "sleep": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ],
        "retry": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "factor": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "maxDelay": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "minDelay": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "retries": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "statuses": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$LIST`",
                    "`$NIL`"
                ],
                "jitter": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "sleep": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ],
        "secrets": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "cache": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "exchange": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    {
                        "`$OPEN`": true,
                        "url": [
                            "`$NOF`",
                            {
                                "min": 1
                            },
                            [
                                "`$EXACT`",
                                ""
                            ],
                            [
                                "`$LIKE`",
                                "^[Hh][Tt][Tt][Pp][Ss]?://[^/?#]"
                            ],
                            "`$NIL`"
                        ]
                    },
                    "`$NIL`"
                ],
                "name": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$STRING`",
                    [
                        "`$EXACT`",
                        ""
                    ],
                    "`$NIL`"
                ],
                "providers": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$LIST`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ],
        "test": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "binary": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$MAP`",
                    "`$NIL`"
                ],
                "entity": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$MAP`",
                    "`$NIL`"
                ],
                "net": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$MAP`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ],
        "timeout": [
            "`$NOF`",
            {
                "min": 1
            },
            {
                "active": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$BOOLEAN`",
                    "`$NIL`"
                ],
                "ms": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$NUMBER`",
                    "`$NIL`"
                ],
                "clearTimer": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ],
                "now": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ],
                "setTimer": [
                    "`$NOF`",
                    {
                        "min": 1
                    },
                    "`$FUNCTION`",
                    "`$NIL`"
                ]
            },
            "`$NIL`"
        ]
    }
};
exports.OPTSPEC = OPTSPEC;
const ENTITYSPEC = {};
exports.ENTITYSPEC = ENTITYSPEC;
// Each option by id: its slot in the table make-options builds, the path a
// caller sets it at, the earlier paths a caller is refused at, and its flags.
const OPTION = {
    "allow.method": { "slot": 0, "path": "allow.method", "was": [], "active": true, "required": false, "secret": false },
    "allow.op": { "slot": 1, "path": "allow.op", "was": [], "active": true, "required": false, "secret": false },
    "apikey": { "slot": 2, "path": "apikey", "was": [], "active": true, "required": false, "secret": true },
    "auth": { "slot": 3, "path": "auth", "was": [], "active": true, "required": false, "secret": false },
    "auth.active": { "slot": 4, "path": "auth.active", "was": [], "active": false, "required": false, "secret": false, "default": true },
    "auth.basic": { "slot": 5, "path": "auth.basic", "was": [], "active": true, "required": false, "secret": false },
    "auth.in": { "slot": 6, "path": "auth.in", "was": [], "active": true, "required": false, "secret": false },
    "auth.name": { "slot": 7, "path": "auth.name", "was": [], "active": true, "required": false, "secret": false },
    "auth.prefix": { "slot": 8, "path": "auth.prefix", "was": [], "active": true, "required": false, "secret": false },
    "auth.scheme": { "slot": 9, "path": "auth.scheme", "was": [], "active": true, "required": false, "secret": false },
    "base": { "slot": 10, "path": "base", "was": [], "active": true, "required": false, "secret": false },
    "clean.active": { "slot": 11, "path": "clean.active", "was": [], "active": true, "required": false, "secret": false },
    "clean.hint": { "slot": 12, "path": "clean.hint", "was": [], "active": true, "required": false, "secret": false },
    "clean.keys": { "slot": 13, "path": "clean.keys", "was": [], "active": true, "required": false, "secret": false },
    "clean.mask": { "slot": 14, "path": "clean.mask", "was": [], "active": true, "required": false, "secret": false },
    "clean.min": { "slot": 15, "path": "clean.min", "was": [], "active": true, "required": false, "secret": false },
    "clean.values": { "slot": 16, "path": "clean.values", "was": [], "active": true, "required": false, "secret": false },
    "client.id": { "slot": 17, "path": "feature.secrets.exchange.clientid", "was": [], "active": false, "required": false, "secret": false, "default": "" },
    "client.scope": { "slot": 18, "path": "feature.secrets.exchange.scope", "was": [], "active": false, "required": false, "secret": false, "default": "" },
    "client.secret": { "slot": 19, "path": "feature.secrets.exchange.clientsecret", "was": [], "active": false, "required": false, "secret": true, "default": "" },
    "entity": { "slot": 20, "path": "entity", "was": [], "active": true, "required": false, "secret": false },
    "extend": { "slot": 21, "path": "extend", "was": [], "active": true, "required": false, "secret": false },
    "feature": { "slot": 22, "path": "feature", "was": [], "active": true, "required": false, "secret": false },
    "feature.debug.active": { "slot": 23, "path": "feature.debug.active", "was": [], "active": true, "required": false, "secret": false, "feature": "debug", "key": "active" },
    "feature.debug.max": { "slot": 24, "path": "feature.debug.max", "was": [], "active": true, "required": false, "secret": false, "feature": "debug", "key": "max" },
    "feature.debug.now": { "slot": 25, "path": "feature.debug.now", "was": [], "active": true, "required": false, "secret": false, "feature": "debug", "key": "now" },
    "feature.debug.redact": { "slot": 26, "path": "feature.debug.redact", "was": [], "active": true, "required": false, "secret": false, "feature": "debug", "key": "redact" },
    "feature.debug.sink": { "slot": 27, "path": "feature.debug.onEntry", "was": [], "active": true, "required": false, "secret": false, "feature": "debug", "key": "onEntry" },
    "feature.debug.trace": { "slot": 28, "path": "feature.debug.trace", "was": [], "active": true, "required": false, "secret": false, "feature": "debug", "key": "trace" },
    "feature.idempotency.active": { "slot": 29, "path": "feature.idempotency.active", "was": [], "active": true, "required": false, "secret": false, "feature": "idempotency", "key": "active" },
    "feature.idempotency.header": { "slot": 30, "path": "feature.idempotency.header", "was": [], "active": true, "required": false, "secret": false, "feature": "idempotency", "key": "header" },
    "feature.idempotency.keygen": { "slot": 31, "path": "feature.idempotency.keygen", "was": [], "active": true, "required": false, "secret": false, "feature": "idempotency", "key": "keygen" },
    "feature.idempotency.methods": { "slot": 32, "path": "feature.idempotency.methods", "was": [], "active": true, "required": false, "secret": false, "feature": "idempotency", "key": "methods" },
    "feature.idempotency.ops": { "slot": 33, "path": "feature.idempotency.ops", "was": [], "active": true, "required": false, "secret": false, "feature": "idempotency", "key": "ops" },
    "feature.metrics.active": { "slot": 34, "path": "feature.metrics.active", "was": [], "active": true, "required": false, "secret": false, "feature": "metrics", "key": "active" },
    "feature.metrics.now": { "slot": 35, "path": "feature.metrics.now", "was": [], "active": true, "required": false, "secret": false, "feature": "metrics", "key": "now" },
    "feature.metrics.sink": { "slot": 36, "path": "feature.metrics.sink", "was": [], "active": true, "required": false, "secret": false, "feature": "metrics", "key": "sink" },
    "feature.paging.active": { "slot": 37, "path": "feature.paging.active", "was": [], "active": true, "required": false, "secret": false, "feature": "paging", "key": "active" },
    "feature.paging.limit": { "slot": 38, "path": "feature.paging.limit", "was": [], "active": true, "required": false, "secret": false, "feature": "paging", "key": "limit" },
    "feature.paging.next": { "slot": 39, "path": "feature.paging.next", "was": [], "active": true, "required": false, "secret": false, "feature": "paging", "key": "next" },
    "feature.paging.ops": { "slot": 40, "path": "feature.paging.ops", "was": [], "active": true, "required": false, "secret": false, "feature": "paging", "key": "ops" },
    "feature.paging.param.cursor": { "slot": 41, "path": "feature.paging.cursorParam", "was": [], "active": true, "required": false, "secret": false, "feature": "paging", "key": "cursorParam" },
    "feature.paging.param.limit": { "slot": 42, "path": "feature.paging.limitParam", "was": [], "active": true, "required": false, "secret": false, "feature": "paging", "key": "limitParam" },
    "feature.paging.param.page": { "slot": 43, "path": "feature.paging.pageParam", "was": [], "active": true, "required": false, "secret": false, "feature": "paging", "key": "pageParam" },
    "feature.paging.start": { "slot": 44, "path": "feature.paging.startPage", "was": [], "active": true, "required": false, "secret": false, "feature": "paging", "key": "startPage" },
    "feature.paging.variable.after": { "slot": 45, "path": "feature.paging.afterVar", "was": [], "active": true, "required": false, "secret": false, "feature": "paging", "key": "afterVar" },
    "feature.paging.variable.first": { "slot": 46, "path": "feature.paging.firstVar", "was": [], "active": true, "required": false, "secret": false, "feature": "paging", "key": "firstVar" },
    "feature.ratelimit.active": { "slot": 47, "path": "feature.ratelimit.active", "was": [], "active": true, "required": false, "secret": false, "feature": "ratelimit", "key": "active" },
    "feature.ratelimit.burst": { "slot": 48, "path": "feature.ratelimit.burst", "was": [], "active": true, "required": false, "secret": false, "feature": "ratelimit", "key": "burst" },
    "feature.ratelimit.now": { "slot": 49, "path": "feature.ratelimit.now", "was": [], "active": true, "required": false, "secret": false, "feature": "ratelimit", "key": "now" },
    "feature.ratelimit.rate": { "slot": 50, "path": "feature.ratelimit.rate", "was": [], "active": true, "required": false, "secret": false, "feature": "ratelimit", "key": "rate" },
    "feature.ratelimit.sleep": { "slot": 51, "path": "feature.ratelimit.sleep", "was": [], "active": true, "required": false, "secret": false, "feature": "ratelimit", "key": "sleep" },
    "feature.retry.active": { "slot": 52, "path": "feature.retry.active", "was": [], "active": true, "required": false, "secret": false, "feature": "retry", "key": "active" },
    "feature.retry.count": { "slot": 53, "path": "feature.retry.retries", "was": [], "active": true, "required": false, "secret": false, "feature": "retry", "key": "retries" },
    "feature.retry.delay.max": { "slot": 54, "path": "feature.retry.maxDelay", "was": [], "active": true, "required": false, "secret": false, "feature": "retry", "key": "maxDelay" },
    "feature.retry.delay.min": { "slot": 55, "path": "feature.retry.minDelay", "was": [], "active": true, "required": false, "secret": false, "feature": "retry", "key": "minDelay" },
    "feature.retry.factor": { "slot": 56, "path": "feature.retry.factor", "was": [], "active": true, "required": false, "secret": false, "feature": "retry", "key": "factor" },
    "feature.retry.jitter": { "slot": 57, "path": "feature.retry.jitter", "was": [], "active": true, "required": false, "secret": false, "feature": "retry", "key": "jitter" },
    "feature.retry.sleep": { "slot": 58, "path": "feature.retry.sleep", "was": [], "active": true, "required": false, "secret": false, "feature": "retry", "key": "sleep" },
    "feature.retry.statuses": { "slot": 59, "path": "feature.retry.statuses", "was": [], "active": true, "required": false, "secret": false, "feature": "retry", "key": "statuses" },
    "feature.secrets.active": { "slot": 60, "path": "feature.secrets.active", "was": [], "active": true, "required": false, "secret": false, "feature": "secrets", "key": "active" },
    "feature.secrets.cache": { "slot": 61, "path": "feature.secrets.cache", "was": [], "active": true, "required": false, "secret": false, "feature": "secrets", "key": "cache" },
    "feature.secrets.exchange": { "slot": 62, "path": "feature.secrets.exchange", "was": [], "active": true, "required": false, "secret": false, "feature": "secrets", "key": "exchange" },
    "feature.secrets.name": { "slot": 63, "path": "feature.secrets.name", "was": [], "active": true, "required": false, "secret": false, "feature": "secrets", "key": "name" },
    "feature.secrets.providers": { "slot": 64, "path": "feature.secrets.providers", "was": [], "active": true, "required": false, "secret": false, "feature": "secrets", "key": "providers" },
    "feature.test.active": { "slot": 65, "path": "feature.test.active", "was": [], "active": true, "required": false, "secret": false, "feature": "test", "key": "active" },
    "feature.test.binary": { "slot": 66, "path": "feature.test.binary", "was": [], "active": true, "required": false, "secret": false, "feature": "test", "key": "binary" },
    "feature.test.entity": { "slot": 67, "path": "feature.test.entity", "was": [], "active": true, "required": false, "secret": false, "feature": "test", "key": "entity" },
    "feature.test.net": { "slot": 68, "path": "feature.test.net", "was": [], "active": true, "required": false, "secret": false, "feature": "test", "key": "net" },
    "feature.timeout.active": { "slot": 69, "path": "feature.timeout.active", "was": [], "active": true, "required": false, "secret": false, "feature": "timeout", "key": "active" },
    "feature.timeout.ms": { "slot": 70, "path": "feature.timeout.ms", "was": [], "active": true, "required": false, "secret": false, "feature": "timeout", "key": "ms" },
    "feature.timeout.now": { "slot": 71, "path": "feature.timeout.now", "was": [], "active": true, "required": false, "secret": false, "feature": "timeout", "key": "now" },
    "feature.timeout.timer.clear": { "slot": 72, "path": "feature.timeout.clearTimer", "was": [], "active": true, "required": false, "secret": false, "feature": "timeout", "key": "clearTimer" },
    "feature.timeout.timer.set": { "slot": 73, "path": "feature.timeout.setTimer", "was": [], "active": true, "required": false, "secret": false, "feature": "timeout", "key": "setTimer" },
    "headers": { "slot": 74, "path": "headers", "was": [], "active": true, "required": false, "secret": false },
    "key.id": { "slot": 75, "path": "apikey", "was": [], "active": false, "required": false, "secret": false, "default": "" },
    "key.secret": { "slot": 76, "path": "secret", "was": [], "active": false, "required": false, "secret": true, "default": "" },
    "limit.buffer": { "slot": 77, "path": "maxBuffer", "was": [], "active": true, "required": false, "secret": false },
    "params": { "slot": 78, "path": "params", "was": [], "active": true, "required": false, "secret": false },
    "password": { "slot": 79, "path": "secret", "was": [], "active": true, "required": false, "secret": true },
    "path.prefix": { "slot": 80, "path": "prefix", "was": [], "active": true, "required": false, "secret": false },
    "path.suffix": { "slot": 81, "path": "suffix", "was": [], "active": true, "required": false, "secret": false },
    "refresh": { "slot": 82, "path": "feature.secrets.exchange.refresh", "was": [], "active": false, "required": false, "secret": true, "default": "" },
    "server.name": { "slot": 83, "path": "server", "was": [], "active": true, "required": false, "secret": false },
    "server.variable": { "slot": 84, "path": "server", "was": [], "active": false, "required": false, "secret": false },
    "system.fetch": { "slot": 85, "path": "system.fetch", "was": [], "active": true, "required": false, "secret": false },
    "system.nonce": { "slot": 86, "path": "system.nonce", "was": [], "active": true, "required": false, "secret": false },
    "system.now": { "slot": 87, "path": "system.now", "was": [], "active": true, "required": false, "secret": false },
    "test.active": { "slot": 88, "path": "test.active", "was": [], "active": true, "required": false, "secret": false },
    "test.entity": { "slot": 89, "path": "test.entity", "was": [], "active": true, "required": false, "secret": false },
    "tls.ca": { "slot": 90, "path": "tls.ca", "was": [], "active": true, "required": false, "secret": false },
    "tls.fingerprint": { "slot": 91, "path": "tls.fingerprint", "was": [], "active": true, "required": false, "secret": false },
    "token": { "slot": 92, "path": "apikey", "was": [], "active": false, "required": false, "secret": true, "default": "" },
    "username": { "slot": 93, "path": "apikey", "was": [], "active": false, "required": false, "secret": true, "default": "" },
    "utility": { "slot": 94, "path": "utility", "was": [], "active": true, "required": false, "secret": false },
};
exports.OPTION = OPTION;
//# sourceMappingURL=Schema.js.map