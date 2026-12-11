# Dotwave SDK configuration


# The sekreto plugin DEFINITIONS the model selected per feature, imported
# above by name from the modules the catalogue's active `plugin.def`
# entries declare. Handed to each feature (secrets builds its Sekreto
# with them): a provider kind not listed here is unknown to that SDK.
FEATURE_PLUGINS = {
}


_shared_config = None


def shared_config():
    """Return the process-wide config, built once on first use.

    The SDK reads the config on every request and never writes to it, so one
    instance is shared by every client rather than rebuilt per client.

    The returned dict is shared: treat it as read-only. Callers that need to
    mutate should use make_config, which always returns a fresh copy.
    """
    global _shared_config
    if _shared_config is None:
        _shared_config = make_config()
    return _shared_config


def make_config():
    """Build a fresh, fully materialised config dict.

    Every call rebuilds the whole structure, so prefer shared_config unless
    you need a private copy you intend to mutate.
    """
    return {
        "main": {
            "name": "Dotwave",
            "slug": "dotwave",
            "version": "0.0.1",
            "target": "py",
        },
        "feature": {
            "debug": {
        "options": {
          "active": False,
          "max": 100,
          "redact": [
            "authorization",
            "cookie",
            "set-cookie",
            "api-key",
            "apikey",
            "x-api-key",
            "idempotency-key",
          ],
          "trace": False,
        },
        "optspec": {
          "now": "`$FUNCTION`",
          "onEntry": "`$FUNCTION`",
        },
        "strict": True,
        "transport": "none",
      },
            "idempotency": {
        "options": {
          "active": False,
          "header": "Idempotency-Key",
          "methods": [
            "POST",
            "PUT",
            "PATCH",
            "DELETE",
          ],
          "ops": [
            "create",
            "update",
            "remove",
          ],
        },
        "optspec": {
          "keygen": "`$FUNCTION`",
        },
        "strict": True,
        "transport": "none",
      },
            "metrics": {
        "options": {
          "active": False,
        },
        "optspec": {
          "now": "`$FUNCTION`",
          "sink": "`$FUNCTION`",
        },
        "strict": True,
        "transport": "none",
      },
            "paging": {
        "options": {
          "active": False,
          "afterVar": "after",
          "cursorParam": "cursor",
          "firstVar": "first",
          "limitParam": "limit",
          "next": "auto",
          "pageParam": "page",
          "startPage": 1,
        },
        "optspec": {
          "limit": "`$NUMBER`",
          "ops": "`$LIST`",
        },
        "strict": True,
        "transport": "none",
      },
            "ratelimit": {
        "options": {
          "active": False,
          "rate": 5,
        },
        "optspec": {
          "burst": "`$NUMBER`",
          "now": "`$FUNCTION`",
          "sleep": "`$FUNCTION`",
        },
        "strict": True,
        "transport": "wrap",
      },
            "retry": {
        "options": {
          "active": False,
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
            504,
          ],
        },
        "optspec": {
          "jitter": "`$BOOLEAN`",
          "sleep": "`$FUNCTION`",
        },
        "strict": True,
        "transport": "wrap",
      },
            "secrets": {
        "options": {
          "active": False,
          "cache": True,
          "exchange": {
            "active": False,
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
              401,
            ],
            "url": "",
          },
          "name": "apikey",
          "providers": [],
        },
        "optspec": {
          "exchange": {
            "`$OPEN`": True,
            "url": [
              "`$NOF`",
              {
                "min": 1,
              },
              [
                "`$EXACT`",
                "",
              ],
              [
                "`$LIKE`",
                "^[Hh][Tt][Tt][Pp][Ss]?://[^/?#]",
              ],
              "`$NIL`",
            ],
          },
        },
        "strict": True,
        "transport": "wrap",
      },
            "test": {
        "options": {
          "active": False,
        },
        "optspec": {
          "binary": "`$MAP`",
          "entity": "`$MAP`",
          "net": "`$MAP`",
        },
        "strict": True,
        "transport": "base",
      },
            "timeout": {
        "options": {
          "active": False,
          "ms": 30000,
        },
        "optspec": {
          "clearTimer": "`$FUNCTION`",
          "now": "`$FUNCTION`",
          "setTimer": "`$FUNCTION`",
        },
        "strict": True,
        "transport": "wrap",
      },
        },
        "options": {
            "base": "https://api.dotwave.ai",
            "auth": {
                "prefix": "",
                "name": "x-api-key",
            },
            "headers": {
        "content-type": "application/json",
      },
            "entity": {
                "client_secret": {},
                "completion": {},
                "model": {},
                "normalized_meter_event": {},
                "openapi": {},
                "project": {},
                "session": {},
                "usage": {},
            },
        },
        "entity": {
      "client_secret": {
        "fields": [
          {
            "name": "expires_after",
            "title": "Expires After",
            "type": "`$OBJECT`",
          },
          {
            "name": "expires_at",
            "title": "Expires At",
            "type": "`$INTEGER`",
            "req": True,
          },
          {
            "name": "metadata",
            "title": "Metadata",
            "type": "`$OBJECT`",
          },
          {
            "name": "session",
            "title": "Session",
            "type": "`$OBJECT`",
            "req": True,
            "op": {
              "create": {
                "type": "`$OBJECT`",
              },
            },
          },
          {
            "name": "value",
            "title": "Value",
            "type": "`$STRING`",
            "req": True,
          },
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
                    "lit": "v1",
                  },
                  {
                    "lit": "live",
                  },
                  {
                    "lit": "client_secrets",
                  },
                ],
                "parts": [
                  "v1",
                  "live",
                  "client_secrets",
                ],
                "rename": {},
                "transform": {
                  "req": {
                    "expires_after": "`reqdata.expires_after`",
                    "metadata": "`reqdata.metadata`",
                    "session": "`reqdata.session`",
                  },
                  "res": "`body`",
                },
                "args": {
                  "header": [
                    {
                      "name": "x_api_key",
                      "orig": "x-api-key",
                      "type": "`$ANY`",
                      "kind": "header",
                    },
                  ],
                },
                "select": {},
                "credential": "required",
                "response": {
                  "kind": "json",
                  "media": "application/json",
                },
              },
              {
                "kind": "http",
                "method": "POST",
                "orig": "/v1/realtime/client_secrets",
                "segments": [
                  {
                    "lit": "v1",
                  },
                  {
                    "lit": "realtime",
                  },
                  {
                    "lit": "client_secrets",
                  },
                ],
                "parts": [
                  "v1",
                  "realtime",
                  "client_secrets",
                ],
                "rename": {},
                "transform": {
                  "req": {
                    "expires_after": "`reqdata.expires_after`",
                    "metadata": "`reqdata.metadata`",
                    "session": "`reqdata.session`",
                  },
                  "res": "`body`",
                },
                "args": {
                  "header": [
                    {
                      "name": "x_api_key",
                      "orig": "x-api-key",
                      "type": "`$ANY`",
                      "kind": "header",
                    },
                  ],
                },
                "select": {
                  "$action": "realtime",
                },
                "credential": "required",
                "response": {
                  "kind": "json",
                  "media": "application/json",
                },
              },
            ],
          },
        },
        "relations": {
          "ancestors": [],
        },
      },
      "completion": {
        "fields": [
          {
            "name": "max_tokens",
            "title": "Max Tokens",
            "type": "`$INTEGER`",
          },
          {
            "name": "messages",
            "title": "Messages",
            "type": "`$ARRAY`",
            "req": True,
          },
          {
            "name": "model",
            "title": "Model",
            "type": "`$STRING`",
            "req": True,
          },
          {
            "name": "stream",
            "title": "Stream",
            "type": "`$BOOLEAN`",
            "req": True,
          },
          {
            "name": "stream_options",
            "title": "Stream Options",
            "type": "`$ANY`",
          },
          {
            "name": "tool_choice",
            "title": "Tool Choice",
            "type": "`$ANY`",
          },
          {
            "name": "tools",
            "title": "Tools",
            "type": "`$ANY`",
          },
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
                    "lit": "v1",
                  },
                  {
                    "lit": "chat",
                  },
                  {
                    "lit": "completions",
                  },
                ],
                "parts": [
                  "v1",
                  "chat",
                  "completions",
                ],
                "rename": {},
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "args": {
                  "header": [
                    {
                      "name": "x_api_key",
                      "orig": "x-api-key",
                      "type": "`$ANY`",
                      "kind": "header",
                    },
                    {
                      "name": "x_session_affinity",
                      "orig": "X-Session-Affinity",
                      "type": "`$ANY`",
                      "kind": "header",
                    },
                  ],
                },
                "select": {},
                "credential": "required",
              },
            ],
          },
        },
        "relations": {
          "ancestors": [],
          "area": "$.main.kit.area.chat",
        },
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
                    "lit": "v1",
                  },
                  {
                    "lit": "models",
                  },
                ],
                "parts": [
                  "v1",
                  "models",
                ],
                "rename": {},
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body.data`",
                },
                "args": {
                  "header": [
                    {
                      "name": "x_api_key",
                      "orig": "x-api-key",
                      "type": "`$ANY`",
                      "kind": "header",
                    },
                  ],
                },
                "select": {},
                "credential": "required",
                "response": {
                  "kind": "json",
                  "media": "application/json",
                },
              },
            ],
          },
        },
        "relations": {
          "ancestors": [],
        },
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
                    "lit": "v1",
                  },
                  {
                    "lit": "usage",
                  },
                  {
                    "lit": "normalized-meter-events",
                  },
                ],
                "parts": [
                  "v1",
                  "usage",
                  "normalized-meter-events",
                ],
                "rename": {},
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "args": {
                  "header": [
                    {
                      "name": "x_api_key",
                      "orig": "x-api-key",
                      "type": "`$ANY`",
                      "kind": "header",
                    },
                  ],
                  "query": [
                    {
                      "name": "from",
                      "orig": "from",
                      "type": "`$ANY`",
                      "kind": "query",
                    },
                    {
                      "name": "to",
                      "orig": "to",
                      "type": "`$ANY`",
                      "kind": "query",
                    },
                  ],
                },
                "select": {},
                "credential": "required",
                "response": {
                  "binary": True,
                  "kind": "raw",
                  "media": "application/x-ndjson",
                },
              },
            ],
          },
        },
        "relations": {
          "ancestors": [
            [
              {
                "entity": "$.main.kit.entity.usage",
                "kind": "segment",
              },
            ],
          ],
        },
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
                    "lit": "v1",
                  },
                  {
                    "lit": "openapi.json",
                  },
                ],
                "parts": [
                  "v1",
                  "openapi.json",
                ],
                "rename": {},
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "args": {},
                "select": {},
                "credential": "none",
                "response": {
                  "kind": "json",
                  "media": "application/json",
                },
              },
            ],
          },
        },
        "relations": {
          "ancestors": [],
        },
      },
      "project": {
        "fields": [
          {
            "name": "account_id",
            "title": "Account Id",
            "type": "`$STRING`",
            "req": True,
          },
          {
            "name": "current_month_spend_usd",
            "title": "Current Month Spend Usd",
            "type": "`$NUMBER`",
            "req": True,
          },
          {
            "name": "enabled_models",
            "title": "Enabled Models",
            "type": "`$ARRAY`",
            "req": True,
          },
          {
            "name": "id",
            "title": "Id",
            "type": "`$STRING`",
            "req": True,
          },
          {
            "name": "limits",
            "title": "Limits",
            "type": "`$OBJECT`",
            "req": True,
          },
          {
            "name": "name",
            "title": "Name",
            "type": "`$STRING`",
            "req": True,
          },
          {
            "name": "object",
            "title": "Object",
            "type": "`$STRING`",
            "req": True,
          },
        ],
        "id": {
          "field": "id",
          "name": "id",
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
                    "lit": "v1",
                  },
                  {
                    "lit": "project",
                  },
                ],
                "parts": [
                  "v1",
                  "project",
                ],
                "rename": {},
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "args": {
                  "header": [
                    {
                      "name": "x_api_key",
                      "orig": "x-api-key",
                      "type": "`$ANY`",
                      "kind": "header",
                    },
                  ],
                },
                "select": {},
                "credential": "required",
                "response": {
                  "kind": "json",
                  "media": "application/json",
                },
              },
            ],
          },
        },
        "relations": {
          "ancestors": [],
        },
      },
      "session": {
        "fields": [
          {
            "name": "admitted_at",
            "title": "Admitted At",
            "type": "`$ANY`",
            "req": True,
          },
          {
            "name": "close_reason",
            "title": "Close Reason",
            "type": "`$ANY`",
            "req": True,
          },
          {
            "name": "closed_at",
            "title": "Closed At",
            "type": "`$ANY`",
            "req": True,
          },
          {
            "name": "configuration",
            "title": "Configuration",
            "type": "`$OBJECT`",
            "req": True,
          },
          {
            "name": "connected_at",
            "title": "Connected At",
            "type": "`$ANY`",
            "req": True,
          },
          {
            "name": "created_at",
            "title": "Created At",
            "type": "`$INTEGER`",
            "req": True,
          },
          {
            "name": "expires_at",
            "title": "Expires At",
            "type": "`$INTEGER`",
            "req": True,
          },
          {
            "name": "id",
            "title": "Id",
            "type": "`$STRING`",
            "req": True,
          },
          {
            "name": "metadata",
            "title": "Metadata",
            "type": "`$OBJECT`",
            "req": True,
          },
          {
            "name": "model",
            "title": "Model",
            "type": "`$STRING`",
            "req": True,
          },
          {
            "name": "object",
            "title": "Object",
            "type": "`$STRING`",
            "req": True,
          },
          {
            "name": "pool",
            "title": "Pool",
            "type": "`$STRING`",
            "req": True,
          },
          {
            "name": "project_id",
            "title": "Project Id",
            "type": "`$STRING`",
            "req": True,
          },
          {
            "name": "region",
            "title": "Region",
            "type": "`$STRING`",
            "req": True,
          },
          {
            "name": "status",
            "title": "Status",
            "type": "`$STRING`",
            "req": True,
          },
          {
            "name": "usage",
            "title": "Usage",
            "type": "`$OBJECT`",
            "req": True,
          },
        ],
        "id": {
          "field": "id",
          "name": "id",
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
                    "lit": "v1",
                  },
                  {
                    "lit": "sessions",
                  },
                ],
                "parts": [
                  "v1",
                  "sessions",
                ],
                "rename": {},
                "transform": {
                  "page": {
                    "cursor": "`body.next_cursor`",
                    "more": "`body.has_more`",
                  },
                  "req": "`reqdata`",
                  "res": "`body.data`",
                },
                "args": {
                  "header": [
                    {
                      "name": "x_api_key",
                      "orig": "x-api-key",
                      "type": "`$ANY`",
                      "kind": "header",
                    },
                  ],
                  "query": [
                    {
                      "name": "cursor",
                      "orig": "cursor",
                      "type": "`$ANY`",
                      "kind": "query",
                    },
                    {
                      "name": "from",
                      "orig": "from",
                      "type": "`$ANY`",
                      "kind": "query",
                    },
                    {
                      "name": "status",
                      "orig": "status",
                      "type": "`$ANY`",
                      "kind": "query",
                      "field": True,
                    },
                    {
                      "name": "to",
                      "orig": "to",
                      "type": "`$ANY`",
                      "kind": "query",
                    },
                  ],
                },
                "select": {},
                "credential": "required",
                "response": {
                  "kind": "json",
                  "media": "application/json",
                },
              },
            ],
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
                    "lit": "v1",
                  },
                  {
                    "lit": "sessions",
                  },
                  {
                    "var": "id",
                  },
                ],
                "parts": [
                  "v1",
                  "sessions",
                  "{id}",
                ],
                "rename": {
                  "param": {
                    "session_id": "id",
                  },
                },
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "args": {
                  "header": [
                    {
                      "name": "x_api_key",
                      "orig": "x-api-key",
                      "type": "`$ANY`",
                      "kind": "header",
                    },
                  ],
                  "params": [
                    {
                      "name": "id",
                      "orig": "session_id",
                      "type": "`$STRING`",
                      "kind": "param",
                      "reqd": True,
                    },
                  ],
                },
                "select": {
                  "exist": [
                    "id",
                  ],
                },
                "credential": "required",
                "response": {
                  "kind": "json",
                  "media": "application/json",
                },
              },
            ],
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
                    "lit": "v1",
                  },
                  {
                    "lit": "sessions",
                  },
                  {
                    "var": "id",
                  },
                ],
                "parts": [
                  "v1",
                  "sessions",
                  "{id}",
                ],
                "rename": {
                  "param": {
                    "session_id": "id",
                  },
                },
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "args": {
                  "header": [
                    {
                      "name": "x_api_key",
                      "orig": "x-api-key",
                      "type": "`$ANY`",
                      "kind": "header",
                    },
                  ],
                  "params": [
                    {
                      "name": "id",
                      "orig": "session_id",
                      "type": "`$STRING`",
                      "kind": "param",
                      "reqd": True,
                    },
                  ],
                },
                "select": {
                  "exist": [
                    "id",
                  ],
                },
                "credential": "required",
              },
            ],
          },
        },
        "relations": {
          "ancestors": [
            [
              {
                "entity": "$.main.kit.entity.project",
                "kind": "field",
                "via": "project_id",
              },
            ],
          ],
        },
      },
      "usage": {
        "fields": [
          {
            "name": "cost_usd",
            "title": "Cost Usd",
            "type": "`$NUMBER`",
            "req": True,
          },
          {
            "name": "key",
            "title": "Key",
            "type": "`$STRING`",
            "req": True,
          },
          {
            "name": "usage",
            "title": "Usage",
            "type": "`$OBJECT`",
            "req": True,
          },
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
                    "lit": "v1",
                  },
                  {
                    "lit": "usage",
                  },
                ],
                "parts": [
                  "v1",
                  "usage",
                ],
                "rename": {},
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body.data`",
                },
                "args": {
                  "header": [
                    {
                      "name": "x_api_key",
                      "orig": "x-api-key",
                      "type": "`$ANY`",
                      "kind": "header",
                    },
                  ],
                  "query": [
                    {
                      "name": "from",
                      "orig": "from",
                      "type": "`$ANY`",
                      "kind": "query",
                    },
                    {
                      "name": "group_by",
                      "orig": "group_by",
                      "type": "`$STRING`",
                      "kind": "query",
                      "example": "day",
                    },
                    {
                      "name": "to",
                      "orig": "to",
                      "type": "`$ANY`",
                      "kind": "query",
                    },
                  ],
                },
                "select": {},
                "credential": "required",
                "response": {
                  "kind": "json",
                  "media": "application/json",
                },
              },
            ],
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
                    "lit": "v1",
                  },
                  {
                    "lit": "usage",
                  },
                  {
                    "lit": "export",
                  },
                ],
                "parts": [
                  "v1",
                  "usage",
                  "export",
                ],
                "rename": {},
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "args": {
                  "header": [
                    {
                      "name": "x_api_key",
                      "orig": "x-api-key",
                      "type": "`$ANY`",
                      "kind": "header",
                    },
                  ],
                  "query": [
                    {
                      "name": "from",
                      "orig": "from",
                      "type": "`$ANY`",
                      "kind": "query",
                    },
                    {
                      "name": "to",
                      "orig": "to",
                      "type": "`$ANY`",
                      "kind": "query",
                    },
                  ],
                },
                "select": {
                  "$action": "export",
                },
                "credential": "required",
                "response": {
                  "kind": "json",
                  "media": "application/json",
                },
              },
              {
                "kind": "http",
                "method": "GET",
                "orig": "/v1/usage/llm",
                "segments": [
                  {
                    "lit": "v1",
                  },
                  {
                    "lit": "usage",
                  },
                  {
                    "lit": "llm",
                  },
                ],
                "parts": [
                  "v1",
                  "usage",
                  "llm",
                ],
                "rename": {},
                "transform": {
                  "req": "`reqdata`",
                  "res": "`body`",
                },
                "args": {
                  "header": [
                    {
                      "name": "x_api_key",
                      "orig": "x-api-key",
                      "type": "`$ANY`",
                      "kind": "header",
                    },
                  ],
                  "query": [
                    {
                      "name": "since",
                      "orig": "since",
                      "type": "`$ANY`",
                      "kind": "query",
                    },
                  ],
                },
                "select": {
                  "$action": "llm",
                },
                "credential": "required",
                "response": {
                  "kind": "json",
                  "media": "application/json",
                },
              },
            ],
          },
        },
        "relations": {
          "ancestors": [],
        },
      },
    },
        "servers": [
      {
        "name": "0",
        "url": "https://api.dotwave.ai",
      },
    ],
        "needs": [
      "apikey",
    ],
        "schemes": [
      {
        "name": "apikey",
        "kind": "key",
        "credential": [],
        "needs": [
          "apikey",
        ],
        "auth": {
          "prefix": "",
          "name": "x-api-key",
        },
      },
    ],
    }
