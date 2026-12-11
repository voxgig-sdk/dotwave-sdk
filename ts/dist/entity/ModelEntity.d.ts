import { DotwaveEntityBase } from '../DotwaveEntityBase';
import type { DotwaveSDK } from '../DotwaveSDK';
import type { Control } from '../types';
import type { Model, ModelMatch, ModelListMatch } from '../DotwaveTypes';
declare class ModelEntity extends DotwaveEntityBase<Model, ModelMatch> {
    constructor(client: DotwaveSDK, entopts: any);
    make(this: ModelEntity): ModelEntity;
    list(this: any, reqmatch?: ModelListMatch, ctrl?: Control): Promise<ModelEntity[]>;
}
export { ModelEntity };
