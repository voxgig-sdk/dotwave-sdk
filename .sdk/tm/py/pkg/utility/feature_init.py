# Dotwave SDK utility: feature_init

from __future__ import annotations
from typing import TYPE_CHECKING, Any

from projectname_sdk.utility.option import feature_options

if TYPE_CHECKING:
    from projectname_sdk.core.context import DotwaveContext


def feature_init_util(ctx: DotwaveContext, f: Any) -> None:
    fopts = feature_options(ctx, f.get_name())
    if fopts.get("active") is True:
        f.init(ctx, fopts)
