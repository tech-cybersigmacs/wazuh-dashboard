import { ProcRunner } from './proc_runner';
import { ToolingLog } from '../tooling_log';
/**
 *  Create a ProcRunner and pass it to an async function. When
 *  the async function finishes the ProcRunner is torn-down
 *  automatically
 *
 *  @param  {ToolingLog} log
 *  @param  {async Function} fn
 *  @return {Promise<undefined>}
 */
export declare function withProcRunner(log: ToolingLog, fn: (procs: ProcRunner) => Promise<void>): Promise<void>;
//# sourceMappingURL=with_proc_runner.d.ts.map