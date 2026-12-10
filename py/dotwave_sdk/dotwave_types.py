# Typed models for the Dotwave SDK.
#
# GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
# params (op.<name>.points[].g.params[]). Field/param types come from the
# canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
# @voxgig/apidef VALID_CANON). Do not edit by hand.
#
# These are TypedDicts, not dataclasses: the SDK ops return/accept plain dicts
# at runtime, and a TypedDict IS a dict shape, so the types match the runtime.
# Optional (req:false) keys are modelled as TypedDict key-optionality
# (total=False), split into a required base + total=False subclass when a type
# has both required and optional keys.

from __future__ import annotations

from typing import TypedDict, Any


class ClientSecretRequired(TypedDict):
    expires_at: int
    session: dict
    value: str


class ClientSecret(ClientSecretRequired, total=False):
    expires_after: dict
    metadata: dict


class ClientSecretCreateData(TypedDict, total=False):
    expires_after: dict
    metadata: dict
    session: dict


class CompletionRequired(TypedDict):
    messages: list
    model: str
    stream: bool


class Completion(CompletionRequired, total=False):
    max_tokens: int
    stream_options: Any
    tool_choice: Any
    tools: Any


class CompletionCreateDataRequired(TypedDict):
    messages: list
    model: str
    stream: bool


class CompletionCreateData(CompletionCreateDataRequired, total=False):
    max_tokens: int
    stream_options: Any
    tool_choice: Any
    tools: Any


class Model(TypedDict):
    pass


class ModelListMatch(TypedDict):
    pass


class NormalizedMeterEvent(TypedDict):
    pass


NormalizedMeterEventLoadMatch = TypedDict('NormalizedMeterEventLoadMatch', {
    "from": Any,
    "to": Any,
}, total=False)


class Openapi(TypedDict):
    pass


class OpenapiLoadMatch(TypedDict):
    pass


class Project(TypedDict):
    account_id: str
    current_month_spend_usd: float
    enabled_models: list
    id: str
    limits: dict
    name: str
    object: str


class ProjectLoadMatch(TypedDict, total=False):
    account_id: str
    current_month_spend_usd: float
    enabled_models: list
    id: str
    limits: dict
    name: str
    object: str


class Session(TypedDict):
    admitted_at: Any
    close_reason: Any
    closed_at: Any
    configuration: dict
    connected_at: Any
    created_at: int
    expires_at: int
    id: str
    metadata: dict
    model: str
    object: str
    pool: str
    project_id: str
    region: str
    status: str
    usage: dict


class SessionLoadMatch(TypedDict):
    id: str


SessionListMatch = TypedDict('SessionListMatch', {
    "cursor": Any,
    "from": Any,
    "status": Any,
    "to": Any,
}, total=False)


class SessionRemoveMatch(TypedDict):
    id: str


class Usage(TypedDict):
    cost_usd: float
    key: str
    usage: dict


UsageLoadMatch = TypedDict('UsageLoadMatch', {
    "from": Any,
    "to": Any,
}, total=False)


UsageListMatch = TypedDict('UsageListMatch', {
    "from": Any,
    "group_by": str,
    "to": Any,
}, total=False)
