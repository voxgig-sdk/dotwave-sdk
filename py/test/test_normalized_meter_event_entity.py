# NormalizedMeterEvent entity test

import json
import os
import time
import hashlib

import pytest

from dotwave_sdk.utility.voxgig_struct import voxgig_struct as vs
from dotwave_sdk import DotwaveSDK
from dotwave_sdk.core import helpers
from dotwave_sdk.config import shared_config
from dotwave_sdk.feature.base_feature import DotwaveBaseFeature

_TEST_DIR = os.path.dirname(os.path.abspath(__file__))
from test import runner



# main.kit.test.live.strict is true (the default is true): a live
# request that fails, or a live test missing an input it needs,
# fails the test.
# An account with no record for a test to read skips it either way.
LIVE_STRICT = True


class TestNormalizedMeterEventEntity:

    def test_should_create_instance(self):
        testsdk = DotwaveSDK.test(None, None)
        ent = testsdk.NormalizedMeterEvent(None)
        assert ent is not None


    def test_file_flow(self):
        live = os.environ.get("DOTWAVE_TEST_LIVE") == "TRUE"
        if not live:
            for _op in ["load"]:
                _skip, _reason = runner.is_control_skipped("entityOp", "normalized_meter_event." + _op, "unit")
                if _skip:
                    pytest.skip(_reason or "skipped via sdk-test-control.json")
        setup = _normalized_meter_event_basic_setup(None)
        client = setup["client"]
        record = {}
        moved = 0
        offline = 0

        # A step's identity: from the created record, else the setup's id map.
        def id_of(value, key):
            found = setup["idmap"].get(value)
            return found if found is not None else setup["idmap"].get(key)

        # Each step addresses its record afresh: a read of text replaces an entity's data.
        def at(match):
            ent = client.NormalizedMeterEvent(None)
            ent.data_set({**record, **match})
            ent.match_set(match)
            return ent

        # Offline, a read of content the flow did not write reads what the mock is
        # seeded with, under the record it names, or with no id the first by key.
        def seed(match, slot):
            keys = vs.keysof(vs.getpath(setup["data"], "existing.normalized_meter_event"))
            sid = str(match["id"]) if match.get("id") is not None else (keys[0] if keys else "")
            for feature in client.features:
                if callable(getattr(feature, "seed_slots", None)):
                    feature.seed_slots({"normalized_meter_event": {sid: {
                        slot or "$body": runner.file_content("bytes", 64, 0)}}})

        # LOAD: slot (own) get
        if not setup["live"]:
            seed({}, "")
        got_tf0 = at({}).binary().bytes()
        assert 0 < len(got_tf0)
        moved += 1

        print("file: FileNormalizedMeterEventFlow moved " + str(moved) + " transfer(s), " + str(offline) +
              " left to a live run")

    def test_should_run_basic_flow(self):
        setup = _normalized_meter_event_basic_setup(None)
        # Per-op sdk-test-control.json skip — basic test exercises a flow with
        # multiple ops; skipping any one skips the whole flow (steps depend
        # on each other).
        _live = setup.get("live", False)
        for _op in []:
            _skip, _reason = runner.is_control_skipped("entityOp", "normalized_meter_event." + _op, "live" if _live else "unit")
            if _skip:
                pytest.skip(_reason or "skipped via sdk-test-control.json")
                return
        if setup["live"]:
            pytest.skip("Live coverage incomplete: the flow has no step to run")

        client = setup["client"]

        # Bootstrap entity data from existing test data.
        normalized_meter_event_ref01_data_raw = vs.items(helpers.to_map(
            vs.getpath(setup["data"], "existing.normalized_meter_event")))
        normalized_meter_event_ref01_data = None
        if len(normalized_meter_event_ref01_data_raw) > 0:
            normalized_meter_event_ref01_data = helpers.to_map(normalized_meter_event_ref01_data_raw[0][1])



def _normalized_meter_event_basic_setup(extra):
    runner.load_env_local()

    entity_data_file = os.path.join(_TEST_DIR, "../../.sdk/test/entity/normalized_meter_event/NormalizedMeterEventTestData.json")
    with open(entity_data_file, "r", encoding="utf-8") as f:
        entity_data_source = f.read()

    entity_data = json.loads(entity_data_source)

    options = {}
    options["entity"] = entity_data.get("existing")

    client = DotwaveSDK.test(options, runner.at_path(extra))

    # Generate idmap via transform.
    idmap = vs.transform(
        ["normalized_meter_event01", "normalized_meter_event02", "normalized_meter_event03"],
        {
            "`$PACK`": ["", {
                "`$KEY`": "`$COPY`",
                "`$VAL`": ["`$FORMAT`", "upper", "`$COPY`"],
            }],
        }
    )

    # Whether *_ENTID supplied the idmap, read before env_override consumes
    # it: without it, the ids a live flow binds are the fixture's synthetic ones.
    _entid_env_raw = os.environ.get(
        "DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID")
    _idmap_overridden = _entid_env_raw is not None and _entid_env_raw.strip().startswith("{")

    env = runner.env_override({
        "DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID": idmap,
        "DOTWAVE_TEST_LIVE": "FALSE",
        "DOTWAVE_TEST_EXPLAIN": "FALSE",
        "DOTWAVE_APIKEY": "",
    })

    idmap_resolved = helpers.to_map(
        env.get("DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID"))
    if idmap_resolved is None:
        idmap_resolved = helpers.to_map(idmap)

    if env.get("DOTWAVE_TEST_LIVE") == "TRUE":
        merged_opts = vs.merge([
            # FIRST, so the generated fields below win: sdk-test-control.json's
            # test.client.options adds to the live client, it does not
            # redirect it.
            runner.live_client_options(),
            {
                "apikey": env.get("DOTWAVE_APIKEY"),
            },
            extra or {},
        ])
        client = DotwaveSDK(runner.at_path(helpers.to_map(merged_opts)))

    _live = env.get("DOTWAVE_TEST_LIVE") == "TRUE"
    return {
        "client": client,
        "data": entity_data,
        "idmap": idmap_resolved,
        "env": env,
        "explain": env.get("DOTWAVE_TEST_EXPLAIN") == "TRUE",
        "live": _live,
        "synthetic_only": _live and not _idmap_overridden,
        "now": int(time.time() * 1000),
    }
