import 'core-js/features/string/repeat';
import { Command } from './run_with_commands';
export declare const GLOBAL_FLAGS: string;
export declare function indent(str: string, depth: number): string;
export declare function joinAndTrimLines(...strings: Array<string | undefined>): string;
export declare function getHelp({ description, usage, flagHelp, }: {
    description?: string;
    usage?: string;
    flagHelp?: string;
}): string;
export declare function getCommandLevelHelp({ usage, globalFlagHelp, command, }: {
    usage?: string;
    globalFlagHelp?: string;
    command: Command<any>;
}): string;
export declare function getHelpForAllCommands({ description, usage, globalFlagHelp, commands, }: {
    description?: string;
    usage?: string;
    globalFlagHelp?: string;
    commands: Array<Command<any>>;
}): string;
//# sourceMappingURL=help.d.ts.map