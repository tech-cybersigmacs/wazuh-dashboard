import { UiStatsMetric } from './ui_stats';
import { UserAgentMetric } from './user_agent';
import { ApplicationUsageCurrent } from './application_usage';
export { UiStatsMetric, createUiStatsMetric, UiStatsMetricType } from './ui_stats';
export { Stats } from './stats';
export { trackUsageAgent } from './user_agent';
export { ApplicationUsage, ApplicationUsageCurrent } from './application_usage';
export declare type Metric = UiStatsMetric | UserAgentMetric | ApplicationUsageCurrent;
export declare enum METRIC_TYPE {
    COUNT = "count",
    LOADED = "loaded",
    CLICK = "click",
    USER_AGENT = "user_agent",
    APPLICATION_USAGE = "application_usage"
}
//# sourceMappingURL=index.d.ts.map