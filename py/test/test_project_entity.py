# Project entity test

import json
import os
import time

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


class TestProjectEntity:

    def test_should_create_instance(self):
        testsdk = DotwaveSDK.test(None, None)
        ent = testsdk.Project(None)
        assert ent is not None

    def test_should_refuse_an_invalid_request(self):
        if "validate" not in (shared_config().get("feature") or {}):
            pytest.skip("feature not present in this SDK: validate")
        client = DotwaveSDK.test(
            None, runner.at_path({"feature": {"validate": {"active": True}}}))
        with pytest.raises(Exception) as err:
            client.Project(None).load({"account_id": 1}, None)
        assert "validate_failed" == getattr(err.value, "code", None)

    def test_should_run_basic_flow(self):
        setup = _project_basic_setup(None)
        # Per-op sdk-test-control.json skip — basic test exercises a flow with
        # multiple ops; skipping any one skips the whole flow (steps depend
        # on each other).
        _live = setup.get("live", False)
        for _op in ["load"]:
            _skip, _reason = runner.is_control_skipped("entityOp", "project." + _op, "live" if _live else "unit")
            if _skip:
                pytest.skip(_reason or "skipped via sdk-test-control.json")
                return
        client = setup["client"]
        if setup["live"]:
            runner.live_existing(setup, LIVE_STRICT, "project",
                                 lambda: [{"id": setup["idmap"].get("project01")}], "id", setup["idmap"].get("project01"))

        # Bootstrap entity data from existing test data.
        project_ref01_data_raw = vs.items(helpers.to_map(
            vs.getpath(setup["data"], "existing.project")))
        project_ref01_data = None
        if len(project_ref01_data_raw) > 0:
            project_ref01_data = helpers.to_map(project_ref01_data_raw[0][1])

        if setup["live"]:
            runner.live_pace()
        # LOAD
        project_ref01_ent = client.Project(None)
        project_ref01_match_dt0 = {
            "id": project_ref01_data["id"],
        }
        project_ref01_data_dt0_loaded = project_ref01_ent.load(project_ref01_match_dt0, None)
        project_ref01_data_dt0_load_result = helpers.to_map(runner.entity_data(project_ref01_data_dt0_loaded))
        assert project_ref01_data_dt0_load_result is not None
        if not setup["live"]:
            assert runner.live_same_id(project_ref01_data_dt0_load_result.get("id"), project_ref01_data["id"])



def _project_basic_setup(extra):
    runner.load_env_local()

    entity_data_file = os.path.join(_TEST_DIR, "../../.sdk/test/entity/project/ProjectTestData.json")
    with open(entity_data_file, "r", encoding="utf-8") as f:
        entity_data_source = f.read()

    entity_data = json.loads(entity_data_source)

    options = {}
    options["entity"] = entity_data.get("existing")

    client = DotwaveSDK.test(options, runner.at_path(extra))

    # Generate idmap via transform.
    idmap = vs.transform(
        ["project01", "project02", "project03"],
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
        "DOTWAVE_TEST_PROJECT_ENTID")
    _idmap_overridden = _entid_env_raw is not None and _entid_env_raw.strip().startswith("{")

    env = runner.env_override({
        "DOTWAVE_TEST_PROJECT_ENTID": idmap,
        "DOTWAVE_TEST_LIVE": "FALSE",
        "DOTWAVE_TEST_EXPLAIN": "FALSE",
        "DOTWAVE_APIKEY": "",
    })

    idmap_resolved = helpers.to_map(
        env.get("DOTWAVE_TEST_PROJECT_ENTID"))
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
