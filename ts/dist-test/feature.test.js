"use strict";
// Behavioural + coverage tests for the enterprise features shipped with
// this SDK. Each block runs only when its feature is present (see
// hasFeature), driving the real generated feature class through the offline
// harness pipeline against a simulated network.
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = require("node:test");
const node_assert_1 = require("node:assert");
const node_events_1 = require("node:events");
const __1 = require("..");
const harness_1 = require("./feature/harness");
function recordingServer(reply) {
    const calls = [];
    const server = (_ctx, url, fetchdef) => {
        calls.push({ url, fetchdef });
        if (reply) {
            return reply(calls.length, fetchdef);
        }
        return (0, harness_1.makeResponse)(200, { ok: true, n: calls.length });
    };
    return { server, calls };
}
// Answers after `ms` unless the request's signal aborts first, when it rejects
// with the signal's reason, as fetch does.
function slowServer(ms) {
    return (_ctx, _url, fetchdef) => new Promise((resolve, reject) => {
        const timer = setTimeout(() => resolve((0, harness_1.makeResponse)(200, { ok: true })), ms);
        const signal = fetchdef.signal;
        if (null == signal)
            return;
        const abort = () => {
            clearTimeout(timer);
            reject(signal.reason);
        };
        if (signal.aborted)
            return abort();
        signal.addEventListener('abort', abort, { once: true });
    });
}
// A subtest that drives a second feature (netsim as the simulated network)
// can only run when this SDK was generated with it: the harness skips
// absent features, which would leave the scenario unsimulated and the
// assertions meaningless. Same convention as the other targets.
function skipWithout(name) {
    return (0, harness_1.hasFeature)(name) ? false
        : ('this SDK was generated without the ' + name + ' feature');
}
(0, node_test_1.describe)('feature', () => {
    (0, node_test_1.test)('at least the test feature is present', () => {
        (0, node_assert_1.strictEqual)((0, harness_1.hasFeature)('test'), true);
    });
    // --- netsim ---------------------------------------------------------------
    if ((0, harness_1.hasFeature)('netsim'))
        (0, node_test_1.describe)('netsim', () => {
            (0, node_test_1.test)('fixed latency then delegate', async () => {
                const clock = (0, harness_1.makeClock)();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'netsim', options: { latency: 250, sleep: clock.sleep } }] });
                const res = await h.op({ op: 'load', ctrl: { explain: {} } });
                (0, node_assert_1.strictEqual)(res.ok, true);
                (0, node_assert_1.strictEqual)(clock.time, 250);
                (0, node_assert_1.strictEqual)(h.client._netsim.calls, 1);
            });
            (0, node_test_1.test)('ranged latency samples within [min,max)', async () => {
                const clock = (0, harness_1.makeClock)();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'netsim', options: { latency: { min: 100, max: 300 }, seed: 7, sleep: clock.sleep } }] });
                await h.op({ op: 'load' });
                (0, node_assert_1.ok)(clock.time >= 100 && clock.time < 300, 'latency in range, got ' + clock.time);
            });
            (0, node_test_1.test)('equal min/max latency is exact', async () => {
                const clock = (0, harness_1.makeClock)();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'netsim', options: { latency: { min: 50, max: 50 }, sleep: clock.sleep } }] });
                await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(clock.time, 50);
            });
            (0, node_test_1.test)('failTimes returns a retryable status', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'netsim', options: { failTimes: 2, failStatus: 503 } }] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).result.status, 503);
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).result.status, 503);
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, true);
            });
            (0, node_test_1.test)('failEvery fails every Nth call', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'netsim', options: { failEvery: 2 } }] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, true);
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, false);
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, true);
            });
            (0, node_test_1.test)('failRate with a seed is deterministic', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'netsim', options: { failRate: 1, seed: 5 } }] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, false);
            });
            (0, node_test_1.test)('errorTimes throws a connection error', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'netsim', options: { errorTimes: 1 } }] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).error.code, 'netsim_conn');
            });
            (0, node_test_1.test)('offline fails every call', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'netsim', options: { offline: true } }] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).error.code, 'netsim_offline');
            });
            (0, node_test_1.test)('rateLimitTimes returns 429 + Retry-After', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'netsim', options: { rateLimitTimes: 1, retryAfter: 3 } }] });
                const res = await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(res.result.status, 429);
                (0, node_assert_1.strictEqual)(res.result.headers['retry-after'], '3');
            });
        });
    // --- retry ----------------------------------------------------------------
    if ((0, harness_1.hasFeature)('retry'))
        (0, node_test_1.describe)('retry', () => {
            (0, node_test_1.test)('retries transient failures then succeeds', { skip: skipWithout('netsim') }, async () => {
                const clock = (0, harness_1.makeClock)();
                const h = (0, harness_1.makeClient)({ features: [
                        { name: 'netsim', options: { failTimes: 2, failStatus: 503 } },
                        { name: 'retry', options: { retries: 3, minDelay: 10, jitter: false, sleep: clock.sleep } },
                    ] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, true);
                (0, node_assert_1.strictEqual)(h.client._retry.attempts, 2);
            });
            (0, node_test_1.test)('gives up after the budget', { skip: skipWithout('netsim') }, async () => {
                const clock = (0, harness_1.makeClock)();
                const h = (0, harness_1.makeClient)({ features: [
                        { name: 'netsim', options: { failTimes: 9, failStatus: 500 } },
                        { name: 'retry', options: { retries: 2, minDelay: 1, jitter: false, sleep: clock.sleep } },
                    ] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).result.status, 500);
            });
            (0, node_test_1.test)('does not retry a non-retryable status', async () => {
                const rec = recordingServer((_n) => (0, harness_1.makeResponse)(404));
                const h = (0, harness_1.makeClient)({ features: [{ name: 'retry', options: { retries: 3, minDelay: 0 } }], server: rec.server });
                await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(rec.calls.length, 1);
            });
            (0, node_test_1.test)('retries a thrown transport error then rethrows when exhausted', async () => {
                const clock = (0, harness_1.makeClock)();
                let n = 0;
                const server = () => { n++; throw new Error('boom'); };
                const h = (0, harness_1.makeClient)({ features: [{ name: 'retry', options: { retries: 2, minDelay: 1, jitter: false, sleep: clock.sleep } }], server });
                const res = await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(res.ok, false);
                (0, node_assert_1.strictEqual)(n, 3);
            });
            (0, node_test_1.test)('honours a server Retry-After', { skip: skipWithout('netsim') }, async () => {
                const clock = (0, harness_1.makeClock)();
                const h = (0, harness_1.makeClient)({ features: [
                        { name: 'netsim', options: { rateLimitTimes: 1, retryAfter: 2 } },
                        { name: 'retry', options: { retries: 2, minDelay: 10, maxDelay: 60000, jitter: false, sleep: clock.sleep } },
                    ] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, true);
                (0, node_assert_1.strictEqual)(clock.time, 2000);
            });
            (0, node_test_1.test)('default jitter path still succeeds', { skip: skipWithout('netsim') }, async () => {
                const h = (0, harness_1.makeClient)({ features: [
                        { name: 'netsim', options: { failTimes: 1 } },
                        { name: 'retry', options: { retries: 2, minDelay: 0 } },
                    ] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, true);
            });
        });
    // --- timeout --------------------------------------------------------------
    if ((0, harness_1.hasFeature)('timeout'))
        (0, node_test_1.describe)('timeout', () => {
            (0, node_test_1.test)('a slow request times out', { skip: skipWithout('netsim') }, async () => {
                const h = (0, harness_1.makeClient)({ features: [
                        { name: 'netsim', options: { latency: 80 } },
                        { name: 'timeout', options: { ms: 10 } },
                    ] });
                const res = await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(res.error.code, 'timeout');
                (0, node_assert_1.strictEqual)(h.client._timeout.count, 1);
            });
            (0, node_test_1.test)('a fast request passes through', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'timeout', options: { ms: 1000 } }] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, true);
            });
            (0, node_test_1.test)('ms<=0 disables the timeout', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'timeout', options: { ms: 0 } }] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, true);
            });
        });
    // --- ratelimit ------------------------------------------------------------
    if ((0, harness_1.hasFeature)('ratelimit'))
        (0, node_test_1.describe)('ratelimit', () => {
            (0, node_test_1.test)('throttles once the burst is spent', async () => {
                const clock = (0, harness_1.makeClock)();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'ratelimit', options: { rate: 1, burst: 2, now: clock.now, sleep: clock.sleep } }] });
                await h.op({ op: 'load' });
                await h.op({ op: 'load' });
                await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(h.client._ratelimit.throttled, 1);
                (0, node_assert_1.ok)(clock.time > 0);
            });
            (0, node_test_1.test)('burst defaults to rate and refills over time', async () => {
                const clock = (0, harness_1.makeClock)();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'ratelimit', options: { rate: 2, now: clock.now, sleep: clock.sleep } }] });
                await h.op({ op: 'load' });
                await h.op({ op: 'load' });
                clock.advance(1000); // refill
                await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(h.client._ratelimit == null ? 0 : h.client._ratelimit.throttled, 0);
            });
        });
    // --- cache ----------------------------------------------------------------
    if ((0, harness_1.hasFeature)('cache'))
        (0, node_test_1.describe)('cache', () => {
            (0, node_test_1.test)('serves a repeated read from cache', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'cache', options: { ttl: 10000 } }], server: rec.server });
                const a = await h.op({ op: 'load', path: '/w/1' });
                const b = await h.op({ op: 'load', path: '/w/1' });
                (0, node_assert_1.strictEqual)(rec.calls.length, 1);
                (0, node_assert_1.deepStrictEqual)(a.data, b.data);
                (0, node_assert_1.strictEqual)(h.client._cache.hit, 1);
            });
            (0, node_test_1.test)('does not cache non-GET', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'cache' }], server: rec.server });
                await h.op({ op: 'create', path: '/w' });
                await h.op({ op: 'create', path: '/w' });
                (0, node_assert_1.strictEqual)(rec.calls.length, 2);
            });
            (0, node_test_1.test)('does not cache a non-2xx (bypass)', async () => {
                const rec = recordingServer((_n) => (0, harness_1.makeResponse)(500));
                const h = (0, harness_1.makeClient)({ features: [{ name: 'cache' }], server: rec.server });
                await h.op({ op: 'load', path: '/w' });
                await h.op({ op: 'load', path: '/w' });
                (0, node_assert_1.strictEqual)(rec.calls.length, 2);
                (0, node_assert_1.strictEqual)(h.client._cache.bypass, 2);
            });
            (0, node_test_1.test)('re-fetches after the ttl', async () => {
                const clock = (0, harness_1.makeClock)();
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'cache', options: { ttl: 1000, now: clock.now } }], server: rec.server });
                await h.op({ op: 'load', path: '/w' });
                clock.advance(1500);
                await h.op({ op: 'load', path: '/w' });
                (0, node_assert_1.strictEqual)(rec.calls.length, 2);
            });
            (0, node_test_1.test)('evicts the oldest entry past max', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'cache', options: { ttl: 10000, max: 1 } }], server: rec.server });
                await h.op({ op: 'load', path: '/a' });
                await h.op({ op: 'load', path: '/b' }); // evicts /a
                await h.op({ op: 'load', path: '/a' }); // miss again
                (0, node_assert_1.strictEqual)(rec.calls.length, 3);
            });
            (0, node_test_1.test)('a body that declares another type than JSON passes by, unread', async () => {
                const sent = [];
                const rec = recordingServer((_n) => {
                    const res = (0, harness_1.makeResponse)(200, undefined, { 'content-type': 'audio/wav' });
                    res.text = async () => 'RIFF';
                    sent.push(res);
                    return res;
                });
                const h = (0, harness_1.makeClient)({ features: [{ name: 'cache' }], server: rec.server });
                const a = await h.op({ op: 'load', path: '/w/1/audio' });
                const b = await h.op({ op: 'load', path: '/w/1/audio' });
                (0, node_assert_1.strictEqual)(rec.calls.length, 2, 'the body was stored');
                (0, node_assert_1.strictEqual)(a.ctx.response, sent[0], 'the cache handed on a copy it had read');
                (0, node_assert_1.strictEqual)(b.ctx.response, sent[1]);
                (0, node_assert_1.strictEqual)(h.client._cache.bypass, 2);
            });
        });
    // --- idempotency ----------------------------------------------------------
    if ((0, harness_1.hasFeature)('idempotency'))
        (0, node_test_1.describe)('idempotency', () => {
            (0, node_test_1.test)('adds a key to mutating ops', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'idempotency' }], server: rec.server });
                await h.op({ op: 'create', path: '/w' });
                (0, node_assert_1.ok)(null != rec.calls[0].fetchdef.headers['Idempotency-Key']);
            });
            (0, node_test_1.test)('adds a key based on HTTP method', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'idempotency' }], server: rec.server });
                await h.op({ op: 'act', method: 'PUT', path: '/w' });
                (0, node_assert_1.ok)(null != rec.calls[0].fetchdef.headers['Idempotency-Key']);
            });
            (0, node_test_1.test)('leaves reads untouched', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'idempotency' }], server: rec.server });
                await h.op({ op: 'load', path: '/w/1' });
                (0, node_assert_1.strictEqual)(rec.calls[0].fetchdef.headers['Idempotency-Key'], undefined);
            });
            (0, node_test_1.test)('preserves a caller key and honours a custom header', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'idempotency', options: { header: 'X-Idem' } }], server: rec.server });
                await h.op({ op: 'create', path: '/w', headers: { 'X-Idem': 'caller-1' } });
                (0, node_assert_1.strictEqual)(rec.calls[0].fetchdef.headers['X-Idem'], 'caller-1');
            });
        });
    // --- rbac -----------------------------------------------------------------
    if ((0, harness_1.hasFeature)('rbac'))
        (0, node_test_1.describe)('rbac', () => {
            (0, node_test_1.test)('denies before any call', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'rbac', options: { rules: { 'widget.remove': 'admin' }, permissions: [] } }], server: rec.server });
                const res = await h.op({ op: 'remove', path: '/w/1' });
                (0, node_assert_1.strictEqual)(res.error.code, 'rbac_denied');
                (0, node_assert_1.strictEqual)(rec.calls.length, 0);
                (0, node_assert_1.strictEqual)(h.client._rbac.denied, 1);
            });
            (0, node_test_1.test)('allows a held permission', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'rbac', options: { rules: { 'widget.remove': 'admin' }, permissions: ['admin'] } }] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'remove', path: '/w/1' })).ok, true);
            });
            (0, node_test_1.test)('rule by op name and wildcard grant', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'rbac', options: { rules: { load: 'read' }, permissions: ['*'] } }] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, true);
            });
            (0, node_test_1.test)('no rule allows by default; deny:true blocks', async () => {
                const allow = (0, harness_1.makeClient)({ features: [{ name: 'rbac', options: { permissions: [] } }] });
                (0, node_assert_1.strictEqual)((await allow.op({ op: 'load' })).ok, true);
                const deny = (0, harness_1.makeClient)({ features: [{ name: 'rbac', options: { deny: true, permissions: [] } }] });
                (0, node_assert_1.strictEqual)((await deny.op({ op: 'load' })).error.code, 'rbac_denied');
            });
        });
    // --- metrics --------------------------------------------------------------
    if ((0, harness_1.hasFeature)('metrics'))
        (0, node_test_1.describe)('metrics', () => {
            (0, node_test_1.test)('counts ok and err per op', { skip: skipWithout('netsim') }, async () => {
                const h = (0, harness_1.makeClient)({ features: [
                        { name: 'netsim', options: { failTimes: 1, failStatus: 500 } },
                        { name: 'metrics', options: {} },
                    ] });
                await h.op({ op: 'load' });
                await h.op({ op: 'load' });
                await h.op({ op: 'list' });
                const m = h.client._metrics;
                (0, node_assert_1.strictEqual)(m.total.count, 3);
                (0, node_assert_1.strictEqual)(m.total.ok, 2);
                (0, node_assert_1.strictEqual)(m.total.err, 1);
                (0, node_assert_1.strictEqual)(m.ops['widget.load'].count, 2);
            });
            (0, node_test_1.test)('the sink gets the counters once per operation', async () => {
                const seen = [];
                const h = (0, harness_1.makeClient)({ features: [
                        { name: 'metrics', options: { sink: (m) => seen.push(m) } },
                    ] });
                await h.op({ op: 'load' });
                await h.op({ op: 'list' });
                (0, node_assert_1.deepStrictEqual)(seen.map((m) => m.total.count), [1, 2]);
                (0, node_assert_1.strictEqual)(seen[1].ops['widget.list'].count, 1);
            });
        });
    // --- telemetry ------------------------------------------------------------
    if ((0, harness_1.hasFeature)('telemetry'))
        (0, node_test_1.describe)('telemetry', () => {
            (0, node_test_1.test)('opens spans and propagates trace headers', async () => {
                const rec = recordingServer();
                const spans = [];
                const h = (0, harness_1.makeClient)({ features: [{ name: 'telemetry', options: { exporter: (s) => spans.push(s) } }], server: rec.server });
                const res = await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(res.ok, true);
                (0, node_assert_1.strictEqual)(h.client._telemetry.spans.length, 1);
                (0, node_assert_1.strictEqual)(spans.length, 1);
                const sent = rec.calls[0].fetchdef.headers;
                (0, node_assert_1.strictEqual)(sent['X-Trace-Id'], h.client._telemetry.spans[0].traceId);
                (0, node_assert_1.ok)(/^00-.+-.+-01$/.test(sent['traceparent']));
            });
            (0, node_test_1.test)('records a failed span on error', { skip: skipWithout('netsim') }, async () => {
                const h = (0, harness_1.makeClient)({ features: [
                        { name: 'netsim', options: { failTimes: 1, failStatus: 500 } },
                        { name: 'telemetry', options: {} },
                    ] });
                await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(h.client._telemetry.spans[0].ok, false);
            });
        });
    // --- debug ----------------------------------------------------------------
    if ((0, harness_1.hasFeature)('debug'))
        (0, node_test_1.describe)('debug', () => {
            (0, node_test_1.test)('captures a redacted trace and honours onEntry + max', async () => {
                const seen = [];
                const h = (0, harness_1.makeClient)({ features: [{ name: 'debug', options: { max: 1, onEntry: (e) => seen.push(e) } }] });
                await h.op({ op: 'load', headers: { authorization: 'Bearer secret' } });
                await h.op({ op: 'list' });
                const entries = h.client._debug.entries;
                (0, node_assert_1.strictEqual)(entries.length, 1); // ring buffer capped at max
                (0, node_assert_1.strictEqual)(seen.length, 2);
                (0, node_assert_1.strictEqual)(seen[0].headers.authorization, '[redacted]');
            });
            (0, node_test_1.test)('captures failures', { skip: skipWithout('netsim') }, async () => {
                const h = (0, harness_1.makeClient)({ features: [
                        { name: 'netsim', options: { failTimes: 1, failStatus: 500 } },
                        { name: 'debug', options: {} },
                    ] });
                await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(h.client._debug.entries[0].ok, false);
            });
            (0, node_test_1.test)('trace is off by default, and on records the context, spec and fetch definition', async () => {
                const off = (0, harness_1.makeClient)({ features: [{ name: 'debug' }] });
                await off.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(off.client._debug.entries[0].trace, undefined);
                const h = (0, harness_1.makeClient)({ features: [{ name: 'debug', options: { trace: true } }] });
                await h.op({
                    op: 'create', reqdata: { name: 'w1' }, query: { q: 'x' }, body: { name: 'w1' },
                    headers: { authorization: 'Bearer secret', 'x-plain': 'kept' },
                });
                const trace = h.client._debug.entries[0].trace;
                (0, node_assert_1.strictEqual)(trace.context.op, 'create');
                (0, node_assert_1.deepStrictEqual)(trace.context.reqdata, ['name']);
                (0, node_assert_1.strictEqual)(trace.spec.method, 'POST');
                (0, node_assert_1.deepStrictEqual)(trace.spec.query, { q: 'x' });
                (0, node_assert_1.deepStrictEqual)(trace.spec.body, { name: 'w1' });
                (0, node_assert_1.strictEqual)(trace.spec.headers.authorization, '[redacted]');
                (0, node_assert_1.strictEqual)(trace.fetchdef.method, 'POST');
                (0, node_assert_1.ok)(/q=x/.test(trace.fetchdef.url), trace.fetchdef.url);
                (0, node_assert_1.strictEqual)(trace.fetchdef.headers['x-plain'], 'kept');
            });
            (0, node_test_1.test)('trace keeps the size of the body sent, never a field under a sensitive name', async () => {
                const field = 'CANARY-PW-j4k8m2n6p0';
                const seen = [];
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({
                    server: rec.server,
                    features: [{ name: 'debug', options: { trace: true, onEntry: (e) => seen.push(e) } }],
                });
                const data = { name: 'w1', password: field };
                await h.op({ op: 'create', reqdata: data, body: data });
                const sent = rec.calls[0].fetchdef.body;
                (0, node_assert_1.ok)('string' === typeof sent && sent.includes(field), 'the transport was not handed the field');
                for (const out of [h.client._debug.entries, ...seen]) {
                    (0, node_assert_1.ok)(!JSON.stringify(out).includes(field), 'the field left: ' + JSON.stringify(out));
                }
                const fetchdef = h.client._debug.entries[0].trace.fetchdef;
                (0, node_assert_1.strictEqual)(fetchdef.bodySize, sent.length);
                (0, node_assert_1.ok)(!('body' in fetchdef), JSON.stringify(fetchdef));
            });
        });
    // --- audit ----------------------------------------------------------------
    if ((0, harness_1.hasFeature)('audit'))
        (0, node_test_1.describe)('audit', () => {
            (0, node_test_1.test)('one record per op with sink + actor', { skip: skipWithout('netsim') }, async () => {
                const sink = [];
                const h = (0, harness_1.makeClient)({ features: [
                        { name: 'netsim', options: { failTimes: 1, failStatus: 500 } },
                        { name: 'audit', options: { actor: 'svc', sink: (r) => sink.push(r), max: 5 } },
                    ] });
                await h.op({ op: 'remove', path: '/w/1' });
                await h.op({ op: 'load', ctrl: { actor: 'per-call' } });
                const recs = h.client._audit.records;
                (0, node_assert_1.strictEqual)(recs.length, 2);
                (0, node_assert_1.strictEqual)(recs[0].outcome, 'error');
                (0, node_assert_1.strictEqual)(recs[0].actor, 'svc');
                (0, node_assert_1.strictEqual)(recs[1].actor, 'per-call');
                (0, node_assert_1.strictEqual)(sink.length, 2);
            });
        });
    // --- sensitive names ------------------------------------------------------
    // clean masks a value by the name of its field, and an operation or an actor
    // is no field: a name holding a sensitive word reaches the sink in full.
    (0, node_test_1.describe)('sensitive-names', () => {
        (0, node_test_1.test)('metrics: the sink gets the counters of each such operation', { skip: skipWithout('metrics') }, async () => {
            const seen = [];
            const h = (0, harness_1.makeClient)({ features: [{ name: 'metrics', options: { sink: (m) => seen.push(m) } }] });
            await h.op({ entity: 'api_key_scope', op: 'list' });
            await h.op({ entity: 'token', op: 'load' });
            (0, node_assert_1.strictEqual)(seen.length, 2);
            (0, node_assert_1.strictEqual)(seen[1].ops['api_key_scope.list'].count, 1);
            (0, node_assert_1.strictEqual)(seen[1].ops['token.load'].count, 1);
            (0, node_assert_1.strictEqual)(seen[1].total.count, 2);
        });
        (0, node_test_1.test)('cost: the sink gets each such actor and operation', { skip: skipWithout('cost') }, async () => {
            const sink = [];
            const h = (0, harness_1.makeClient)({ features: [{ name: 'cost', options: { unit: 1, sink: (r) => sink.push(r) } }] });
            await h.op({ entity: 'api_key_scope', op: 'list', ctrl: { actor: 'token-bot' } });
            (0, node_assert_1.strictEqual)(sink[0].entity, 'api_key_scope');
            (0, node_assert_1.strictEqual)(sink[0].actor, 'token-bot');
            (0, node_assert_1.deepStrictEqual)({ ...h.client._cost.ops['api_key_scope.list'] }, { calls: 1, amount: 1 });
            (0, node_assert_1.deepStrictEqual)({ ...h.client._cost.actors['token-bot'] }, { calls: 1, amount: 1 });
        });
    });
    // --- action keys ----------------------------------------------------------
    // A custom action is `$action` in the request argument, and its keys name
    // it: `<entity>.<op>:<action>`, most specific first.
    (0, node_test_1.describe)('action-keys', () => {
        const AUDIO = { $action: 'audio', id: 'e1' };
        const RECORD = { id: 'e1' };
        (0, node_test_1.test)('rbac: the record is granted and the action refused', { skip: skipWithout('rbac') }, async () => {
            const rec = recordingServer();
            const h = (0, harness_1.makeClient)({ features: [{ name: 'rbac', options: {
                            rules: { 'episode.load': 'read', 'episode.load:audio': 'audio' }, permissions: ['read']
                        } }],
                server: rec.server });
            (0, node_assert_1.strictEqual)((await h.op({ entity: 'episode', op: 'load', reqmatch: RECORD })).ok, true);
            const res = await h.op({ entity: 'episode', op: 'load', reqmatch: AUDIO });
            (0, node_assert_1.strictEqual)(res.error.code, 'rbac_denied');
            (0, node_assert_1.strictEqual)(rec.calls.length, 1);
            (0, node_assert_1.strictEqual)(h.client._rbac.last.action, 'audio');
        });
        (0, node_test_1.test)('rbac: the action is granted and the record refused', { skip: skipWithout('rbac') }, async () => {
            const h = (0, harness_1.makeClient)({ features: [{ name: 'rbac', options: {
                            rules: { 'episode.load': 'read', 'episode.load:audio': 'audio' }, permissions: ['audio']
                        } }] });
            (0, node_assert_1.strictEqual)((await h.op({ entity: 'episode', op: 'load', reqmatch: RECORD })).error.code, 'rbac_denied');
            (0, node_assert_1.strictEqual)((await h.op({ entity: 'episode', op: 'load', reqmatch: AUDIO })).ok, true);
        });
        (0, node_test_1.test)('rbac: with no action rule an action falls back to its operation', { skip: skipWithout('rbac') }, async () => {
            const h = (0, harness_1.makeClient)({ features: [{ name: 'rbac', options: {
                            rules: { 'episode.load': 'read' }, permissions: []
                        } }] });
            (0, node_assert_1.strictEqual)((await h.op({ entity: 'episode', op: 'load', reqmatch: AUDIO })).error.code, 'rbac_denied');
        });
        (0, node_test_1.test)('metrics: an action is counted apart from its operation', { skip: skipWithout('metrics') }, async () => {
            const h = (0, harness_1.makeClient)({ features: [{ name: 'metrics' }] });
            await h.op({ entity: 'episode', op: 'load', reqmatch: RECORD });
            await h.op({ entity: 'episode', op: 'load', reqmatch: AUDIO });
            await h.op({ entity: 'episode', op: 'load', reqmatch: AUDIO });
            (0, node_assert_1.strictEqual)(h.client._metrics.total.count, 3);
            (0, node_assert_1.strictEqual)(h.client._metrics.ops['episode.load'].count, 1);
            (0, node_assert_1.strictEqual)(h.client._metrics.ops['episode.load:audio'].count, 2);
        });
        (0, node_test_1.test)('audit: a record names its action, and a plain one has none', { skip: skipWithout('audit') }, async () => {
            const h = (0, harness_1.makeClient)({ features: [{ name: 'audit' }] });
            await h.op({ entity: 'episode', op: 'load', reqmatch: RECORD });
            await h.op({ entity: 'episode', op: 'load', reqmatch: AUDIO });
            const recs = h.client._audit.records;
            (0, node_assert_1.ok)(!('action' in recs[0]));
            (0, node_assert_1.strictEqual)(recs[0].op, 'load');
            (0, node_assert_1.strictEqual)(recs[1].action, 'audio');
            (0, node_assert_1.strictEqual)(recs[1].op, 'load');
        });
        (0, node_test_1.test)('cost: an action is priced and attributed apart from its operation', { skip: skipWithout('cost') }, async () => {
            const sink = [];
            const h = (0, harness_1.makeClient)({ features: [{ name: 'cost', options: {
                            rates: { 'episode.load': 1, 'episode.load:audio': 5 },
                            sink: (r) => sink.push(r)
                        } }] });
            await h.op({ entity: 'episode', op: 'load', reqmatch: RECORD });
            await h.op({ entity: 'episode', op: 'load', reqmatch: AUDIO });
            (0, node_assert_1.strictEqual)(h.client._cost.total.amount, 6);
            (0, node_assert_1.deepStrictEqual)(h.client._cost.ops['episode.load'], { calls: 1, amount: 1 });
            (0, node_assert_1.deepStrictEqual)(h.client._cost.ops['episode.load:audio'], { calls: 1, amount: 5 });
            (0, node_assert_1.strictEqual)(h.client._cost.last.action, 'audio');
            (0, node_assert_1.strictEqual)(sink.length, 2);
            (0, node_assert_1.ok)(!('action' in sink[0]));
            (0, node_assert_1.strictEqual)(sink[1].action, 'audio');
        });
    });
    // A registered secret as the action: what a consumer reads carries it
    // cleaned, and a rule naming the raw action still decides.
    (0, node_test_1.describe)('action-keys-clean', () => {
        const SECRET = 'act10n-s3cret-canary';
        const SECRET_CALL = { $action: SECRET, id: 'e1' };
        const withSecret = (h) => { h.utility.cleanAdd(h.rootctx, SECRET); return h; };
        const leaks = (bucket) => Object.keys(bucket).filter((k) => k.includes(SECRET));
        (0, node_test_1.test)('rbac: the record carries the action cleaned', { skip: skipWithout('rbac') }, async () => {
            const h = withSecret((0, harness_1.makeClient)({ features: [{ name: 'rbac', options: {
                            rules: { ['episode.load:' + SECRET]: 'never' }, permissions: []
                        } }] }));
            (0, node_assert_1.strictEqual)((await h.op({ entity: 'episode', op: 'load', reqmatch: SECRET_CALL })).error.code, 'rbac_denied');
            (0, node_assert_1.strictEqual)(h.client._rbac.last.action, '[redacted]');
            (0, node_assert_1.ok)(!JSON.stringify(h.client._rbac.last).includes(SECRET));
        });
        (0, node_test_1.test)('metrics: a bucket name carries the action cleaned', { skip: skipWithout('metrics') }, async () => {
            const h = withSecret((0, harness_1.makeClient)({ features: [{ name: 'metrics' }] }));
            await h.op({ entity: 'episode', op: 'load', reqmatch: SECRET_CALL });
            (0, node_assert_1.deepStrictEqual)(leaks(h.client._metrics.ops), []);
            (0, node_assert_1.strictEqual)(h.client._metrics.ops['episode.load:[redacted]'].count, 1);
        });
        (0, node_test_1.test)('cost: a bucket name carries the action cleaned, priced by the raw action', { skip: skipWithout('cost') }, async () => {
            const h = withSecret((0, harness_1.makeClient)({ features: [{ name: 'cost', options: {
                            rates: { ['episode.load:' + SECRET]: 7, 'episode.load': 1 }
                        } }] }));
            await h.op({ entity: 'episode', op: 'load', reqmatch: SECRET_CALL });
            (0, node_assert_1.deepStrictEqual)(leaks(h.client._cost.ops), []);
            (0, node_assert_1.deepStrictEqual)(h.client._cost.ops['episode.load:[redacted]'], { calls: 1, amount: 7 });
        });
        (0, node_test_1.test)('an action under a sensitive key name is filed and recorded under the mask', {
            skip: skipWithout('metrics') || skipWithout('cost') || skipWithout('rbac'),
        }, async () => {
            const h = (0, harness_1.makeClient)({ options: { clean: { keys: 'action' } }, features: [
                    { name: 'metrics' },
                    { name: 'cost', options: { rates: { 'episode.load:audio': 5, 'episode.load': 1 } } },
                    { name: 'rbac', options: { rules: { 'episode.load:audio': 'audio' }, permissions: ['audio'] } },
                ] });
            (0, node_assert_1.strictEqual)((await h.op({ entity: 'episode', op: 'load', reqmatch: { $action: 'audio', id: 'e1' } })).ok, true);
            (0, node_assert_1.strictEqual)(h.client._rbac.last.required, 'audio');
            (0, node_assert_1.strictEqual)(h.client._rbac.last.action, '[redacted]');
            (0, node_assert_1.deepStrictEqual)(Object.keys(h.client._metrics.ops), ['episode.load:[redacted]']);
            (0, node_assert_1.deepStrictEqual)(h.client._cost.ops['episode.load:[redacted]'], { calls: 1, amount: 5 });
            (0, node_assert_1.ok)(null == h.client._cost.ops['episode.load:audio']);
        });
        (0, node_test_1.test)('with clean off the action is kept as given', { skip: skipWithout('metrics') }, async () => {
            const h = withSecret((0, harness_1.makeClient)({ features: [{ name: 'metrics' }] }));
            h.rootctx.cleancfg.active = false;
            await h.op({ entity: 'episode', op: 'load', reqmatch: SECRET_CALL });
            (0, node_assert_1.strictEqual)(h.client._metrics.ops['episode.load:' + SECRET].count, 1);
        });
    });
    // --- one call, one id -----------------------------------------------------
    if ((0, harness_1.hasFeature)('telemetry') && (0, harness_1.hasFeature)('debug') && (0, harness_1.hasFeature)('audit')) {
        (0, node_test_1.test)('telemetry, debug and audit carry one call\'s context id', async () => {
            const h = (0, harness_1.makeClient)({ features: [{ name: 'telemetry' }, { name: 'debug' }, { name: 'audit' }] });
            await h.op({ op: 'load' });
            await h.op({ op: 'list' });
            const ids = (recs) => recs.map((rec) => rec.correlationId);
            const calls = ids(h.client._audit.records);
            (0, node_assert_1.strictEqual)(calls.length, 2);
            (0, node_assert_1.ok)(calls.every((id) => 'string' === typeof id && '' !== id), JSON.stringify(calls));
            (0, node_assert_1.ok)(calls[0] !== calls[1]);
            (0, node_assert_1.deepStrictEqual)(ids(h.client._telemetry.spans), calls);
            (0, node_assert_1.deepStrictEqual)(ids(h.client._debug.entries), calls);
        });
    }
    // --- clienttrack ----------------------------------------------------------
    if ((0, harness_1.hasFeature)('clienttrack'))
        (0, node_test_1.describe)('clienttrack', () => {
            (0, node_test_1.test)('stable client id, unique request ids, UA', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'clienttrack', options: { clientName: 'Acme', clientVersion: '2.0.0' } }], server: rec.server });
                await h.ready();
                await h.op({ op: 'load' });
                await h.op({ op: 'load' });
                const h0 = rec.calls[0].fetchdef.headers;
                const h1 = rec.calls[1].fetchdef.headers;
                (0, node_assert_1.strictEqual)(h0['User-Agent'], 'Acme/2.0.0');
                (0, node_assert_1.strictEqual)(h0['X-Client-Id'], h1['X-Client-Id']);
                (0, node_assert_1.ok)(h0['X-Request-Id'] !== h1['X-Request-Id']);
                (0, node_assert_1.strictEqual)(h.client._clienttrack.requests, 2);
            });
            (0, node_test_1.test)('does not clobber a caller User-Agent', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'clienttrack' }], server: rec.server });
                await h.ready();
                await h.op({ op: 'load', headers: { 'User-Agent': 'mine' } });
                (0, node_assert_1.strictEqual)(rec.calls[0].fetchdef.headers['User-Agent'], 'mine');
            });
        });
    // --- paging ---------------------------------------------------------------
    if ((0, harness_1.hasFeature)('paging'))
        (0, node_test_1.describe)('paging', () => {
            (0, node_test_1.test)('stamps page/limit and reads header signals', async () => {
                const rec = recordingServer((_n) => (0, harness_1.makeResponse)(200, { items: [1, 2] }, { 'x-next-page': '2', 'x-total-count': '5', 'link': '</w?page=2>; rel="next"' }));
                const h = (0, harness_1.makeClient)({ features: [{ name: 'paging', options: { limit: 2 } }], server: rec.server });
                const res = await h.op({ op: 'list', path: '/w' });
                (0, node_assert_1.ok)(/[?&]page=1(&|$)/.test(rec.calls[0].url));
                (0, node_assert_1.ok)(/[?&]limit=2(&|$)/.test(rec.calls[0].url));
                (0, node_assert_1.strictEqual)(res.result.paging.nextPage, 2);
                (0, node_assert_1.strictEqual)(res.result.paging.totalCount, 5);
                (0, node_assert_1.strictEqual)(res.result.paging.next, '/w?page=2');
            });
            (0, node_test_1.test)('body cursor + explicit cursor request', async () => {
                const rec = recordingServer((_n) => (0, harness_1.makeResponse)(200, { nextCursor: 'abc', hasMore: true }));
                const h = (0, harness_1.makeClient)({ features: [{ name: 'paging' }], server: rec.server });
                const res = await h.op({ op: 'list', path: '/w', ctrl: { paging: { cursor: 'xyz' } } });
                (0, node_assert_1.ok)(/[?&]cursor=xyz(&|$)/.test(rec.calls[0].url));
                (0, node_assert_1.strictEqual)(res.result.paging.cursor, 'abc');
                (0, node_assert_1.strictEqual)(res.result.paging.hasMore, true);
            });
        });
    // --- streaming ------------------------------------------------------------
    if ((0, harness_1.hasFeature)('streaming'))
        (0, node_test_1.describe)('streaming', () => {
            (0, node_test_1.test)('streams list items', async () => {
                const clock = (0, harness_1.makeClock)();
                const rec = recordingServer((_n) => (0, harness_1.makeResponse)(200, ['a', 'b', 'c']));
                const h = (0, harness_1.makeClient)({ features: [{ name: 'streaming', options: { chunkDelay: 5, sleep: clock.sleep } }], server: rec.server });
                const res = await h.op({ op: 'list', path: '/w' });
                (0, node_assert_1.strictEqual)(res.result.streaming, true);
                const seen = [];
                for await (const item of res.result.stream()) {
                    seen.push(item);
                }
                (0, node_assert_1.deepStrictEqual)(seen, ['a', 'b', 'c']);
                (0, node_assert_1.strictEqual)(clock.time, 15);
            });
            (0, node_test_1.test)('batches with chunkSize', async () => {
                const rec = recordingServer((_n) => (0, harness_1.makeResponse)(200, [1, 2, 3, 4, 5]));
                const h = (0, harness_1.makeClient)({ features: [{ name: 'streaming', options: { chunkSize: 2 } }], server: rec.server });
                const res = await h.op({ op: 'list', path: '/w' });
                const batches = [];
                for await (const b of res.result.stream()) {
                    batches.push(b);
                }
                (0, node_assert_1.deepStrictEqual)(batches, [[1, 2], [3, 4], [5]]);
            });
        });
    // --- proxy ----------------------------------------------------------------
    if ((0, harness_1.hasFeature)('proxy'))
        (0, node_test_1.describe)('proxy', () => {
            (0, node_test_1.test)('routes through the proxy and invokes an agent factory', async () => {
                const rec = recordingServer();
                let agentUrl = '';
                const h = (0, harness_1.makeClient)({ features: [{ name: 'proxy', options: { url: 'http://proxy:8080', agent: (u) => { agentUrl = u; return { a: 1 }; } } }], server: rec.server });
                await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(rec.calls[0].fetchdef.proxy, 'http://proxy:8080');
                (0, node_assert_1.strictEqual)(rec.calls[0].fetchdef.dispatcher.a, 1);
                (0, node_assert_1.strictEqual)(agentUrl, 'http://proxy:8080');
                (0, node_assert_1.strictEqual)(h.client._proxy.routed, 1);
            });
            (0, node_test_1.test)('bypasses noProxy hosts', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'proxy', options: { url: 'http://proxy:8080', noProxy: ['api.test'] } }], server: rec.server, base: 'http://api.test' });
                await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(rec.calls[0].fetchdef.proxy, undefined);
            });
            (0, node_test_1.test)('masks the credentials in the URL it reports', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'proxy', options: { url: 'http://pxuser:pxs3cret@proxy:8080' } }] });
                await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(h.client._proxy.url.includes('pxs3cret'), false);
                (0, node_assert_1.strictEqual)(h.client._proxy.url.includes('pxuser'), false);
            });
        });
    // --- edge branches (coverage) ---------------------------------------------
    // Inactive features must no-op; transport features must handle odd
    // responses; the default (non-injected) clocks/timers must run.
    if ((0, harness_1.hasFeature)('netsim'))
        (0, node_test_1.describe)('netsim-edge', () => {
            (0, node_test_1.test)('inactive netsim does not wrap', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'netsim', options: { active: false } }] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, true);
                (0, node_assert_1.strictEqual)(h.client._netsim, undefined);
            });
            (0, node_test_1.test)('no latency option delays nothing (real timer path)', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'netsim', options: {} }] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, true);
            });
            (0, node_test_1.test)('real-timer latency actually waits', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'netsim', options: { latency: 15 } }] });
                const t0 = Date.now();
                await h.op({ op: 'load' });
                (0, node_assert_1.ok)(Date.now() - t0 >= 8);
            });
        });
    if ((0, harness_1.hasFeature)('retry'))
        (0, node_test_1.describe)('retry-edge', () => {
            (0, node_test_1.test)('inactive retry does not wrap', async () => {
                const rec = recordingServer((_n) => (0, harness_1.makeResponse)(503));
                const h = (0, harness_1.makeClient)({ features: [{ name: 'retry', options: { active: false } }], server: rec.server });
                await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(rec.calls.length, 1);
            });
            (0, node_test_1.test)('retries a null transport result', async () => {
                let n = 0;
                const server = () => { n++; return n < 2 ? null : (0, harness_1.makeResponse)(200, { ok: true }); };
                const h = (0, harness_1.makeClient)({ features: [{ name: 'retry', options: { retries: 3, minDelay: 0 } }], server });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, true);
                (0, node_assert_1.strictEqual)(n, 2);
            });
            (0, node_test_1.test)('non-numeric status is not retryable', async () => {
                const rec = recordingServer((_n) => ({ status: 'weird', json: async () => ({}), headers: { forEach() { } } }));
                const h = (0, harness_1.makeClient)({ features: [{ name: 'retry', options: { retries: 3, minDelay: 0 } }], server: rec.server });
                await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(rec.calls.length, 1);
            });
            (0, node_test_1.test)('Retry-After via plain (non-.get) headers', async () => {
                const clock = (0, harness_1.makeClock)();
                let n = 0;
                const server = () => {
                    n++;
                    return n < 2
                        ? { status: 429, json: async () => undefined, headers: { 'retry-after': '1', forEach() { } } }
                        : (0, harness_1.makeResponse)(200, { ok: true });
                };
                const h = (0, harness_1.makeClient)({ features: [{ name: 'retry', options: { retries: 2, minDelay: 0, jitter: false, sleep: clock.sleep } }], server });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, true);
                (0, node_assert_1.strictEqual)(clock.time, 1000);
            });
            (0, node_test_1.test)('default setTimeout backoff path runs', async () => {
                let n = 0;
                const server = () => { n++; return n < 2 ? (0, harness_1.makeResponse)(503) : (0, harness_1.makeResponse)(200, { ok: true }); };
                const h = (0, harness_1.makeClient)({ features: [{ name: 'retry', options: { retries: 2, minDelay: 1, jitter: false } }], server });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, true);
            });
        });
    if ((0, harness_1.hasFeature)('timeout'))
        (0, node_test_1.describe)('timeout-edge', () => {
            (0, node_test_1.test)('inactive timeout does not wrap', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'timeout', options: { active: false } }] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, true);
            });
        });
    if ((0, harness_1.hasFeature)('cache'))
        (0, node_test_1.describe)('cache-edge', () => {
            (0, node_test_1.test)('inactive cache does not wrap', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'cache', options: { active: false } }], server: rec.server });
                await h.op({ op: 'load', path: '/x' });
                await h.op({ op: 'load', path: '/x' });
                (0, node_assert_1.strictEqual)(rec.calls.length, 2);
            });
            (0, node_test_1.test)('real Date.now ttl path', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'cache', options: { ttl: 10000 } }], server: rec.server });
                await h.op({ op: 'load', path: '/y' });
                await h.op({ op: 'load', path: '/y' });
                (0, node_assert_1.strictEqual)(rec.calls.length, 1);
            });
        });
    if ((0, harness_1.hasFeature)('ratelimit'))
        (0, node_test_1.describe)('ratelimit-edge', () => {
            (0, node_test_1.test)('inactive ratelimit does not wrap', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'ratelimit', options: { active: false } }] });
                (0, node_assert_1.strictEqual)((await h.op({ op: 'load' })).ok, true);
            });
            (0, node_test_1.test)('real clock throttle path', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'ratelimit', options: { rate: 1000, burst: 1 } }] });
                await h.op({ op: 'load' });
                await h.op({ op: 'load' });
                (0, node_assert_1.ok)((h.client._ratelimit == null ? 0 : h.client._ratelimit.throttled) >= 0);
            });
        });
    if ((0, harness_1.hasFeature)('proxy'))
        (0, node_test_1.describe)('proxy-edge', () => {
            (0, node_test_1.test)('inactive proxy does not wrap', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'proxy', options: { active: false } }], server: rec.server });
                await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(rec.calls[0].fetchdef.proxy, undefined);
            });
            (0, node_test_1.test)('no url set is a no-op', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'proxy', options: {} }], server: rec.server });
                await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(rec.calls[0].fetchdef.proxy, undefined);
            });
            (0, node_test_1.test)('fromEnv reads HTTPS_PROXY', async () => {
                const prev = process.env.HTTPS_PROXY;
                process.env.HTTPS_PROXY = 'http://env-proxy:8080';
                try {
                    const rec = recordingServer();
                    const h = (0, harness_1.makeClient)({ features: [{ name: 'proxy', options: { fromEnv: true } }], server: rec.server });
                    await h.op({ op: 'load' });
                    (0, node_assert_1.strictEqual)(rec.calls[0].fetchdef.proxy, 'http://env-proxy:8080');
                }
                finally {
                    if (prev == null) {
                        delete process.env.HTTPS_PROXY;
                    }
                    else {
                        process.env.HTTPS_PROXY = prev;
                    }
                }
            });
        });
    if ((0, harness_1.hasFeature)('clienttrack'))
        (0, node_test_1.describe)('clienttrack-edge', () => {
            (0, node_test_1.test)('real id generation without PostConstruct', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'clienttrack' }], server: rec.server });
                // no ready() -> PreRequest lazily creates the session id
                await h.op({ op: 'load' });
                (0, node_assert_1.ok)(null != rec.calls[0].fetchdef.headers['X-Client-Id']);
            });
        });
    if ((0, harness_1.hasFeature)('idempotency'))
        (0, node_test_1.describe)('idempotency-edge', () => {
            (0, node_test_1.test)('real key generation', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'idempotency' }], server: rec.server });
                await h.op({ op: 'create', path: '/w' });
                (0, node_assert_1.ok)(/^[0-9a-f]+$/.test(rec.calls[0].fetchdef.headers['Idempotency-Key']));
            });
        });
    if ((0, harness_1.hasFeature)('telemetry'))
        (0, node_test_1.describe)('telemetry-edge', () => {
            (0, node_test_1.test)('default id generation and no exporter', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'telemetry' }] });
                await h.op({ op: 'load' });
                const span = h.client._telemetry.spans[0];
                (0, node_assert_1.ok)(/^[0-9a-f]{32}$/.test(span.traceId) && !/^0+$/.test(span.traceId), span.traceId);
                (0, node_assert_1.ok)(/^[0-9a-f]{16}$/.test(span.spanId) && !/^0+$/.test(span.spanId), span.spanId);
            });
        });
    if ((0, harness_1.hasFeature)('streaming'))
        (0, node_test_1.describe)('streaming-edge', () => {
            (0, node_test_1.test)('non-list op is not streamed', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'streaming' }] });
                const res = await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(res.result.streaming, undefined);
            });
            (0, node_test_1.test)('real chunk delay path', async () => {
                const rec = recordingServer((_n) => (0, harness_1.makeResponse)(200, ['a', 'b']));
                const h = (0, harness_1.makeClient)({ features: [{ name: 'streaming', options: { chunkDelay: 1 } }], server: rec.server });
                const res = await h.op({ op: 'list', path: '/w' });
                const seen = [];
                for await (const x of res.result.stream()) {
                    seen.push(x);
                }
                (0, node_assert_1.strictEqual)(seen.length, 2);
            });
        });
    if ((0, harness_1.hasFeature)('paging'))
        (0, node_test_1.describe)('paging-edge', () => {
            (0, node_test_1.test)('non-list op is not paged', async () => {
                const rec = recordingServer();
                const h = (0, harness_1.makeClient)({ features: [{ name: 'paging' }], server: rec.server });
                await h.op({ op: 'load', path: '/w/1' });
                (0, node_assert_1.ok)(!/[?&]page=/.test(rec.calls[0].url));
            });
        });
    if ((0, harness_1.hasFeature)('metrics'))
        (0, node_test_1.describe)('metrics-edge', () => {
            (0, node_test_1.test)('real Date.now timing path', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'metrics' }] });
                await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(h.client._metrics.total.count, 1);
            });
        });
    if ((0, harness_1.hasFeature)('audit'))
        (0, node_test_1.describe)('audit-edge', () => {
            (0, node_test_1.test)('default actor + real Date.now', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'audit' }] });
                await h.op({ op: 'load' });
                (0, node_assert_1.strictEqual)(h.client._audit.records[0].actor, 'anonymous');
            });
        });
    if ((0, harness_1.hasFeature)('debug'))
        (0, node_test_1.describe)('debug-edge', () => {
            (0, node_test_1.test)('default max ring + real Date.now', async () => {
                const h = (0, harness_1.makeClient)({ features: [{ name: 'debug' }] });
                await h.op({ op: 'load' });
                (0, node_assert_1.ok)(h.client._debug.entries[0].durationMs >= 0);
            });
        });
    // --- injectable option branches (coverage) --------------------------------
    // Exercise the injected id/clock callbacks (the default paths are covered
    // elsewhere).
    if ((0, harness_1.hasFeature)('telemetry'))
        (0, node_test_1.test)('telemetry: injected idgen + clock', async () => {
            const h = (0, harness_1.makeClient)({ features: [{ name: 'telemetry', options: { idgen: (k) => k + '-X', now: () => 5 } }] });
            await h.op({ op: 'load' });
            const span = h.client._telemetry.spans[0];
            (0, node_assert_1.strictEqual)(span.traceId, 'trace-X');
            (0, node_assert_1.strictEqual)(span.durationMs, 0);
        });
    if ((0, harness_1.hasFeature)('clienttrack'))
        (0, node_test_1.test)('clienttrack: injected idgen + fixed session', async () => {
            const rec = recordingServer();
            const h = (0, harness_1.makeClient)({ features: [{ name: 'clienttrack', options: { sessionId: 'S1', idgen: (k) => k + '-1' } }], server: rec.server });
            await h.ready();
            await h.op({ op: 'load' });
            (0, node_assert_1.strictEqual)(rec.calls[0].fetchdef.headers['X-Client-Id'], 'S1');
            (0, node_assert_1.strictEqual)(rec.calls[0].fetchdef.headers['X-Request-Id'], 'request-1');
        });
    if ((0, harness_1.hasFeature)('audit'))
        (0, node_test_1.test)('audit: injected clock', async () => {
            const h = (0, harness_1.makeClient)({ features: [{ name: 'audit', options: { now: () => 42 } }] });
            await h.op({ op: 'load' });
            (0, node_assert_1.strictEqual)(h.client._audit.records[0].ts, 42);
        });
    if ((0, harness_1.hasFeature)('metrics'))
        (0, node_test_1.test)('metrics: injected clock', async () => {
            let t = 0;
            const h = (0, harness_1.makeClient)({ features: [{ name: 'metrics', options: { now: () => (t += 10) } }] });
            await h.op({ op: 'load' });
            (0, node_assert_1.ok)(h.client._metrics.total.totalMs >= 0);
        });
    if ((0, harness_1.hasFeature)('debug'))
        (0, node_test_1.test)('debug: injected clock + custom redact', async () => {
            const h = (0, harness_1.makeClient)({ features: [{ name: 'debug', options: { now: () => 7, redact: ['x-secret'] } }] });
            await h.op({ op: 'load', headers: { 'x-secret': 'hide', 'x-ok': 'show' } });
            const e = h.client._debug.entries[0];
            (0, node_assert_1.strictEqual)(e.headers['x-secret'], '[redacted]');
            (0, node_assert_1.strictEqual)(e.headers['x-ok'], 'show');
        });
    // --- composition ----------------------------------------------------------
    if ((0, harness_1.hasFeature)('cache') && (0, harness_1.hasFeature)('netsim')) {
        (0, node_test_1.test)('cache + netsim: a hit skips the simulated failure', async () => {
            const h = (0, harness_1.makeClient)({ features: [
                    { name: 'netsim', options: { failEvery: 2 } },
                    { name: 'cache', options: { ttl: 10000 } },
                ] });
            (0, node_assert_1.strictEqual)((await h.op({ op: 'load', path: '/w' })).ok, true);
            (0, node_assert_1.strictEqual)((await h.op({ op: 'load', path: '/w' })).ok, true);
            (0, node_assert_1.strictEqual)(h.client._netsim.calls, 1);
        });
    }
    // --- abort ----------------------------------------------------------------
    // A caller's signal ends a request wherever it waits. Each wait is far longer
    // than the abort, so a request that ignored the signal would take seconds.
    (0, node_test_1.describe)('abort', () => {
        (0, node_test_1.test)('a caller abort cancels a request the timeout feature wraps', { skip: skipWithout('timeout') }, async () => {
            const h = (0, harness_1.makeClient)({ features: [{ name: 'timeout', options: { ms: 5000 } }], server: slowServer(2000) });
            const ac = new AbortController();
            const reason = new Error('stop');
            setTimeout(() => ac.abort(reason), 20);
            const start = Date.now();
            const res = await h.op({ op: 'load', ctrl: { signal: ac.signal } });
            (0, node_assert_1.ok)(Date.now() - start < 1000, 'the request ended at the abort');
            (0, node_assert_1.strictEqual)(res.error, reason);
            (0, node_assert_1.strictEqual)(h.client._timeout, undefined, 'an abort is not a timeout');
        });
        (0, node_test_1.test)('the deadline still fires while the caller signal stays live', { skip: skipWithout('timeout') }, async () => {
            const h = (0, harness_1.makeClient)({ features: [{ name: 'timeout', options: { ms: 20 } }], server: slowServer(2000) });
            const ac = new AbortController();
            const res = await h.op({ op: 'load', ctrl: { signal: ac.signal } });
            (0, node_assert_1.strictEqual)(res.error.code, 'timeout');
            (0, node_assert_1.strictEqual)((0, node_events_1.getEventListeners)(ac.signal, 'abort').length, 0, 'the timeout leaves no listener on the caller signal');
        });
        (0, node_test_1.test)('an aborted request is not retried', { skip: skipWithout('retry') }, async () => {
            const ac = new AbortController();
            const rec = recordingServer(() => {
                ac.abort();
                return (0, harness_1.makeResponse)(503);
            });
            const clock = (0, harness_1.makeClock)();
            const h = (0, harness_1.makeClient)({
                features: [{ name: 'retry', options: { retries: 3, minDelay: 10, jitter: false, sleep: clock.sleep } }],
                server: rec.server,
            });
            const res = await h.op({ op: 'load', ctrl: { signal: ac.signal } });
            (0, node_assert_1.strictEqual)(rec.calls.length, 1);
            (0, node_assert_1.strictEqual)(res.error, ac.signal.reason);
            (0, node_assert_1.strictEqual)(h.client._retry, undefined, 'no retry was scheduled');
        });
        (0, node_test_1.test)('an abort whose reason is not an Error is not retried either', { skip: skipWithout('retry') }, async () => {
            // fetch rejects with the reason itself, so a string or a number reaches
            // retry as a non-Error: it must still end the request, not become a response.
            const server = slowServer(2000);
            const h = (0, harness_1.makeClient)({
                features: [{ name: 'retry', options: { retries: 3, minDelay: 10, jitter: false } }],
                server,
            });
            const ac = new AbortController();
            setTimeout(() => ac.abort('user cancelled'), 20);
            const start = Date.now();
            const res = await h.op({ op: 'load', ctrl: { signal: ac.signal } });
            (0, node_assert_1.ok)(Date.now() - start < 1000, 'the request ended at the abort');
            (0, node_assert_1.strictEqual)(res.ok, false);
            (0, node_assert_1.strictEqual)(res.error, 'user cancelled');
            (0, node_assert_1.strictEqual)(h.client._retry, undefined, 'no retry was scheduled');
        });
        (0, node_test_1.test)('an abort during the retry backoff ends it', { skip: skipWithout('retry') }, async () => {
            const ac = new AbortController();
            const rec = recordingServer(() => (0, harness_1.makeResponse)(503));
            const h = (0, harness_1.makeClient)({
                features: [{ name: 'retry', options: { retries: 3, minDelay: 2000, jitter: false } }],
                server: rec.server,
            });
            setTimeout(() => ac.abort(), 20);
            const start = Date.now();
            const res = await h.op({ op: 'load', ctrl: { signal: ac.signal } });
            (0, node_assert_1.ok)(Date.now() - start < 1000, 'the backoff ended at the abort');
            (0, node_assert_1.strictEqual)(rec.calls.length, 1);
            (0, node_assert_1.strictEqual)(res.error, ac.signal.reason);
        });
        (0, node_test_1.test)('an abort during simulated latency ends the request before the transport', { skip: skipWithout('netsim') }, async () => {
            const ac = new AbortController();
            const rec = recordingServer();
            const h = (0, harness_1.makeClient)({ features: [{ name: 'netsim', options: { latency: 2000 } }], server: rec.server });
            setTimeout(() => ac.abort(), 20);
            const start = Date.now();
            const res = await h.op({ op: 'load', ctrl: { signal: ac.signal } });
            (0, node_assert_1.ok)(Date.now() - start < 1000, 'the latency ended at the abort');
            (0, node_assert_1.strictEqual)(rec.calls.length, 0);
            (0, node_assert_1.strictEqual)(res.error, ac.signal.reason);
        });
        (0, node_test_1.test)('an abort while waiting for a rate-limit token ends the wait', { skip: skipWithout('ratelimit') }, async () => {
            const ac = new AbortController();
            const rec = recordingServer();
            const h = (0, harness_1.makeClient)({ features: [{ name: 'ratelimit', options: { rate: 0.5, burst: 1 } }], server: rec.server });
            await h.op({ op: 'load' });
            setTimeout(() => ac.abort(), 20);
            const start = Date.now();
            const res = await h.op({ op: 'load', ctrl: { signal: ac.signal } });
            (0, node_assert_1.ok)(Date.now() - start < 1000, 'the wait ended at the abort');
            (0, node_assert_1.strictEqual)(rec.calls.length, 1);
            (0, node_assert_1.strictEqual)(res.error, ac.signal.reason);
        });
        (0, node_test_1.test)('the test transport aborts a request in flight', async () => {
            const sdk = __1.DotwaveSDK.test({ net: { latency: 2000 } });
            const ac = new AbortController();
            const reason = new Error('stop');
            setTimeout(() => ac.abort(reason), 20);
            const start = Date.now();
            const res = await sdk.direct({ path: '/ping', ctrl: { signal: ac.signal } });
            (0, node_assert_1.ok)(Date.now() - start < 1000, 'the request ended at the abort');
            (0, node_assert_1.strictEqual)(res.ok, false);
            (0, node_assert_1.strictEqual)(res.err.code, 'request_aborted');
            (0, node_assert_1.strictEqual)(res.err.cause, reason);
        });
    });
});
//# sourceMappingURL=feature.test.js.map