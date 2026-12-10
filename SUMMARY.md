# .wave API

.wave runs models for real-time AI: full-duplex voice conversations, streaming speech-to-text and chat completions. Its REST API makes the short-lived client secrets that open a session&#39;s WebSocket from a browser, lists the models a project can use, and reads the project&#39;s limits, session records and usage.

## Start here

This guide introduces the API, the client libraries, and the companion tools in this repository. Start with the API capabilities, choose a client for your application, and use the linked reference when you need exact request and response details.

The selected API surface contains 8 entities and 13 HTTP routes. There are 7 SDK targets and 2 companion tools.

An entity groups related API operations. An operation can have several routes with different inputs or authentication requirements. The SDK exposes the entity and its operations using the conventions of the selected language.

## What the API provides

### [ClientSecret](docs/api/client_secret.html)

A short-lived credential that opens one session, so a browser never holds the API key: make one for a Live session, or with the realtime action one for a streaming transcription session.

Results: Successful Response.

SDK operations: `create`.

### [Completion](docs/api/completion.html)

A chat completion from .wave&#39;s text model. The answer is a server-sent event stream, which this SDK does not read yet: the call sends the request and then fails.

Results: Successful Response.

SDK operations: `create`.

### [Model](docs/api/model.html)

A model the project can open: list them.

Results: Successful Response.

SDK operations: `list`.

### [NormalizedMeterEvent](docs/api/normalized_meter_event.html)

The project&#39;s metered usage events as newline-delimited JSON, read as bytes.

Results: Newline-delimited normalized meter events; one object per line.

SDK operations: `load`.

### [Openapi](docs/api/openapi.html)

The OpenAPI document of the API itself: load it. It needs no key.

Results: Successful Response.

SDK operations: `load`.

### [Project](docs/api/project.html)

The project the key belongs to: its enabled models, its limits and the month&#39;s spend so far.

Results: Successful Response.

SDK operations: `load`.

### [Session](docs/api/session.html)

The record of one session, with its status, timings, close reason and usage: list them by time and status, read one, or delete one.

Results: Successful Response.

SDK operations: `list`, `load`, `remove`.

### [Usage](docs/api/usage.html)

The project&#39;s usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.

Results: Successful Response.

SDK operations: `list`, `load`.

### Route map

Use this map to locate a capability. Consult the entity reference before supplying request data; routes for the same operation can require different fields.

| Entity | SDK operation | HTTP route | Authentication |
| --- | --- | --- | --- |
| [ClientSecret](docs/api/client_secret.html) | `create` | `POST /v1/live/client_secrets` | Required |
| [ClientSecret](docs/api/client_secret.html) | `create` | `POST /v1/realtime/client_secrets` | Required |
| [Completion](docs/api/completion.html) | `create` | `POST /v1/chat/completions` | Required |
| [Model](docs/api/model.html) | `list` | `GET /v1/models` | Required |
| [NormalizedMeterEvent](docs/api/normalized_meter_event.html) | `load` | `GET /v1/usage/normalized-meter-events` | Required |
| [Openapi](docs/api/openapi.html) | `load` | `GET /v1/openapi.json` | Not required |
| [Project](docs/api/project.html) | `load` | `GET /v1/project` | Required |
| [Session](docs/api/session.html) | `list` | `GET /v1/sessions` | Required |
| [Session](docs/api/session.html) | `load` | `GET /v1/sessions/{session_id}` | Required |
| [Session](docs/api/session.html) | `remove` | `DELETE /v1/sessions/{session_id}` | Required |
| [Usage](docs/api/usage.html) | `list` | `GET /v1/usage` | Required |
| [Usage](docs/api/usage.html) | `load` | `GET /v1/usage/export` | Required |
| [Usage](docs/api/usage.html) | `load` | `GET /v1/usage/llm` | Required |

## Connect to the API

- API server: `https://api.dotwave.ai`

The default credential is sent in the `x-api-key` header.

Check authentication for the route you plan to call. A route that declares no authentication can be used without credentials; this does not change the requirements of other routes. Keep credentials in environment variables or a configured secret provider, and keep them out of source control and logs.

## Make a first request

1. Choose the API server and an operation that matches your task.
2. Check the operation’s required input and authentication. Use values valid for your account and environment.
3. Send one request and inspect the returned data before adding retries, concurrency, or a larger batch.

A read request without required parameters or authentication is `GET /v1/openapi.json`. For example:

```sh
curl --fail-with-body --silent --show-error 'https://api.dotwave.ai/v1/openapi.json'
```

Inspect the response using the [Openapi](docs/api/openapi.html) reference. This checks the public route; authenticated operations need their own credentials and request data.

For an SDK call, install or build the chosen client, create a client instance with its documented configuration, and call the required entity operation. Language references describe the argument shape, asynchronous behaviour, and returned values.

## Choose an SDK

Choose the language already used by your application or service. The clients represent the same API model, while package setup, naming, and return types follow each language. Check the selected client’s reference and tests before integrating it into an existing application.

| Client | Repository directory | Distribution |
| --- | --- | --- |
| [Go](docs/sdks/go.html) | `go/` | Build from source |
| [Lua](docs/sdks/lua.html) | `lua/` | Build from source |
| [PHP](docs/sdks/php.html) | `php/` | Build from source |
| [Postman collections](docs/sdks/postman.html) | `postman/` | Build from source |
| [Python](docs/sdks/py.html) | `py/` | Build from source |
| [Ruby](docs/sdks/rb.html) | `rb/` | Build from source |
| [TypeScript](docs/sdks/ts.html) | `ts/` | Build from source |

Build-from-source entries are not marked as published in the project model. Follow the build instructions in that target’s README, then consume the resulting package using your language’s local dependency mechanism. Published entries give the installation command recorded for that client.

## Companion tools

These targets provide another way to use the API. Their available commands or tools can cover a smaller set of operations than the client libraries.

### [Go CLI](docs/tools/go-cli.html)

Use the command-line interface for shell-based tasks and scripts.

Repository directory: `go-cli/`. Not published. Build from the go-cli directory.


### [Go MCP server](docs/tools/go-mcp.html)

Use the MCP server to expose supported API operations to an MCP client.

Repository directory: `go-mcp/`. Not published. Build from the go-mcp directory.

- `dotwave_list`: List records for an entity. Supported entities: `model`, `session`, `usage`.
- `dotwave_load`: Load one record for an entity. Supported entities: `normalized_meter_event`, `openapi`, `project`, `session`, `usage`.

## Operational features

Features supply behaviour around API calls, such as request handling, diagnostics, or local testing. Inclusion in this project does not mean a feature is enabled at runtime. Check the selected SDK’s supported features and configuration defaults, then enable the behaviour your application needs.

- [`debug`](docs/features/debug.html): Request/response capture ring buffer for debugging
- [`idempotency`](docs/features/idempotency.html): Idempotency keys for safe retries of mutating operations
- [`metrics`](docs/features/metrics.html): Statistics capture: per-operation counters and latency
- [`paging`](docs/features/paging.html): Pagination signals for list operations
- [`ratelimit`](docs/features/ratelimit.html): Client-side rate limiting via a token bucket
- [`retry`](docs/features/retry.html): Automatic retry of transient failures with exponential backoff
- [`secrets`](docs/features/secrets.html): Secret access: resolve the API credential through a provider chain, and exchange a refresh token or client credentials for short-lived access tokens
- [`test`](docs/features/test.html): In-memory mock transport for testing without a live server
- [`timeout`](docs/features/timeout.html): Per-request timeout with transport abort

Start with the default client configuration. Add request limits and diagnostics as needed, test error paths, and review retry behaviour before using operations that change data. A retry can repeat an operation unless the API provides a suitable guarantee.

## Continue with the documentation

- Follow the [first-call guide](docs/guides/first-call.html) for the setup sequence.
- Read the [authentication guide](docs/guides/authentication.html) before using protected routes.
- Use the [API reference](docs/api/index.html) for request schemas, response formats, and status codes.
- Check the chosen SDK or companion tool reference for its configuration and supported operations.

