import { UiStatsMetricType } from './metrics';
import { Storage } from './storage';
import { Report } from './report';
export interface ReporterConfig {
    storage?: Storage;
    checkInterval?: number;
    debug?: boolean;
    storageKey?: string;
}
export declare type ReportHTTP = (report: Report) => Promise<void>;
export declare class Reporter {
    checkInterval: number;
    private interval?;
    private lastAppId?;
    private reportManager;
    private storageManager;
    private readonly applicationUsage;
    private debug;
    private retryCount;
    private readonly maxRetries;
    private started;
    constructor(config: ReporterConfig);
    private saveToReport;
    private flushReport;
    start: () => void;
    private log;
    reportUiStats: (appName: string, type: UiStatsMetricType, eventNames: string | string[], count?: number | undefined) => void;
    reportUserAgent: (appName: string) => void;
    reportApplicationUsage(appId?: string): void;
    sendReports: () => Promise<void>;
}
//# sourceMappingURL=reporter.d.ts.map