export declare class BasePath {
    private readonly basePath;
    readonly serverBasePath: string;
    constructor(basePath?: string, serverBasePath?: string);
    get: () => string;
    prepend: (path: string) => string;
    remove: (path: string) => string;
}
//# sourceMappingURL=base_path.d.ts.map