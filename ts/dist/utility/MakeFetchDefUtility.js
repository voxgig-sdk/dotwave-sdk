"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.makeFetchDef = makeFetchDef;
const types_1 = require("../types");
const BinaryUtility_1 = require("./BinaryUtility");
const MediaUtility_1 = require("./MediaUtility");
function makeFetchDef(ctx) {
    const spec = ctx.spec;
    const utility = ctx.utility;
    const makeUrl = utility.makeUrl;
    const struct = utility.struct;
    const jsonify = struct.jsonify;
    if (null == spec) {
        return ctx.error('fetchdef_no_spec', 'Expected context spec property to be defined.');
    }
    if (null == ctx.result) {
        ctx.result = new types_1.Result({});
    }
    spec.step = 'prepare';
    const url = makeUrl(ctx);
    if (url instanceof Error) {
        return url;
    }
    spec.url = url;
    const fetchdef = {
        url,
        method: spec.method,
        headers: spec.headers,
    };
    if (null != ctx.ctrl?.signal) {
        fetchdef.signal = ctx.ctrl.signal;
    }
    if (null != ctx.transfer) {
        fetchdef.transfer = ctx.transfer;
    }
    // The core read, without the binary feature, asks for the bytes as stored.
    if ('read' === ctx.transfer?.direction && 'function' !== typeof ctx.transfer.receive) {
        const headers = {};
        for (const [name, value] of Object.entries(fetchdef.headers || {})) {
            if ('accept-encoding' !== name.toLowerCase()) {
                (0, MediaUtility_1.defineHeader)(headers, name, value);
            }
        }
        headers['accept-encoding'] = 'identity';
        fetchdef.headers = headers;
    }
    if (spec.body instanceof BinaryUtility_1.BodyPlan) {
        const spent = spec.body.parts.some((part) => true === part?.spent);
        if (spent) {
            return ctx.error('binary_source_spent', 'A stream source is read once, and this one ' +
                'has been: build a new one to send it again.');
        }
        planBody(ctx, spec.body, fetchdef);
    }
    else if (null != spec.body) {
        const body = spec.body;
        // A JSON point's body is JSON whatever its value; a scalar elsewhere goes as given.
        fetchdef.body = (0, MediaUtility_1.isRawValue)(body) || ('object' !== typeof body && !(0, MediaUtility_1.isJsonRequest)(ctx.point)) ?
            body : jsonify(body);
        // Node's fetch refuses a stream body without it.
        if ((0, MediaUtility_1.isStream)(body)) {
            fetchdef.duplex = 'half';
        }
    }
    return fetchdef;
}
// A body streamed from its sources: sized where every part is, and opened
// again for another attempt only where every source can be read again.
function planBody(ctx, plan, fetchdef) {
    fetchdef.body = plan.open(ctx);
    fetchdef.duplex = 'half';
    const size = plan.size;
    const headers = {};
    for (const [name, value] of Object.entries(fetchdef.headers || {})) {
        if ('content-length' !== name.toLowerCase()) {
            (0, MediaUtility_1.defineHeader)(headers, name, value);
        }
    }
    if (null != size) {
        headers['content-length'] = String(size);
    }
    fetchdef.headers = headers;
    if (plan.replayable) {
        fetchdef.reopen = () => plan.open(ctx);
    }
}
//# sourceMappingURL=MakeFetchDefUtility.js.map