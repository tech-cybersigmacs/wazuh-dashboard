import { PackageInfo, EnvironmentMode } from './types';
/** @internal */
export interface EnvOptions {
    configs: string[];
    cliArgs: CliArgs;
    /** @deprecated use isDevClusterManager */
    isDevClusterMaster: boolean;
    isDevClusterManager: boolean;
}
/** @internal */
export interface CliArgs {
    dev: boolean;
    envName?: string;
    quiet: boolean;
    silent: boolean;
    watch: boolean;
    repl: boolean;
    basePath: boolean;
    /** @deprecated use disableOptimizer to know if the @osd/optimizer is disabled in development */
    optimize?: boolean;
    runExamples: boolean;
    disableOptimizer: boolean;
    cache: boolean;
    dist: boolean;
}
/** @internal */
export interface RawPackageInfo {
    branch: string;
    version: string;
    build: {
        distributable?: boolean;
        number: number;
        sha: string;
    };
}
export declare class Env {
    readonly homeDir: string;
    /**
     * @internal
     */
    static createDefault(repoRoot: string, options: EnvOptions, pkg?: RawPackageInfo): Env;
    /** @internal */
    readonly configDir: string;
    /** @internal */
    readonly binDir: string;
    /** @internal */
    readonly logDir: string;
    /** @internal */
    readonly pluginSearchPaths: readonly string[];
    /**
     * Information about OpenSearch Dashboards package (version, build number etc.).
     */
    readonly packageInfo: Readonly<PackageInfo>;
    /**
     * Mode OpenSearch Dashboards  currently run in (development or production).
     */
    readonly mode: Readonly<EnvironmentMode>;
    /**
     * Arguments provided through command line.
     * @internal
     */
    readonly cliArgs: Readonly<CliArgs>;
    /**
     * Paths to the configuration files.
     * @internal
     */
    readonly configs: readonly string[];
    /**
     * Indicates that this OpenSearch Dashboards  instance is run as development Node Cluster manager.
     * @internal
     */
    readonly isDevClusterManager: boolean;
    /**
     * @internal
     */
    constructor(homeDir: string, pkg: RawPackageInfo, options: EnvOptions);
}
//# sourceMappingURL=env.d.ts.map