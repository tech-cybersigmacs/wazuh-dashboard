import { ToolingLog } from '../tooling_log';
export declare type CleanupTask = () => void;
export declare class Cleanup {
    private readonly log;
    helpText: string;
    private readonly tasks;
    static setup(log: ToolingLog, helpText: string): Cleanup;
    constructor(log: ToolingLog, helpText: string, tasks: CleanupTask[]);
    add(task: CleanupTask): void;
    execute(topLevelError?: any): void;
    private onError;
}
//# sourceMappingURL=cleanup.d.ts.map