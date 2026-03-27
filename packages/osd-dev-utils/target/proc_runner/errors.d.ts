declare const $isCliError: unique symbol;
interface CliError extends Error {
    [$isCliError]: boolean;
}
export declare function createCliError(message: string): CliError;
export declare function isCliError(error: any): error is CliError;
export {};
//# sourceMappingURL=errors.d.ts.map