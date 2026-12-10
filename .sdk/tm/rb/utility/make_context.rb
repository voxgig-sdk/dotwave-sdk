# Dotwave SDK utility: make_context
require_relative '../core/context'
module DotwaveUtilities
  # @param ctxmap [Hash]
  # @param basectx [DotwaveContext, nil]
  # @return [DotwaveContext]
  MakeContext = ->(ctxmap, basectx) {
    DotwaveContext.new(ctxmap, basectx)
  }
end
