import { ToolingLog } from '../tooling_log';
interface Config {
    apiUrl: string;
    apiToken: string;
    buildId: string;
}
export declare type CiStatsMetrics = Array<{
    group: string;
    id: string;
    value: number;
    limit?: number;
    limitConfigPath?: string;
}>;
export declare class CiStatsReporter {
    private config;
    private log;
    static fromEnv(log: ToolingLog): CiStatsReporter;
    constructor(config: Config | undefined, log: ToolingLog);
    isEnabled(): boolean;
    metrics(metrics: CiStatsMetrics): Promise<void>;
}
export {};
//# sourceMappingURL=ci_stats_reporter.d.ts.map