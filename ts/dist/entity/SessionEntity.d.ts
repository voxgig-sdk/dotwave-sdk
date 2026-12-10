import { DotwaveEntityBase } from '../DotwaveEntityBase';
import type { DotwaveSDK } from '../DotwaveSDK';
import type { Control } from '../types';
import type { Session, SessionLoadMatch, SessionListMatch, SessionRemoveMatch } from '../DotwaveTypes';
declare class SessionEntity extends DotwaveEntityBase<Session> {
    constructor(client: DotwaveSDK, entopts: any);
    make(this: SessionEntity): SessionEntity;
    load(this: any, reqmatch?: SessionLoadMatch, ctrl?: Control): Promise<SessionEntity>;
    list(this: any, reqmatch?: SessionListMatch, ctrl?: Control): Promise<SessionEntity[]>;
    remove(this: any, reqmatch?: SessionRemoveMatch, ctrl?: Control): Promise<SessionEntity>;
}
export { SessionEntity };
