export interface Answers {
    name: string;
    internal: boolean;
    internalLocation: string;
    ui: boolean;
    server: boolean;
}
export declare const INTERNAL_PLUGIN_LOCATIONS: Array<{
    name: string;
    value: string;
}>;
export declare const QUESTIONS: readonly [{
    readonly name: "name";
    readonly message: "Plugin name (use camelCase)";
    readonly default: undefined;
    readonly validate: (name: string) => true | "name is required";
}, {
    readonly name: "internal";
    readonly type: "confirm";
    readonly message: "Will this plugin be part of the OpenSearch Dashboards repository?";
    readonly default: false;
}, {
    readonly name: "internalLocation";
    readonly type: "list";
    readonly message: "What type of internal plugin would you like to create";
    readonly choices: {
        name: string;
        value: string;
    }[];
    readonly default: string;
    readonly when: ({ internal }: Answers) => boolean;
}, {
    readonly name: "ui";
    readonly type: "confirm";
    readonly message: "Should an UI plugin be generated?";
    readonly default: true;
}, {
    readonly name: "server";
    readonly type: "confirm";
    readonly message: "Should a server plugin be generated?";
    readonly default: true;
}];
export declare function askQuestions(overrides: Partial<Answers>): Promise<Answers>;
export declare function getDefaultAnswers(overrides: Partial<Answers>): Answers;
//# sourceMappingURL=ask_questions.d.ts.map