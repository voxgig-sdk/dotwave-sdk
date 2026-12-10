# Dotwave PHP SDK Reference

Complete API reference for the Dotwave PHP SDK.


## DotwaveSDK

### Constructor

```php
require_once __DIR__ . '/dotwave_sdk.php';

$client = new DotwaveSDK($options);
```

Create a new SDK client instance.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `$options` | `array` | SDK configuration options. |
| `$options["apikey"]` | `string` | API key for authentication. |
| `$options["base"]` | `string` | Base URL of the API server. |
| `$options["prefix"]` | `string` | URL path prefix prepended to all requests. |
| `$options["suffix"]` | `string` | URL path suffix appended to all requests. |
| `$options["headers"]` | `array` | Headers sent with every request. |
| `$options["params"]` | `array` | Defaults for the path and query parameters an operation declares, keyed by the model's name or the API's: used where the call and the entity give none, and for the placeholders of a direct request's path. A parameter no operation declares is never sent. |
| `$options["feature"]` | `array` | Feature activation flags. |
| `$options["extend"]` | `array` | Additional feature instances to load. |
| `$options["system"]` | `array` | System overrides, such as a custom fetch function. |
| `$options["tls"]` | `array` | Trust for the transport's TLS: `fingerprint`, the server certificate's SHA-256, bare or colon-paired, or `ca`, a PEM trusted as the authority. Verification stays on. |


### Static Methods

#### `DotwaveSDK::test($testopts = null, $sdkopts = null)`

Create a test client with mock features active. Both arguments may be `null`.

```php
$client = DotwaveSDK::test();
```


### Instance Methods

#### `ClientSecret($data = null)`

Create a new `ClientSecretEntity` instance. Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Completion($data = null)`

Create a new `CompletionEntity` instance. Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Model($data = null)`

Create a new `ModelEntity` instance. Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `NormalizedMeterEvent($data = null)`

Create a new `NormalizedMeterEventEntity` instance. Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Openapi($data = null)`

Create a new `OpenapiEntity` instance. Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Project($data = null)`

Create a new `ProjectEntity` instance. Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Session($data = null)`

Create a new `SessionEntity` instance. Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `Usage($data = null)`

Create a new `UsageEntity` instance. Pass `null` for none.
Its `active` member is an entity option; any other member starts the
entity's match, such as a parent path parameter.

#### `options_map(): array`

Return a deep copy of the current SDK options.

#### `get_utility(): DotwaveUtility`

Return a copy of the SDK utility object.

#### `direct(array $fetchargs = []): array`

Make a direct HTTP request to any API endpoint. This is the raw-HTTP escape
hatch: it does **not** throw. It returns a result array
`["ok" => bool, "status" => int, "headers" => array, "data" => mixed, "text" => string]`, or
`["ok" => false, "err" => \Exception]` on failure. Branch on `$result["ok"]`.

**Parameters:**

| Name | Type | Description |
| --- | --- | --- |
| `$fetchargs["path"]` | `string` | URL path with optional `{param}` placeholders. |
| `$fetchargs["method"]` | `string` | HTTP method (default: `"GET"`). |
| `$fetchargs["params"]` | `array` | Path parameter values for `{param}` substitution. |
| `$fetchargs["query"]` | `array` | Query string parameters. |
| `$fetchargs["headers"]` | `array` | Request headers (merged with defaults). |
| `$fetchargs["body"]` | `mixed` | Request body (arrays are JSON-serialized). |
| `$fetchargs["ctrl"]` | `array` | Control options. |

**Returns:** `array` — the result dict (see above); never throws.

#### `prepare(array $fetchargs = []): mixed`

Prepare a fetch definition without sending the request. Returns the
`$fetchdef` array. Throws on error.


---

## ClientSecretEntity

A short-lived credential that opens one session, so a browser never holds the API key: make one for a Live session, or with the realtime action one for a streaming transcription session.

```php
$client_secret = $client->ClientSecret();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `expires_after` | `array` | No |  |
| `expires_at` | `int` | Yes |  |
| `metadata` | `array` | No |  |
| `session` | `array` | Yes |  |
| `value` | `string` | Yes |  |

### Field Usage by Operation

| Field | create |
| --- | --- |
| `expires_after` | - |
| `expires_at` | - |
| `metadata` | - |
| `session` | Yes |
| `value` | - |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->ClientSecret()->create([
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): ClientSecretEntity`

Create a new `ClientSecretEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## CompletionEntity

A chat completion from .wave's text model. The answer is a server-sent event stream, which this SDK does not read yet: the call sends the request and then fails.

```php
$completion = $client->Completion();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `max_tokens` | `int` | No |  |
| `messages` | `array` | Yes |  |
| `model` | `string` | Yes |  |
| `stream` | `bool` | Yes |  |
| `stream_options` | `mixed` | No |  |
| `tool_choice` | `mixed` | No |  |
| `tools` | `mixed` | No |  |

### Operations

#### `create(array $reqdata, ?array $ctrl = null): mixed`

Create a new entity with the given data. Returns the created entity and throws on error.

```php
$result = $client->Completion()->create([
  "messages" => [], // array
  "model" => "example_model", // string
  "stream" => true, // bool
]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): CompletionEntity`

Create a new `CompletionEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## ModelEntity

A model the project can open: list them.

```php
$model = $client->Model();
```

### Operations

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->Model()->list();
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): ModelEntity`

Create a new `ModelEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## NormalizedMeterEventEntity

The project's metered usage events as newline-delimited JSON, read as bytes.

```php
$normalized_meter_event = $client->NormalizedMeterEvent();
```

### Files

This entity keeps file content in a binary slot beside its record. A slot's
bytes never enter `data_get()`: they move through the slot's handle,
`$normalized_meter_event->binary()`, and each call of the handle is one run
of the entity's own operation on the slot's endpoint, so every pipeline
hook and every active feature applies to it.

| Slot | Read by | Written by | Media type |
| --- | --- | --- | --- |
| (unnamed) | `load` |  | `application/x-ndjson` |

#### Handle methods

| Method | Resolves to | Description |
| --- | --- | --- |
| `bytes(?array $opts = null, ?array $ctrl = null)` | `string` | The whole content as a binary `string`, within `maxBuffer`. |
| `put(mixed $source, ?array $opts = null, ?array $ctrl = null)` | `NormalizedMeterEventEntity` | Sends a source as the content, and returns the entity. |

`bytes()` reads the whole content into memory, within the client's `maxBuffer` option, and `put()` sends content held in memory.
The control, `$ctrl`, takes the caller's `"signal"`: a callable answering true once the call is cancelled.
A slot the entity does not have fails with `binary_slot_unknown`, and a
read or a write the slot does not offer with `binary_slot_direction`.

Read a slot:

```php
$normalized_meter_event = $client->NormalizedMeterEvent();
$normalized_meter_event->match_set([]);

$content = $normalized_meter_event->binary()->bytes();
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): NormalizedMeterEventEntity`

Create a new `NormalizedMeterEventEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## OpenapiEntity

The OpenAPI document of the API itself: load it. It needs no key.

```php
$openapi = $client->Openapi();
```

### Operations

#### `load(array $reqmatch, ?array $ctrl = null): mixed`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and throws on error.

```php
$result = $client->Openapi()->load();
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): OpenapiEntity`

Create a new `OpenapiEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## ProjectEntity

The project the key belongs to: its enabled models, its limits and the month's spend so far.

```php
$project = $client->Project();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `account_id` | `string` | Yes |  |
| `current_month_spend_usd` | `float` | Yes |  |
| `enabled_models` | `array` | Yes |  |
| `id` | `string` | Yes |  |
| `limits` | `array` | Yes |  |
| `name` | `string` | Yes |  |
| `object` | `string` | Yes |  |

### Operations

#### `load(array $reqmatch, ?array $ctrl = null): mixed`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and throws on error.

```php
$result = $client->Project()->load(["id" => "project_id"]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): ProjectEntity`

Create a new `ProjectEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## SessionEntity

The record of one session, with its status, timings, close reason and usage: list them by time and status, read one, or delete one.

```php
$session = $client->Session();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `admitted_at` | `mixed` | Yes |  |
| `close_reason` | `mixed` | Yes |  |
| `closed_at` | `mixed` | Yes |  |
| `configuration` | `array` | Yes |  |
| `connected_at` | `mixed` | Yes |  |
| `created_at` | `int` | Yes |  |
| `expires_at` | `int` | Yes |  |
| `id` | `string` | Yes |  |
| `metadata` | `array` | Yes |  |
| `model` | `string` | Yes |  |
| `object` | `string` | Yes |  |
| `pool` | `string` | Yes |  |
| `project_id` | `string` | Yes |  |
| `region` | `string` | Yes |  |
| `status` | `string` | Yes |  |
| `usage` | `array` | Yes |  |

### Operations

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->Session()->list();
```

#### `load(array $reqmatch, ?array $ctrl = null): mixed`

Load a single entity matching the given criteria. Returns the entity, whose record `data_get()` reads, and throws on error.

```php
$result = $client->Session()->load(["id" => "session_id"]);
```

#### `remove(array $reqmatch, ?array $ctrl = null): mixed`

Remove the entity matching the given criteria. Returns the entity, marked as deleted, and throws on error.

```php
$result = $client->Session()->remove(["id" => "session_id"]);
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): SessionEntity`

Create a new `SessionEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## UsageEntity

The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.

```php
$usage = $client->Usage();
```

### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cost_usd` | `float` | Yes |  |
| `key` | `string` | Yes |  |
| `usage` | `array` | Yes |  |

### Operations

#### `list(?array $reqmatch = null, ?array $ctrl = null): mixed`

List entities matching the given criteria (call with no argument to list all). Returns an array of entities, one per record, and throws on error.

```php
$results = $client->Usage()->list();
```

### Common Methods

#### `data_get(): array`

Get the entity data. Returns a copy of the current data.

#### `data_set($data): void`

Set the entity data.

#### `match_get(): array`

Get the entity match criteria.

#### `match_set($match): void`

Set the entity match criteria.

#### `make(): UsageEntity`

Create a new `UsageEntity` instance with the same client and
options.

#### `get_name(): string`

Return the entity name.


---

## Client options

A client takes these options when it is created. Where you leave one out, it
starts from the default shown: the SDK's own configuration where it sets one,
else the option schema's.
A dotted name is a key inside a block, so `allow.method` is the
`method` key of `allow`.
A credential's default is never printed.

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `allow.method` | string | `'GET,PUT,POST,PATCH,DELETE,OPTIONS'` | The HTTP methods the client may send, comma-separated. |
| `allow.op` | string | `'create,update,patch,load,list,remove,command,direct,graphql'` | The operations the client may call, comma-separated, each an operation key such as `load` or `<entity>.<op>`. |
| `apikey` | string | none | The API key the client authenticates with. |
| `auth` | map | `{basic: false, in: '', name: 'x-api-key', prefix: '', scheme: ''}` | How the client sends its credential, set key by key in the `auth.*` rows. Null sends no credential, even where one is set. |
| `auth.basic` | boolean | `false` | Whether the API key is sent as an HTTP Basic credential. |
| `auth.in` | string | `''` | Where the credential is sent: `header`, `query` or `cookie`. Empty is the header. |
| `auth.name` | string | `'x-api-key'` | The header, query parameter or cookie that carries the credential. Empty is the name the API declares. |
| `auth.prefix` | string | `''` | The scheme word sent before the credential, such as `Bearer`. Empty sends the credential alone. |
| `base` | string | `'https://api.dotwave.ai'` | The base URL every request path is joined to. |
| `clean.active` | boolean | `true` | Whether the client masks credentials in everything it emits. |
| `clean.hint` | string | `'0'` | How many trailing characters of a masked value stay visible. |
| `clean.keys` | string | `'key,secret,token,refresh,password,passwd,authorization,cookie,credential,signature'` | Field names whose values are masked, comma-separated, matched by containment ignoring case, `-` and `_`. |
| `clean.mask` | string | `'[redacted]'` | The text that replaces a masked value. |
| `clean.min` | string | `'4'` | The length of the shortest value the client registers for masking. |
| `clean.values` | string | `''` | Further values to mask wherever they appear, comma-separated. |
| `entity` | map | none | Settings per entity, keyed by entity name. |
| `extend` | any | none | Feature instances to add to the client, beside those its options switch on. |
| `feature` | map | none | Settings per feature, keyed by feature name. Each feature lists its own options. |
| `headers` | map | `{content-type: 'application/json'}` | Headers sent with every request, keyed by header name. |
| `maxBuffer` | number \| nil | none | The most bytes a response body read into memory may hold. Unset, the client allows 16 MiB. |
| `params` | map | none | Default values for path and query parameters, keyed by parameter name. A value given on the call or the entity wins, and an operation never receives a parameter it does not declare. |
| `prefix` | string | `''` | A path added before every request path. |
| `server` | string \| map \| nil | none | The name of a declared server, or values for the variables in the base URL keyed by variable name. A non-empty `base` wins. |
| `suffix` | string | `''` | A path added after every request path. |
| `system.fetch` | any | none | A transport function the client sends every request through, in place of its own. |
| `test.active` | boolean | `false` | Whether the client is in test mode. |
| `test.entity` | map | none | Test-mode settings, keyed by entity name. |
| `tls.ca` | string | `''` | A PEM certificate authority, trusted in place of the system's. |
| `tls.fingerprint` | string | `''` | The SHA-256 fingerprint of the one server certificate to trust. |
| `utility` | map | none | Utilities to use in place of the client's own, keyed by utility name. |


---

## Features

| Feature | Version | Description |
| --- | --- | --- |
| `debug` | 0.0.1 | Debug capture |
| `idempotency` | 0.0.1 | Idempotency |
| `metrics` | 0.0.1 | Metrics |
| `paging` | 0.0.1 | Paging |
| `ratelimit` | 0.0.1 | Rate limiting |
| `retry` | 0.0.1 | Retry |
| `secrets` | 0.1.0 | Secrets |
| `test` | 0.0.1 | Test transport |
| `timeout` | 0.0.1 | Timeout |


Features are activated via the `feature` option:

```php
$client = new DotwaveSDK([
  "feature" => [
    "debug" => ["active" => true],
    "idempotency" => ["active" => true],
    "metrics" => ["active" => true],
    "paging" => ["active" => true],
    "ratelimit" => ["active" => true],
    "retry" => ["active" => true],
    "secrets" => ["active" => true],
    "test" => ["active" => true],
    "timeout" => ["active" => true],
  ],
]);
```


### Configuring features

Each feature is inactive until switched on, and an SDK with no feature
configured does no feature work at all.
Every option below keeps its default unless you name it.

The array form of `feature` is significant: several features wrap the
transport, and the order you list them in is the order they nest.

#### Ordering

`ratelimit`, `retry`, `secrets`, `timeout` wrap the transport. Each
wraps whatever is already installed, so **activation order is nesting order**:
a feature activated later sits OUTSIDE one activated earlier, and sees the call
first.

That decides behaviour, not just sequence: a feature that short-circuits the
call stops every feature nested inside it from
ever seeing that call.

`debug`, `idempotency`, `metrics`, `paging` attach to pipeline hooks
rather than the transport, so their order does not affect what they observe.

#### `debug`

Debug capture.

**Configuration**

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

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.debug.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `idempotency`

Idempotency.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `header` | `'Idempotency-Key'` |
| `methods` | `['POST', 'PUT', 'PATCH', 'DELETE']` |
| `ops` | `['create', 'update', 'remove']` |

| Option | Type |
|---|---|
| `keygen` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.idempotency.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `metrics`

Metrics.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |

| Option | Type |
|---|---|
| `now` | function |
| `sink` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.metrics.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `paging`

Paging.

**Configuration**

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

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.paging.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Attaches to pipeline hooks, not the transport, so activation order does
  not change what it observes.
- Inactive by default: leaving it out costs nothing at runtime.

#### `ratelimit`

Rate limiting.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `rate` | `5` |

| Option | Type |
|---|---|
| `burst` | number |
| `now` | function |
| `sleep` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.ratelimit.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Inactive by default: leaving it out costs nothing at runtime.

#### `retry`

Retry.

**Configuration**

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

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.retry.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Inactive by default: leaving it out costs nothing at runtime.

#### `secrets`

Secrets.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `cache` | `true` |
| `exchange` | `{active: false, clientid: '', clientsecret: '', grant: 'refresh_token', method: 'POST', path: 'auth/token', redirect: 'refuse', refresh: '', request: 'refresh_token', response: 'access_token', retries: 1, scope: '', statuses: [401], url: ''}` |
| `name` | `'apikey'` |
| `providers` | `[]` |

**Usage**

Set `feature.secrets.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Also attaches to pipeline hooks.
- Inactive by default: leaving it out costs nothing at runtime.

#### `test`

Test transport.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |

| Option | Type |
|---|---|
| `binary` | map |
| `entity` | map |
| `net` | map |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.test.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Installs the BASE transport that the wrapping features wrap, so it must be
  activated before them.
- Also attaches to pipeline hooks.
- Inactive by default: leaving it out costs nothing at runtime.

#### `timeout`

Timeout.

**Configuration**

| Option | Default |
|---|---|
| `active` | `false` |
| `ms` | `30000` |

| Option | Type |
|---|---|
| `clearTimer` | function |
| `now` | function |
| `setTimer` | function |

These take no default: the feature behaves one way when you supply them and
another when you do not.

**Usage**

Set `feature.timeout.active` to true in the client options, and override any option above in the same entry. Every option keeps
its default unless you name it.

**Considerations**

- Wraps the transport: its place in the activation order decides what it
  sees. See [Ordering](#ordering) above.
- Inactive by default: leaving it out costs nothing at runtime.

