import { DotwaveEntityBase } from '../DotwaveEntityBase';
import type { DotwaveSDK } from '../DotwaveSDK';
import type { Control } from '../types';
import type { ClientSecret, ClientSecretMatch, ClientSecretCreateData } from '../DotwaveTypes';
declare class ClientSecretEntity extends DotwaveEntityBase<ClientSecret, ClientSecretMatch> {
    constructor(client: DotwaveSDK, entopts: any);
    make(this: ClientSecretEntity): ClientSecretEntity;
    create(this: any, reqdata?: ClientSecretCreateData, ctrl?: Control): Promise<ClientSecretEntity>;
}
export { ClientSecretEntity };
