package sdktest

import (
	"encoding/json"
	"os"
	"strings"
	"testing"

	sdk "github.com/voxgig-sdk/dotwave-sdk/go"
	"github.com/voxgig-sdk/dotwave-sdk/go/core"
)

// main.kit.test.live.strict is true (the default is true): a live
// request that fails, or a live test missing an input it needs,
// fails the test.
// An account with no record for a test to read skips it either way.
const normalized_meter_eventDirectLiveStrict = true

func TestNormalizedMeterEventDirect(t *testing.T) {
	t.Run("direct-load-normalized_meter_event", func(t *testing.T) {
		setup := normalized_meter_eventDirectSetup(map[string]any{"id": "direct01"})
		_mode := "unit"
		if setup.live {
			_mode = "live"
		}
		if _shouldSkip, _reason := isControlSkipped("direct", "direct-load-normalized_meter_event", _mode); _shouldSkip {
			if _reason == "" {
				_reason = "skipped via sdk-test-control.json"
			}
			t.Skip(_reason)
			return
		}
		if setup.live {
			livePace()
		}
		client := setup.client


		result, err := client.Direct(map[string]any{
			"path":   "v1/usage/normalized-meter-events",
			"method": "GET",
			"params": map[string]any{},
		})
		if setup.live {
			if err != nil {
				liveMiss(t, normalized_meter_eventDirectLiveStrict, "Live load failed: %v", err)
			}
			if status := core.ToInt(result["status"]); result["ok"] != true || status < 200 || status >= 300 {
				liveMiss(t, normalized_meter_eventDirectLiveStrict, "Live load failed: %s", liveDescribe(result))
			}
			if result["data"] == nil {
				liveMiss(t, normalized_meter_eventDirectLiveStrict, "Live load returned no data: %s", liveDescribe(result))
			}
		} else {
			if err != nil {
				t.Fatalf("direct failed: %v", err)
			}
			if result["ok"] != true {
				t.Fatalf("expected ok to be true, got %v", result["ok"])
			}
			if core.ToInt(result["status"]) != 200 {
				t.Fatalf("expected status 200, got %v", result["status"])
			}
			if result["data"] == nil {
				t.Fatal("expected data to be non-nil")
			}
			if result["text"] != setup.body {
				t.Fatalf("expected text to be the body sent, got %v", result["text"])
			}
		}

		if !setup.live {
			if dataMap, ok := result["data"].(map[string]any); ok {
				if dataMap["id"] != "direct01" {
					t.Fatalf("expected data.id to be direct01, got %v", dataMap["id"])
				}
			}

			if len(*setup.calls) != 1 {
				t.Fatalf("expected 1 call, got %d", len(*setup.calls))
			}
			call := (*setup.calls)[0]
			if initMap, ok := call["init"].(map[string]any); ok {
				if initMap["method"] != "GET" {
					t.Fatalf("expected method GET, got %v", initMap["method"])
				}
			}
			if _, ok := call["url"].(string); ok {
			}
		}
	})

}

type normalized_meter_eventDirectSetupResult struct {
	client *sdk.DotwaveSDK
	calls  *[]map[string]any
	live   bool
	idmap  map[string]any
	body   string
}

func normalized_meter_eventDirectSetup(mockres any) *normalized_meter_eventDirectSetupResult {
	loadEnvLocal()

	calls := &[]map[string]any{}

	env := envOverride(map[string]any{
		"DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID": map[string]any{},
		"DOTWAVE_TEST_LIVE":    "FALSE",
		"DOTWAVE_APIKEY":       "",
	})

	live := env["DOTWAVE_TEST_LIVE"] == "TRUE"

	if live {
		// sdk-test-control.json's test.client.options seeds the live
		// client; the generated fields below overwrite anything they name.
		mergedOpts := map[string]any{}
		for k, v := range liveClientOptions() {
			mergedOpts[k] = v
		}
		for k, v := range map[string]any{
			"apikey": env["DOTWAVE_APIKEY"],
		} {
			mergedOpts[k] = v
		}
		client := newClient(atPath(mergedOpts))

		idmap := map[string]any{}
		if entidRaw, ok := env["DOTWAVE_TEST_NORMALIZED_METER_EVENT_ENTID"]; ok {
			if entidStr, ok := entidRaw.(string); ok && strings.HasPrefix(entidStr, "{") {
				json.Unmarshal([]byte(entidStr), &idmap)
			} else if entidMap, ok := entidRaw.(map[string]any); ok {
				idmap = entidMap
			}
		}

		return &normalized_meter_eventDirectSetupResult{client: client, calls: calls, live: true, idmap: idmap}
	}

	if mockres == nil {
		mockres = map[string]any{"id": "direct01"}
	}
	sent, _ := json.Marshal(mockres)
	body := string(sent)

	mockFetch := func(url string, init map[string]any) (map[string]any, error) {
		*calls = append(*calls, map[string]any{"url": url, "init": init})
		return map[string]any{
			"status":     200,
			"statusText": "OK",
			"headers":    map[string]any{},
			"json":       (func() any)(func() any { return mockres }),
			"body":       body,
		}, nil
	}

	client := newClient(atPath(map[string]any{
		"auth": nil,
		"base": "http://localhost:8080",
		"system": map[string]any{
			"fetch": (func(string, map[string]any) (map[string]any, error))(mockFetch),
		},
	}))

	return &normalized_meter_eventDirectSetupResult{client: client, calls: calls, live: false, idmap: map[string]any{}, body: body}
}

var _ = os.Getenv
var _ = json.Unmarshal
