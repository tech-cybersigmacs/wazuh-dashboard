import { RunOptions } from './run';
export interface Flags {
    verbose: boolean;
    quiet: boolean;
    silent: boolean;
    debug: boolean;
    help: boolean;
    _: string[];
    unexpected: string[];
    [key: string]: undefined | boolean | string | string[];
}
export interface FlagOptions {
    allowUnexpected?: boolean;
    guessTypesForUnexpectedFlags?: boolean;
    help?: string;
    alias?: {
        [key: string]: string | string[];
    };
    boolean?: string[];
    string?: string[];
    default?: {
        [key: string]: any;
    };
}
export declare function mergeFlagOptions(global?: FlagOptions, local?: FlagOptions): FlagOptions;
export declare function getFlags(argv: string[], flagOptions?: RunOptions['flags']): Flags;
//# sourceMappingURL=flags.d.ts.map