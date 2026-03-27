import type { PublicMethodsOf } from '@osd/utility-types';
import { Type } from '@osd/config-schema';
import { Observable } from 'rxjs';
import { LoggerFactory } from '@osd/logging';
import { Config, ConfigPath, Env } from '.';
import { RawConfigurationProvider } from './raw/raw_config_service';
import { ConfigDeprecationProvider } from './deprecation';
/** @internal */
export declare type IConfigService = PublicMethodsOf<ConfigService>;
/** @internal */
export declare class ConfigService {
    private readonly rawConfigProvider;
    private readonly env;
    private readonly log;
    private readonly deprecationLog;
    private readonly config$;
    /**
     * Whenever a config if read at a path, we mark that path as 'handled'. We can
     * then list all unhandled config paths when the startup process is completed.
     */
    private readonly handledPaths;
    private readonly schemas;
    private readonly deprecations;
    constructor(rawConfigProvider: RawConfigurationProvider, env: Env, logger: LoggerFactory);
    /**
     * Set config schema for a path and performs its validation
     */
    setSchema(path: ConfigPath, schema: Type<unknown>): Promise<void>;
    /**
     * Register a {@link ConfigDeprecationProvider} to be used when validating and migrating the configuration
     */
    addDeprecationProvider(path: ConfigPath, provider: ConfigDeprecationProvider): void;
    /**
     * Validate the whole configuration and log the deprecation warnings.
     *
     * This must be done after every schemas and deprecation providers have been registered.
     */
    validate(): Promise<void>;
    /**
     * Returns the full config object observable. This is not intended for
     * "normal use", but for features that _need_ access to the full object.
     */
    getConfig$(): Observable<Config>;
    /**
     * Reads the subset of the config at the specified `path` and validates it
     * against the static `schema` on the given `ConfigClass`.
     *
     * @param path - The path to the desired subset of the config.
     */
    atPath<TSchema>(path: ConfigPath): Observable<TSchema>;
    /**
     * Same as `atPath`, but returns `undefined` if there is no config at the
     * specified path.
     *
     * {@link ConfigService.atPath}
     */
    optionalAtPath<TSchema>(path: ConfigPath): Observable<TSchema | undefined>;
    isEnabledAtPath(path: ConfigPath): Promise<boolean>;
    getUnusedPaths(): Promise<string[]>;
    getUsedPaths(): Promise<string[]>;
    private logDeprecation;
    private validateAtPath;
    private validateConfigAtPath;
    private getDistinctConfig;
    private markAsHandled;
}
//# sourceMappingURL=config_service.d.ts.map