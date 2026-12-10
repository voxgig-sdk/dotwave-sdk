# Dotwave SDK utility: prepare_path
require_relative 'struct/voxgig_struct'
module DotwaveUtilities
  # @param ctx [DotwaveContext]
  # @return [String]
  PreparePath = ->(ctx) {
    point = ctx.point
    parts = []
    if point
      p = DotwaveStruct.getprop(point, "parts")
      parts = p if p.is_a?(Array)
    end
    DotwaveStruct.join(parts, "/", true)
  }
end
