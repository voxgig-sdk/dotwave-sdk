import { DotwaveEntityBase } from '../DotwaveEntityBase';
import type { DotwaveSDK } from '../DotwaveSDK';
import type { Control } from '../types';
import type { Openapi, OpenapiLoadMatch } from '../DotwaveTypes';
declare class OpenapiEntity extends DotwaveEntityBase<Openapi> {
    constructor(client: DotwaveSDK, entopts: any);
    make(this: OpenapiEntity): OpenapiEntity;
    load(this: any, reqmatch?: OpenapiLoadMatch, ctrl?: Control): Promise<OpenapiEntity>;
}
export { OpenapiEntity };
