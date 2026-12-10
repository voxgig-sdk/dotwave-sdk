# Project entity test

require "minitest/autorun"
require "json"
require_relative "../Dotwave_sdk"
require_relative "runner"

class Dotwave::ProjectEntityTest < Minitest::Test
  # main.kit.test.live.strict is true (the default is true): a live
  # request that fails, or a live test missing an input it needs,
  # fails the test.
  # An account with no record for a test to read skips it either way.
  LIVE_STRICT = true

  def test_create_instance
    testsdk = DotwaveSDK.test(nil, nil)
    ent = testsdk.Project(nil)
    assert !ent.nil?
  end

  def test_validate
    cfg = DotwaveConfig.shared_config
    unless cfg["feature"].is_a?(Hash) && cfg["feature"].key?("validate")
      skip("feature not present in this SDK: validate")
    end
    client = DotwaveSDK.test(nil, { "feature" => { "validate" => { "active" => true } } })
    err = assert_raises(StandardError) do
      client.Project(nil).load({ "account_id" => 1 }, nil)
    end
    assert_equal "validate_failed", err.code
  end

  def test_basic_flow
    setup = project_basic_setup(nil)
    # Per-op sdk-test-control.json skip.
    _live = setup[:live] || false
    ["load"].each do |_op|
      _should_skip, _reason = Runner.is_control_skipped("entityOp", "project." + _op, _live ? "live" : "unit")
      if _should_skip
        skip(_reason || "skipped via sdk-test-control.json")
        return
      end
    end
    client = setup[:client]
    if setup[:live]
      Runner.live_existing(setup, LIVE_STRICT, "project", "id", setup[:idmap]["project01"]) do
        [{ "id" => setup[:idmap]["project01"] }]
      end
    end

    # Bootstrap entity data from existing test data.
    project_ref01_data_raw = Vs.items(Helpers.to_map(
      Vs.getpath(setup[:data], "existing.project")))
    project_ref01_data = nil
    if project_ref01_data_raw.length > 0
      project_ref01_data = Helpers.to_map(project_ref01_data_raw[0][1])
    end

    Runner.live_pace if setup[:live]
    # LOAD
    project_ref01_ent = client.Project(nil)
    project_ref01_match_dt0 = {
      "id" => project_ref01_data["id"],
    }
    project_ref01_data_dt0_loaded = project_ref01_ent.load(project_ref01_match_dt0, nil)
    project_ref01_data_dt0_load_result = Helpers.to_map(project_ref01_data_dt0_loaded.respond_to?(:data_get) ? project_ref01_data_dt0_loaded.data_get : project_ref01_data_dt0_loaded)
    assert !project_ref01_data_dt0_load_result.nil?
    assert Runner.live_same_id(project_ref01_data_dt0_load_result["id"], project_ref01_data["id"]) unless setup[:live]

  end
end

def project_basic_setup(extra)
  Runner.load_env_local

  entity_data_file = File.join(__dir__, "..", "..", ".sdk", "test", "entity", "project", "ProjectTestData.json")
  entity_data_source = File.read(entity_data_file, encoding: "UTF-8")
  entity_data = JSON.parse(entity_data_source)

  options = {}
  options["entity"] = entity_data["existing"]

  client = DotwaveSDK.test(options, extra)

  # Generate idmap via transform.
  idmap = Vs.transform(
    ["project01", "project02", "project03"],
    {
      "`$PACK`" => ["", {
        "`$KEY`" => "`$COPY`",
        "`$VAL`" => ["`$FORMAT`", "upper", "`$COPY`"],
      }],
    }
  )

  # Whether *_ENTID supplied the idmap, read before env_override consumes
  # it: without it, the ids a live flow binds are the fixture's synthetic ones.
  entid_env_raw = ENV["DOTWAVE_TEST_PROJECT_ENTID"]
  idmap_overridden = !entid_env_raw.nil? && entid_env_raw.strip.start_with?("{")

  env = Runner.env_override({
    "DOTWAVE_TEST_PROJECT_ENTID" => idmap,
    "DOTWAVE_TEST_LIVE" => "FALSE",
    "DOTWAVE_TEST_EXPLAIN" => "FALSE",
    "DOTWAVE_APIKEY" => "",
  })

  idmap_resolved = Helpers.to_map(
    env["DOTWAVE_TEST_PROJECT_ENTID"])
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
