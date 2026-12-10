# Dotwave SDK feature factory

require_relative 'feature/base_feature'
require_relative 'feature/debug_feature'
require_relative 'feature/idempotency_feature'
require_relative 'feature/metrics_feature'
require_relative 'feature/paging_feature'
require_relative 'feature/ratelimit_feature'
require_relative 'feature/retry_feature'
require_relative 'feature/secrets_feature'
require_relative 'feature/test_feature'
require_relative 'feature/timeout_feature'


module DotwaveFeatures
  def self.make_feature(name)
    case name
    when "base"
      DotwaveBaseFeature.new
    when "debug"
      DotwaveDebugFeature.new
    when "idempotency"
      DotwaveIdempotencyFeature.new
    when "metrics"
      DotwaveMetricsFeature.new
    when "paging"
      DotwavePagingFeature.new
    when "ratelimit"
      DotwaveRatelimitFeature.new
    when "retry"
      DotwaveRetryFeature.new
    when "secrets"
      DotwaveSecretsFeature.new
    when "test"
      DotwaveTestFeature.new
    when "timeout"
      DotwaveTimeoutFeature.new
    else
      DotwaveBaseFeature.new
    end
  end
end
