import { ToolingLog } from '../tooling_log';
import { OsdClientRequester } from './osd_client_requester';
export declare type UiSettingValues = Record<string, string | number | boolean>;
export declare class OsdClientUiSettings {
    private readonly log;
    private readonly requester;
    private readonly defaults?;
    constructor(log: ToolingLog, requester: OsdClientRequester, defaults?: Record<string, string | number | boolean> | undefined);
    get(setting: string): Promise<string | number | boolean>;
    /**
     * Gets defaultIndex from the config doc.
     */
    getDefaultIndex(): Promise<string | number | boolean>;
    /**
     * Unset a uiSetting
     */
    unset(setting: string): Promise<any>;
    /**
     * Replace all uiSettings with the `doc` values, `doc` is merged
     * with some defaults
     */
    replace(doc: UiSettingValues, { retries }?: {
        retries?: number;
    }): Promise<void>;
    /**
     * Add fields to the config doc (like setting timezone and defaultIndex)
     */
    update(updates: UiSettingValues): Promise<void>;
    private getAll;
}
//# sourceMappingURL=osd_client_ui_settings.d.ts.map