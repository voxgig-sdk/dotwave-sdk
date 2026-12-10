import type { ParamDef } from './types';
declare class Point {
    args: {
        params: ParamDef[];
        [kind: string]: ParamDef[] | undefined;
    };
    kind: string;
    graphql?: any;
    rename: {
        params: Record<string, string>;
    };
    method: string;
    orig: string;
    parts: string[];
    params: string[];
    select: any;
    active: boolean;
    relations: any[];
    alias: Record<string, string>;
    transform: {
        req: any;
        res: any;
    };
    fields?: string[];
    body?: Record<string, any>;
    response?: Record<string, any>;
    constructor(altmap: Record<string, any>);
}
export { Point, };
