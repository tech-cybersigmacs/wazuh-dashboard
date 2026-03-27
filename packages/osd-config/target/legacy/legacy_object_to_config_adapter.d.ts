import { ConfigPath } from '../config';
import { ObjectToConfigAdapter } from '../object_to_config_adapter';
/**
 * @internal
 * @deprecated
 */
export declare type LegacyVars = Record<string, any>;
/**
 * Represents logging config supported by the legacy platform.
 */
export interface LegacyLoggingConfig {
    silent?: boolean;
    verbose?: boolean;
    quiet?: boolean;
    dest?: string;
    json?: boolean;
    events?: Record<string, string>;
}
/**
 * Represents adapter between config provided by legacy platform and `Config`
 * supported by the current platform.
 * @internal
 */
export declare class LegacyObjectToConfigAdapter extends ObjectToConfigAdapter {
    private static transformLogging;
    private static transformServer;
    private static transformPlugins;
    get(configPath: ConfigPath): any;
}
//# sourceMappingURL=legacy_object_to_config_adapter.d.ts.map