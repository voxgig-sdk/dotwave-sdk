import { DotwaveEntityBase } from '../DotwaveEntityBase';
import type { DotwaveSDK } from '../DotwaveSDK';
import type { Control } from '../types';
import type { Usage, UsageMatch, UsageLoadMatch, UsageListMatch } from '../DotwaveTypes';
declare class UsageEntity extends DotwaveEntityBase<Usage, UsageMatch> {
    constructor(client: DotwaveSDK, entopts: any);
    make(this: UsageEntity): UsageEntity;
    load(this: any, reqmatch?: UsageLoadMatch, ctrl?: Control): Promise<UsageEntity>;
    list(this: any, reqmatch?: UsageListMatch, ctrl?: Control): Promise<UsageEntity[]>;
}
export { UsageEntity };
