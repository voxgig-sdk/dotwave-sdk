// Package voxgigdotwavesdk: Unofficial generated Go SDK for the .wave public API. Not affiliated with or endorsed by the upstream API provider.
package voxgigdotwavesdk

import (
	"github.com/voxgig-sdk/dotwave-sdk/go/core"
	"github.com/voxgig-sdk/dotwave-sdk/go/entity"
	"github.com/voxgig-sdk/dotwave-sdk/go/feature"
	_ "github.com/voxgig-sdk/dotwave-sdk/go/utility"
)

// Type aliases preserve external API.
type DotwaveSDK = core.DotwaveSDK
type Context = core.Context
type Utility = core.Utility
type Feature = core.Feature
type Entity = core.Entity
type DotwaveEntityBase = core.DotwaveEntityBase

// Deprecated: use DotwaveEntityBase.
type DotwaveEntity = core.DotwaveEntityBase

type StreamItem = core.StreamItem
type FetcherFunc = core.FetcherFunc
type Spec = core.Spec
type Result = core.Result
type Response = core.Response
type Operation = core.Operation
type Control = core.Control
type DotwaveError = core.DotwaveError
type BinarySource = core.BinarySource
type ParamDef = core.ParamDef

// BaseFeature from feature package.
type BaseFeature = feature.BaseFeature

func init() {
	core.NewBaseFeatureFunc = func() core.Feature {
		return feature.NewBaseFeature()
	}
	core.NewDebugFeatureFunc = func() core.Feature {
		return feature.NewDebugFeature()
	}
	core.NewIdempotencyFeatureFunc = func() core.Feature {
		return feature.NewIdempotencyFeature()
	}
	core.NewMetricsFeatureFunc = func() core.Feature {
		return feature.NewMetricsFeature()
	}
	core.NewPagingFeatureFunc = func() core.Feature {
		return feature.NewPagingFeature()
	}
	core.NewRatelimitFeatureFunc = func() core.Feature {
		return feature.NewRatelimitFeature()
	}
	core.NewRetryFeatureFunc = func() core.Feature {
		return feature.NewRetryFeature()
	}
	core.NewSecretsFeatureFunc = func() core.Feature {
		return feature.NewSecretsFeature()
	}
	core.NewTestFeatureFunc = func() core.Feature {
		return feature.NewTestFeature()
	}
	core.NewTimeoutFeatureFunc = func() core.Feature {
		return feature.NewTimeoutFeature()
	}
	core.NewClientSecretEntityFunc = func(client *core.DotwaveSDK, entopts map[string]any) core.DotwaveEntityBase {
		return entity.NewClientSecretEntity(client, entopts)
	}
	core.NewCompletionEntityFunc = func(client *core.DotwaveSDK, entopts map[string]any) core.DotwaveEntityBase {
		return entity.NewCompletionEntity(client, entopts)
	}
	core.NewModelEntityFunc = func(client *core.DotwaveSDK, entopts map[string]any) core.DotwaveEntityBase {
		return entity.NewModelEntity(client, entopts)
	}
	core.NewNormalizedMeterEventEntityFunc = func(client *core.DotwaveSDK, entopts map[string]any) core.DotwaveEntityBase {
		return entity.NewNormalizedMeterEventEntity(client, entopts)
	}
	core.NewOpenapiEntityFunc = func(client *core.DotwaveSDK, entopts map[string]any) core.DotwaveEntityBase {
		return entity.NewOpenapiEntity(client, entopts)
	}
	core.NewProjectEntityFunc = func(client *core.DotwaveSDK, entopts map[string]any) core.DotwaveEntityBase {
		return entity.NewProjectEntity(client, entopts)
	}
	core.NewSessionEntityFunc = func(client *core.DotwaveSDK, entopts map[string]any) core.DotwaveEntityBase {
		return entity.NewSessionEntity(client, entopts)
	}
	core.NewUsageEntityFunc = func(client *core.DotwaveSDK, entopts map[string]any) core.DotwaveEntityBase {
		return entity.NewUsageEntity(client, entopts)
	}
}

// Constructor re-exports.
var NewDotwaveSDK = core.NewDotwaveSDK
var TestSDK = core.TestSDK
var NewContext = core.NewContext
var NewSpec = core.NewSpec
var NewResult = core.NewResult
var NewResponse = core.NewResponse
var NewOperation = core.NewOperation
var MakeConfig = core.MakeConfig
var SharedConfig = core.SharedConfig

// Builds the file sources a binary field or a raw body takes.
var Binary = core.BinaryMaker{}

// No-arg convenience constructors. Go has no default-argument syntax,
// so these aliases let callers write `sdk.New()` / `sdk.Test()`
// instead of `sdk.NewDotwaveSDK(nil)` / `sdk.TestSDK(nil, nil)`
// for the common no-options case.
func New() (*DotwaveSDK, error) { return NewDotwaveSDK(nil) }
func Test() *DotwaveSDK          { return TestSDK(nil, nil) }
var NewBaseFeature = feature.NewBaseFeature
var NewDebugFeature = feature.NewDebugFeature
var NewIdempotencyFeature = feature.NewIdempotencyFeature
var NewMetricsFeature = feature.NewMetricsFeature
var NewPagingFeature = feature.NewPagingFeature
var NewRatelimitFeature = feature.NewRatelimitFeature
var NewRetryFeature = feature.NewRetryFeature
var NewSecretsFeature = feature.NewSecretsFeature
var NewTestFeature = feature.NewTestFeature
var NewTimeoutFeature = feature.NewTimeoutFeature
