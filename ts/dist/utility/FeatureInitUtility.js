"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.featureInit = featureInit;
const OptionUtility_1 = require("./OptionUtility");
function featureInit(ctx, f) {
    const fopts = (0, OptionUtility_1.featureOptions)(ctx, f.name);
    if (true === fopts.active) {
        f.init(ctx, fopts);
    }
}
//# sourceMappingURL=FeatureInitUtility.js.map