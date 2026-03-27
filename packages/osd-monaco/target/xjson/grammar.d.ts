export declare enum AnnoTypes {
    error = "error",
    warning = "warning"
}
export declare type Parser = ReturnType<typeof createParser>;
export interface Annotation {
    name?: string;
    type: AnnoTypes;
    text: string;
    at: number;
}
export interface ParseResult {
    annotations: Annotation[];
}
export declare const createParser: () => (source: string) => {
    annotations: any[];
};
