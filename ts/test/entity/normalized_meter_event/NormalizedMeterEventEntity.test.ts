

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


describe('NormalizedMeterEventEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when DOTWAVE_TEST_LIVE=TRUE.
  afterEach(liveDelay('DOTWAVE_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = DotwaveSDK.test()
    const ent = testsdk.NormalizedMeterEvent()
    assert(null != ent)
  })




  test('basic', async (t) => {

    const live = 'TRUE' === process.env.DOTWAVE_TEST_LIVE
    for (const op of []) {
      if (!live && maybeSkipControl(t, 'entityOp', 'normalized_meter_event.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{},"name":"normalized_meter_event","op":{"load":{"input":"data","name":"load","points":[{"a":true,"co":{"id":"GET /v1/usage/normalized-meter-events","source":"openapi3","version":2},"cr":"required","g":{"header":[{"a":true,"explode":false,"k":"header","n":"x_api_key","or":"x-api-key","r":false,"style":"simple","t":"`$ANY`","index$":0}],"query":[{"a":true,"explode":true,"k":"query","n":"from","or":"from","r":false,"style":"form","t":"`$ANY`","index$":0},{"a":true,"explode":true,"k":"query","n":"to","or":"to","r":false,"style":"form","t":"`$ANY`","index$":1}]},"k":"http","m":"GET","o":"/v1/usage/normalized-meter-events","q":{},"r":{},"rs":{"binary":true,"kind":"raw","media":"application/x-ndjson"},"s":[{"lit":"v1"},{"lit":"usage"},{"lit":"normalized-meter-events"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"load"}},"relations":{"ancestors":[[{"entity":"$.main.kit.entity.usage","kind":"segment"}]]},"key$":"normalized_meter_event","fact":{"desc":{"cell":"The project's metered usage events as newline-delimited JSON, read as bytes.","code":"`The project's metered usage events as newline-delimited JSON, read as bytes.`","codecell":"`The project's metered usage events as newline-delimited JSON, read as bytes.`","flat":"The project's metered usage events as newline-delimited JSON, read as bytes.","inline":"The project's metered usage events as newline-delimited JSON, read as bytes.","label":"The project's metered usage events as newline-delimited JSON, read as bytes.","link":"The%20project's%20metered%20usage%20events%20as%20newline-delimited%20JSON,%20read%20as%20bytes.","raw":"The project's metered usage events as newline-delimited JSON, read as bytes.","text":"The project's metered usage events as newline-delimited JSON, read as bytes.","vendor":false}},"name__orig":"normalized_meter_event","Name":"NormalizedMeterEvent","name_":"normalized_meter_event","name-":"normalized-meter-event","NAME":"NORMALIZED_METER_EVENT","index$":3}, {"active":true,"entity":"normalized_meter_event","key$":"BasicNormalizedMeterEventFlow","kind":"basic","name":"BasicNormalizedMeterEventFlow","param":{},"step":[{"a":false,"d":{},"i":{"ref":"normalized_meter_event_ref01","srcdatavar":"normalized_meter_event_ref01_data","suffix":"_dt0"},"m":{},"o":"load","s":[],"v":[{"apply":"TextFieldMark","def":{"mark":"Mark01-normalized_meter_event_ref01"}}]}]}, 'NormalizedMeterEvent', {"GET /v1/usage/normalized-meter-events":{"protocol":"http","parameters":[{"in":"query","name":"from","required":false,"schema":{"anyOf":[{"type":"integer"},{"type":"null"}],"title":"From"},"index$":0},{"in":"query","name":"to","required":false,"schema":{"anyOf":[{"type":"integer"},{"type":"null"}],"title":"To"},"index$":1},{"description":"The same API key, in place of the Authorization header.","in":"header","name":"x-api-key","required":false,"schema":{"anyOf":[{"type":"string"},{"type":"null"}],"description":"The same API key, in place of the Authorization header.","title":"X-Api-Key"},"index$":2}]}}, { strict: LIVE_STRICT, t })
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select

    let normalized_meter_event_ref01_data = Object.values(setup.data.existing.normalized_meter_event)[0] as any

  })


  test('file', async (t) => {
    const live = 'TRUE' === process.env.DOTWAVE_TEST_LIVE
    for (const op of ["load"]) {
      if (!live && maybeSkipControl(t, 'entityOp', 'normalized_meter_event.' + op, live)) return
    }
    const setup = basicSetup()
    const client: any = setup.client
    let record: any = {}
    let moved = 0
    let offline = 0

    // Each step addresses its record afresh: a read of text replaces an entity's data.
    const at = (match: any) => {
      const ent = client.NormalizedMeterEvent()
      ent.data({ ...record, ...match })
      ent.match(match)
      return ent
    }

    // The model's digest of what a read must return, independent of fileContent.
    const sha256 = (data: any) => createHash('sha256').update(data).digest('hex')

    // Offline, a read of content the flow did not write reads what the mock is
    // seeded with, under the record it names, or with no id the first by key.
    const seed = (match: any, slot: string) => client._features
      .find((f: any) => 'test' === f.name)?._seedSlots({
        "normalized_meter_event": {
          [match.id ?? Object.keys(setup.data.existing.normalized_meter_event ?? {}).sort()[0]]:
            { ['' === slot ? '$body' : slot]: fileContent('bytes', 64, 0) },
        },
      })

    // LOAD: slot (own) get
    if (!setup.live) seed({  }, "")
    const got_tf0 = await at({  }).binary().bytes()
    assert(0 < got_tf0.length)
    moved++

    console.log('file: FileNormalizedMeterEventFlow moved ' + moved + ' transfer(s), ' + offline + ' left to a live run')
  })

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
      '../../../../.sdk/test/entity/normalized_meter_event/NormalizedMeterEventTestData.json')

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
    ['normalized_meter_event01','normalized_meter_event02','normalized_meter_event03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID': idmap,
    'DOTWAVE_TEST_LIVE': 'FALSE',
    'DOTWAVE_TEST_EXPLAIN': 'FALSE',
    'DOTWAVE_APIKEY': '',
  })

  idmap = env['DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID']

  const live = 'TRUE' === env.DOTWAVE_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID']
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
  
