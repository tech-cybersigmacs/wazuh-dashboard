import { LogLevel, ParsedLogLevel } from './log_levels';
import { Writer } from './writer';
import { Message } from './message';
export interface ToolingLogTextWriterConfig {
    level: LogLevel;
    writeTo: {
        write(s: string): void;
    };
}
export declare class ToolingLogTextWriter implements Writer {
    readonly level: ParsedLogLevel;
    readonly writeTo: {
        write(msg: string): void;
    };
    constructor(config: ToolingLogTextWriterConfig);
    write(msg: Message): boolean;
    static write(writeTo: ToolingLogTextWriter['writeTo'], prefix: string, msg: Message): void;
}
//# sourceMappingURL=tooling_log_text_writer.d.ts.map