import { SavedObjectsClientContract } from '../saved_objects/types';
import { Logger } from '../logging';
import { IUiSettingsClient, UiSettingsParams } from './types';
export interface UiSettingsServiceOptions {
    type: string;
    id: string;
    buildNum: number;
    savedObjectsClient: SavedObjectsClientContract;
    overrides?: Record<string, any>;
    defaults?: Record<string, UiSettingsParams>;
    log: Logger;
}
interface UserProvidedValue<T = unknown> {
    userValue?: T;
    isOverridden?: boolean;
}
declare type UserProvided<T = unknown> = Record<string, UserProvidedValue<T>>;
export declare class UiSettingsClient implements IUiSettingsClient {
    private readonly type;
    private readonly id;
    private readonly buildNum;
    private readonly savedObjectsClient;
    private readonly overrides;
    private readonly defaults;
    private readonly log;
    constructor(options: UiSettingsServiceOptions);
    getRegistered(): Record<string, Pick<UiSettingsParams<unknown>, "description" | "options" | "type" | "value" | "name" | "category" | "optionLabels" | "requiresPageReload" | "readonly" | "deprecation" | "validation">>;
    getOverrideOrDefault(key: string): unknown;
    get<T = any>(key: string): Promise<T>;
    getAll<T = any>(): Promise<Record<string, T>>;
    getUserProvided<T = unknown>(): Promise<UserProvided<T>>;
    setMany(changes: Record<string, any>): Promise<void>;
    set(key: string, value: any): Promise<void>;
    remove(key: string): Promise<void>;
    removeMany(keys: string[]): Promise<void>;
    isOverridden(key: string): boolean;
    private assertUpdateAllowed;
    private getRaw;
    private validateKey;
    private onWriteHook;
    private onReadHook;
    private write;
    private read;
    private isIgnorableError;
    private translateChanges;
}
export {};
//# sourceMappingURL=ui_settings_client.d.ts.map