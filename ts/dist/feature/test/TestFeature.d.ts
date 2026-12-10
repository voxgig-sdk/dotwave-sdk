import type { Context, FeatureOptions } from '../../types';
import type { DotwaveSDK } from '../../DotwaveSDK';
import { BaseFeature } from '../base/BaseFeature';
declare function mintId(): string;
declare function ownIdField(config: any, getpath: any, entityName: string): string;
declare function ownIdFields(config: any, getpath: any, entityName: string): string[];
type StoredSlot = {
    data: Uint8Array;
    type: string;
    untyped?: boolean;
    etag?: string;
    digest?: string;
};
declare class TestFeature extends BaseFeature {
    version: string;
    name: string;
    active: boolean;
    _client?: DotwaveSDK;
    _options?: any;
    _bytes: Map<string, StoredSlot>;
    init(ctx: Context, options: FeatureOptions): void | Promise<any>;
    makeNetsim(this: any, net: any, inner: any): (ctx: any, url: string, fetchdef: any) => Promise<any>;
    slots(): Record<string, any>;
    _slotKey(entity: string, id: any, slot: string): string;
    _seedSlots(seeds: any): void;
    _tagged(stored: StoredSlot): Promise<StoredSlot>;
    _slotRecord(ctx: any, op: any, entmap: any): any;
    _slotAnswer(ctx: any, op: any, entmap: any, fetchdef: any, way: 'read' | 'write', respond: (status: number, data?: any, res?: any) => any): Promise<any>;
    _partsAnswer(ctx: any, entity: string, id: any, fetchdef: any, answer: () => any): Promise<any>;
    _explainSlot(ctx: any, stored: StoredSlot): void;
    buildArgs(ctx: any, op: any, args: any): any;
}
export { TestFeature, ownIdField, ownIdFields, mintId, };
