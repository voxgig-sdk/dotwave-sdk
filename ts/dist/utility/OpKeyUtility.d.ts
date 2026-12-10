import { Context } from '../types';
declare function opAction(ctx: Context): string | undefined;
declare function opKeys(ctx: Context): string[];
declare function opFileKey(ctx: Context): string;
export { opAction, opFileKey, opKeys, };
