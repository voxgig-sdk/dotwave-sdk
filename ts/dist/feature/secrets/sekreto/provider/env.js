"use strict";
// VENDORED: @voxgig/sekreto 0.3.1 (typescript/src/provider/env.ts)
// Source: https://github.com/voxgig/sekreto @ ece11f20498efe001b027ae87a4b02250c66c964  [tag: sdk-20261209-1102-0]
// License: MIT (c) voxgig - see repository LICENSE. Do not edit: resync from upstream.
/* Copyright (c) 2025 Voxgig Ltd, MIT License */
Object.defineProperty(exports, "__esModule", { value: true });
exports.envprovider = envprovider;
const support_1 = require("./support");
/** Environment variables: `api.token` from `API_TOKEN`. */
function envprovider(prefix, source) {
    const env = source || process.env;
    return {
        lookup: (name) => {
            const value = env[(0, support_1.envkey)(name, prefix)];
            return undefined === value || null === value ? undefined : String(value);
        },
        describe: () => 'env' + (prefix ? ':' + prefix : ''),
    };
}
//# sourceMappingURL=env.js.map