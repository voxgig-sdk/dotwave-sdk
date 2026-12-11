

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


describe('CompletionEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when DOTWAVE_TEST_LIVE=TRUE.
  afterEach(liveDelay('DOTWAVE_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = DotwaveSDK.test()
    const ent = testsdk.Completion()
    assert(null != ent)
  })


  test('validate', async (t) => {
    if (null == (config as any).feature?.validate) {
      t.skip('feature not present in this SDK: validate')
      return
    }
    const client = DotwaveSDK.test(undefined, atPath({ feature: { validate: { active: true } } }))
    await assert.rejects(client.Completion().create({"max_tokens":"x","messages":"x","model":"x","stream":true} as any),
      (err: any) => 'validate_failed' === err.code)
  })



  test('basic', async (t) => {

    const live = 'TRUE' === process.env.DOTWAVE_TEST_LIVE
    for (const op of ['create']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'completion.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"max_tokens":{"a":true,"h":"Max Tokens","n":"max_tokens","r":false,"t":"`$INTEGER`","key$":"max_tokens","index$":0},"messages":{"a":true,"h":"Messages","n":"messages","r":true,"t":"`$ARRAY`","key$":"messages","index$":1},"model":{"a":true,"h":"Model","n":"model","r":true,"t":"`$STRING`","key$":"model","index$":2},"stream":{"a":true,"h":"Stream","n":"stream","r":true,"t":"`$BOOLEAN`","key$":"stream","index$":3},"stream_options":{"a":true,"h":"Stream Options","n":"stream_options","r":false,"t":"`$ANY`","key$":"stream_options","index$":4},"tool_choice":{"a":true,"h":"Tool Choice","n":"tool_choice","r":false,"t":"`$ANY`","union":{"branches":2,"count":1,"depth":0},"key$":"tool_choice","index$":5},"tools":{"a":true,"h":"Tools","n":"tools","r":false,"t":"`$ANY`","key$":"tools","index$":6}},"name":"completion","op":{"create":{"input":"data","name":"create","points":[{"a":true,"bf":["max_tokens","messages","model","stream","stream_options","tool_choice","tools"],"co":{"id":"POST /v1/chat/completions","source":"openapi3","version":2},"cr":"required","g":{"header":[{"a":true,"explode":false,"k":"header","n":"x_api_key","or":"x-api-key","r":false,"style":"simple","t":"`$ANY`","index$":0},{"a":true,"explode":false,"k":"header","n":"x_session_affinity","or":"X-Session-Affinity","r":false,"style":"simple","t":"`$ANY`","index$":1}]},"k":"http","m":"POST","o":"/v1/chat/completions","q":{},"r":{},"s":[{"lit":"v1"},{"lit":"chat"},{"lit":"completions"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"}},"relations":{"ancestors":[],"area":"$.main.kit.area.chat"},"key$":"completion","fact":{"desc":{"cell":"A chat completion from .wave's text model. The answer is a server-sent event stream, which this SDK does not read yet: the call sends the request and then fails.","code":"`A chat completion from .wave's text model. The answer is a server-sent event stream, which this SDK does not read yet: the call sends the request and then fails.`","codecell":"`A chat completion from .wave's text model. The answer is a server-sent event stream, which this SDK does not read yet: the call sends the request and then fails.`","flat":"A chat completion from .wave's text model. The answer is a server-sent event stream, which this SDK does not read yet: the call sends the request and then fails.","inline":"A chat completion from .wave's text model. The answer is a server-sent event stream, which this SDK does not read yet: the call sends the request and then fails.","label":"A chat completion from .wave's text model. The answer is a server-sent event stream, which this SDK does not read yet: the call sends the request and then fails.","link":"A%20chat%20completion%20from%20.wave's%20text%20model.%20The%20answer%20is%20a%20server-sent%20event%20stream,%20which%20this%20SDK%20does%20not%20read%20yet:%20the%20call%20sends%20the%20request%20and%20then%20fails.","raw":"A chat completion from .wave's text model. The answer is a server-sent event stream, which this SDK does not read yet: the call sends the request and then fails.","text":"A chat completion from .wave's text model. The answer is a server-sent event stream, which this SDK does not read yet: the call sends the request and then fails.","vendor":false}},"name__orig":"completion","Name":"Completion","name_":"completion","name-":"completion","NAME":"COMPLETION","index$":1}, {"active":true,"entity":"completion","key$":"BasicCompletionFlow","kind":"basic","name":"BasicCompletionFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"completion_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0}]}, 'Completion', {"POST /v1/chat/completions":{"protocol":"http","requestBody":{"content":{"application/json":{"schema":{"additionalProperties":true,"properties":{"max_tokens":{"default":256,"maximum":4096,"minimum":1,"title":"Max Tokens","type":"integer","key$":"max_tokens"},"messages":{"items":{"additionalProperties":true,"type":"object"},"title":"Messages","type":"array","key$":"messages"},"model":{"const":"gemma4-bf16","title":"Model","type":"string","key$":"model"},"stream":{"const":true,"title":"Stream","type":"boolean","key$":"stream"},"stream_options":{"anyOf":[{"additionalProperties":true,"type":"object"},{"type":"null"}],"title":"Stream Options","key$":"stream_options"},"tool_choice":{"anyOf":[{"type":"string"},{"additionalProperties":true,"type":"object"},{"type":"null"}],"title":"Tool Choice","key$":"tool_choice"},"tools":{"anyOf":[{"items":{"additionalProperties":true,"type":"object"},"type":"array"},{"type":"null"}],"title":"Tools","key$":"tools"}},"required":["model","messages","stream"],"title":"ChatRequest","type":"object"}}},"required":true},"parameters":[{"description":"The same API key, in place of the Authorization header.","in":"header","name":"x-api-key","required":false,"schema":{"anyOf":[{"type":"string"},{"type":"null"}],"description":"The same API key, in place of the Authorization header.","title":"X-Api-Key"},"index$":0},{"description":"Optional opaque conversation ID (1–256 ASCII letters, digits, period, underscore, colon or hyphen). Reuse across every turn and tool continuation. Assignments are project scoped and expire after 24 hours of inactivity.","in":"header","name":"X-Session-Affinity","required":false,"schema":{"anyOf":[{"type":"string"},{"type":"null"}],"description":"Optional opaque conversation ID (1–256 ASCII letters, digits, period, underscore, colon or hyphen). Reuse across every turn and tool continuation. Assignments are project scoped and expire after 24 hours of inactivity.","title":"X-Session-Affinity"},"index$":1}]}}, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? {"completion.create.0":"GET-only live run: needs POST /v1/chat/completions"} : {})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const completion_ref01_ent = client.Completion()
    let completion_ref01_data = setup.data.new.completion['completion_ref01']

    completion_ref01_data = (await completion_ref01_ent.create(completion_ref01_data)).data()
    assert(null != completion_ref01_data)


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
      '../../../../.sdk/test/entity/completion/CompletionTestData.json')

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
    ['completion01','completion02','completion03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'DOTWAVE_TEST_COMPLETION_ENTID': idmap,
    'DOTWAVE_TEST_LIVE': 'FALSE',
    'DOTWAVE_TEST_EXPLAIN': 'FALSE',
    'DOTWAVE_APIKEY': '',
  })

  idmap = env['DOTWAVE_TEST_COMPLETION_ENTID']

  const live = 'TRUE' === env.DOTWAVE_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['DOTWAVE_TEST_COMPLETION_ENTID']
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
  
