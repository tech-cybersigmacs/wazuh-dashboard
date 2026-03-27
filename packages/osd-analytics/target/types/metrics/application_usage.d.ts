import { Moment } from 'moment-timezone';
import { METRIC_TYPE } from './';
export interface ApplicationUsageCurrent {
    type: METRIC_TYPE.APPLICATION_USAGE;
    appId: string;
    startTime: Moment;
    numberOfClicks: number;
}
export declare class ApplicationUsage {
    private currentUsage?;
    start(): void;
    appChanged(appId?: string): ApplicationUsageCurrent | undefined;
}
//# sourceMappingURL=application_usage.d.ts.map