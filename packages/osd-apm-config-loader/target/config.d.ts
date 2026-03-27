import { ApmAgentConfig } from './types';
export declare class ApmConfiguration {
    private readonly rootDir;
    private readonly rawOpenSearchDashboardsConfig;
    private readonly isDistributable;
    private baseConfig?;
    private opensearchDashboardsVersion;
    private pkgBuild;
    constructor(rootDir: string, rawOpenSearchDashboardsConfig: Record<string, any>, isDistributable: boolean);
    getConfig(serviceName: string): ApmAgentConfig;
    private getBaseConfig;
    private getConfigFromOpenSearchDashboardsConfig;
    private getOpenSearchDashboardsUuid;
    private getDevConfig;
    /** Config keys that cannot be overridden in production builds */
    private getDistConfig;
    private getGitRev;
}
//# sourceMappingURL=config.d.ts.map