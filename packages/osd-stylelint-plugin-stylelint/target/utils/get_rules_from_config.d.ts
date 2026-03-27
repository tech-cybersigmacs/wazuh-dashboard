/**
 * configuration based on files.
 */
export declare type FileBasedConfig = Record<string, {
    approved?: string[];
    explanation?: string;
}>;
/**
 * configuration based on files.
 */
export declare type ValueBasedConfig = Record<string, Record<string, Array<{
    approved?: string;
    rejected?: string[];
}>>>;
/**
 * Retrieves rules from a configuration file.
 * @param configPath - The path to the configuration file.
 * @returns Parsed rules from the configuration file.
 */
export declare const getRulesFromConfig: (configPath: string) => any;
/**
 * Retrieves a rule from a file-based configuration.
 * @param rules - The file-based configuration rules.
 * @param value - The value to match against the configuration rules.
 * @returns The rule corresponding to the matched value, or undefined if no match is found.
 */
export declare const getRuleFromConfig: (rules: FileBasedConfig, value: string) => {
    approved?: string[] | undefined;
    explanation?: string | undefined;
} | undefined;
//# sourceMappingURL=get_rules_from_config.d.ts.map