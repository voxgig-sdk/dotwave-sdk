package core

import (
	"sync"
)

// MakeConfig builds a fresh, fully materialised config map. Every call
// rebuilds the whole structure, so prefer SharedConfig unless you need a
// private copy you intend to mutate.
func MakeConfig() map[string]any {
	return map[string]any{
		"main": map[string]any{
			"name": "Dotwave",
			"slug": "dotwave",
			"version": "0.0.1",
			"target": "go",
		},
		"feature": map[string]any{
			"debug": map[string]any{
				"options": map[string]any{
					"active": false,
					"max": 100,
					"redact": []any{
						"authorization",
						"cookie",
						"set-cookie",
						"api-key",
						"apikey",
						"x-api-key",
						"idempotency-key",
					},
					"trace": false,
				},
				"optspec": map[string]any{
					"now": "`$FUNCTION`",
					"onEntry": "`$FUNCTION`",
				},
				"strict": true,
				"transport": "none",
			},
			"idempotency": map[string]any{
				"options": map[string]any{
					"active": false,
					"header": "Idempotency-Key",
					"methods": []any{
						"POST",
						"PUT",
						"PATCH",
						"DELETE",
					},
					"ops": []any{
						"create",
						"update",
						"remove",
					},
				},
				"optspec": map[string]any{
					"keygen": "`$FUNCTION`",
				},
				"strict": true,
				"transport": "none",
			},
			"metrics": map[string]any{
				"options": map[string]any{
					"active": false,
				},
				"optspec": map[string]any{
					"now": "`$FUNCTION`",
					"sink": "`$FUNCTION`",
				},
				"strict": true,
				"transport": "none",
			},
			"paging": map[string]any{
				"options": map[string]any{
					"active": false,
					"afterVar": "after",
					"cursorParam": "cursor",
					"firstVar": "first",
					"limitParam": "limit",
					"next": "auto",
					"pageParam": "page",
					"startPage": 1,
				},
				"optspec": map[string]any{
					"limit": "`$NUMBER`",
					"ops": "`$LIST`",
				},
				"strict": true,
				"transport": "none",
			},
			"ratelimit": map[string]any{
				"options": map[string]any{
					"active": false,
					"rate": 5,
				},
				"optspec": map[string]any{
					"burst": "`$NUMBER`",
					"now": "`$FUNCTION`",
					"sleep": "`$FUNCTION`",
				},
				"strict": true,
				"transport": "wrap",
			},
			"retry": map[string]any{
				"options": map[string]any{
					"active": false,
					"factor": 2,
					"maxDelay": 2000,
					"minDelay": 50,
					"retries": 2,
					"statuses": []any{
						408,
						425,
						429,
						500,
						502,
						503,
						504,
					},
				},
				"optspec": map[string]any{
					"jitter": "`$BOOLEAN`",
					"sleep": "`$FUNCTION`",
				},
				"strict": true,
				"transport": "wrap",
			},
			"secrets": map[string]any{
				"options": map[string]any{
					"active": false,
					"cache": true,
					"exchange": map[string]any{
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
						"statuses": []any{
							401,
						},
						"url": "",
					},
					"name": "apikey",
					"providers": []any{},
				},
				"optspec": map[string]any{
					"exchange": map[string]any{
						"`$OPEN`": true,
						"url": []any{
							"`$NOF`",
							map[string]any{
								"min": 1,
							},
							[]any{
								"`$EXACT`",
								"",
							},
							[]any{
								"`$LIKE`",
								"^[Hh][Tt][Tt][Pp][Ss]?://[^/?#]",
							},
							"`$NIL`",
						},
					},
				},
				"strict": true,
				"transport": "wrap",
			},
			"test": map[string]any{
				"options": map[string]any{
					"active": false,
				},
				"optspec": map[string]any{
					"binary": "`$MAP`",
					"entity": "`$MAP`",
					"net": "`$MAP`",
				},
				"strict": true,
				"transport": "base",
			},
			"timeout": map[string]any{
				"options": map[string]any{
					"active": false,
					"ms": 30000,
				},
				"optspec": map[string]any{
					"clearTimer": "`$FUNCTION`",
					"now": "`$FUNCTION`",
					"setTimer": "`$FUNCTION`",
				},
				"strict": true,
				"transport": "wrap",
			},
		},
		"options": map[string]any{
			"base": "https://api.dotwave.ai",
			"auth": map[string]any{
				"prefix": "",
				"name": "x-api-key",
			},
			"headers": map[string]any{
				"content-type": "application/json",
			},
			"entity": map[string]any{
				"client_secret": map[string]any{},
				"completion": map[string]any{},
				"model": map[string]any{},
				"normalized_meter_event": map[string]any{},
				"openapi": map[string]any{},
				"project": map[string]any{},
				"session": map[string]any{},
				"usage": map[string]any{},
			},
		},
		"entity": map[string]any{
			"client_secret": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "expires_after",
						"title": "Expires After",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "expires_at",
						"title": "Expires At",
						"type": "`$INTEGER`",
						"req": true,
					},
					map[string]any{
						"name": "metadata",
						"title": "Metadata",
						"type": "`$OBJECT`",
					},
					map[string]any{
						"name": "session",
						"title": "Session",
						"type": "`$OBJECT`",
						"req": true,
						"op": map[string]any{
							"create": map[string]any{
								"type": "`$OBJECT`",
							},
						},
					},
					map[string]any{
						"name": "value",
						"title": "Value",
						"type": "`$STRING`",
						"req": true,
					},
				},
				"name": "client_secret",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/live/client_secrets",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "live",
									},
									map[string]any{
										"lit": "client_secrets",
									},
								},
								"parts": []any{
									"v1",
									"live",
									"client_secrets",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": map[string]any{
										"expires_after": "`reqdata.expires_after`",
										"metadata": "`reqdata.metadata`",
										"session": "`reqdata.session`",
									},
									"res": "`body`",
								},
								"args": map[string]any{
									"header": []any{
										map[string]any{
											"name": "x_api_key",
											"orig": "x-api-key",
											"type": "`$ANY`",
											"kind": "header",
										},
									},
								},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/realtime/client_secrets",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "realtime",
									},
									map[string]any{
										"lit": "client_secrets",
									},
								},
								"parts": []any{
									"v1",
									"realtime",
									"client_secrets",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": map[string]any{
										"expires_after": "`reqdata.expires_after`",
										"metadata": "`reqdata.metadata`",
										"session": "`reqdata.session`",
									},
									"res": "`body`",
								},
								"args": map[string]any{
									"header": []any{
										map[string]any{
											"name": "x_api_key",
											"orig": "x-api-key",
											"type": "`$ANY`",
											"kind": "header",
										},
									},
								},
								"select": map[string]any{
									"$action": "realtime",
								},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"completion": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "max_tokens",
						"title": "Max Tokens",
						"type": "`$INTEGER`",
					},
					map[string]any{
						"name": "messages",
						"title": "Messages",
						"type": "`$ARRAY`",
						"req": true,
					},
					map[string]any{
						"name": "model",
						"title": "Model",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "stream",
						"title": "Stream",
						"type": "`$BOOLEAN`",
						"req": true,
					},
					map[string]any{
						"name": "stream_options",
						"title": "Stream Options",
						"type": "`$ANY`",
					},
					map[string]any{
						"name": "tool_choice",
						"title": "Tool Choice",
						"type": "`$ANY`",
					},
					map[string]any{
						"name": "tools",
						"title": "Tools",
						"type": "`$ANY`",
					},
				},
				"name": "completion",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/chat/completions",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "chat",
									},
									map[string]any{
										"lit": "completions",
									},
								},
								"parts": []any{
									"v1",
									"chat",
									"completions",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"header": []any{
										map[string]any{
											"name": "x_api_key",
											"orig": "x-api-key",
											"type": "`$ANY`",
											"kind": "header",
										},
										map[string]any{
											"name": "x_session_affinity",
											"orig": "X-Session-Affinity",
											"type": "`$ANY`",
											"kind": "header",
										},
									},
								},
								"select": map[string]any{},
								"credential": "required",
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
					"area": "$.main.kit.area.chat",
				},
			},
			"model": map[string]any{
				"fields": []any{},
				"name": "model",
				"op": map[string]any{
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/models",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "models",
									},
								},
								"parts": []any{
									"v1",
									"models",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.data`",
								},
								"args": map[string]any{
									"header": []any{
										map[string]any{
											"name": "x_api_key",
											"orig": "x-api-key",
											"type": "`$ANY`",
											"kind": "header",
										},
									},
								},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"normalized_meter_event": map[string]any{
				"fields": []any{},
				"name": "normalized_meter_event",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/usage/normalized-meter-events",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "usage",
									},
									map[string]any{
										"lit": "normalized-meter-events",
									},
								},
								"parts": []any{
									"v1",
									"usage",
									"normalized-meter-events",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"header": []any{
										map[string]any{
											"name": "x_api_key",
											"orig": "x-api-key",
											"type": "`$ANY`",
											"kind": "header",
										},
									},
									"query": []any{
										map[string]any{
											"name": "from",
											"orig": "from",
											"type": "`$ANY`",
											"kind": "query",
										},
										map[string]any{
											"name": "to",
											"orig": "to",
											"type": "`$ANY`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"binary": true,
									"kind": "raw",
									"media": "application/x-ndjson",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							map[string]any{
								"entity": "$.main.kit.entity.usage",
								"kind": "segment",
							},
						},
					},
				},
			},
			"openapi": map[string]any{
				"fields": []any{},
				"name": "openapi",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/openapi.json",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "openapi.json",
									},
								},
								"parts": []any{
									"v1",
									"openapi.json",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"credential": "none",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"project": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "account_id",
						"title": "Account Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "current_month_spend_usd",
						"title": "Current Month Spend Usd",
						"type": "`$NUMBER`",
						"req": true,
					},
					map[string]any{
						"name": "enabled_models",
						"title": "Enabled Models",
						"type": "`$ARRAY`",
						"req": true,
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "limits",
						"title": "Limits",
						"type": "`$OBJECT`",
						"req": true,
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "object",
						"title": "Object",
						"type": "`$STRING`",
						"req": true,
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "project",
				"op": map[string]any{
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/project",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "project",
									},
								},
								"parts": []any{
									"v1",
									"project",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"header": []any{
										map[string]any{
											"name": "x_api_key",
											"orig": "x-api-key",
											"type": "`$ANY`",
											"kind": "header",
										},
									},
								},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"session": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "admitted_at",
						"title": "Admitted At",
						"type": "`$ANY`",
						"req": true,
					},
					map[string]any{
						"name": "close_reason",
						"title": "Close Reason",
						"type": "`$ANY`",
						"req": true,
					},
					map[string]any{
						"name": "closed_at",
						"title": "Closed At",
						"type": "`$ANY`",
						"req": true,
					},
					map[string]any{
						"name": "configuration",
						"title": "Configuration",
						"type": "`$OBJECT`",
						"req": true,
					},
					map[string]any{
						"name": "connected_at",
						"title": "Connected At",
						"type": "`$ANY`",
						"req": true,
					},
					map[string]any{
						"name": "created_at",
						"title": "Created At",
						"type": "`$INTEGER`",
						"req": true,
					},
					map[string]any{
						"name": "expires_at",
						"title": "Expires At",
						"type": "`$INTEGER`",
						"req": true,
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "metadata",
						"title": "Metadata",
						"type": "`$OBJECT`",
						"req": true,
					},
					map[string]any{
						"name": "model",
						"title": "Model",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "object",
						"title": "Object",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "pool",
						"title": "Pool",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "project_id",
						"title": "Project Id",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "region",
						"title": "Region",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "status",
						"title": "Status",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "usage",
						"title": "Usage",
						"type": "`$OBJECT`",
						"req": true,
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "session",
				"op": map[string]any{
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/sessions",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "sessions",
									},
								},
								"parts": []any{
									"v1",
									"sessions",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"page": map[string]any{
										"cursor": "`body.next_cursor`",
										"more": "`body.has_more`",
									},
									"req": "`reqdata`",
									"res": "`body.data`",
								},
								"args": map[string]any{
									"header": []any{
										map[string]any{
											"name": "x_api_key",
											"orig": "x-api-key",
											"type": "`$ANY`",
											"kind": "header",
										},
									},
									"query": []any{
										map[string]any{
											"name": "cursor",
											"orig": "cursor",
											"type": "`$ANY`",
											"kind": "query",
										},
										map[string]any{
											"name": "from",
											"orig": "from",
											"type": "`$ANY`",
											"kind": "query",
										},
										map[string]any{
											"name": "status",
											"orig": "status",
											"type": "`$ANY`",
											"kind": "query",
											"field": true,
										},
										map[string]any{
											"name": "to",
											"orig": "to",
											"type": "`$ANY`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/sessions/{session_id}",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "sessions",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"v1",
									"sessions",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"session_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"header": []any{
										map[string]any{
											"name": "x_api_key",
											"orig": "x-api-key",
											"type": "`$ANY`",
											"kind": "header",
										},
									},
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "session_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"remove": map[string]any{
						"input": "data",
						"name": "remove",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "DELETE",
								"orig": "/v1/sessions/{session_id}",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "sessions",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"v1",
									"sessions",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"session_id": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"header": []any{
										map[string]any{
											"name": "x_api_key",
											"orig": "x-api-key",
											"type": "`$ANY`",
											"kind": "header",
										},
									},
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "session_id",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
								"credential": "required",
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							map[string]any{
								"entity": "$.main.kit.entity.project",
								"kind": "field",
								"via": "project_id",
							},
						},
					},
				},
			},
			"usage": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "cost_usd",
						"title": "Cost Usd",
						"type": "`$NUMBER`",
						"req": true,
					},
					map[string]any{
						"name": "key",
						"title": "Key",
						"type": "`$STRING`",
						"req": true,
					},
					map[string]any{
						"name": "usage",
						"title": "Usage",
						"type": "`$OBJECT`",
						"req": true,
					},
				},
				"name": "usage",
				"op": map[string]any{
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/usage",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "usage",
									},
								},
								"parts": []any{
									"v1",
									"usage",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.data`",
								},
								"args": map[string]any{
									"header": []any{
										map[string]any{
											"name": "x_api_key",
											"orig": "x-api-key",
											"type": "`$ANY`",
											"kind": "header",
										},
									},
									"query": []any{
										map[string]any{
											"name": "from",
											"orig": "from",
											"type": "`$ANY`",
											"kind": "query",
										},
										map[string]any{
											"name": "group_by",
											"orig": "group_by",
											"type": "`$STRING`",
											"kind": "query",
											"example": "day",
										},
										map[string]any{
											"name": "to",
											"orig": "to",
											"type": "`$ANY`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/usage/export",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "usage",
									},
									map[string]any{
										"lit": "export",
									},
								},
								"parts": []any{
									"v1",
									"usage",
									"export",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"header": []any{
										map[string]any{
											"name": "x_api_key",
											"orig": "x-api-key",
											"type": "`$ANY`",
											"kind": "header",
										},
									},
									"query": []any{
										map[string]any{
											"name": "from",
											"orig": "from",
											"type": "`$ANY`",
											"kind": "query",
										},
										map[string]any{
											"name": "to",
											"orig": "to",
											"type": "`$ANY`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{
									"$action": "export",
								},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/usage/llm",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "usage",
									},
									map[string]any{
										"lit": "llm",
									},
								},
								"parts": []any{
									"v1",
									"usage",
									"llm",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"header": []any{
										map[string]any{
											"name": "x_api_key",
											"orig": "x-api-key",
											"type": "`$ANY`",
											"kind": "header",
										},
									},
									"query": []any{
										map[string]any{
											"name": "since",
											"orig": "since",
											"type": "`$ANY`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{
									"$action": "llm",
								},
								"credential": "required",
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
		},
		"servers": []any{
			map[string]any{
				"name": "0",
				"url": "https://api.dotwave.ai",
			},
		},
		"needs": []any{
			"apikey",
		},
		"schemes": []any{
			map[string]any{
				"name": "apikey",
				"kind": "key",
				"credential": []any{},
				"needs": []any{
					"apikey",
				},
				"auth": map[string]any{
					"prefix": "",
					"name": "x-api-key",
				},
			},
		},
	}
}

// The plugin definitions the model selected per feature, as []any so a
// feature package can consume them without core naming its types. Empty
// when no active feature declares active plugin groups for this target.
var featurePlugins = map[string][]any{
}

// FeaturePlugins is the definitions list for one feature's chain.
func FeaturePlugins(name string) []any {
	return featurePlugins[name]
}

var (
	sharedConfigOnce sync.Once
	sharedConfigVal  map[string]any
)

// SharedConfig returns the process-wide config, built once on first use.
// The SDK reads the config on every request and never writes to it, so one
// instance is shared by every client rather than rebuilt per client.
//
// The returned map is shared: treat it as read-only. Callers that need to
// mutate should use MakeConfig, which always returns a fresh copy.
func SharedConfig() map[string]any {
	sharedConfigOnce.Do(func() {
		sharedConfigVal = MakeConfig()
	})
	return sharedConfigVal
}

func makeFeature(name string) Feature {
	switch name {
	case "debug":
		if NewDebugFeatureFunc != nil {
			return NewDebugFeatureFunc()
		}
	case "idempotency":
		if NewIdempotencyFeatureFunc != nil {
			return NewIdempotencyFeatureFunc()
		}
	case "metrics":
		if NewMetricsFeatureFunc != nil {
			return NewMetricsFeatureFunc()
		}
	case "paging":
		if NewPagingFeatureFunc != nil {
			return NewPagingFeatureFunc()
		}
	case "ratelimit":
		if NewRatelimitFeatureFunc != nil {
			return NewRatelimitFeatureFunc()
		}
	case "retry":
		if NewRetryFeatureFunc != nil {
			return NewRetryFeatureFunc()
		}
	case "secrets":
		if NewSecretsFeatureFunc != nil {
			return NewSecretsFeatureFunc()
		}
	case "test":
		if NewTestFeatureFunc != nil {
			return NewTestFeatureFunc()
		}
	case "timeout":
		if NewTimeoutFeatureFunc != nil {
			return NewTimeoutFeatureFunc()
		}
	default:
		if NewBaseFeatureFunc != nil {
			return NewBaseFeatureFunc()
		}
	}
	return nil
}
