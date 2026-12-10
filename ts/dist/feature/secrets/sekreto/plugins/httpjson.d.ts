import { Refuse } from '../provider/support';
export declare function fetchjson(method: string, url: string, headers: Record<string, string>, body?: string, refuse?: Refuse): Promise<{
    status: number;
    body: any;
}>;
