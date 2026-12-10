
import { test, describe } from 'node:test'
import { equal } from 'node:assert'


import { DotwaveSDK } from '..'


describe('exists', async () => {

  test('test-mode', () => {
    const testsdk = DotwaveSDK.test()
    equal(testsdk instanceof DotwaveSDK, true,
      'DotwaveSDK.test() must return a client synchronously')
  })

})
