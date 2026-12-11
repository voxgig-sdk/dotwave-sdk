package sdktest

import (
	"context"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"runtime"
	"strings"
	"testing"
	"time"

	sdk "github.com/voxgig-sdk/dotwave-sdk/go"
	"github.com/voxgig-sdk/dotwave-sdk/go/core"
	sdkentity "github.com/voxgig-sdk/dotwave-sdk/go/entity"

	vs "github.com/voxgig-sdk/dotwave-sdk/go/utility/struct"
)

// main.kit.test.live.strict is true (the default is true): a live
// request that fails, or a live test missing an input it needs,
// fails the test.
// An account with no record for a test to read skips it either way.
const normalized_meter_eventEntityLiveStrict = true


func TestNormalizedMeterEventEntity(t *testing.T) {
	t.Run("instance", func(t *testing.T) {
		testsdk := sdk.TestSDK(nil, nil)
		ent := testsdk.NormalizedMeterEvent(nil)
		if ent == nil {
			t.Fatal("expected non-nil NormalizedMeterEventEntity")
		}
	})

	t.Run("file", func(t *testing.T) {
		live := os.Getenv("DOTWAVE_TEST_LIVE") == "TRUE"
		_mode := "unit"
		if live {
			_mode = "live"
		}
		for _, _op := range []string{"load"} {
			if _shouldSkip, _reason := isControlSkipped("entityOp", "normalized_meter_event." + _op, _mode); _shouldSkip && !live {
				t.Skip(_reason)
				return
			}
		}
		setup := normalized_meter_eventBasicSetup(nil)
		client := setup.client
		record := map[string]any{}
		moved, offline := 0, 0
		_ = record

		// A step's identity: from the created record, else the setup's id map.
		idOf := func(value string, key string) any {
			if id, ok := setup.idmap[value]; ok && nil != id {
				return id
			}
			return setup.idmap[key]
		}
		_ = idOf

		withArgs := func(match map[string]any, extra map[string]any) map[string]any {
			out := map[string]any{}
			for k, v := range match {
				out[k] = v
			}
			for k, v := range extra {
				out[k] = v
			}
			return out
		}
		_ = withArgs

		// Each step addresses its record afresh: a read of text replaces an entity's data.
		at := func(match map[string]any) *sdkentity.NormalizedMeterEventEntity {
			ent := client.NormalizedMeterEvent(nil).(*sdkentity.NormalizedMeterEventEntity)
			ent.Data(withArgs(record, match))
			ent.Match(match)
			return ent
		}
		_, _ = at, context.Background

		// Offline, a read of content the flow did not write reads what the mock is
		// seeded with, under the record it names, or with no id the first by key.
		seed := func(match map[string]any, slot string) {
			if "" == slot {
				slot = "$body"
			}
			id := fmt.Sprint(match["id"])
			if nil == match["id"] {
				if keys := vs.KeysOf(vs.GetPath(setup.data, "existing.normalized_meter_event")); 0 < len(keys) {
					id = keys[0]
				}
			}
			for _, f := range client.Features {
				if store, ok := f.(interface{ SeedSlots(map[string]any) }); ok {
					store.SeedSlots(map[string]any{"normalized_meter_event": map[string]any{
						id: map[string]any{slot: fileContent("bytes", 64, 0)}}})
				}
			}
		}

		// LOAD: slot (own) get
		if !setup.live {
			seed(map[string]any{}, "")
		}
		gotTf0, err := at(map[string]any{}).Binary().Bytes(context.Background(), nil, nil)
		if err != nil {
			t.Fatalf("read failed: %v", err)
		}
		if 0 == len(gotTf0) {
			t.Fatal("the read returned no content")
		}
		moved++

		fmt.Printf("file: FileNormalizedMeterEventFlow moved %d transfer(s), %d left to a live run\n", moved, offline)
	})

	t.Run("basic", func(tt *testing.T) {
		var t testing.TB = tt
		setup := normalized_meter_eventBasicSetup(nil)
		// Per-op sdk-test-control.json skip — basic test exercises a flow
		// with multiple ops; skipping any op skips the whole flow.
		_mode := "unit"
		if setup.live {
			_mode = "live"
		}
		for _, _op := range []string{} {
			if _shouldSkip, _reason := isControlSkipped("entityOp", "normalized_meter_event." + _op, _mode); _shouldSkip {
				if _reason == "" {
					_reason = "skipped via sdk-test-control.json"
				}
				t.Skip(_reason)
				return
			}
		}
		if setup.live {
			t.Skip("Live coverage incomplete: the flow has no step to run")
			return
		}

		// Bootstrap entity data from existing test data (no create step in flow).
		normalizedMeterEventRef01DataRaw := vs.Items(core.ToMapAny(vs.GetPath(setup.data, "existing.normalized_meter_event")))
		var normalizedMeterEventRef01Data map[string]any
		if len(normalizedMeterEventRef01DataRaw) > 0 {
			normalizedMeterEventRef01Data = core.ToMapAny(normalizedMeterEventRef01DataRaw[0][1])
		}
		// Discard guards against Go's unused-var check when the flow's steps
		// happen not to consume the bootstrap data (e.g. list-only flows).
		_ = normalizedMeterEventRef01Data

	})
}

func normalized_meter_eventBasicSetup(extra map[string]any) *entityTestSetup {
	loadEnvLocal()

	_, filename, _, _ := runtime.Caller(0)
	dir := filepath.Dir(filename)

	entityDataFile := filepath.Join(dir, "..", "..", ".sdk", "test", "entity", "normalized_meter_event", "NormalizedMeterEventTestData.json")

	entityDataSource, err := os.ReadFile(entityDataFile)
	if err != nil {
		panic("failed to read normalized_meter_event test data: " + err.Error())
	}

	var entityData map[string]any
	if err := json.Unmarshal(entityDataSource, &entityData); err != nil {
		panic("failed to parse normalized_meter_event test data: " + err.Error())
	}

	options := map[string]any{}
	options["entity"] = entityData["existing"]

	client := sdk.TestSDK(options, atPath(extra))

	// Generate idmap via transform, matching TS pattern.
	idmap, _ := vs.Transform(
		[]any{"normalized_meter_event01", "normalized_meter_event02", "normalized_meter_event03"},
		map[string]any{
			"`$PACK`": []any{"", map[string]any{
				"`$KEY`": "`$COPY`",
				"`$VAL`": []any{"`$FORMAT`", "upper", "`$COPY`"},
			}},
		},
	)

	// Whether *_ENTID supplied the idmap, read before envOverride consumes it:
	// without it, the ids a live flow binds are the fixture's synthetic ones.
	entidEnvRaw := os.Getenv("DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID")
	idmapOverridden := entidEnvRaw != "" && strings.HasPrefix(strings.TrimSpace(entidEnvRaw), "{")

	env := envOverride(map[string]any{
		"DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID": idmap,
		"DOTWAVE_TEST_LIVE":      "FALSE",
		"DOTWAVE_TEST_EXPLAIN":   "FALSE",
		"DOTWAVE_APIKEY":         "",
	})

	idmapResolved := core.ToMapAny(env["DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID"])
	if idmapResolved == nil {
		idmapResolved = core.ToMapAny(idmap)
	}

	if env["DOTWAVE_TEST_LIVE"] == "TRUE" {
		// An empty map, not a nil one: Merge returns nil when its last entry
		// is nil, and BasicSetup is normally called with no extras - so a
		// bare nil silently discarded the apikey and server values below.
		extraOpts := extra
		if extraOpts == nil {
			extraOpts = map[string]any{}
		}

		mergedOpts := vs.Merge([]any{
			// liveClientOptions() FIRST, so the generated fields below win:
			// sdk-test-control.json's test.client.options adds to the live
			// client, it does not redirect it.
			liveClientOptions(),
			map[string]any{
				"apikey": env["DOTWAVE_APIKEY"],
			},
			extraOpts,
		})
		client = newClient(atPath(core.ToMapAny(mergedOpts)))
	}

	live := env["DOTWAVE_TEST_LIVE"] == "TRUE"
	return &entityTestSetup{
		client:        client,
		data:          entityData,
		idmap:         idmapResolved,
		env:           env,
		explain:       env["DOTWAVE_TEST_EXPLAIN"] == "TRUE",
		live:          live,
		syntheticOnly: live && !idmapOverridden,
		now:           time.Now().UnixMilli(),
	}
}
