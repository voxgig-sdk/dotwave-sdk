declare class Control {
    throw?: boolean;
    err?: any;
    explain?: any;
    accept?: string;
    headers?: Record<string, string>;
    signal?: AbortSignal;
    transfer?: {
        slot: string;
        direction: 'read' | 'write';
        bytes?: Uint8Array;
        [key: string]: any;
    };
    progress?: (progress: Record<string, any>) => void;
    constructor(ctrlmap: Record<string, any>);
}
export { Control, };
