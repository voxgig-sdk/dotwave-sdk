

import Path from 'node:path'
import * as Fs from 'node:fs'
import { createHash } from 'node:crypto'

import { test, describe, afterEach } from 'node:test'
import assert from 'node:assert'
import { createLiveTransport } from '../../live-runner'
import { runLiveEntity } from '../../live-entity'


import { DotwaveSDK, BaseFeature, config, stdutil } from '../../..'

import {
  envOverride,
  fileContent,
  liveClientOptions,
  liveDelay,
  loadEnvLocal,
  makeCtrl,
  makeMatch,
  makeReqdata,
  makeStepData,
  makeValid,
  maybeSkipControl,
} from '../../utility'
import { atPath, extendedClient } from '../../utility/index'


loadEnvLocal(__dirname + '/../../../../.env.local')


describe('UsageEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when DOTWAVE_TEST_LIVE=TRUE.
  afterEach(liveDelay('DOTWAVE_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = DotwaveSDK.test()
    const ent = testsdk.Usage()
    assert(null != ent)
  })


  class FailHook extends BaseFeature {
    name = 'failhook'
    version = '0.0.1'
    active = true
    unexpected = 0
    init() { }
    PreSpec() { throw new Error('usage hook failed') }
    PreUnexpected() { this.unexpected++ }
  }

  test('stream-error', async () => {
    const offline = { net: { offline: true } }
    await assert.rejects(async () => {
      for await (const _item of DotwaveSDK.test(offline).Usage().stream('list')) { }
    }, /offline/)

    for await (const _item of DotwaveSDK.test(offline).Usage()
      .stream('list', undefined, { ctrl: { throw: false } })) { }

    if (null != (config as any).feature?.rbac) {
      const denied = DotwaveSDK.test(undefined, atPath({ feature: { rbac: { active: true, deny: true } } }))
      await assert.rejects(async () => {
        for await (const _item of denied.Usage().stream('list')) { }
      }, (err: any) => 'rbac_denied' === err.code)
    }
  })

  test('stream-ctrl', async () => {
    const explain: any = {}
    const ctrl: any = { explain }
    for await (const _item of DotwaveSDK.test().Usage().stream('list', undefined, { ctrl })) { }
    assert.deepStrictEqual(Object.keys(ctrl), ['explain'])
    assert(explain === ctrl.explain && 0 < Object.keys(explain).length)
  })

  test('unexpected', async () => {
    const hook = new FailHook()
    const client = extendedClient({ feature: { test: { active: true } }, extend: [hook] })
    await assert.rejects(client.Usage().list(), /hook failed/)
    assert(0 < hook.unexpected)

    const fired = hook.unexpected
    assert.strictEqual(await client.Usage().list(undefined, { throw: false }), undefined)
    assert(fired < hook.unexpected)
  })

  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = DotwaveSDK.test(undefined, atPath({ feature: { validate: { active: true } } }))
    await assert.rejects(client.Usage().list({"group_by":1} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.DOTWAVE_TEST_LIVE
    for (const op of ['list']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'usage.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"cost_usd":{"a":true,"h":"Cost Usd","n":"cost_usd","r":true,"t":"`$NUMBER`","key$":"cost_usd","index$":0},"key":{"a":true,"h":"Key","n":"key","r":true,"t":"`$STRING`","key$":"key","index$":1},"usage":{"a":true,"h":"Usage","n":"usage","r":true,"t":"`$OBJECT`","key$":"usage","index$":2}},"name":"usage","op":{"list":{"input":"data","name":"list","points":[{"a":true,"co":{"id":"GET /v1/usage","source":"openapi3","version":2},"cr":"required","g":{"header":[{"a":true,"explode":false,"k":"header","n":"x_api_key","or":"x-api-key","r":false,"style":"simple","t":"`$ANY`","index$":0}],"query":[{"a":true,"explode":true,"k":"query","n":"from","or":"from","r":false,"style":"form","t":"`$ANY`","index$":0},{"a":true,"ex":"day","explode":true,"k":"query","n":"group_by","or":"group_by","r":false,"style":"form","t":"`$STRING`","index$":1},{"a":true,"explode":true,"k":"query","n":"to","or":"to","r":false,"style":"form","t":"`$ANY`","index$":2}]},"k":"http","m":"GET","o":"/v1/usage","q":{},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"usage"}],"t":{"req":"`reqdata`","res":"`body.data`"},"index$":0}],"key$":"list"},"load":{"input":"data","name":"load","points":[{"a":true,"co":{"id":"GET /v1/usage/export","source":"openapi3","version":2},"cr":"required","g":{"header":[{"a":true,"explode":false,"k":"header","n":"x_api_key","or":"x-api-key","r":false,"style":"simple","t":"`$ANY`","index$":0}],"query":[{"a":true,"explode":true,"k":"query","n":"from","or":"from","r":false,"style":"form","t":"`$ANY`","index$":0},{"a":true,"explode":true,"k":"query","n":"to","or":"to","r":false,"style":"form","t":"`$ANY`","index$":1}]},"k":"http","m":"GET","o":"/v1/usage/export","q":{"$action":"export"},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"usage"},{"lit":"export"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0},{"a":true,"co":{"id":"GET /v1/usage/llm","source":"openapi3","version":2},"cr":"required","g":{"header":[{"a":true,"explode":false,"k":"header","n":"x_api_key","or":"x-api-key","r":false,"style":"simple","t":"`$ANY`","index$":0}],"query":[{"a":true,"explode":true,"k":"query","n":"since","or":"since","r":false,"style":"form","t":"`$ANY`","index$":0}]},"k":"http","m":"GET","o":"/v1/usage/llm","q":{"$action":"llm"},"r":{},"rs":{"kind":"json","media":"application/json"},"s":[{"lit":"v1"},{"lit":"usage"},{"lit":"llm"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":1}],"key$":"load"}},"relations":{"ancestors":[]},"key$":"usage","fact":{"desc":{"cell":"The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.","code":"`The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.`","codecell":"`The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.`","flat":"The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.","inline":"The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.","label":"The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.","link":"The%20project's%20usage%20totals%20and%20cost,%20grouped%20by%20day%20or%20by%20model:%20list%20them,%20or%20take%20the%20raw%20export%20and%20the%20LLM%20usage%20through%20the%20export%20and%20llm%20actions.","raw":"The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.","text":"The project's usage totals and cost, grouped by day or by model: list them, or take the raw export and the LLM usage through the export and llm actions.","vendor":false}},"name__orig":"usage","Name":"Usage","name_":"usage","name-":"usage","NAME":"USAGE","index$":7}, {"active":true,"entity":"usage","key$":"BasicUsageFlow","kind":"basic","name":"BasicUsageFlow","param":{},"step":[{"a":true,"d":{},"i":{},"m":{},"o":"list","s":[],"v":[{"apply":"ItemExists","def":{"ref":"usage_ref01"}}],"index$":0},{"a":false,"d":{},"i":{"ref":"usage_ref01","srcdatavar":"usage_ref01_data","suffix":"_dt0"},"m":{},"o":"load","s":[],"v":[{"apply":"TextFieldMark","def":{"mark":"Mark01-usage_ref01"}}],"unreachable":true}]}, 'Usage', {"GET /v1/usage":{"protocol":"http","parameters":[{"in":"query","name":"group_by","required":false,"schema":{"default":"day","enum":["day","model"],"title":"Group By","type":"string"},"index$":0},{"in":"query","name":"from","required":false,"schema":{"anyOf":[{"type":"integer"},{"type":"null"}],"title":"From"},"index$":1},{"in":"query","name":"to","required":false,"schema":{"anyOf":[{"type":"integer"},{"type":"null"}],"title":"To"},"index$":2},{"description":"The same API key, in place of the Authorization header.","in":"header","name":"x-api-key","required":false,"schema":{"anyOf":[{"type":"string"},{"type":"null"}],"description":"The same API key, in place of the Authorization header.","title":"X-Api-Key"},"index$":3}]},"GET /v1/usage/export":{"protocol":"http","parameters":[{"in":"query","name":"from","required":false,"schema":{"anyOf":[{"type":"integer"},{"type":"null"}],"title":"From"},"index$":0},{"in":"query","name":"to","required":false,"schema":{"anyOf":[{"type":"integer"},{"type":"null"}],"title":"To"},"index$":1},{"description":"The same API key, in place of the Authorization header.","in":"header","name":"x-api-key","required":false,"schema":{"anyOf":[{"type":"string"},{"type":"null"}],"description":"The same API key, in place of the Authorization header.","title":"X-Api-Key"},"index$":2}]},"GET /v1/usage/llm":{"protocol":"http","parameters":[{"in":"query","name":"since","required":false,"schema":{"anyOf":[{"minimum":0,"type":"number"},{"type":"null"}],"title":"Since"},"index$":0},{"description":"The same API key, in place of the Authorization header.","in":"header","name":"x-api-key","required":false,"schema":{"anyOf":[{"type":"string"},{"type":"null"}],"description":"The same API key, in place of the Authorization header.","title":"X-Api-Key"},"index$":1}]}}, { strict: LIVE_STRICT, t })
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select

    let usage_ref01_data = Object.values(setup.data.existing.usage)[0] as any

    // LIST
    const usage_ref01_ent = client.Usage()
    const usage_ref01_match: any = {}

    const usage_ref01_list = (await usage_ref01_ent.list(usage_ref01_match)).map((e: any) => e.data())


  })

  // <[SLOT:file]>
})



// main.kit.test.live.strict is true (the default is true): a live
// request that fails, or a live test missing an input it needs,
// fails the test.
// An account with no record for a test to read skips it either way.
const LIVE_STRICT = true

function basicSetup(extra?: any) {
  // TODO: fix test def options
  const options: any = {} // null

  // TODO: needs test utility to resolve path
  const entityDataFile =
    Path.resolve(__dirname, 
      '../../../../.sdk/test/entity/usage/UsageTestData.json')

  // TODO: file ready util needed?
  const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8')

  // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
  const entityData = JSON.parse(entityDataSource)

  options.entity = entityData.existing

  let client = DotwaveSDK.test(options, atPath(extra))
  const struct = client.utility().struct
  const merge = struct.merge
  const transform = struct.transform

  let idmap = transform(
    ['usage01','usage02','usage03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'DOTWAVE_TEST_USAGE_ENTID': idmap,
    'DOTWAVE_TEST_LIVE': 'FALSE',
    'DOTWAVE_TEST_EXPLAIN': 'FALSE',
    'DOTWAVE_APIKEY': '',
  })

  idmap = env['DOTWAVE_TEST_USAGE_ENTID']

  const live = 'TRUE' === env.DOTWAVE_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['DOTWAVE_TEST_USAGE_ENTID']
    idmap = rawIds && rawIds.trim() ? JSON.parse(rawIds) : {}
    if (!idmap || Array.isArray(idmap) || typeof idmap !== 'object') {
      throw new Error('Live ENTID must be a JSON object')
    }
    client = new DotwaveSDK(atPath(merge([
      // FIRST, so the generated fields below win: sdk-test-control.json's
      // test.client.options adds to the live client, it does not redirect it.
      liveClientOptions(),
      {
        apikey: env.DOTWAVE_APIKEY,
      },
      // 'extra || {}', not a bare 'extra': struct.merge returns UNDEFINED when the
      // last entry is undefined, and basicSetup is normally called with no
      // argument at all - so a bare 'extra' silently discarded the apikey
      // and server values above and handed the SDK undefined. Harmless
      // while there was nothing in that object; not harmless now.
      extra || {},
      { system: { fetch: transport.fetch } }
    ])))
  }

  const setup = {
    idmap,
    env,
    options,
    client,
    struct,
    data: entityData,
    explain: 'TRUE' === env.DOTWAVE_TEST_EXPLAIN,
    live,
    transport,
    now: Date.now(),
  }

  return setup
}
  
