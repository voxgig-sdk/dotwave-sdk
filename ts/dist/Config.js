"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FEATURE_PLUGINS = exports.config = void 0;
const DebugFeature_1 = require("./feature/debug/DebugFeature");
const IdempotencyFeature_1 = require("./feature/idempotency/IdempotencyFeature");
const MetricsFeature_1 = require("./feature/metrics/MetricsFeature");
const PagingFeature_1 = require("./feature/paging/PagingFeature");
const RatelimitFeature_1 = require("./feature/ratelimit/RatelimitFeature");
const RetryFeature_1 = require("./feature/retry/RetryFeature");
const SecretsFeature_1 = require("./feature/secrets/SecretsFeature");
const TestFeature_1 = require("./feature/test/TestFeature");
const TimeoutFeature_1 = require("./feature/timeout/TimeoutFeature");
const FEATURE_CLASS = {
    debug: DebugFeature_1.DebugFeature,
    idempotency: IdempotencyFeature_1.IdempotencyFeature,
    metrics: MetricsFeature_1.MetricsFeature,
    paging: PagingFeature_1.PagingFeature,
    ratelimit: RatelimitFeature_1.RatelimitFeature,
    retry: RetryFeature_1.RetryFeature,
    secrets: SecretsFeature_1.SecretsFeature,
    test: TestFeature_1.TestFeature,
    timeout: TimeoutFeature_1.TimeoutFeature,
};
const FEATURE_PLUGINS = {};
exports.FEATURE_PLUGINS = FEATURE_PLUGINS;
class Config {
    makeFeature(fn) {
        const fc = FEATURE_CLASS[fn];
        const fi = new fc();
        return fi;
    }
    // False for a feature added at runtime via options.extend (station's
    // adopt path) - the constructor uses this to skip makeFeature for names
    // no generated class backs.
    hasFeature(fn) {
        return null != FEATURE_CLASS[fn];
    }
    main = {
        name: 'Dotwave',
        slug: "dotwave",
        version: "0.0.1",
        target: "ts",
    };
    feature = {
        debug: {
            "options": {
                "active": false,
                "max": 100,
                "redact": [
                    "authorization",
                    "cookie",
                    "set-cookie",
                    "api-key",
                    "apikey",
                    "x-api-key",
                    "idempotency-key"
                ],
                "trace": false
            },
            "optspec": {
                "now": "`$FUNCTION`",
                "onEntry": "`$FUNCTION`"
            },
            "strict": true,
            "transport": "none"
        },
        idempotency: {
            "options": {
                "active": false,
                "header": "Idempotency-Key",
                "methods": [
                    "POST",
                    "PUT",
                    "PATCH",
                    "DELETE"
                ],
                "ops": [
                    "create",
                    "update",
                    "remove"
                ]
            },
            "optspec": {
                "keygen": "`$FUNCTION`"
            },
            "strict": true,
            "transport": "none"
        },
        metrics: {
            "options": {
                "active": false
            },
            "optspec": {
                "now": "`$FUNCTION`",
                "sink": "`$FUNCTION`"
            },
            "strict": true,
            "transport": "none"
        },
        paging: {
            "options": {
                "active": false,
                "afterVar": "after",
                "cursorParam": "cursor",
                "firstVar": "first",
                "limitParam": "limit",
                "next": "auto",
                "pageParam": "page",
                "startPage": 1
            },
            "optspec": {
                "limit": "`$NUMBER`",
                "ops": "`$LIST`"
            },
            "strict": true,
            "transport": "none"
        },
        ratelimit: {
            "options": {
                "active": false,
                "rate": 5
            },
            "optspec": {
                "burst": "`$NUMBER`",
                "now": "`$FUNCTION`",
                "sleep": "`$FUNCTION`"
            },
            "strict": true,
            "transport": "wrap"
        },
        retry: {
            "options": {
                "active": false,
                "factor": 2,
                "maxDelay": 2000,
                "minDelay": 50,
                "retries": 2,
                "statuses": [
                    408,
                    425,
                    429,
                    500,
                    502,
                    503,
                    504
                ]
            },
            "optspec": {
                "jitter": "`$BOOLEAN`",
                "sleep": "`$FUNCTION`"
            },
            "strict": true,
            "transport": "wrap"
        },
        secrets: {
            "options": {
                "active": false,
                "cache": true,
                "exchange": {
                    "active": false,
                    "clientid": "",
                    "clientsecret": "",
                    "grant": "refresh_token",
                    "method": "POST",
                    "path": "auth/token",
                    "redirect": "refuse",
                    "refresh": "",
                    "request": "refresh_token",
                    "response": "access_token",
                    "retries": 1,
                    "scope": "",
                    "statuses": [
                        401
                    ],
                    "url": ""
                },
                "name": "apikey",
                "providers": []
            },
            "optspec": {
                "exchange": {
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
                }
            },
            "strict": true,
            "transport": "wrap"
        },
        test: {
            "options": {
                "active": false
            },
            "optspec": {
                "binary": "`$MAP`",
                "entity": "`$MAP`",
                "net": "`$MAP`"
            },
            "strict": true,
            "transport": "base"
        },
        timeout: {
            "options": {
                "active": false,
                "ms": 30000
            },
            "optspec": {
                "clearTimer": "`$FUNCTION`",
                "now": "`$FUNCTION`",
                "setTimer": "`$FUNCTION`"
            },
            "strict": true,
            "transport": "wrap"
        },
    };
    options = {
        base: "https://api.dotwave.ai",
        auth: {
            prefix: '',
            name: 'x-api-key',
        },
        headers: {
            "content-type": "application/json"
        },
        entity: {
            client_secret: {},
            completion: {},
            model: {},
            normalized_meter_event: {},
            openapi: {},
            project: {},
            session: {},
            usage: {},
        }
    };
    entity = {
        "client_secret": {
            "fields": [
                {
                    "name": "expires_after",
                    "title": "Expires After",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "expires_at",
                    "title": "Expires At",
                    "type": "`$INTEGER`",
                    "req": true
                },
                {
                    "name": "metadata",
                    "title": "Metadata",
                    "type": "`$OBJECT`"
                },
                {
                    "name": "session",
                    "title": "Session",
                    "type": "`$OBJECT`",
                    "req": true,
                    "op": {
                        "create": {
                            "type": "`$OBJECT`"
                        }
                    }
                },
                {
                    "name": "value",
                    "title": "Value",
                    "type": "`$STRING`",
                    "req": true
                }
            ],
            "name": "client_secret",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/live/client_secrets",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "live"
                                },
                                {
                                    "lit": "client_secrets"
                                }
                            ],
                            "parts": [
                                "v1",
                                "live",
                                "client_secrets"
                            ],
                            "rename": {},
                            "transform": {
                                "req": {
                                    "expires_after": "`reqdata.expires_after`",
                                    "metadata": "`reqdata.metadata`",
                                    "session": "`reqdata.session`"
                                },
                                "res": "`body`"
                            },
                            "args": {
                                "header": [
                                    {
                                        "name": "x_api_key",
                                        "orig": "x-api-key",
                                        "type": "`$ANY`",
                                        "kind": "header"
                                    }
                                ]
                            },
                            "select": {},
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        },
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/realtime/client_secrets",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "realtime"
                                },
                                {
                                    "lit": "client_secrets"
                                }
                            ],
                            "parts": [
                                "v1",
                                "realtime",
                                "client_secrets"
                            ],
                            "rename": {},
                            "transform": {
                                "req": {
                                    "expires_after": "`reqdata.expires_after`",
                                    "metadata": "`reqdata.metadata`",
                                    "session": "`reqdata.session`"
                                },
                                "res": "`body`"
                            },
                            "args": {
                                "header": [
                                    {
                                        "name": "x_api_key",
                                        "orig": "x-api-key",
                                        "type": "`$ANY`",
                                        "kind": "header"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "realtime"
                            },
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "completion": {
            "fields": [
                {
                    "name": "max_tokens",
                    "title": "Max Tokens",
                    "type": "`$INTEGER`"
                },
                {
                    "name": "messages",
                    "title": "Messages",
                    "type": "`$ARRAY`",
                    "req": true
                },
                {
                    "name": "model",
                    "title": "Model",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "stream",
                    "title": "Stream",
                    "type": "`$BOOLEAN`",
                    "req": true
                },
                {
                    "name": "stream_options",
                    "title": "Stream Options",
                    "type": "`$ANY`"
                },
                {
                    "name": "tool_choice",
                    "title": "Tool Choice",
                    "type": "`$ANY`"
                },
                {
                    "name": "tools",
                    "title": "Tools",
                    "type": "`$ANY`"
                }
            ],
            "name": "completion",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/chat/completions",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "chat"
                                },
                                {
                                    "lit": "completions"
                                }
                            ],
                            "parts": [
                                "v1",
                                "chat",
                                "completions"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "header": [
                                    {
                                        "name": "x_api_key",
                                        "orig": "x-api-key",
                                        "type": "`$ANY`",
                                        "kind": "header"
                                    },
                                    {
                                        "name": "x_session_affinity",
                                        "orig": "X-Session-Affinity",
                                        "type": "`$ANY`",
                                        "kind": "header"
                                    }
                                ]
                            },
                            "select": {},
                            "credential": "required"
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [],
                "area": "$.main.kit.area.chat"
            }
        },
        "model": {
            "fields": [],
            "name": "model",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/models",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "models"
                                }
                            ],
                            "parts": [
                                "v1",
                                "models"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.data`"
                            },
                            "args": {
                                "header": [
                                    {
                                        "name": "x_api_key",
                                        "orig": "x-api-key",
                                        "type": "`$ANY`",
                                        "kind": "header"
                                    }
                                ]
                            },
                            "select": {},
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "normalized_meter_event": {
            "fields": [],
            "name": "normalized_meter_event",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/usage/normalized-meter-events",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "usage"
                                },
                                {
                                    "lit": "normalized-meter-events"
                                }
                            ],
                            "parts": [
                                "v1",
                                "usage",
                                "normalized-meter-events"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "header": [
                                    {
                                        "name": "x_api_key",
                                        "orig": "x-api-key",
                                        "type": "`$ANY`",
                                        "kind": "header"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "from",
                                        "orig": "from",
                                        "type": "`$ANY`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "to",
                                        "orig": "to",
                                        "type": "`$ANY`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {},
                            "credential": "required",
                            "response": {
                                "binary": true,
                                "kind": "raw",
                                "media": "application/x-ndjson"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        {
                            "entity": "$.main.kit.entity.usage",
                            "kind": "segment"
                        }
                    ]
                ]
            }
        },
        "openapi": {
            "fields": [],
            "name": "openapi",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/openapi.json",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "openapi.json"
                                }
                            ],
                            "parts": [
                                "v1",
                                "openapi.json"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "credential": "none",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "project": {
            "fields": [
                {
                    "name": "account_id",
                    "title": "Account Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "current_month_spend_usd",
                    "title": "Current Month Spend Usd",
                    "type": "`$NUMBER`",
                    "req": true
                },
                {
                    "name": "enabled_models",
                    "title": "Enabled Models",
                    "type": "`$ARRAY`",
                    "req": true
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "limits",
                    "title": "Limits",
                    "type": "`$OBJECT`",
                    "req": true
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "object",
                    "title": "Object",
                    "type": "`$STRING`",
                    "req": true
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "project",
            "op": {
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/project",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "project"
                                }
                            ],
                            "parts": [
                                "v1",
                                "project"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "header": [
                                    {
                                        "name": "x_api_key",
                                        "orig": "x-api-key",
                                        "type": "`$ANY`",
                                        "kind": "header"
                                    }
                                ]
                            },
                            "select": {},
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "session": {
            "fields": [
                {
                    "name": "admitted_at",
                    "title": "Admitted At",
                    "type": "`$ANY`",
                    "req": true
                },
                {
                    "name": "close_reason",
                    "title": "Close Reason",
                    "type": "`$ANY`",
                    "req": true
                },
                {
                    "name": "closed_at",
                    "title": "Closed At",
                    "type": "`$ANY`",
                    "req": true
                },
                {
                    "name": "configuration",
                    "title": "Configuration",
                    "type": "`$OBJECT`",
                    "req": true
                },
                {
                    "name": "connected_at",
                    "title": "Connected At",
                    "type": "`$ANY`",
                    "req": true
                },
                {
                    "name": "created_at",
                    "title": "Created At",
                    "type": "`$INTEGER`",
                    "req": true
                },
                {
                    "name": "expires_at",
                    "title": "Expires At",
                    "type": "`$INTEGER`",
                    "req": true
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "metadata",
                    "title": "Metadata",
                    "type": "`$OBJECT`",
                    "req": true
                },
                {
                    "name": "model",
                    "title": "Model",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "object",
                    "title": "Object",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "pool",
                    "title": "Pool",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "project_id",
                    "title": "Project Id",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "region",
                    "title": "Region",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "status",
                    "title": "Status",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "usage",
                    "title": "Usage",
                    "type": "`$OBJECT`",
                    "req": true
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "session",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/sessions",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "sessions"
                                }
                            ],
                            "parts": [
                                "v1",
                                "sessions"
                            ],
                            "rename": {},
                            "transform": {
                                "page": {
                                    "cursor": "`body.next_cursor`",
                                    "more": "`body.has_more`"
                                },
                                "req": "`reqdata`",
                                "res": "`body.data`"
                            },
                            "args": {
                                "header": [
                                    {
                                        "name": "x_api_key",
                                        "orig": "x-api-key",
                                        "type": "`$ANY`",
                                        "kind": "header"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "cursor",
                                        "orig": "cursor",
                                        "type": "`$ANY`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "from",
                                        "orig": "from",
                                        "type": "`$ANY`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "status",
                                        "orig": "status",
                                        "type": "`$ANY`",
                                        "kind": "query",
                                        "field": true
                                    },
                                    {
                                        "name": "to",
                                        "orig": "to",
                                        "type": "`$ANY`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {},
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/sessions/{session_id}",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "sessions"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "v1",
                                "sessions",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "session_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "header": [
                                    {
                                        "name": "x_api_key",
                                        "orig": "x-api-key",
                                        "type": "`$ANY`",
                                        "kind": "header"
                                    }
                                ],
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "session_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "remove": {
                    "input": "data",
                    "name": "remove",
                    "points": [
                        {
                            "kind": "http",
                            "method": "DELETE",
                            "orig": "/v1/sessions/{session_id}",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "sessions"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "v1",
                                "sessions",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "session_id": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "header": [
                                    {
                                        "name": "x_api_key",
                                        "orig": "x-api-key",
                                        "type": "`$ANY`",
                                        "kind": "header"
                                    }
                                ],
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "session_id",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "credential": "required"
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        {
                            "entity": "$.main.kit.entity.project",
                            "kind": "field",
                            "via": "project_id"
                        }
                    ]
                ]
            }
        },
        "usage": {
            "fields": [
                {
                    "name": "cost_usd",
                    "title": "Cost Usd",
                    "type": "`$NUMBER`",
                    "req": true
                },
                {
                    "name": "key",
                    "title": "Key",
                    "type": "`$STRING`",
                    "req": true
                },
                {
                    "name": "usage",
                    "title": "Usage",
                    "type": "`$OBJECT`",
                    "req": true
                }
            ],
            "name": "usage",
            "op": {
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/usage",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "usage"
                                }
                            ],
                            "parts": [
                                "v1",
                                "usage"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.data`"
                            },
                            "args": {
                                "header": [
                                    {
                                        "name": "x_api_key",
                                        "orig": "x-api-key",
                                        "type": "`$ANY`",
                                        "kind": "header"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "from",
                                        "orig": "from",
                                        "type": "`$ANY`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "group_by",
                                        "orig": "group_by",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "day"
                                    },
                                    {
                                        "name": "to",
                                        "orig": "to",
                                        "type": "`$ANY`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {},
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/usage/export",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "usage"
                                },
                                {
                                    "lit": "export"
                                }
                            ],
                            "parts": [
                                "v1",
                                "usage",
                                "export"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "header": [
                                    {
                                        "name": "x_api_key",
                                        "orig": "x-api-key",
                                        "type": "`$ANY`",
                                        "kind": "header"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "from",
                                        "orig": "from",
                                        "type": "`$ANY`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "to",
                                        "orig": "to",
                                        "type": "`$ANY`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "export"
                            },
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/usage/llm",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "usage"
                                },
                                {
                                    "lit": "llm"
                                }
                            ],
                            "parts": [
                                "v1",
                                "usage",
                                "llm"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "header": [
                                    {
                                        "name": "x_api_key",
                                        "orig": "x-api-key",
                                        "type": "`$ANY`",
                                        "kind": "header"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "since",
                                        "orig": "since",
                                        "type": "`$ANY`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "llm"
                            },
                            "credential": "required",
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        }
    };
    servers = [
        {
            "name": "0",
            "url": "https://api.dotwave.ai"
        }
    ];
    needs = ["apikey"];
    schemes = [
        {
            "name": "apikey",
            "kind": "key",
            "credential": [],
            "needs": [
                "apikey"
            ],
            "auth": {
                "prefix": "",
                "name": "x-api-key"
            }
        }
    ];
}
const config = new Config();
exports.config = config;
//# sourceMappingURL=Config.js.map