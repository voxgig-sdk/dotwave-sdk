-- Dotwave SDK utility: make_context

local Context = require("core.context")

---@param ctxmap table
---@param basectx DotwaveContext?
---@return DotwaveContext
local function make_context_util(ctxmap, basectx)
  return Context.new(ctxmap, basectx)
end

return make_context_util
