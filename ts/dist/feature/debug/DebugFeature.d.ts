import type { Context, FeatureOptions } from '../../types';
import type { DotwaveSDK } from '../../DotwaveSDK';
import { BaseFeature } from '../base/BaseFeature';
declare class DebugFeature extends BaseFeature {
    version: string;
    name: string;
    active: boolean;
    _client?: DotwaveSDK;
    _options: any;
    _entries: WeakMap<object, any>;
    init(ctx: Context, options: FeatureOptions): void | Promise<any>;
    PrePoint(this: any, ctx: any): void;
    PreRequest(this: any, ctx: any): void;
    PreResponse(this: any, ctx: any): void;
    PreDone(this: any, ctx: any): void;
    PreUnexpected(this: any, ctx: any): void;
    _open(this: any, ctx: any): any;
    _context(this: any, ctx: any): any;
    _finish(this: any, ctx: any, ok: boolean): void;
    _redact(this: any, ctx: any, headers: any): any;
    _size(this: any, body: any): number | undefined;
    _now(this: any): number;
}
export { DebugFeature };
