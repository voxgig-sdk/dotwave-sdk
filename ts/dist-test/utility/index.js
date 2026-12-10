"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UNKEYED = exports.TEST_JSON_FILE = exports.SDK = void 0;
exports.keyed = keyed;
exports.signed = signed;
const __1 = require("../..");
Object.defineProperty(exports, "SDK", { enumerable: true, get: function () { return __1.SDK; } });
const TEST_JSON_FILE = '../../.sdk/test/test.json';
exports.TEST_JSON_FILE = TEST_JSON_FILE;
// Whether a client of these options would sign: its scheme is one the hmac
// feature signs with.
function signs(opts = {}) {
    const scope = {};
    for (const key of ['auth', 'server', 'base']) {
        if (undefined !== opts[key])
            scope[key] = opts[key];
    }
    const name = __1.SDK.test({}, scope).options().auth?.scheme;
    return 'hmac' === (__1.config.schemes || []).find((s) => name === s.name)?.kind;
}
// A test of where the credential goes needs a scheme that places one. Where a
// client of these options would sign, they are pinned to the first declared
// scheme placing a key where the primary does; undefined where there is none.
function keyed(opts = {}) {
    if (!signs(opts)) {
        return opts;
    }
    const schemes = __1.config.schemes || [];
    const where = (auth) => auth?.in || 'header';
    const placing = schemes.find((s) => 'hmac' !== s.kind && where(s.auth) === where(__1.config.options?.auth));
    return null == placing ? undefined :
        { ...opts, auth: { ...(opts.auth || {}), scheme: placing.name } };
}
const UNKEYED = 'a client of these options signs, and this SDK declares no scheme ' +
    'placing a credential where its primary does';
exports.UNKEYED = UNKEYED;
// A client that would sign is refused while the signer is off, so where this
// SDK carries the signer these options switch it on, as a caller would.
function signed(opts = {}) {
    if (null == __1.config.feature?.hmac || !signs(opts)) {
        return opts;
    }
    return { ...opts, feature: { ...(opts.feature || {}), hmac: { ...(opts.feature?.hmac || {}), active: true } } };
}
//# sourceMappingURL=index.js.map