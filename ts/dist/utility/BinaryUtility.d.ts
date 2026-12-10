import { Context } from '../types';
type SourceOptions = {
    name?: string;
    type?: string;
};
declare abstract class BinarySourceBase {
    abstract readonly kind: string;
    readonly name?: string;
    readonly type?: string;
    constructor(opts?: SourceOptions);
    abstract get size(): number | undefined;
    abstract get replayable(): boolean;
    get spent(): boolean;
    abstract open(ctx: Context): AsyncIterable<Uint8Array>;
    toJSON(): Record<string, any>;
}
declare class BinarySource extends BinarySourceBase {
    readonly kind = "bytes";
    readonly data: Uint8Array | Blob;
    constructor(data: Uint8Array | Blob, opts?: SourceOptions);
    get size(): number;
    get replayable(): boolean;
    open(_ctx: Context): AsyncIterable<Uint8Array>;
    openAt(_ctx: Context, offset: number): AsyncIterable<Uint8Array>;
}
declare function cutUtf8(text: string, max: number): string;
declare function isBlob(value: any): boolean;
declare function isBytes(value: any): boolean;
declare function toBytes(value: any): Uint8Array;
declare const binary: {
    bytes(data: Uint8Array | ArrayBuffer | ArrayBufferView | Blob | string, opts?: SourceOptions): BinarySource;
};
declare function isSource(value: any): boolean;
declare function inMemory(value: any): boolean;
type BinarySources = {
    bytes: typeof binary.bytes;
    stream: (stream: any, opts?: SourceOptions & {
        size?: number;
    }) => BinarySourceBase;
    path: (path: string, opts?: SourceOptions) => BinarySourceBase;
};
declare function makeBinary(client: any): BinarySources;
declare class BodyPlan {
    #private;
    readonly parts: (Uint8Array | BinarySourceBase)[];
    readonly type?: string;
    failure?: Error;
    constructor(parts: (Uint8Array | BinarySourceBase)[], type?: string);
    get size(): number | undefined;
    get replayable(): boolean;
    open(ctx: Context): ReadableStream<Uint8Array>;
    release(): Promise<void>;
    toJSON(): Record<string, any>;
}
declare function sourceIn(value: any): string | undefined;
declare function liftSources(ctx: Context): Error | undefined;
declare function bytesRefused(ctx: Context): Error | undefined;
type BodyItem = {
    name: string;
    field: any;
    value: any;
    binary: boolean;
};
declare function itemText(value: any): string;
declare function bodyItems(body: Record<string, any> | undefined, data: any, lifted: Record<string, any>): BodyItem[];
export { cutUtf8, BinarySource, BinarySourceBase, BodyPlan, inMemory, makeBinary, bodyItems, itemText, binary, bytesRefused, isBlob, isBytes, isSource, liftSources, sourceIn, toBytes, };
export type { BinarySources, BodyItem, SourceOptions, };
