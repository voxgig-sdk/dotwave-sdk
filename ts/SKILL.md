---
name: dotwave-sdk-ts
description: "Call the .wave API through its generated SDK for TypeScript: build a client, test offline with the mock client, and use its entities (ClientSecret, Completion, Model, NormalizedMeterEvent, Openapi, Project, Session, Usage). Use when writing or changing code that calls this API."
---

# Dotwave SDK for TypeScript

.wave runs models for real-time AI: full-duplex voice conversations, streaming speech-to-text and chat completions. Its REST API makes the short-lived client secrets that open a session's WebSocket from a browser, lists the models a project can use, and reads the project's limits, session records and usage.

## Set up

- TypeScript: install it from the release tag at https://github.com/voxgig-sdk/dotwave-sdk/tags. The test client is `DotwaveSDK.test()`.

## Rules

- Every entity operation returns the entity, not plain data: `list`
  returns one entity per record, and the record is read through the
  entity's data accessor.
- The test client answers from an in-memory mock, with no network and no
  credentials, so a first test needs neither.
- The client's direct method sends a request to a route no entity
  covers, and its prepare method builds the request without sending it.

## Entities

### ClientSecret

A short-lived credential that opens one session, so a browser never holds the API key: make one for a Live session, or with the realtime action one for a streaming transcription session.

| Operation | Method | Route |
| --- | --- | --- |
| `create` | POST | `/v1/live/client_secrets` |

### Completion

A chat completion from .wave's text model. The answer is a server-sent event stream, which this SDK does not read yet: the call sends the request and then fails.

| Operation | Method | Route |
| --- | --- | --- |
| `create` | POST | `/v1/chat/completions` |

### Model

A model the project can open: list them.

| Operation | Method | Route |
| --- | --- | --- |
| `list` | GET | `/v1/models` |

### NormalizedMeterEvent

The project's metered usage events as newline-delimited JSON, read as bytes.

No operation; reach its routes with `direct()`.

### Openapi

The OpenAPI document of the API itself: load it. It needs no key.

| Operation | Method | Route |
| --- | --- | --- |
| `load` | GET | `/v1/openapi.json` |

### Project

The project the key belongs to: its enabled models, its limits and the month's spend so far.

| Operation | Method | Route |
| --- | --- | --- |
| `load` | GET | `/v1/project` |

### Session

The record of one session, with its status, timings, close reason and usage: list them by time and status, read one, or delete one.

| Operation | Method | Route |
| --- | --- | --- |
| `list` | GET | `/v1/sessions` |
| `load` | GET | `/v1/sessions/{session_id}` |
| `remove` | DELETE | `/v1/sessions/{session_id}` |

### Usage

The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.

| Operation | Method | Route |
| --- | --- | --- |
| `list` | GET | `/v1/usage` |

## Reference

README.md and REFERENCE.md beside this file give every signature and example.
