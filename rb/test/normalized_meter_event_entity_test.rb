# NormalizedMeterEvent entity test

require "minitest/autorun"
require "json"
require "digest"
require_relative "../Dotwave_sdk"
require_relative "runner"

class Dotwave::NormalizedMeterEventEntityTest < Minitest::Test
  # main.kit.test.live.strict is true (the default is true): a live
  # request that fails, or a live test missing an input it needs,
  # fails the test.
  # An account with no record for a test to read skips it either way.
  LIVE_STRICT = true

  def test_create_instance
    testsdk = DotwaveSDK.test(nil, nil)
    ent = testsdk.NormalizedMeterEvent(nil)
    assert !ent.nil?
  end

  def test_file
    setup = normalized_meter_event_basic_setup(nil)
    _live = setup[:live] || false
    ["load"].each do |_op|
      _should_skip, _reason = Runner.is_control_skipped("entityOp", "normalized_meter_event." + _op, _live ? "live" : "unit")
      if _should_skip
        skip(_reason || "skipped via sdk-test-control.json")
        return
      end
    end
    client = setup[:client]
    record = {}
    moved = 0
    offline = 0

    # Each step addresses its record afresh: a read of text replaces an entity's data.
    at = lambda do |match|
      ent = client.NormalizedMeterEvent(nil)
      ent.data_set(record.merge(match))
      ent.match_set(match)
      ent
    end

    # The model's digest of what a read must return, independent of file_content.
    sha256 = ->(data) { Digest::SHA256.hexdigest(data) }

    # Offline, a read of content the flow did not write reads what the mock is
    # seeded with, under the record it names, or with no id the first by key.
    seed = lambda do |match, slot|
      mock = client.features.find { |f| f.get_name == "test" }
      sid = match["id"].nil? ? Vs.keysof(Vs.getpath(setup[:data], "existing.normalized_meter_event")).first.to_s : match["id"].to_s
      mock.seed_slots({ "normalized_meter_event" => { sid =>
        { (slot == "" ? "$body" : slot) => Runner.file_content("bytes", 64, 0) } } })
    end

    # LOAD: slot (own) get
    seed.call({  }, "") unless setup[:live]
    got_tf0 = at.call({  }).binary.bytes
    assert got_tf0.bytesize > 0
    moved += 1

    puts "file: FileNormalizedMeterEventFlow moved #{moved} transfer(s), #{offline} left to a live run"
  end

  def test_basic_flow
    setup = normalized_meter_event_basic_setup(nil)
    # Per-op sdk-test-control.json skip.
    _live = setup[:live] || false
    [].each do |_op|
      _should_skip, _reason = Runner.is_control_skipped("entityOp", "normalized_meter_event." + _op, _live ? "live" : "unit")
      if _should_skip
        skip(_reason || "skipped via sdk-test-control.json")
        return
      end
    end
    if setup[:live]
      skip("Live coverage incomplete: the flow has no step to run")
    end

    client = setup[:client]

    # Bootstrap entity data from existing test data.
    normalized_meter_event_ref01_data_raw = Vs.items(Helpers.to_map(
      Vs.getpath(setup[:data], "existing.normalized_meter_event")))
    normalized_meter_event_ref01_data = nil
    if normalized_meter_event_ref01_data_raw.length > 0
      normalized_meter_event_ref01_data = Helpers.to_map(normalized_meter_event_ref01_data_raw[0][1])
    end

  end
end

def normalized_meter_event_basic_setup(extra)
  Runner.load_env_local

  entity_data_file = File.join(__dir__, "..", "..", ".sdk", "test", "entity", "normalized_meter_event", "NormalizedMeterEventTestData.json")
  entity_data_source = File.read(entity_data_file, encoding: "UTF-8")
  entity_data = JSON.parse(entity_data_source)

  options = {}
  options["entity"] = entity_data["existing"]

  client = DotwaveSDK.test(options, extra)

  # Generate idmap via transform.
  idmap = Vs.transform(
    ["normalized_meter_event01", "normalized_meter_event02", "normalized_meter_event03"],
    {
      "`$PACK`" => ["", {
        "`$KEY`" => "`$COPY`",
        "`$VAL`" => ["`$FORMAT`", "upper", "`$COPY`"],
      }],
    }
  )

  # Whether *_ENTID supplied the idmap, read before env_override consumes
  # it: without it, the ids a live flow binds are the fixture's synthetic ones.
  entid_env_raw = ENV["DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID"]
  idmap_overridden = !entid_env_raw.nil? && entid_env_raw.strip.start_with?("{")

  env = Runner.env_override({
    "DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID" => idmap,
    "DOTWAVE_TEST_LIVE" => "FALSE",
    "DOTWAVE_TEST_EXPLAIN" => "FALSE",
    "DOTWAVE_APIKEY" => "",
  })

  idmap_resolved = Helpers.to_map(
    env["DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID"])
  if idmap_resolved.nil?
    idmap_resolved = Helpers.to_map(idmap)
  end

  if env["DOTWAVE_TEST_LIVE"] == "TRUE"
    merged_opts = Vs.merge([
      # FIRST, so the generated fields below win: sdk-test-control.json's
      # test.client.options adds to the live client, it does not redirect it.
      Runner.live_client_options,
      {
        "apikey" => env["DOTWAVE_APIKEY"],
      },
      extra || {},
    ])
    client = DotwaveSDK.new(Helpers.to_map(merged_opts))
  end

  live = env["DOTWAVE_TEST_LIVE"] == "TRUE"
  {
    client: client,
    data: entity_data,
    idmap: idmap_resolved,
    env: env,
    explain: env["DOTWAVE_TEST_EXPLAIN"] == "TRUE",
    live: live,
    synthetic_only: live && !idmap_overridden,
    now: (Time.now.to_f * 1000).to_i,
  }
end
