import { DotwaveEntityBase } from '../DotwaveEntityBase';
import type { DotwaveSDK } from '../DotwaveSDK';
import type { Control } from '../types';
import type { Openapi, OpenapiMatch, OpenapiLoadMatch } from '../DotwaveTypes';
declare class OpenapiEntity extends DotwaveEntityBase<Openapi, OpenapiMatch> {
    constructor(client: DotwaveSDK, entopts: any);
    make(this: OpenapiEntity): OpenapiEntity;
    load(this: any, reqmatch?: OpenapiLoadMatch, ctrl?: Control): Promise<OpenapiEntity>;
}
export { OpenapiEntity };
