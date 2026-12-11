# Dotwave TypeScript SDK



The TypeScript SDK for the Dotwave API — a type-safe, entity-oriented client with full async/await support.

The API is exposed as capitalised, semantic **Entities** — e.g.
`client.ClientSecret()` — each with a small set of operations (`list`, `load`, `create`, `remove`)
instead of raw URL paths and query parameters. This keeps the surface
predictable and low-friction for both humans and AI agents.

> Other languages, the CLI, and MCP server live alongside this one — see
> the [top-level README](../README.md).


## Install
This package is not yet published to npm. Install it from the GitHub
release tag (`vX.Y.Z`, see [Tags](https://github.com/voxgig-sdk/dotwave-sdk/tags)), or from a clone, which carries
the compiled `dist/`:

```bash
git clone https://github.com/voxgig-sdk/dotwave-sdk
npm install ./dotwave-sdk/ts
```


### On Windows

The Makefile's `publish` recipe runs Unix shell commands: on Windows, run
it from Git Bash or WSL. Its other recipes call the toolchain
directly and run from any shell, and each one names the command it runs.

## Set up with a coding agent

To add this SDK to a project with a coding agent, paste this prompt into
the agent in that project:

```text
Add the .wave API SDK for TypeScript to this project.
Install it from the release tag at https://github.com/voxgig-sdk/dotwave-sdk/tags. Its test client is `DotwaveSDK.test()`.
Write one test that builds the test client, which answers from an
in-memory mock with no network or credentials, calls one entity
operation and checks the result. Entity operations return the entity,
not plain data. Run the test until it passes.
Then show me how to build the live client with my API key.
```


## Tutorial: your first API call

This tutorial walks through creating a client. The client sends the API key in the `x-api-key` header.

### 1. Create a client

```ts
import { DotwaveSDK } from '@voxgig-sdk/dotwave-sdk'

const client = new DotwaveSDK({
  apikey: process.env.DOTWAVE_APIKEY,
})
```

### 2. Create

```ts
// Create — returns the created ClientSecret ENTITY (.data() for the record)
const created = await client.ClientSecret().create({
  expires_after: {},
  metadata: {},
})

```


## Error handling

Entity operations reject on failure, so wrap them in `try` / `catch`:

```ts
try {
  const usageList = await client.Usage().list()
  console.log(usageList.map((item) => item.data()))
} catch (err) {
  console.error('list failed:', err)
}
```

An operation answered `401` or `403` fails with the code
`request_status` and that status. Where the client put no credential on
the request and its `apikey` option is not set, the message ends by saying
so:
`request: 401: Unauthorized: the apikey option is not set`.
With auth switched off, it ends `auth is switched off for this client`
instead. The ending states a fact about the client's options, not about
what reached the server, so a credential added another way, such as
another header, a cookie, a hook or the caller's own transport, does not
change it. A request gets neither ending where the client put a credential
on it, from its options or from a header the call passed, or where it
carries a header the caller set in the `headers` option under the
scheme's own header name.
Nor does a client whose `secrets` feature is active, since the feature
places its credential after the step that decides the ending.

The low-level `direct()` method does **not** throw — it returns the
result envelope. Branch on `ok`; on failure `status` holds the HTTP status
(for error responses) and `err` holds the error:

```ts
const result = await client.direct({
  path: '/v1/sessions/{session_id}',
  method: 'GET',
  params: { session_id: 'example_id' },
})

if (!result.ok) {
  console.error('request failed:', result.status, result.err)
}
```


## How-to guides

### Make a direct HTTP request

For endpoints not covered by entity methods:

```ts
const result = await client.direct({
  path: '/v1/sessions/{session_id}',
  method: 'GET',
  params: { session_id: 'example' },
})

if (result.ok) {
  console.log(result.status)  // 200
  console.log(result.data)    // response body
}
```

### Prepare a request without sending it

```ts
const fetchdef = await client.prepare({
  path: '/v1/sessions/{session_id}',
  method: 'GET',
  params: { session_id: 'example' },
})

// Inspect before sending
console.log(fetchdef.url)
console.log(fetchdef.method)
console.log(fetchdef.headers)
```

### Use test mode

Create a mock client for unit testing — no server required:

```ts
const client = DotwaveSDK.test()

const usageList = await client.Usage().list()
// usageList is an array of Usage entities, one per mock record
console.log(usageList.map((usage) => usage.data()))
```

You can also use the instance method:

```ts
const client = new DotwaveSDK({ apikey: '...' })
const testClient = client.tester()
```

### Retain entity state across calls

Entity instances remember their last match and data:

```ts
const entity = client.Usage()

// First call runs the operation and stores its result
await entity.list()

// Subsequent calls reuse the stored state
const data = entity.data()
console.log(data)
```

### Add custom middleware

Pass features via the `extend` option. A feature is an object with a
`name`, an `init` method, and a method named after each pipeline stage it
hooks. It is installed, and its hooks fire, only while it is active:
`feature.<name>.active` decides, and where the options do not set it, the
object's own `active` flag does:

```ts
const logger = {
  name: 'logger',
  init() {},
  PreRequest(ctx: any) {
    console.log('Requesting:', ctx.spec.method, ctx.spec.path)
  },
  PreResponse(ctx: any) {
    console.log('Status:', ctx.out.request?.status)
  },
}

const client = new DotwaveSDK({
  apikey: '...',
  feature: { logger: { active: true } },
  extend: [logger],
})
```

### Run live tests

Create a `.env.local` file at the project root:

```
DOTWAVE_TEST_LIVE=TRUE
DOTWAVE_APIKEY=<your-key>
```

Each entity's tests also read `DOTWAVE_TEST_<ENTITY>_ENTID`, with the
entity's name in capitals: a JSON object of the ids of existing records, for
the tests that do not create their own.

Then run:

```bash
cd ts && npm test
```

Live entity tests continue independent operations after errors and attempt
supported cleanup. Their final result reports failures and missing prerequisites
after the remaining work completes. The model and test inputs determine which
API operations the generated scenarios cover.


## Reference

### DotwaveSDK

#### Constructor

```ts
new DotwaveSDK(options?: {
  apikey?: string
  base?: string
  prefix?: string
  suffix?: string
  feature?: Record<string, { active: boolean }>
  extend?: Feature[]
})
```

| Option | Type | Description |
| --- | --- | --- |
| `apikey` | string | The API key the client authenticates with. |
| `auth` | map | How the client sends its credential, set key by key in the rows that follow it. Null sends no credential, even where one is set. |
| `auth.basic` | boolean | Whether the API key is sent as an HTTP Basic credential. |
| `auth.in` | string | Where the credential is sent: `header`, `query` or `cookie`. Empty is the header. |
| `auth.name` | string | The header, query parameter or cookie that carries the credential. Empty is the name the API declares. |
| `auth.prefix` | string | The scheme word sent before the credential, such as `Bearer`. Empty sends the credential alone. |
| `base` | string | The base URL every request path is joined to. |
| `prefix` | string | A path added before every request path. |
| `server` | string \| map \| nil | The name of a declared server, or values for the variables in the base URL keyed by variable name. A non-empty base URL option wins. |
| `suffix` | string | A path added after every request path. |
| `headers` | map | Headers sent with every request, keyed by header name. |
| `params` | map | Default values for path and query parameters, keyed by parameter name. A value given on the call or the entity wins, and an operation never receives a parameter it does not declare. |
| `maxBuffer` | number \| nil | The most bytes a response body read into memory may hold. Unset, the client allows 16 MiB. |
| `system.fetch` | any | A transport function the client sends every request through, in place of its own. |
| `test.active` | boolean | Whether the client is in test mode. |
| `test.entity` | map | Test-mode settings, keyed by entity name. |
| `tls.ca` | string | A PEM certificate authority, trusted in place of the system's. |
| `tls.fingerprint` | string | The SHA-256 fingerprint of the one server certificate to trust. |
| `allow.method` | string | The HTTP methods the client may send, comma-separated. |
| `allow.op` | string | The operations the client may call, comma-separated, each an operation key such as `load` or `<entity>.<op>`. |
| `clean.active` | boolean | Whether the client masks credentials in everything it emits. |
| `clean.hint` | string | How many trailing characters of a masked value stay visible. |
| `clean.keys` | string | Field names whose values are masked, comma-separated, matched by containment ignoring case, `-` and `_`. |
| `clean.mask` | string | The text that replaces a masked value. |
| `clean.min` | string | The length of the shortest value the client registers for masking. |
| `clean.values` | string | Further values to mask wherever they appear, comma-separated. |
| `entity` | map | Settings per entity, keyed by entity name. |
| `extend` | any | Feature instances to add to the client, beside those its options switch on. |
| `feature` | map | Settings per feature, keyed by feature name. Each feature lists its own options. |
| `utility` | map | Utilities to use in place of the client's own, keyed by utility name. |

#### Methods

| Method | Returns | Description |
| --- | --- | --- |
| `options()` | `object` | Deep copy of current SDK options. |
| `utility()` | `Utility` | Deep copy of the SDK utility object. |
| `prepare(fetchargs?)` | `Promise<FetchDef>` | Build an HTTP request definition without sending it. |
| `direct(fetchargs?)` | `Promise<DirectResult>` | Build and send an HTTP request. |
| `ClientSecret(data?)` | `ClientSecretEntity` | Create a ClientSecret entity instance. |
| `Completion(data?)` | `CompletionEntity` | Create a Completion entity instance. |
| `Model(data?)` | `ModelEntity` | Create a Model entity instance. |
| `NormalizedMeterEvent(data?)` | `NormalizedMeterEventEntity` | Create a NormalizedMeterEvent entity instance. |
| `Openapi(data?)` | `OpenapiEntity` | Create an Openapi entity instance. |
| `Project(data?)` | `ProjectEntity` | Create a Project entity instance. |
| `Session(data?)` | `SessionEntity` | Create a Session entity instance. |
| `Usage(data?)` | `UsageEntity` | Create an Usage entity instance. |
| `tester(testopts?, sdkopts?)` | `DotwaveSDK` | Create a test-mode client instance. |

#### Static methods

| Method | Returns | Description |
| --- | --- | --- |
| `DotwaveSDK.test(testopts?, sdkopts?)` | `DotwaveSDK` | Create a test-mode client. |

### Entity interface

Each entity has only the operations its model declares; see its section below.

#### Methods

| Method | Signature | Description |
| --- | --- | --- |
| `load` | `load(reqmatch?, ctrl?): Promise<Entity>` | Load a single entity by match criteria, and return it. |
| `list` | `list(reqmatch?, ctrl?): Promise<Entity[]>` | List entities matching the criteria, one per record. |
| `create` | `create(reqdata?, ctrl?): Promise<Entity>` | Create a new entity, and return it. |
| `remove` | `remove(reqmatch?, ctrl?): Promise<Entity>` | Remove an entity, and return it marked as deleted. |
| `data` | `data(data?: Partial<Entity>): Entity` | Get or set entity data. |
| `match` | `match(match?: EntityMatch): EntityMatch` | Get or set entity match criteria. Its type, `<Name>Match`, takes any field of the record and any path parameter of the entity's routes. |
| `make` | `make(): Entity` | Create a new instance with the same options. |
| `client` | `client(): DotwaveSDK` | Return the parent SDK client. |
| `entopts` | `entopts(): object` | Return a copy of the entity options. |

#### Return values

Entity operations resolve to the entity itself — there is no result
envelope, and an entity's `data()` reads its record:

- `load` and `create` resolve to a single entity object.
- `list` resolves to an **array** of entity objects (iterate it directly;
  there is no `.data` and no `.ok`).
- `remove` resolves to the entity, marked as deleted.

On a failed request these methods **throw**, so wrap calls in
`try`/`catch` to handle errors. Only `direct()` returns the result
envelope described below.

### DirectResult shape

The `direct()` method returns:

```ts
{
  ok: boolean
  status: number
  headers: object
  data: any
  text?: string
}
```

`text` is the response body as it arrived, before parsing: empty when the
response has no body, and absent when the body is bytes rather than text or
the client is in test mode.
On error, `ok` is `false` and an `err` property contains the error.

### FetchDef shape

The `prepare()` method returns:

```ts
{
  url: string
  method: string
  headers: Record<string, string>
  body?: any
}
```

### Entities

#### ClientSecret

| Field | Description |
| --- | --- |
| `expires_after` |  |
| `expires_at` |  |
| `metadata` |  |
| `session` |  |
| `value` |  |

Operations: create.

API path: `/v1/live/client_secrets`

#### Completion

| Field | Description |
| --- | --- |
| `max_tokens` |  |
| `messages` |  |
| `model` |  |
| `stream` |  |
| `stream_options` |  |
| `tool_choice` |  |
| `tools` |  |

Operations: create.

API path: `/v1/chat/completions`

#### Model


Operations: list.

API path: `/v1/models`

#### NormalizedMeterEvent


API path: `/v1/usage/normalized-meter-events`

#### Openapi


Operations: load.

API path: `/v1/openapi.json`

#### Project

| Field | Description |
| --- | --- |
| `account_id` |  |
| `current_month_spend_usd` |  |
| `enabled_models` |  |
| `id` |  |
| `limits` |  |
| `name` |  |
| `object` |  |

Operations: load.

API path: `/v1/project`

#### Session

| Field | Description |
| --- | --- |
| `admitted_at` |  |
| `close_reason` |  |
| `closed_at` |  |
| `configuration` |  |
| `connected_at` |  |
| `created_at` |  |
| `expires_at` |  |
| `id` |  |
| `metadata` |  |
| `model` |  |
| `object` |  |
| `pool` |  |
| `project_id` |  |
| `region` |  |
| `status` |  |
| `usage` |  |

Operations: list, load, remove.

API path: `/v1/sessions`

#### Usage

| Field | Description |
| --- | --- |
| `cost_usd` |  |
| `key` |  |
| `usage` |  |

Operations: list.

API path: `/v1/usage`



## Entities


### ClientSecret

A short-lived credential that opens one session, so a browser never holds the API key: make one for a Live session, or with the realtime action one for a streaming transcription session.

Create an instance: `const client_secret = client.ClientSecret()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `expires_after` | `Record<string, any>` |  |
| `expires_at` | `number` |  |
| `metadata` | `Record<string, any>` |  |
| `session` | `Record<string, any>` |  |
| `value` | `string` |  |

#### Example: Create

```ts
const client_secret = await client.ClientSecret().create({
})
```


### Completion

A chat completion from .wave's text model. The answer is a server-sent event stream, which this SDK does not read yet: the call sends the request and then fails.

Create an instance: `const completion = client.Completion()`

#### Operations

| Method | Description |
| --- | --- |
| `create(data)` | Create a new entity with the given data. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `max_tokens` | `number` |  |
| `messages` | `any[]` |  |
| `model` | `string` |  |
| `stream` | `boolean` |  |
| `stream_options` | `any` |  |
| `tool_choice` | `any` |  |
| `tools` | `any` |  |

#### Example: Create

```ts
const completion = await client.Completion().create({
  messages: [],
  model: 'example_model',
  stream: true,
})
```


### Model

A model the project can open: list them.

Create an instance: `const model = client.Model()`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |

#### Example: List

```ts
const modelList = await client.Model().list()
```


### NormalizedMeterEvent

The project's metered usage events as newline-delimited JSON, read as bytes.

Create an instance: `const normalized_meter_event = client.NormalizedMeterEvent()`

#### Files

`NormalizedMeterEvent` keeps file content beside its record, in its unnamed binary slot.
The bytes never enter `data()`; the slot's handle,
`normalized_meter_event.binary()`, reads and writes them.

Read the slot:

```ts
const normalized_meter_event = client.NormalizedMeterEvent()
normalized_meter_event.match({  })

const content = await normalized_meter_event.binary().bytes()
```

[REFERENCE.md](REFERENCE.md) lists every method of the handle.


### Openapi

The OpenAPI document of the API itself: load it. It needs no key.

Create an instance: `const openapi = client.Openapi()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Example: Load

```ts
const openapi = await client.Openapi().load()
```


### Project

The project the key belongs to: its enabled models, its limits and the month's spend so far.

Create an instance: `const project = client.Project()`

#### Operations

| Method | Description |
| --- | --- |
| `load(match)` | Load a single entity by match criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `account_id` | `string` |  |
| `current_month_spend_usd` | `number` |  |
| `enabled_models` | `any[]` |  |
| `id` | `string` |  |
| `limits` | `Record<string, any>` |  |
| `name` | `string` |  |
| `object` | `string` |  |

#### Example: Load

```ts
const project = await client.Project().load({ id: 'project_id' })
```


### Session

The record of one session, with its status, timings, close reason and usage: list them by time and status, read one, or delete one.

Create an instance: `const session = client.Session()`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |
| `load(match)` | Load a single entity by match criteria. |
| `remove(match)` | Remove the matching entity. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `admitted_at` | `any` |  |
| `close_reason` | `any` |  |
| `closed_at` | `any` |  |
| `configuration` | `Record<string, any>` |  |
| `connected_at` | `any` |  |
| `created_at` | `number` |  |
| `expires_at` | `number` |  |
| `id` | `string` |  |
| `metadata` | `Record<string, any>` |  |
| `model` | `string` |  |
| `object` | `string` |  |
| `pool` | `string` |  |
| `project_id` | `string` |  |
| `region` | `string` |  |
| `status` | `string` |  |
| `usage` | `Record<string, any>` |  |

#### Example: Load

```ts
const session = await client.Session().load({ id: 'session_id' })
```

#### Example: List

```ts
const sessionList = await client.Session().list()
```


### Usage

The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.

Create an instance: `const usage = client.Usage()`

#### Operations

| Method | Description |
| --- | --- |
| `list(match)` | List entities matching the criteria. |

#### Fields

| Field | Type | Description |
| --- | --- | --- |
| `cost_usd` | `number` |  |
| `key` | `string` |  |
| `usage` | `Record<string, any>` |  |

#### Example: List

```ts
const usageList = await client.Usage().list()
```

## Features

This SDK ships 9 optional features.
Each is **inactive until you switch it on**, so an SDK you have not
configured behaves exactly as if none of them existed, with no measurable overhead.

Activate a feature by name in the `feature` client option:

| Feature | What it does |
|---|---|
| [`debug`](#debug) | Debug capture |
| [`idempotency`](#idempotency) | Idempotency |
| [`metrics`](#metrics) | Metrics |
| [`paging`](#paging) | Paging |
| [`ratelimit`](#ratelimit) | Rate limiting |
| [`retry`](#retry) | Retry |
| [`secrets`](#secrets) | Secrets |
| [`test`](#test) | Test transport |
| [`timeout`](#timeout) | Timeout |

> **Order matters for `ratelimit`, `retry`, `secrets`, `timeout`.** These wrap the
> transport, so each one wraps whatever is already installed: the order you
> activate them in IS the nesting order. Activating them as an ordered list
> rather than a map is what fixes that order.

### debug

Debug capture.

| Option | Default |
|---|---|
| `active` | `false` |
| `max` | `100` |
| `redact` | `['authorization', 'cookie', 'set-cookie', 'api-key', 'apikey', 'x-api-key', 'idempotency-key']` |
| `trace` | `false` |

| Option | Type |
|---|---|
| `now` | function |
| `onEntry` | function |

Set `feature.debug.active` to enable it, then override any of the options above.

### idempotency

Idempotency.

| Option | Default |
|---|---|
| `active` | `false` |
| `header` | `'Idempotency-Key'` |
| `methods` | `['POST', 'PUT', 'PATCH', 'DELETE']` |
| `ops` | `['create', 'update', 'remove']` |

| Option | Type |
|---|---|
| `keygen` | function |

Set `feature.idempotency.active` to enable it, then override any of the options above.

### metrics

Metrics.

| Option | Default |
|---|---|
| `active` | `false` |

| Option | Type |
|---|---|
| `now` | function |
| `sink` | function |

Set `feature.metrics.active` to enable it, then override any of the options above.

### paging

Paging.

| Option | Default |
|---|---|
| `active` | `false` |
| `afterVar` | `'after'` |
| `cursorParam` | `'cursor'` |
| `firstVar` | `'first'` |
| `limitParam` | `'limit'` |
| `next` | `'auto'` |
| `pageParam` | `'page'` |
| `startPage` | `1` |

| Option | Type |
|---|---|
| `limit` | number |
| `ops` | list |

Set `feature.paging.active` to enable it, then override any of the options above.

### ratelimit

Rate limiting.

| Option | Default |
|---|---|
| `active` | `false` |
| `rate` | `5` |

| Option | Type |
|---|---|
| `burst` | number |
| `now` | function |
| `sleep` | function |

Set `feature.ratelimit.active` to enable it, then override any of the options above.

`ratelimit` wraps the transport, so its position among the other
transport features decides what it sees. A feature activated later wraps one
activated earlier.

### retry

Retry.

| Option | Default |
|---|---|
| `active` | `false` |
| `factor` | `2` |
| `maxDelay` | `2000` |
| `minDelay` | `50` |
| `retries` | `2` |
| `statuses` | `[408, 425, 429, 500, 502, 503, 504]` |

| Option | Type |
|---|---|
| `jitter` | boolean |
| `sleep` | function |

Set `feature.retry.active` to enable it, then override any of the options above.

`retry` wraps the transport, so its position among the other
transport features decides what it sees. A feature activated later wraps one
activated earlier.

### secrets

Secrets.

| Option | Default |
|---|---|
| `active` | `false` |
| `cache` | `true` |
| `exchange` | `{active: false, clientid: '', clientsecret: '', grant: 'refresh_token', method: 'POST', path: 'auth/token', redirect: 'refuse', refresh: '', request: 'refresh_token', response: 'access_token', retries: 1, scope: '', statuses: [401], url: ''}` |
| `name` | `'apikey'` |
| `providers` | `[]` |

Set `feature.secrets.active` to enable it, then override any of the options above.

`secrets` wraps the transport, so its position among the other
transport features decides what it sees. A feature activated later wraps one
activated earlier.

### test

Test transport.

| Option | Default |
|---|---|
| `active` | `false` |

| Option | Type |
|---|---|
| `binary` | map |
| `entity` | map |
| `net` | map |

Set `feature.test.active` to enable it, then override any of the options above.

### timeout

Timeout.

| Option | Default |
|---|---|
| `active` | `false` |
| `ms` | `30000` |

| Option | Type |
|---|---|
| `clearTimer` | function |
| `now` | function |
| `setTimer` | function |

Set `feature.timeout.active` to enable it, then override any of the options above.

`timeout` wraps the transport, so its position among the other
transport features decides what it sees. A feature activated later wraps one
activated earlier.


## Advanced

> The sections above cover everyday use. The material below explains the
> SDK's internals — useful when extending it with custom features, but not
> needed for normal use.

### The operation pipeline

Every entity operation follows a six-stage pipeline. Each stage fires a
feature hook before executing:

```
PrePoint → PreSpec → PreRequest → PreResponse → PreResult → PreDone
```

- **PrePoint**: Resolves which API endpoint to call based on the operation name and entity configuration.
- **PreSpec**: Builds the HTTP spec — URL, method, headers, body — from the resolved point and the caller's parameters.
- **PreRequest**: Sends the HTTP request. Features can intercept here to replace the transport.
- **PreResponse**: Parses the raw HTTP response.
- **PreResult**: Extracts the business data from the parsed response.
- **PreDone**: Final stage before returning to the caller. Entity state (match, data) is updated here.

If any stage errors, the pipeline short-circuits and the error surfaces
to the caller — see [Error handling](#error-handling) for how that looks
in this language.

### Features and hooks

Features are the extension mechanism. A feature is an object with a
`name`, an `init` method, and a method named after each pipeline stage
it hooks; each method receives the context. A feature passed in `extend`
is installed, and its hooks fire, only while it is active:
`feature.<name>.active` decides, and where the options do not set it, the
feature's own `active` flag does.

The SDK ships with built-in features:

- **DebugFeature**: Debug capture
- **IdempotencyFeature**: Idempotency
- **MetricsFeature**: Metrics
- **PagingFeature**: Paging
- **RatelimitFeature**: Rate limiting
- **RetryFeature**: Retry
- **SecretsFeature**: Secrets
- **TestFeature**: Test transport
- **TimeoutFeature**: Timeout

Features are initialized in order. Hooks fire in the order features
were added, so later features can override earlier ones.

### Module structure

```
dotwave/
├── src/
│   ├── DotwaveSDK.ts        # Main SDK class
│   ├── entity/             # Entity implementations
│   ├── feature/            # Feature implementations
│   └── utility/            # Utility functions
├── test/                   # Test suites
└── dist/                   # Compiled output
```

Import the SDK from the package root:

```ts
import { DotwaveSDK } from '@voxgig-sdk/dotwave-sdk'
```

### Entity state

Entity instances are stateful. After a successful `list`, the entity
stores the returned data and match criteria internally. Subsequent
calls on the same instance can rely on this state.

```ts
const usage = client.Usage()
await usage.list()

// usage.data() now returns the usage data from the last `list`
// usage.match() returns the last match criteria
```

Call `make()` to create a fresh instance with the same configuration
but no stored state.

### Direct vs entity access

The entity interface handles URL construction, parameter placement,
and response parsing automatically. Use it for the operations each
entity declares.

The `direct` method gives full control over the HTTP request. Use it
for non-standard endpoints, bulk operations, or any path not modelled
as an entity. The `prepare` method is useful for debugging — it
shows exactly what `direct` would send.


## Full Reference

See [REFERENCE.md](REFERENCE.md) for complete API reference
documentation including all method signatures, entity field schemas,
and detailed usage examples.
