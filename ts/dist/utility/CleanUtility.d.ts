import { Context } from '../types';
type CleanConfig = {
    active: boolean;
    keys: string[];
    values: string[];
    mask: string;
    hint: number;
    min: number;
};
declare function splitvalues(values: any): string[];
declare function makeCleanConfig(cleanopts: any): CleanConfig;
declare function cleanAdd(ctx: Partial<Context>, value: any): void;
declare function clean(ctx: Partial<Context>, val: any): any;
declare function setMessage(err: any, text: string): void;
declare function cleanKey(ctx: Partial<Context>, key: any): boolean;
declare function cleanSecret(ctx: Partial<Context>, key: any, value: any): boolean;
declare function cleanAddSensitive(ctx: Partial<Context>, val: any, under?: boolean, depth?: number, seen?: any[], parent?: string): void;
export { clean, cleanAdd, cleanAddSensitive, cleanKey, cleanSecret, makeCleanConfig, setMessage, splitvalues, };
