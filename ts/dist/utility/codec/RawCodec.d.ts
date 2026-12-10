import { Context } from '../../types';
declare function maxBuffer(ctx: Context): number;
declare function readBounded(ctx: Context, response: any, max: number, code: string, file?: boolean): Promise<Uint8Array>;
declare function readRaw(ctx: Context): Promise<void>;
export { maxBuffer, readBounded, readRaw, };
