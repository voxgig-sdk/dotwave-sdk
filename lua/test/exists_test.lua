-- Dotwave SDK exists test

local sdk = require("dotwave_sdk")

describe("DotwaveSDK", function()
  it("should create test SDK", function()
    local testsdk = sdk.test(nil, nil)
    assert.is_not_nil(testsdk)
  end)
end)
