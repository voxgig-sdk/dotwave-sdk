# Dotwave SDK exists test

require "minitest/autorun"
require_relative "../Dotwave_sdk"

class ExistsTest < Minitest::Test
  def test_create_test_sdk
    testsdk = DotwaveSDK.test(nil, nil)
    assert !testsdk.nil?
  end
end
