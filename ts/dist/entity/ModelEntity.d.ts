import { DotwaveEntityBase } from '../DotwaveEntityBase';
import type { DotwaveSDK } from '../DotwaveSDK';
import type { Control } from '../types';
import type { Model, ModelListMatch } from '../DotwaveTypes';
declare class ModelEntity extends DotwaveEntityBase<Model> {
    constructor(client: DotwaveSDK, entopts: any);
    make(this: ModelEntity): ModelEntity;
    list(this: any, reqmatch?: ModelListMatch, ctrl?: Control): Promise<ModelEntity[]>;
}
export { ModelEntity };
