import { OsdClientStatus } from './osd_client_status';
export declare class OsdClientPlugins {
    private readonly status;
    constructor(status: OsdClientStatus);
    /**
     * Get a list of plugin ids that are enabled on the server
     */
    getEnabledIds(): Promise<string[]>;
}
//# sourceMappingURL=osd_client_plugins.d.ts.map