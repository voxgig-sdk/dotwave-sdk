import { Context, Point } from '../types';
declare function transformRequest(ctx: Context): any;
declare function canonicalRequest(point: Point | undefined, data: any): any;
export { transformRequest, canonicalRequest, };
