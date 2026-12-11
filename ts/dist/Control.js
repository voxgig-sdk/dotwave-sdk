"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Control = void 0;
const StructUtility_1 = require("./utility/StructUtility");
class Control {
    throw;
    err;
    explain;
    // One of the point's declared response types, sent as Accept.
    accept;
    // Headers for this call alone, over the client's headers option.
    headers;
    // Cancels the request in flight, which ts and js alone do so far.
    signal;
    // Set by an entity's binary handle: the slot and the direction its bytes move.
    transfer;
    // Called as a binary transfer moves, at most every 100 ms and once at the end.
    progress;
    constructor(ctrlmap) {
        this.throw = (0, StructUtility_1.getprop)(ctrlmap, 'throw');
        this.err = (0, StructUtility_1.getprop)(ctrlmap, 'err');
        this.explain = (0, StructUtility_1.getprop)(ctrlmap, 'explain');
        this.accept = (0, StructUtility_1.getprop)(ctrlmap, 'accept');
        this.headers = (0, StructUtility_1.getprop)(ctrlmap, 'headers');
        this.signal = (0, StructUtility_1.getprop)(ctrlmap, 'signal');
        this.transfer = (0, StructUtility_1.getprop)(ctrlmap, 'transfer');
        this.progress = (0, StructUtility_1.getprop)(ctrlmap, 'progress');
    }
}
exports.Control = Control;
//# sourceMappingURL=Control.js.map