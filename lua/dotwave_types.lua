-- Typed models for the Dotwave SDK (LuaLS annotations).
--
-- GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
-- params (op.<name>.points[].g.params[]). Field/param types come from the
-- canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
-- @voxgig/apidef VALID_CANON). Annotations only — no runtime effect. Do not
-- edit by hand.

---@class ClientSecret
---@field expires_after? table
---@field expires_at number
---@field metadata? table
---@field session table
---@field value string

---@class ClientSecretCreateData
---@field expires_after? table
---@field metadata? table
---@field session? table

---@class Completion
---@field max_tokens? number
---@field messages table
---@field model string
---@field stream boolean
---@field stream_options? any
---@field tool_choice? any
---@field tools? any

---@class CompletionCreateData
---@field max_tokens? number
---@field messages table
---@field model string
---@field stream boolean
---@field stream_options? any
---@field tool_choice? any
---@field tools? any

---@class Model

---@class ModelListMatch

---@class NormalizedMeterEvent

---@class NormalizedMeterEventLoadMatch
---@field from? any
---@field to? any

---@class Openapi

---@class OpenapiLoadMatch

---@class Project
---@field account_id string
---@field current_month_spend_usd number
---@field enabled_models table
---@field id string
---@field limits table
---@field name string
---@field object string

---@class ProjectLoadMatch
---@field account_id? string
---@field current_month_spend_usd? number
---@field enabled_models? table
---@field id? string
---@field limits? table
---@field name? string
---@field object? string

---@class Session
---@field admitted_at any
---@field close_reason any
---@field closed_at any
---@field configuration table
---@field connected_at any
---@field created_at number
---@field expires_at number
---@field id string
---@field metadata table
---@field model string
---@field object string
---@field pool string
---@field project_id string
---@field region string
---@field status string
---@field usage table

---@class SessionLoadMatch
---@field id string

---@class SessionListMatch
---@field cursor? any
---@field from? any
---@field status? any
---@field to? any

---@class SessionRemoveMatch
---@field id string

---@class Usage
---@field cost_usd number
---@field key string
---@field usage table

---@class UsageLoadMatch
---@field from? any
---@field to? any

---@class UsageListMatch
---@field from? any
---@field group_by? string
---@field to? any

local M = {}

return M
