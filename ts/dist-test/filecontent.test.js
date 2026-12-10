"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = require("node:test");
const node_assert_1 = __importDefault(require("node:assert"));
const utility_1 = require("./utility");
// The content rule a file flow's steps share with apidef, which pins the same
// rows in its own content fixture: bytes as hex, text as a JSON string.
const ROWS = [
    ['bytes', 8, 0, '000007070e0e1515'],
    ['bytes', 6, 250, 'fafa01010808'],
    ['bytes', 1, 9, '09'],
    ['bytes', 0, 3, ''],
    ['text', 6, 0, '"  \'\'.."'],
    ['text', 4, 94, '"~~%%"'],
    ['text', 3, 95, '"\\n\\n&"'],
];
(0, node_test_1.describe)('fileContent', () => {
    for (const [content, size, seed, expected] of ROWS) {
        (0, node_test_1.test)(content + ' ' + size + ' ' + seed, () => {
            const got = (0, utility_1.fileContent)(content, size, seed);
            node_assert_1.default.strictEqual('bytes' === content ? Buffer.from(got).toString('hex') :
                JSON.stringify(got), expected);
        });
    }
    (0, node_test_1.test)('a full write holds each pair the rule promises', () => {
        const bytes = Buffer.from((0, utility_1.fileContent)('bytes', 512, 1));
        for (const pair of ['0000', 'ffff', '0d0d', '0a0a', '2222', '2d2d']) {
            (0, node_assert_1.default)(bytes.toString('hex').match(/../g).join(' ').includes(pair.slice(0, 2) + ' ' + pair.slice(2)), pair);
        }
        const text = (0, utility_1.fileContent)('text', 192, 1);
        for (const pair of ['\n\n', '""', '--']) {
            (0, node_assert_1.default)(text.includes(pair), JSON.stringify(pair));
        }
    });
});
//# sourceMappingURL=filecontent.test.js.map