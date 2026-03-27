import { METRIC_TYPE } from './';
export declare type UiStatsMetricType = METRIC_TYPE.CLICK | METRIC_TYPE.LOADED | METRIC_TYPE.COUNT;
export interface UiStatsMetricConfig {
    type: UiStatsMetricType;
    appName: string;
    eventName: string;
    count?: number;
}
export interface UiStatsMetric {
    type: UiStatsMetricType;
    appName: string;
    eventName: string;
    count: number;
}
export declare function createUiStatsMetric({ type, appName, eventName, count, }: UiStatsMetricConfig): UiStatsMetric;
//# sourceMappingURL=ui_stats.d.ts.map