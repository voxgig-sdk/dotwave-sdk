# Dotwave SDK utility: feature_init
require_relative 'struct/voxgig_struct'
module DotwaveUtilities
  # @param ctx [DotwaveContext]
  # @param f [DotwaveBaseFeature]
  # @return [void]
  FeatureInit = ->(ctx, f) {
    fname = f.get_name
    fopts = {}
    if ctx.options
      feature_opts = DotwaveStruct.getprop(ctx.options, "feature")
      if feature_opts.is_a?(Hash)
        fo = DotwaveStruct.getprop(feature_opts, fname)
        fopts = fo if fo.is_a?(Hash)
      end
    end
    f.init(ctx, fopts) if fopts["active"] == true
  }
end
