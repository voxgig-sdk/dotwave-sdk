type BinarySlotDef = {
    action: string;
    read?: string;
    write?: string;
};
type HandleControl = Record<string, any>;
type HandleOptions = Record<string, any>;
type HandleCall = {
    entity: any;
    slot: string;
    op: string;
    select: Record<string, any>;
    direction: 'read' | 'write';
};
declare class BinaryHandle<E = any> {
    #private;
    constructor(entity: E, slots: Record<string, BinarySlotDef>, slot?: string);
    get name(): string;
    bytes(opts?: HandleOptions, ctrl?: HandleControl): Promise<Uint8Array>;
    put(source: any, opts?: HandleOptions, ctrl?: HandleControl): Promise<E>;
    stream(opts?: HandleOptions, ctrl?: HandleControl): Promise<any>;
    open(opts?: HandleOptions, ctrl?: HandleControl): Promise<any>;
    pipe(sink: any, opts?: HandleOptions, ctrl?: HandleControl): Promise<E>;
    save(path: string, opts?: HandleOptions, ctrl?: HandleControl): Promise<E>;
    saveInto(dir: string, opts?: HandleOptions, ctrl?: HandleControl): Promise<E>;
    info(): Record<string, any> | undefined;
    token(): Record<string, any> | undefined;
}
export { BinaryHandle, };
export type { BinarySlotDef, HandleCall, };
