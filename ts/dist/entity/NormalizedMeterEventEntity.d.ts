import { DotwaveEntityBase } from '../DotwaveEntityBase';
import type { DotwaveSDK } from '../DotwaveSDK';
import type { Control } from '../types';
import type { NormalizedMeterEvent, NormalizedMeterEventMatch, NormalizedMeterEventLoadMatch } from '../DotwaveTypes';
import { BinaryHandle as DotwaveBinaryHandle } from '../utility/codec/HandleCodec';
declare class NormalizedMeterEventEntity extends DotwaveEntityBase<NormalizedMeterEvent, NormalizedMeterEventMatch> {
    constructor(client: DotwaveSDK, entopts: any);
    make(this: NormalizedMeterEventEntity): NormalizedMeterEventEntity;
    binary(): DotwaveBinaryHandle<NormalizedMeterEventEntity>;
    load(this: any, reqmatch?: NormalizedMeterEventLoadMatch, ctrl?: Control): Promise<NormalizedMeterEventEntity>;
}
export { NormalizedMeterEventEntity };
