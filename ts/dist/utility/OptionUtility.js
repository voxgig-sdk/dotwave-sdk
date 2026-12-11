"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OPTION = exports.DERIVED = void 0;
exports.allowSet = allowSet;
exports.allows = allows;
exports.configOption = configOption;
exports.featureOption = featureOption;
exports.featureOptions = featureOptions;
exports.featurePath = featurePath;
exports.makeOptionTable = makeOptionTable;
exports.option = option;
exports.optionAt = optionAt;
exports.refusedOption = refusedOption;
exports.secretsActive = secretsActive;
const Schema_1 = require("../Schema");
Object.defineProperty(exports, "OPTION", { enumerable: true, get: function () { return Schema_1.OPTION; } });
const StructUtility_1 = require("./StructUtility");
// Each option in slot order, then what make-options derives, in the slots after.
const ENTRIES = Object.values(Schema_1.OPTION).sort((a, b) => a.slot - b.slot);
const SIZE = ENTRIES.length;
const DERIVED = {
    featureorder: { slot: SIZE },
    testmode: { slot: SIZE + 1 },
    scheme: { slot: SIZE + 2 },
    allowmethod: { slot: SIZE + 3,
        derive: (options) => allowSet((0, StructUtility_1.getpath)(options, Schema_1.OPTION['allow.method'].path)) },
    allowop: { slot: SIZE + 4,
        derive: (options) => allowSet((0, StructUtility_1.getpath)(options, Schema_1.OPTION['allow.op'].path)) },
};
exports.DERIVED = DERIVED;
// Each feature's options by the key its source reads.
const FEATURE = {};
for (const entry of ENTRIES) {
    if (null != entry.feature && null != entry.key) {
        (FEATURE[entry.feature] = FEATURE[entry.feature] || {})[entry.key] = entry;
    }
}
// The active options by the path a caller sets them at.
const AT = {};
for (const entry of ENTRIES) {
    if (entry.active) {
        AT[entry.path] = entry;
    }
}
// An option's value, from the table the client's context carries.
function option(ctx, entry) {
    const table = ctx.optable;
    return null == entry ? undefined : undefined !== table ? table[entry.slot] : untabled(ctx, entry);
}
// A context built by hand has no table: its options map is read as
// make-options would read it, else its client's table, else its client's options.
function untabled(ctx, entry) {
    const client = ctx.client;
    if (null == ctx.options && undefined !== client?._rootctx?.optable) {
        return client._rootctx.optable[entry.slot];
    }
    const options = ctx.options ?? client?.options?.();
    return null != entry.derive ? entry.derive(options) :
        false === entry.active ? entry.default :
            null == entry.path ? undefined : (0, StructUtility_1.getpath)(options, entry.path);
}
function configOption(ctx, entry) {
    return (0, StructUtility_1.getpath)(ctx.config?.options, entry.path);
}
// The option a caller sets at a path, as the config's `needs` names it.
function optionAt(ctx, path) {
    return option(ctx, AT[path]);
}
// A feature's option by the key its source reads. The feature need not be in
// this SDK: one supplied by `extend` has only its place in the feature map.
function featureOption(ctx, name, key) {
    const entry = FEATURE[name]?.[key];
    return null != entry ? option(ctx, entry) : option(ctx, Schema_1.OPTION.feature)?.[name]?.[key];
}
function featurePath(name, key) {
    return FEATURE[name]?.[key]?.path ?? Schema_1.OPTION.feature.path + '.' + name + '.' + key;
}
// One predicate for the constructor's credential check and the mark a call carries.
function secretsActive(ctx) {
    return true === featureOption(ctx, 'secrets', 'active');
}
// A feature's options in the shape its own model declares, wherever a project sets them.
function featureOptions(ctx, name) {
    const given = option(ctx, Schema_1.OPTION.feature)?.[name];
    const out = null != given && 'object' === typeof given ? { ...given } : {};
    const own = FEATURE[name];
    if (null != own) {
        const prefix = Schema_1.OPTION.feature.path + '.' + name + '.';
        // Every moved key goes before any is restored, since options may swap paths.
        for (const key of Object.keys(own)) {
            const path = own[key].path;
            if (path.startsWith(prefix) && path !== prefix + key) {
                delete out[path.slice(prefix.length).split('.')[0]];
            }
        }
        for (const key of Object.keys(own)) {
            const val = option(ctx, own[key]);
            if (undefined !== val) {
                out[key] = val;
            }
        }
    }
    return out;
}
// Each option read once at its path, or its default where it is off, then the derived values.
function makeOptionTable(opts, derived) {
    const table = [];
    for (const entry of ENTRIES) {
        table.push(entry.active ? (0, StructUtility_1.getpath)(opts, entry.path) : (0, StructUtility_1.clone)(entry.default));
    }
    table.push(derived.featureorder, derived.testmode, derived.scheme, derived.allowmethod, derived.allowop);
    return table;
}
// Where a caller set a moved or retired option: the first, by id.
function refusedOption(opts) {
    for (const entry of ENTRIES) {
        for (const at of entry.was) {
            if (undefined !== (0, StructUtility_1.getpath)(opts, at)) {
                return { entry, at, moved: true };
            }
        }
        if (null != entry.retired && undefined !== (0, StructUtility_1.getpath)(opts, entry.path)) {
            return { entry, at: entry.path, moved: false };
        }
    }
    return undefined;
}
// The names a comma-separated allow option lists, upper-cased.
function allowSet(list) {
    return new Set('string' !== typeof list ? [] :
        list.split(',').map((name) => name.trim().toUpperCase()).filter((name) => '' !== name));
}
function allows(set, item) {
    return 'string' === typeof item && null != set && set.has(item.toUpperCase());
}
//# sourceMappingURL=OptionUtility.js.map