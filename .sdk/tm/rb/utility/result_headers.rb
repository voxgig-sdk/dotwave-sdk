# Dotwave SDK utility: result_headers
module DotwaveUtilities
  # @param ctx [DotwaveContext]
  # @return [DotwaveResult, nil]
  ResultHeaders = ->(ctx) {
    response = ctx.response
    result = ctx.result
    if result
      if response && response.headers.is_a?(Hash)
        result.headers = response.headers
      else
        result.headers = {}
      end
    end
    result
  }
end
