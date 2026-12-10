package core

var UtilityRegistrar func(u *Utility)

var NewBaseFeatureFunc func() Feature

var NewDebugFeatureFunc func() Feature

var NewIdempotencyFeatureFunc func() Feature

var NewMetricsFeatureFunc func() Feature

var NewPagingFeatureFunc func() Feature

var NewRatelimitFeatureFunc func() Feature

var NewRetryFeatureFunc func() Feature

var NewSecretsFeatureFunc func() Feature

var NewTestFeatureFunc func() Feature

var NewTimeoutFeatureFunc func() Feature

var NewClientSecretEntityFunc func(client *DotwaveSDK, entopts map[string]any) DotwaveEntityBase

var NewCompletionEntityFunc func(client *DotwaveSDK, entopts map[string]any) DotwaveEntityBase

var NewModelEntityFunc func(client *DotwaveSDK, entopts map[string]any) DotwaveEntityBase

var NewNormalizedMeterEventEntityFunc func(client *DotwaveSDK, entopts map[string]any) DotwaveEntityBase

var NewOpenapiEntityFunc func(client *DotwaveSDK, entopts map[string]any) DotwaveEntityBase

var NewProjectEntityFunc func(client *DotwaveSDK, entopts map[string]any) DotwaveEntityBase

var NewSessionEntityFunc func(client *DotwaveSDK, entopts map[string]any) DotwaveEntityBase

var NewUsageEntityFunc func(client *DotwaveSDK, entopts map[string]any) DotwaveEntityBase

