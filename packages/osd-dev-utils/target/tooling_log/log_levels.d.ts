export declare type LogLevel = 'silent' | 'error' | 'warning' | 'info' | 'debug' | 'verbose';
export declare function pickLevelFromFlags(flags: Record<string, string | boolean | string[] | undefined>, options?: {
    default?: LogLevel;
}): LogLevel;
export declare type ParsedLogLevel = ReturnType<typeof parseLogLevel>;
export declare function parseLogLevel(name: LogLevel): {
    name: LogLevel;
    flags: {
        error: boolean;
        warning: boolean;
        silent: boolean;
        info: boolean;
        debug: boolean;
        verbose: boolean;
    };
};
//# sourceMappingURL=log_levels.d.ts.map