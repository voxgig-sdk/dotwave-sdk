# Dotwave SDK feature factory

from dotwave_sdk.feature.base_feature import DotwaveBaseFeature
from dotwave_sdk.feature.debug_feature import DotwaveDebugFeature
from dotwave_sdk.feature.idempotency_feature import DotwaveIdempotencyFeature
from dotwave_sdk.feature.metrics_feature import DotwaveMetricsFeature
from dotwave_sdk.feature.paging_feature import DotwavePagingFeature
from dotwave_sdk.feature.ratelimit_feature import DotwaveRatelimitFeature
from dotwave_sdk.feature.retry_feature import DotwaveRetryFeature
from dotwave_sdk.feature.secrets_feature import DotwaveSecretsFeature
from dotwave_sdk.feature.test_feature import DotwaveTestFeature
from dotwave_sdk.feature.timeout_feature import DotwaveTimeoutFeature


_FEATURES = {
    "base": lambda: DotwaveBaseFeature(),
    "debug": lambda: DotwaveDebugFeature(),
    "idempotency": lambda: DotwaveIdempotencyFeature(),
    "metrics": lambda: DotwaveMetricsFeature(),
    "paging": lambda: DotwavePagingFeature(),
    "ratelimit": lambda: DotwaveRatelimitFeature(),
    "retry": lambda: DotwaveRetryFeature(),
    "secrets": lambda: DotwaveSecretsFeature(),
    "test": lambda: DotwaveTestFeature(),
    "timeout": lambda: DotwaveTimeoutFeature(),
}


def _make_feature(name):
    factory = _FEATURES.get(name)
    if factory is not None:
        return factory()
    return _FEATURES["base"]()


# True when this SDK was generated with the named feature class - the
# constructor's tolerance for extend-carried features reads this (an
# active name with no generated class must not become a BaseFeature
# stray when an extend instance carries it).
def _has_feature(name):
    return name in _FEATURES
