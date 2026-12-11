import { DotwaveEntityBase } from '../DotwaveEntityBase';
import type { DotwaveSDK } from '../DotwaveSDK';
import type { Control } from '../types';
import type { Completion, CompletionMatch, CompletionCreateData } from '../DotwaveTypes';
declare class CompletionEntity extends DotwaveEntityBase<Completion, CompletionMatch> {
    constructor(client: DotwaveSDK, entopts: any);
    make(this: CompletionEntity): CompletionEntity;
    create(this: any, reqdata?: CompletionCreateData, ctrl?: Control): Promise<CompletionEntity>;
}
export { CompletionEntity };
