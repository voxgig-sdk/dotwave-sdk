"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.prepareBody = prepareBody;
const BinaryUtility_1 = require("./BinaryUtility");
const MediaUtility_1 = require("./MediaUtility");
function prepareBody(ctx) {
    const op = ctx.op;
    const utility = ctx.utility;
    const error = utility.makeError;
    const transformRequest = utility.transformRequest;
    let body = undefined;
    if ('data' === op.input) {
        const refused = (0, BinaryUtility_1.liftSources)(ctx);
        if (refused) {
            return error(ctx, refused);
        }
        if ((0, MediaUtility_1.isRawRequest)(ctx.point)) {
            const raw = ctx.sources?.[MediaUtility_1.RAW_BODY];
            return raw instanceof BinaryUtility_1.BinarySource ? raw.data :
                raw instanceof BinaryUtility_1.BinarySourceBase ? new BinaryUtility_1.BodyPlan([raw], raw.type) : raw;
        }
        try {
            body = transformRequest(ctx);
        }
        catch (err) {
            return error(ctx, err);
        }
        const kind = ctx.point?.body?.kind;
        if ('form' === kind || 'multipart' === kind) {
            return encodeBody(ctx, kind, body);
        }
    }
    else if (0 < (ctx.point?.fields?.length ?? 0)) {
        body = matchBody(ctx);
    }
    return body;
}
// The encoded body, with its content type replacing any the headers carry:
// a multipart boundary is the encoder's alone to choose.
function encodeBody(ctx, kind, data) {
    const encode = ctx.utility.codec?.[kind];
    if ('function' !== typeof encode) {
        return ctx.utility.makeError(ctx, ctx.error('body_codec_missing', 'This SDK was generated without a ' + kind + ' encoder.'));
    }
    const encoded = encode(ctx, data, ctx.sources || {});
    if (encoded instanceof Error) {
        return ctx.utility.makeError(ctx, encoded);
    }
    const headers = ctx.spec?.headers;
    if (null != headers) {
        for (const key of Object.keys(headers)) {
            if ('content-type' === key.toLowerCase()) {
                delete headers[key];
            }
        }
        headers['content-type'] = encoded.type;
    }
    return encoded.body;
}
// A list, load or remove routed to a method with a body sends the match
// fields that body declares, never a path parameter, and never a header,
// cookie or query argument the body does not also declare as a field.
function matchBody(ctx) {
    const point = ctx.point;
    const args = point.args || {};
    const getprop = ctx.utility.struct.getprop;
    const routed = (point.params || [])
        .concat((args.params || []).map((arg) => arg?.name))
        .concat(['header', 'cookie', 'query'].flatMap((kind) => (args[kind] || [])
        .filter((arg) => true !== arg?.field).map((arg) => arg?.name)));
    const body = {};
    for (const name of point.fields || []) {
        const val = getprop(ctx.reqmatch, name);
        if (null != val && '$action' !== name && !routed.includes(name)) {
            body[name] = val;
        }
    }
    return body;
}
//# sourceMappingURL=PrepareBodyUtility.js.map