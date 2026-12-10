# Dotwave SDK result

require_relative '../utility/struct/voxgig_struct'

class DotwaveResult
  attr_accessor :ok, :status, :status_text, :headers, :body, :text, :err, :resdata, :resmatch,
                :paging, :streaming, :stream

  def initialize(resmap = {})
    resmap ||= {}
    @ok = DotwaveStruct.getprop(resmap, "ok") == true
    s = DotwaveStruct.getprop(resmap, "status")
    @status = s.is_a?(Numeric) ? s.to_i : -1
    st = DotwaveStruct.getprop(resmap, "statusText")
    @status_text = st.is_a?(String) ? st : ""
    h = DotwaveStruct.getprop(resmap, "headers")
    @headers = h.is_a?(Hash) ? h : {}
    @body = DotwaveStruct.getprop(resmap, "body")
    # The body verbatim, where the transport read it as text.
    @text = DotwaveStruct.getprop(resmap, "text")
    @err = DotwaveStruct.getprop(resmap, "err")
    @resdata = DotwaveStruct.getprop(resmap, "resdata")
    rm = DotwaveStruct.getprop(resmap, "resmatch")
    @resmatch = rm.is_a?(Hash) ? rm : nil
  end
end
