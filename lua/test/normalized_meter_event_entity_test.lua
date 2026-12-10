-- NormalizedMeterEvent entity test

local json = require("dkjson")
local vs = require("utility.struct.struct")
local sdk = require("dotwave_sdk")
local helpers = require("core.helpers")
local runner = require("test.runner")

local _test_dir = debug.getinfo(1, "S").source:match("^@(.+/)")  or "./"

-- main.kit.test.live.strict is true (the default is true): a live
-- request that fails, or a live test missing an input it needs,
-- fails the test.
-- An account with no record for a test to read skips it either way.
local LIVE_STRICT = true


describe("NormalizedMeterEventEntity", function()
  it("should create instance", function()
    local testsdk = sdk.test(nil, nil)
    local ent = testsdk:NormalizedMeterEvent(nil)
    assert.is_not_nil(ent)
  end)

  it("should run basic flow", function()
    local setup = normalized_meter_event_basic_setup(nil)
    -- Per-op sdk-test-control.json skip.
    local _live = setup.live or false
    for _, _op in ipairs({}) do
      local _should_skip, _reason = runner.is_control_skipped("entityOp", "normalized_meter_event." .. _op, _live and "live" or "unit")
      if _should_skip then
        pending(_reason or "skipped via sdk-test-control.json")
        return
      end
    end
    if setup.live then
      pending("Live coverage incomplete: the flow has no step to run")
      return
    end

    local client = setup.client

    -- Bootstrap entity data from existing test data.
    local normalized_meter_event_ref01_data_raw = vs.items(helpers.to_map(
      vs.getpath(setup.data, "existing.normalized_meter_event")))
    local normalized_meter_event_ref01_data = nil
    if #normalized_meter_event_ref01_data_raw > 0 then
      normalized_meter_event_ref01_data = helpers.to_map(normalized_meter_event_ref01_data_raw[1][2])
    end

  end)

  it("file", function()
    local setup = normalized_meter_event_basic_setup(nil)
    local _live = setup.live or false
    for _, _op in ipairs({"load"}) do
      local _should_skip, _reason = runner.is_control_skipped("entityOp", "normalized_meter_event." .. _op, _live and "live" or "unit")
      if _should_skip then
        pending(_reason or "skipped via sdk-test-control.json")
        return
      end
    end
    local client = setup.client
    local record = {}
    local moved, offline = 0, 0

    local function merge(a, b)
      local out = {}
      for k, v in pairs(a) do out[k] = v end
      for k, v in pairs(b) do out[k] = v end
      return out
    end

    -- Each step addresses its record afresh: a read of text replaces an entity's data.
    local function at(match)
      local ent = client:NormalizedMeterEvent(nil)
      ent:data_set(merge(record, match))
      ent:match_set(match)
      return ent
    end

    -- The model's digest of what a read must return, independent of file_content.
    local function sha256(data)
      local sha = require("utility.sha")
      return (sha.sha256(data):gsub(".", function(c) return string.format("%02x", c:byte()) end))
    end

    -- Offline, a read of content the flow did not write reads what the mock is
    -- seeded with, under the record it names, or with no id the first by key.
    local function seed(match, slot)
      local sid = match.id ~= nil and tostring(match.id) or
        (vs.keysof(vs.getpath(setup.data, "existing.normalized_meter_event"))[1] or "")
      for _, f in ipairs(client.features or {}) do
        if f.name == "test" then
          f:_seed_slots({ ["normalized_meter_event"] = { [sid] = {
            [slot == "" and "$body" or slot] = runner.file_content("bytes", 64, 0) } } })
        end
      end
    end

    -- LOAD: slot (own) get
    if not setup.live then seed({  }, "") end
    local got_tf0 = assert(at({  }):binary():bytes())
    assert.is_true(0 < #got_tf0)
    moved = moved + 1

    print("file: FileNormalizedMeterEventFlow moved " .. moved .. " transfer(s), " .. offline .. " left to a live run")
  end)
end)

function normalized_meter_event_basic_setup(extra)
  runner.load_env_local()

  local entity_data_file = _test_dir .. "../../.sdk/test/entity/normalized_meter_event/NormalizedMeterEventTestData.json"
  local f = io.open(entity_data_file, "r")
  if f == nil then
    error("failed to read normalized_meter_event test data: " .. entity_data_file)
  end
  local entity_data_source = f:read("*a")
  f:close()

  local entity_data = json.decode(entity_data_source)

  local options = {}
  options["entity"] = entity_data["existing"]

  local client = sdk.test(options, extra)

  -- Generate idmap via transform.
  local idmap = vs.transform(
    { "normalized_meter_event01", "normalized_meter_event02", "normalized_meter_event03" },
    {
      ["`$PACK`"] = { "", {
        ["`$KEY`"] = "`$COPY`",
        ["`$VAL`"] = { "`$FORMAT`", "upper", "`$COPY`" },
      }},
    }
  )

  -- Whether *_ENTID supplied the idmap, read before env_override consumes
  -- it: without it, the ids a live flow binds are the fixture's synthetic ones.
  local entid_env_raw = os.getenv("DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID")
  local idmap_overridden = entid_env_raw ~= nil and entid_env_raw:match("^%s*{") ~= nil

  local env = runner.env_override({
    ["DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID"] = idmap,
    ["DOTWAVE_TEST_LIVE"] = "FALSE",
    ["DOTWAVE_TEST_EXPLAIN"] = "FALSE",
    ["DOTWAVE_APIKEY"] = "",
  })

  local idmap_resolved = helpers.to_map(
    env["DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID"])
  if idmap_resolved == nil then
    idmap_resolved = helpers.to_map(idmap)
  end

  if env["DOTWAVE_TEST_LIVE"] == "TRUE" then
    local merged_opts = vs.merge({
      -- FIRST, so the generated fields below win: sdk-test-control.json's
      -- test.client.options adds to the live client, it does not redirect it.
      runner.live_client_options(),
      {
        apikey = env["DOTWAVE_APIKEY"],
      },
      extra or {},
    })
    client = sdk.new(helpers.to_map(merged_opts))
  end

  local live = env["DOTWAVE_TEST_LIVE"] == "TRUE"
  return {
    client = client,
    data = entity_data,
    idmap = idmap_resolved,
    env = env,
    explain = env["DOTWAVE_TEST_EXPLAIN"] == "TRUE",
    live = live,
    synthetic_only = live and not idmap_overridden,
    now = os.time() * 1000,
  }
end
