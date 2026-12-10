declare const TRANSFER_CONNECT = 10000;
declare const TRANSFER_IDLE = 30000;
declare function transferOf(ctx: any, fetchdef?: any): any;
declare function numericOption(value: any, fallback: number, min?: number): number;
declare function contentRange(header: any): {
    first: number;
    last: number;
    total?: number;
} | undefined;
declare function rangeAnswered(asked: any, answered: {
    first: number;
    last: number;
    total?: number;
} | undefined): boolean;
declare function bodyFailure(ctx: any, err: any, count: number, total?: number): any;
declare function essence(type: any): string;
declare function contentCoding(headers: any): string;
declare function declaredType(point: any, answered: string): boolean;
declare function answeredFile(ctx: any, headers: any, identity: boolean): string;
declare function lengthFailure(ctx: any, count: number, length: number | undefined, ended: boolean): Error | undefined;
declare function transferLimits(ctx: any): {
    connect: number;
    idle: number;
};
declare function transferHosts(ctx: any): string[];
declare function isUpload(transfer: any, fetchdef: any): boolean;
declare function transferMoved(ctx: any): {
    slot: string;
    direction: string;
    bytes?: number;
    streamed?: true;
} | undefined;
declare function registerCapability(ctx: any, url: URL): void;
declare function registerLocation(ctx: any, requested: any, response: any): void;
declare function hopRefusal(ctx: any, transfer: any, fetchdef: any, from: URL, to: URL): string | undefined;
declare function redirectRefused(ctx: any, status: number, why: string): Error;
declare function idempotent(ctx: any, fetchdef: any): boolean;
declare function resendBody(fetchdef: any): {
    body?: any;
    spent: boolean;
};
declare function timedTransfer(ctx: any, fetchdef: any, send: (def: any) => Promise<any>): Promise<any>;
type BodyFaults = {
    cut?: {
        after?: number;
        times?: number;
    };
    stall?: {
        after?: number;
        ms?: number;
        times?: number;
    };
    corrupt?: {
        at?: number;
        times?: number;
    };
};
declare function bodyFaults(spec: BodyFaults | undefined, sleep: (ms: number) => any): (ctx: any, res: any, fetchdef?: any) => any;
export { TRANSFER_CONNECT, answeredFile, bodyFailure, contentCoding, declaredType, essence, lengthFailure, contentRange, numericOption, rangeAnswered, bodyFaults, TRANSFER_IDLE, hopRefusal, idempotent, isUpload, redirectRefused, registerCapability, registerLocation, resendBody, timedTransfer, transferHosts, transferLimits, transferMoved, transferOf, };
