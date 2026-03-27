/// <reference types="node" />
import * as Rx from 'rxjs';
import { ToolingLog } from '../tooling_log';
export interface ProcOptions {
    cmd: string;
    args: string[];
    cwd: string;
    env?: Record<string, string | undefined>;
    stdin?: string;
}
export declare type Proc = ReturnType<typeof startProc>;
export declare function startProc(name: string, options: ProcOptions, log: ToolingLog): {
    name: string;
    lines$: Rx.Observable<string>;
    outcome$: Rx.Observable<number | null>;
    outcomePromise: Promise<number | null>;
    stop: (signal: NodeJS.Signals) => Promise<void>;
};
//# sourceMappingURL=proc.d.ts.map