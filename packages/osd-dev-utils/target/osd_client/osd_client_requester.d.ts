/// <reference types="node" />
import { AxiosResponse } from 'axios';
import { ToolingLog } from '../tooling_log';
export declare const uriencode: (strings: TemplateStringsArray, ...values: Array<string | number | boolean>) => string;
export interface ReqOptions {
    description?: string;
    path: string;
    query?: Record<string, any>;
    method: 'GET' | 'POST' | 'PUT' | 'DELETE';
    body?: any;
    retries?: number;
}
interface Options {
    url: string;
    certificateAuthorities?: Buffer[];
}
export declare class OsdClientRequester {
    private readonly log;
    private readonly url;
    private readonly httpsAgent;
    constructor(log: ToolingLog, options: Options);
    private pickUrl;
    resolveUrl(relativeUrl?: string): string;
    request<T>(options: ReqOptions): Promise<AxiosResponse<T>>;
}
export {};
//# sourceMappingURL=osd_client_requester.d.ts.map