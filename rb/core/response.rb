# Dotwave SDK response

require_relative '../utility/struct/voxgig_struct'

class DotwaveResponse
  attr_accessor :status, :status_text, :headers, :json_func, :body, :err, :unreadable, :stream

  def initialize(resmap = {})
    resmap ||= {}
    s = DotwaveStruct.getprop(resmap, "status")
    @status = s.is_a?(Numeric) ? s.to_i : -1
    st = DotwaveStruct.getprop(resmap, "statusText")
    @status_text = st.is_a?(String) ? st : ""
    @headers = DotwaveStruct.getprop(resmap, "headers")
    jf = DotwaveStruct.getprop(resmap, "json")
    @json_func = jf.is_a?(Proc) ? jf : nil
    @body = DotwaveStruct.getprop(resmap, "body")
    @err = DotwaveStruct.getprop(resmap, "err")
    # Set by a transport that could not read a non-blank body as JSON.
    @unreadable = true == DotwaveStruct.getprop(resmap, "unreadable")
    # A reader of the body, its headers readable before the first byte.
    st = DotwaveStruct.getprop(resmap, "stream")
    st = @body if st.nil? && !@body.is_a?(String) && @body.respond_to?(:read)
    @stream = st
  end
end
