// Typed models for the Dotwave SDK.
//
// GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
// params (op.<name>.points[].g.params[]). Field/param types come from the
// canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
// @voxgig/apidef VALID_CANON). Do not edit by hand.

export interface ClientSecret {
  expires_after?: Record<string, any>
  expires_at: number
  metadata?: Record<string, any>
  session: Record<string, any>
  value: string
}

// What match() holds: a field of the record or a path parameter of a route.
export interface ClientSecretMatch {
  expires_after?: Record<string, any>
  expires_at?: number
  metadata?: Record<string, any>
  session?: Record<string, any>
  value?: string
}

export interface ClientSecretCreateData {
  expires_after?: Record<string, any>
  metadata?: Record<string, any>
  session?: Record<string, any>

  // Selects a custom action instead of the plain create:
  //   'realtime'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface Completion {
  max_tokens?: number
  messages: any[]
  model: string
  stream: boolean
  stream_options?: any
  tool_choice?: any
  tools?: any
}

// What match() holds: a field of the record or a path parameter of a route.
export interface CompletionMatch {
  max_tokens?: number
  messages?: any[]
  model?: string
  stream?: boolean
  stream_options?: any
  tool_choice?: any
  tools?: any
}

export interface CompletionCreateData {
  max_tokens?: number
  messages: any[]
  model: string
  stream: boolean
  stream_options?: any
  tool_choice?: any
  tools?: any
}

export interface Model {
}

// What match() holds: a field of the record or a path parameter of a route.
export interface ModelMatch {
}

export interface ModelListMatch {
}

export interface NormalizedMeterEvent {
}

// What match() holds: a field of the record or a path parameter of a route.
export interface NormalizedMeterEventMatch {
}

export interface NormalizedMeterEventLoadMatch {
  from?: any
  to?: any
}

export interface Openapi {
}

// What match() holds: a field of the record or a path parameter of a route.
export interface OpenapiMatch {
}

export interface OpenapiLoadMatch {
}

export interface Project {
  account_id: string
  current_month_spend_usd: number
  enabled_models: any[]
  id: string
  limits: Record<string, any>
  name: string
  object: string
}

// What match() holds: a field of the record or a path parameter of a route.
export interface ProjectMatch {
  account_id?: string
  current_month_spend_usd?: number
  enabled_models?: any[]
  id?: string
  limits?: Record<string, any>
  name?: string
  object?: string
}

export interface ProjectLoadMatch {
  account_id?: string
  current_month_spend_usd?: number
  enabled_models?: any[]
  id?: string
  limits?: Record<string, any>
  name?: string
  object?: string
}

export interface Session {
  admitted_at: any
  close_reason: any
  closed_at: any
  configuration: Record<string, any>
  connected_at: any
  created_at: number
  expires_at: number
  id: string
  metadata: Record<string, any>
  model: string
  object: string
  pool: string
  project_id: string
  region: string
  status: string
  usage: Record<string, any>
}

// What match() holds: a field of the record or a path parameter of a route.
export interface SessionMatch {
  admitted_at?: any
  close_reason?: any
  closed_at?: any
  configuration?: Record<string, any>
  connected_at?: any
  created_at?: number
  expires_at?: number
  id?: string
  metadata?: Record<string, any>
  model?: string
  object?: string
  pool?: string
  project_id?: string
  region?: string
  status?: string
  usage?: Record<string, any>
}

export interface SessionLoadMatch {
  id: string
}

export interface SessionListMatch {
  cursor?: any
  from?: any
  status?: any
  to?: any
}

export interface SessionRemoveMatch {
  id: string
}

export interface Usage {
  cost_usd: number
  key: string
  usage: Record<string, any>
}

// What match() holds: a field of the record or a path parameter of a route.
export interface UsageMatch {
  cost_usd?: number
  key?: string
  usage?: Record<string, any>
}

export interface UsageLoadMatch {
  from?: any
  to?: any

  // Selects a custom action instead of the plain load:
  //   'export' | 'llm'
  // The remaining keys are that action's own payload.
  $action?: string
  [action: string]: any
}

export interface UsageListMatch {
  from?: any
  group_by?: string
  to?: any
}

