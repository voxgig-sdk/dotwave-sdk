import { Context, OptionEntry } from '../types';
import { OPTION } from '../Schema';
type Slot = {
    slot: number;
    path?: string;
    active?: boolean;
    default?: any;
    derive?: (options: any) => any;
};
declare const DERIVED: {
    featureorder: {
        slot: number;
    };
    testmode: {
        slot: number;
    };
    scheme: {
        slot: number;
    };
    allowmethod: {
        slot: number;
        derive: (options: any) => Set<string>;
    };
    allowop: {
        slot: number;
        derive: (options: any) => Set<string>;
    };
};
declare function option(ctx: Context, entry: Slot | undefined): any;
declare function configOption(ctx: Context, entry: OptionEntry): any;
declare function optionAt(ctx: Context, path: string): any;
declare function featureOption(ctx: Context, name: string, key: string): any;
declare function featurePath(name: string, key: string): string;
declare function secretsActive(ctx: Context): boolean;
declare function featureOptions(ctx: Context, name: string): Record<string, any>;
declare function makeOptionTable(opts: Record<string, any>, derived: {
    featureorder: string[];
    testmode: boolean;
    scheme: any;
    allowmethod: Set<string>;
    allowop: Set<string>;
}): any[];
declare function refusedOption(opts: Record<string, any>): {
    entry: OptionEntry;
    at: string;
    moved: boolean;
} | undefined;
declare function allowSet(list: any): Set<string>;
declare function allows(set: Set<string> | undefined, item: any): boolean;
export { DERIVED, OPTION, allowSet, allows, configOption, featureOption, featureOptions, featurePath, makeOptionTable, option, optionAt, refusedOption, secretsActive, };
