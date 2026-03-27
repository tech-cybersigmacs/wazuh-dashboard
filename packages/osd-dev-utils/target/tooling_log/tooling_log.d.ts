import * as Rx from 'rxjs';
import { ToolingLogTextWriterConfig } from './tooling_log_text_writer';
import { Writer } from './writer';
import { Message } from './message';
export declare class ToolingLog {
    private identWidth;
    private writers;
    private readonly written$;
    constructor(writerConfig?: ToolingLogTextWriterConfig);
    indent(delta?: number): number;
    verbose(...args: any[]): void;
    debug(...args: any[]): void;
    info(...args: any[]): void;
    success(...args: any[]): void;
    warning(...args: any[]): void;
    error(error: Error | string): void;
    write(...args: any[]): void;
    getWriters(): Writer[];
    setWriters(writers: Writer[]): void;
    getWritten$(): Rx.Observable<Message>;
    private sendToWriters;
}
//# sourceMappingURL=tooling_log.d.ts.map