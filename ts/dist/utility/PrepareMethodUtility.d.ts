import { Context } from '../types';
declare function prepareMethod(ctx: Context): string;
declare function allowed(list: any, item: any): boolean;
export { allowed, prepareMethod };
