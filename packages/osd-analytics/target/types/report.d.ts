import { Metric, Stats, UiStatsMetricType, METRIC_TYPE } from './metrics';
declare const REPORT_VERSION = 1;
export interface Report {
    reportVersion: typeof REPORT_VERSION;
    uiStatsMetrics?: Record<string, {
        key: string;
        appName: string;
        eventName: string;
        type: UiStatsMetricType;
        stats: Stats;
    }>;
    userAgent?: Record<string, {
        userAgent: string;
        key: string;
        type: METRIC_TYPE.USER_AGENT;
        appName: string;
    }>;
    application_usage?: Record<string, {
        minutesOnScreen: number;
        numberOfClicks: number;
    }>;
}
export declare class ReportManager {
    static REPORT_VERSION: number;
    report: Report;
    constructor(report?: Report);
    static createReport(): Report;
    clearReport(): void;
    isReportEmpty(): boolean;
    private incrementStats;
    assignReports(newMetrics: Metric | Metric[]): {
        report: Report;
    };
    static createMetricKey(metric: Metric): string;
    private assignReport;
}
export {};
//# sourceMappingURL=report.d.ts.map