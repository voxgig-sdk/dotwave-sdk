import { DotwaveEntityBase } from '../DotwaveEntityBase';
import type { DotwaveSDK } from '../DotwaveSDK';
import type { Control } from '../types';
import type { Project, ProjectMatch, ProjectLoadMatch } from '../DotwaveTypes';
declare class ProjectEntity extends DotwaveEntityBase<Project, ProjectMatch> {
    constructor(client: DotwaveSDK, entopts: any);
    make(this: ProjectEntity): ProjectEntity;
    load(this: any, reqmatch?: ProjectLoadMatch, ctrl?: Control): Promise<ProjectEntity>;
}
export { ProjectEntity };
