# API Definition

`dotwave-openapi.json` is .wave's published OpenAPI definition for the .wave Live API v1,
vendored byte for byte.

| | |
|---|---|
| Source | https://dotwave.ai/docs/api/openapi.json (the API reference at https://dotwave.ai/docs/api/ links it as the OpenAPI document) |
| Fetched | 2026-12-10T19:29:40Z (`last-modified: Thu, 10 Dec 2026 19:26:49 GMT`) |
| Size | 92928 bytes |
| sha256 | `d771fb45b62447160803d62c61fea9dc22c649c6e027e86997a580bdcb037c66` |
| Version | `info.version` v1, OpenAPI 3.1.0: 12 paths, 13 operations, 35 named schemas |
| Other copy | The API serves the same definition at https://api.dotwave.ai/v1/openapi.json (92959 bytes, sha256 `57e80b62c8501dca443f16fee60b6f330121c8e7cb5c63c7d4486c415d4017f4`). It differs only in having no `servers` entry and in writing ten numeric limits as floats (`600.0` for `600`). |
| Terms | The definition declares no `license` and no `termsOfService`. .wave's terms of service (https://dotwave.ai/terms, effective 2026-09-21, Dollyglot, Inc.) govern the use of the service by account holders. They say .wave owns its documentation, and they do not address copies of the definition or API clients. The site's `robots.txt` allows everything. |

The base URL is the definition's own `servers[0]`, `https://api.dotwave.ai`. Every route
carries the `/v1` prefix in its path.

The definition also carries an `x-live-protocol` object describing the Live API's WebSocket.
The WebSocket protocols themselves (`/v1/live/sessions`, `/v1/realtime`, `/v1/listen`) are not
OpenAPI operations, so they are outside this definition and outside this SDK.
