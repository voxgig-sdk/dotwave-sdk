import { Context } from '../types';
declare function makeOptions(ctx: Context): Record<string, any>;
declare function secretsActive(options: any): boolean;
export { makeOptions, secretsActive, };
