import { ToolingLog, LogLevel } from '../tooling_log';
import { Flags, FlagOptions } from './flags';
import { ProcRunner } from '../proc_runner';
import { CleanupTask } from './cleanup';
export interface RunContext {
    log: ToolingLog;
    flags: Flags;
    procRunner: ProcRunner;
    addCleanupTask: (task: CleanupTask) => void;
}
export declare type RunFn = (context: RunContext) => Promise<void> | void;
export interface RunOptions {
    usage?: string;
    description?: string;
    log?: {
        defaultLevel?: LogLevel;
    };
    flags?: FlagOptions;
}
export declare function run(fn: RunFn, options?: RunOptions): Promise<void>;
//# sourceMappingURL=run.d.ts.map