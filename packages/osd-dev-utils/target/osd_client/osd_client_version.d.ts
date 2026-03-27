import { OsdClientStatus } from './osd_client_status';
export declare class OsdClientVersion {
    private readonly status;
    private versionCache;
    constructor(status: OsdClientStatus);
    get(): Promise<string>;
}
//# sourceMappingURL=osd_client_version.d.ts.map