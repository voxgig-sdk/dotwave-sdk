# Dotwave SDK utility: make_context

from __future__ import annotations
from typing import Any

from projectname_sdk.core.context import DotwaveContext


def make_context_util(ctxmap: dict[str, Any] | None,
                      basectx: DotwaveContext | None) -> DotwaveContext:
    return DotwaveContext(ctxmap, basectx)
