/// <reference types="node" />
import { ToolingLog } from '../tooling_log';
import { ReqOptions } from './osd_client_requester';
import { OsdClientStatus } from './osd_client_status';
import { OsdClientPlugins } from './osd_client_plugins';
import { OsdClientVersion } from './osd_client_version';
import { OsdClientSavedObjects } from './osd_client_saved_objects';
import { OsdClientUiSettings, UiSettingValues } from './osd_client_ui_settings';
export interface OsdClientOptions {
    url: string;
    certificateAuthorities?: Buffer[];
    log: ToolingLog;
    uiSettingDefaults?: UiSettingValues;
}
export declare class OsdClient {
    readonly status: OsdClientStatus;
    readonly plugins: OsdClientPlugins;
    readonly version: OsdClientVersion;
    readonly savedObjects: OsdClientSavedObjects;
    readonly uiSettings: OsdClientUiSettings;
    private readonly requester;
    private readonly log;
    private readonly uiSettingDefaults?;
    /**
     * Basic OpenSearch Dashboards server client that implements common behaviors for talking
     * to the OpenSearch Dashboards server from dev tooling.
     */
    constructor(options: OsdClientOptions);
    /**
     * Make a direct request to the OpenSearch Dashboards server
     */
    request<T>(options: ReqOptions): Promise<import("axios").AxiosResponse<T, any>>;
    resolveUrl(relativeUrl: string): string;
}
//# sourceMappingURL=osd_client.d.ts.map