<?php
declare(strict_types=1);

// NormalizedMeterEvent entity test

require_once __DIR__ . '/../dotwave_sdk.php';
require_once __DIR__ . '/Runner.php';

use PHPUnit\Framework\TestCase;
use Voxgig\Struct\Struct as Vs;

class NormalizedMeterEventEntityTest extends TestCase
{
    // main.kit.test.live.strict is true (the default is true): a live
    // request that fails, or a live test missing an input it needs,
    // fails the test.
    // An account with no record for a test to read skips it either way.
    private const LIVE_STRICT = true;

    public function test_create_instance(): void
    {
        $testsdk = DotwaveSDK::test(null, null);
        $ent = $testsdk->NormalizedMeterEvent(null);
        $this->assertNotNull($ent);
    }

    public function test_file(): void
    {
        $setup = normalized_meter_event_basic_setup(null);
        $_live = !empty($setup["live"]);
        foreach (["load"] as $_op) {
            [$_shouldSkip, $_reason] = Runner::is_control_skipped("entityOp", "normalized_meter_event." . $_op, $_live ? "live" : "unit");
            if ($_shouldSkip) {
                $this->markTestSkipped($_reason ?? "skipped via sdk-test-control.json");
                return;
            }
        }
        $client = $setup["client"];
        $record = [];
        $moved = 0;
        $offline = 0;

        // Each step addresses its record afresh: a read of text replaces an entity's data.
        $at = function (array $match) use ($client, &$record) {
            $ent = $client->NormalizedMeterEvent(null);
            $ent->data_set(array_merge($record, $match));
            $ent->match_set($match);
            return $ent;
        };

        // Offline, a read of content the flow did not write reads what the mock is
        // seeded with, under the record it names, or with no id the first by key.
        $seed = function (array $match, string $slot) use ($client, $setup): void {
            $keys = array_map('strval', array_keys(Helpers::to_map(
                Vs::getpath($setup["data"], "existing.normalized_meter_event")) ?? []));
            sort($keys, SORT_STRING);
            $sid = isset($match["id"]) ? (string)$match["id"] : ($keys[0] ?? "");
            foreach ($client->features as $mock) {
                if ("test" === $mock->get_name()) {
                    $mock->seedSlots(["normalized_meter_event" => [$sid =>
                        ["" === $slot ? '$body' : $slot => Runner::file_content("bytes", 64, 0)]]]);
                }
            }
        };

        // LOAD: slot (own) get
        if (empty($setup["live"])) {
            $seed([], "");
        }
        $got_tf0 = $at([])->binary()->bytes();
        $this->assertGreaterThan(0, strlen($got_tf0));
        $moved++;

        fwrite(STDOUT, "file: FileNormalizedMeterEventFlow moved {$moved} transfer(s), {$offline} left to a live run\n");
    }

    public function test_basic_flow(): void
    {
        $setup = normalized_meter_event_basic_setup(null);
        // Per-op sdk-test-control.json skip.
        $_live = !empty($setup["live"]);
        foreach ([] as $_op) {
            [$_shouldSkip, $_reason] = Runner::is_control_skipped("entityOp", "normalized_meter_event." . $_op, $_live ? "live" : "unit");
            if ($_shouldSkip) {
                $this->markTestSkipped($_reason ?? "skipped via sdk-test-control.json");
                return;
            }
        }
        if (!empty($setup["live"])) {
            $this->markTestSkipped('Live coverage incomplete: the flow has no step to run');
        }

        $client = $setup["client"];

        // Bootstrap entity data from existing test data.
        $normalized_meter_event_ref01_data_raw = Vs::items(Helpers::to_map(
            Vs::getpath($setup["data"], "existing.normalized_meter_event")));
        $normalized_meter_event_ref01_data = null;
        if (count($normalized_meter_event_ref01_data_raw) > 0) {
            $normalized_meter_event_ref01_data = Helpers::to_map($normalized_meter_event_ref01_data_raw[0][1]);
        }

        $this->markTestSkipped('normalized_meter_event: the basic flow has no step to run');
    }
}

function normalized_meter_event_basic_setup($extra)
{
    Runner::load_env_local();

    $entity_data_file = __DIR__ . '/../../.sdk/test/entity/normalized_meter_event/NormalizedMeterEventTestData.json';
    $entity_data_source = file_get_contents($entity_data_file);
    $entity_data = json_decode($entity_data_source, true);

    $options = [];
    $options["entity"] = $entity_data["existing"];

    $client = DotwaveSDK::test($options, $extra);

    // Generate idmap.
    $idmap = [];
    foreach (["normalized_meter_event01", "normalized_meter_event02", "normalized_meter_event03"] as $k) {
        $idmap[$k] = strtoupper($k);
    }

    // Whether *_ENTID supplied the idmap, read before env_override consumes
    // it: without it, the ids a live flow binds are the fixture's synthetic ones.
    $entid_env_raw = getenv("DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID");
    $idmap_overridden = $entid_env_raw !== false && str_starts_with(trim($entid_env_raw), "{");

    $env = Runner::env_override([
        "DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID" => $idmap,
        "DOTWAVE_TEST_LIVE" => "FALSE",
        "DOTWAVE_TEST_EXPLAIN" => "FALSE",
        "DOTWAVE_APIKEY" => "",
    ]);

    $idmap_resolved = Helpers::to_map(
        $env["DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID"]);
    if ($idmap_resolved === null) {
        $idmap_resolved = Helpers::to_map($idmap);
    }

    if ($env["DOTWAVE_TEST_LIVE"] === "TRUE") {
        $merged_opts = Vs::merge([
            // FIRST, so the generated fields below win: sdk-test-control.json's
            // test.client.options adds to the live client, it does not redirect it.
            Runner::live_client_options(),
            [
                "apikey" => $env["DOTWAVE_APIKEY"],
            ],
            // ismap, not a plain "?? []" default: an empty PHP array is a
            // LIST, and a non-map later entry REPLACES the accumulated map in
            // merge - so the no-extras call discarded live_client_options()
            // and the apikey/server map above it.
            Vs::ismap($extra) ? $extra : new \stdClass(),
        ]);
        // "?? []" because merge legitimately answers with a stdClass when every
        // contributing entry is an EMPTY map - an SDK with no apikey and no
        // server variables generates an empty middle entry, so that is the
        // common case, not the edge one. to_map returns null for a non-array by
        // design, and the constructor takes a non-nullable array, so without the
        // fallback every such SDK died on "must be of type array, null given"
        // the moment live mode was switched on. Offline mode never reaches this
        // branch, which is why the offline suite stayed green.
        $client = new DotwaveSDK(Helpers::to_map($merged_opts) ?? []);
    }

    $live = $env["DOTWAVE_TEST_LIVE"] === "TRUE";
    return [
        "client" => $client,
        "data" => $entity_data,
        "idmap" => $idmap_resolved,
        "env" => $env,
        "explain" => $env["DOTWAVE_TEST_EXPLAIN"] === "TRUE",
        "live" => $live,
        "synthetic_only" => $live && !$idmap_overridden,
        "now" => (int)(microtime(true) * 1000),
    ];
}
