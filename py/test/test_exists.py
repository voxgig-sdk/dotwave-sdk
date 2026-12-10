# Dotwave SDK exists test

import pytest
from dotwave_sdk import DotwaveSDK


class TestExists:

    def test_should_create_test_sdk(self):
        testsdk = DotwaveSDK.test(None, None)
        assert testsdk is not None
