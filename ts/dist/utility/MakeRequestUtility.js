"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.abortError = abortError;
exports.makeRequest = makeRequest;
const types_1 = require("../types");
const BinaryUtility_1 = require("./BinaryUtility");
const MediaUtility_1 = require("./MediaUtility");
const TransferUtility_1 = require("./TransferUtility");
const OptionUtility_1 = require("./OptionUtility");
async function makeRequest(ctx) {
    // PreRequest feature hook has already provided a result.
    if (ctx.out.request) {
        return ctx.out.request;
    }
    const spec = ctx.spec;
    const utility = ctx.utility;
    const fetcher = utility.fetcher;
    const makeFetchDef = utility.makeFetchDef;
    let response = new types_1.Response({});
    let result = new types_1.Result({});
    ctx.result = result;
    if (null == spec) {
        return ctx.error('request_no_spec', 'Expected context spec property to be defined.');
    }
    try {
        const fetchdef = makeFetchDef(ctx);
        if (fetchdef instanceof Error) {
            throw fetchdef;
        }
        if (true === fetchdef.signal?.aborted) {
            throw fetchdef.signal.reason;
        }
        // A caller's bare stream can be read once; read it now, within maxBuffer,
        // so that a retry sends the same bytes. A source's stream is never buffered.
        if ((0, MediaUtility_1.isStream)(fetchdef.body) && !(spec.body instanceof BinaryUtility_1.BodyPlan)) {
            const max = maxBuffer(ctx);
            const bytes = await (0, MediaUtility_1.readStreamWithin)(fetchdef.body, max);
            if (null == bytes) {
                throw ctx.error('binary_too_large', 'A stream given as the body is read into memory ' +
                    'before it is sent, and this one is longer than ' + OptionUtility_1.OPTION['limit.buffer'].path +
                    ' (' + max + ' bytes): send it as client.binary.stream(...), which the binary ' +
                    'feature streams.');
            }
            fetchdef.body = bytes;
            delete fetchdef.duplex;
        }
        // Not the transfer record, which later holds an in-memory read's bytes.
        if (ctx.ctrl.explain) {
            const { transfer: _transfer, reopen: _reopen, ...shown } = fetchdef;
            ctx.ctrl.explain.fetchdef = shown;
        }
        // What the transport is handed, for the hooks after this step.
        ctx.out.fetchdef = fetchdef;
        spec.step = 'prerequest';
        const fetched = await fetcher(ctx, fetchdef.url, fetchdef);
        if (null == fetched) {
            response = new types_1.Response({ err: ctx.error('request_no_response', 'response: undefined') });
        }
        else if (fetched instanceof Error) {
            response = new types_1.Response({ err: abortError(ctx, fetched) });
        }
        else {
            (0, TransferUtility_1.registerLocation)(ctx, fetchdef.url, fetched);
            response = new types_1.Response(fetched);
        }
    }
    catch (err) {
        response.err = abortError(ctx, err);
    }
    // A source that failed while the transport read it says why; the
    // transport's own report names only itself.
    const failure = spec.body instanceof BinaryUtility_1.BodyPlan ? spec.body.failure : undefined;
    if (null != failure && null != response.err && true !== ctx.ctrl?.signal?.aborted) {
        response.err = failure;
    }
    // A request answered before its body was read whole lets its sources go.
    if (spec.body instanceof BinaryUtility_1.BodyPlan) {
        spec.body.release().catch(() => undefined);
    }
    spec.step = 'postrequest';
    ctx.response = response;
    return response;
}
function maxBuffer(ctx) {
    return (0, TransferUtility_1.numericOption)((0, OptionUtility_1.option)(ctx, OptionUtility_1.OPTION['limit.buffer']), 16777216);
}
// A request that failed once its signal aborted failed because of the abort.
function abortError(ctx, err) {
    const signal = ctx.ctrl?.signal;
    if (true !== signal?.aborted) {
        return err;
    }
    const abort = ctx.error('request_aborted', 'request aborted');
    // Not enumerable, as a native cause is: the reason is the caller's own value.
    Object.defineProperty(abort, 'cause', { value: signal.reason, writable: true, configurable: true });
    return abort;
}
//# sourceMappingURL=MakeRequestUtility.js.map