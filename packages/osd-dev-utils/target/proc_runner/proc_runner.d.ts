/// <reference types="node" />
import { ToolingLog } from '../tooling_log';
import { ProcOptions } from './proc';
interface RunOptions extends ProcOptions {
    wait: true | RegExp;
    waitTimeout?: number | false;
}
/**
 *  Helper for starting and managing processes. In many ways it resembles the
 *  API from `grunt_run`, processes are named and can be started, waited for,
 *  backgrounded once they log something matching a RegExp...
 *
 *  @class ProcRunner
 */
export declare class ProcRunner {
    private log;
    private closing;
    private procs;
    private signalUnsubscribe;
    constructor(log: ToolingLog);
    /**
     *  Start a process, tracking it by `name`
     *  @param  {String}  name
     *  @param  {Object}  options
     *  @property {String} options.cmd executable to run
     *  @property {Array<String>?} options.args arguments to provide the executable
     *  @property {String?} options.cwd current working directory for the process
     *  @property {RegExp|Boolean} options.wait Should start() wait for some time? Use
     *                                          `true` will wait until the proc exits,
     *                                          a `RegExp` will wait until that log line
     *                                          is found
     *  @return {Promise<undefined>}
     */
    run(name: string, options: RunOptions): Promise<void>;
    /**
     *  Stop a named proc
     */
    stop(name: string, signal?: NodeJS.Signals): Promise<void>;
    /**
     *  Wait for all running processes to stop naturally
     *  @return {Promise<undefined>}
     */
    waitForAllToStop(): Promise<void>;
    /**
     *  Close the ProcRunner and stop all running
     *  processes with `signal`
     *
     *  @param  {String} [signal=undefined]
     *  @return {Promise}
     */
    teardown(signal?: NodeJS.Signals | 'exit'): Promise<void>;
    private getProc;
    private startProc;
}
export {};
//# sourceMappingURL=proc_runner.d.ts.map