import { Context, ParamDef, Point } from '../types';
declare function param(ctx: Context, paramdef: ParamDef): any;
declare function paramValue(ctx: Context, point: Point | undefined, key: string): any;
declare function paramDefault(ctx: Context, name: string, orig?: string): any;
declare function directParams(ctx: Context, path: string, params?: Record<string, any>): Record<string, any>;
type CallArg = {
    name: string;
    wire: string;
    val: any;
};
declare function callArgs(ctx: Context, kind: string): CallArg[];
export { param, paramValue, paramDefault, directParams, callArgs, };
