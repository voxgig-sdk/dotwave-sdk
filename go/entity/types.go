// Typed models for the Dotwave SDK.
//
// GENERATED from the API model: main.kit.entity.<e>.fields{} and per-op
// params (op.<name>.points[].g.params[]). Field/param types come from the
// canonical type sentinels via @voxgig/sdkgen canonToType (source of truth:
// @voxgig/apidef VALID_CANON). Do not edit by hand.
package entity

import (
	"encoding/json"

	"github.com/voxgig-sdk/dotwave-sdk/go/core"
)

// ClientSecret is the typed data model for the client_secret entity.
type ClientSecret struct {
	ExpiresAfter *map[string]any `json:"expires_after,omitempty"`
	ExpiresAt int `json:"expires_at"`
	Metadata *map[string]any `json:"metadata,omitempty"`
	Session map[string]any `json:"session"`
	Value string `json:"value"`
}

// ClientSecretCreateData is the typed request payload for ClientSecretEntity.CreateTyped.
type ClientSecretCreateData struct {
	ExpiresAfter *map[string]any `json:"expires_after,omitempty"`
	Metadata *map[string]any `json:"metadata,omitempty"`
	Session *map[string]any `json:"session,omitempty"`
}

// Completion is the typed data model for the completion entity.
type Completion struct {
	MaxTokens *int `json:"max_tokens,omitempty"`
	Messages []any `json:"messages"`
	Model string `json:"model"`
	Stream bool `json:"stream"`
	StreamOptions *any `json:"stream_options,omitempty"`
	ToolChoice *any `json:"tool_choice,omitempty"`
	Tools *any `json:"tools,omitempty"`
}

// CompletionCreateData is the typed request payload for CompletionEntity.CreateTyped.
type CompletionCreateData struct {
	MaxTokens *int `json:"max_tokens,omitempty"`
	Messages []any `json:"messages"`
	Model string `json:"model"`
	Stream bool `json:"stream"`
	StreamOptions *any `json:"stream_options,omitempty"`
	ToolChoice *any `json:"tool_choice,omitempty"`
	Tools *any `json:"tools,omitempty"`
}

// Model is the typed data model for the model entity.
type Model struct {
}

// ModelListMatch is the typed request payload for ModelEntity.ListTyped.
type ModelListMatch struct {
}

// NormalizedMeterEvent is the typed data model for the normalized_meter_event entity.
type NormalizedMeterEvent struct {
}

// NormalizedMeterEventLoadMatch is the typed request payload for NormalizedMeterEventEntity.LoadTyped.
type NormalizedMeterEventLoadMatch struct {
	From *any `json:"from,omitempty"`
	To *any `json:"to,omitempty"`
}

// Openapi is the typed data model for the openapi entity.
type Openapi struct {
}

// OpenapiLoadMatch is the typed request payload for OpenapiEntity.LoadTyped.
type OpenapiLoadMatch struct {
}

// Project is the typed data model for the project entity.
type Project struct {
	AccountId string `json:"account_id"`
	CurrentMonthSpendUsd float64 `json:"current_month_spend_usd"`
	EnabledModels []any `json:"enabled_models"`
	Id string `json:"id"`
	Limits map[string]any `json:"limits"`
	Name string `json:"name"`
	Object string `json:"object"`
}

// ProjectLoadMatch is the typed request payload for ProjectEntity.LoadTyped.
type ProjectLoadMatch struct {
	AccountId *string `json:"account_id,omitempty"`
	CurrentMonthSpendUsd *float64 `json:"current_month_spend_usd,omitempty"`
	EnabledModels *[]any `json:"enabled_models,omitempty"`
	Id *string `json:"id,omitempty"`
	Limits *map[string]any `json:"limits,omitempty"`
	Name *string `json:"name,omitempty"`
	Object *string `json:"object,omitempty"`
}

// Session is the typed data model for the session entity.
type Session struct {
	AdmittedAt any `json:"admitted_at"`
	CloseReason any `json:"close_reason"`
	ClosedAt any `json:"closed_at"`
	Configuration map[string]any `json:"configuration"`
	ConnectedAt any `json:"connected_at"`
	CreatedAt int `json:"created_at"`
	ExpiresAt int `json:"expires_at"`
	Id string `json:"id"`
	Metadata map[string]any `json:"metadata"`
	Model string `json:"model"`
	Object string `json:"object"`
	Pool string `json:"pool"`
	ProjectId string `json:"project_id"`
	Region string `json:"region"`
	Status string `json:"status"`
	Usage map[string]any `json:"usage"`
}

// SessionLoadMatch is the typed request payload for SessionEntity.LoadTyped.
type SessionLoadMatch struct {
	Id string `json:"id"`
}

// SessionListMatch is the typed request payload for SessionEntity.ListTyped.
type SessionListMatch struct {
	Cursor *any `json:"cursor,omitempty"`
	From *any `json:"from,omitempty"`
	Status *any `json:"status,omitempty"`
	To *any `json:"to,omitempty"`
}

// SessionRemoveMatch is the typed request payload for SessionEntity.RemoveTyped.
type SessionRemoveMatch struct {
	Id string `json:"id"`
}

// Usage is the typed data model for the usage entity.
type Usage struct {
	CostUsd float64 `json:"cost_usd"`
	Key string `json:"key"`
	Usage map[string]any `json:"usage"`
}

// UsageLoadMatch is the typed request payload for UsageEntity.LoadTyped.
type UsageLoadMatch struct {
	From *any `json:"from,omitempty"`
	To *any `json:"to,omitempty"`
}

// UsageListMatch is the typed request payload for UsageEntity.ListTyped.
type UsageListMatch struct {
	From *any `json:"from,omitempty"`
	GroupBy *string `json:"group_by,omitempty"`
	To *any `json:"to,omitempty"`
}

// asMap turns a typed request/data struct into the map[string]any the
// runtime op pipeline consumes, honouring the json tags above.
func asMap(v any) map[string]any {
	out := map[string]any{}
	b, err := json.Marshal(v)
	if err != nil {
		return out
	}
	_ = json.Unmarshal(b, &out)
	return out
}

// entityData unwraps an entity to its data map.
//
// Operations resolve to the ENTITY, not the raw data, and an
// entity's fields are UNEXPORTED — marshalling one directly yields `{}`, so
// every typed accessor would silently hand back a zero-valued struct. The
// typed boundary therefore takes the data hop first.
func entityData(v any) any {
	if ent, ok := v.(core.Entity); ok {
		return ent.Data()
	}
	return v
}

// typedFrom decodes a runtime value (an entity, or the map[string]any the op
// pipeline produced) into a typed model T via a JSON round-trip. On any error
// it returns the zero value of T; the op's own (value, error) tuple carries
// the real error.
func typedFrom[T any](v any) T {
	var out T
	v = entityData(v)
	if v == nil {
		return out
	}
	b, err := json.Marshal(v)
	if err != nil {
		return out
	}
	_ = json.Unmarshal(b, &out)
	return out
}

// typedSliceFrom decodes a runtime list value into a typed slice []T via a
// JSON round-trip, for list ops. `list` resolves to a slice of ENTITY
// instances, so each element takes the data hop.
func typedSliceFrom[T any](v any) []T {
	var out []T
	if v == nil {
		return out
	}
	if list, ok := v.([]any); ok {
		unwrapped := make([]any, 0, len(list))
		for _, item := range list {
			unwrapped = append(unwrapped, entityData(item))
		}
		v = unwrapped
	}
	b, err := json.Marshal(v)
	if err != nil {
		return out
	}
	_ = json.Unmarshal(b, &out)
	return out
}
