-- Dotwave SDK utility: the GET-only guard

local DotwaveError = require("core.error")

local GETONLY_ENV = "VOXGIG_GETONLY_GUARD"

-- A GET-only live run refuses any other method before it is sent. The error
-- names the path alone: the query can carry a credential.
---@param fullurl string
---@param method string
---@return DotwaveError?
local function getonly_refusal(fullurl, method)
  method = string.upper(tostring(method or ""))
  if method == "" then
    method = "GET"
  end
  if os.getenv(GETONLY_ENV) ~= "TRUE" or method == "GET" then
    return nil
  end
  local rest = fullurl
  local scheme = string.find(rest, "://", 1, true)
  if scheme then
    rest = string.gsub(string.sub(rest, scheme + 3), "^[^/?#]*", "")
  end
  local path = string.match(rest, "^[^?#]*")
  if path == "" then
    path = "/"
  end
  return DotwaveError.new("fetch_getonly_block",
    "[GET-ONLY GUARD] blocked " .. method .. " " .. path)
end

return getonly_refusal
