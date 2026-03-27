/// <reference types="jest" />
import { Logger } from '../logger';
export declare type MockedLogger = jest.Mocked<Logger> & {
    context: string[];
};
export declare const loggerMock: {
    create: (context?: string[]) => MockedLogger;
    clear: (logger: MockedLogger) => void;
    collect: (logger: MockedLogger) => {
        debug: [message: string, meta?: import("../logger").LogMeta | undefined][];
        error: [errorOrMessage: string | Error, meta?: import("../logger").LogMeta | undefined][];
        fatal: [errorOrMessage: string | Error, meta?: import("../logger").LogMeta | undefined][];
        info: [message: string, meta?: import("../logger").LogMeta | undefined][];
        log: [record: import("..").LogRecord][];
        trace: [message: string, meta?: import("../logger").LogMeta | undefined][];
        warn: [errorOrMessage: string | Error, meta?: import("../logger").LogMeta | undefined][];
    };
};
//# sourceMappingURL=logger.mock.d.ts.map