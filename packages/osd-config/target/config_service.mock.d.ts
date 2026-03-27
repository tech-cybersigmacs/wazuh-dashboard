/// <reference types="jest" />
export declare const configServiceMock: {
    create: ({ atPath, getConfig$, }?: {
        atPath?: Record<string, any> | undefined;
        getConfig$?: Record<string, any> | undefined;
    }) => jest.Mocked<Pick<import("./config_service").ConfigService, "getConfig$" | "validate" | "setSchema" | "addDeprecationProvider" | "atPath" | "optionalAtPath" | "isEnabledAtPath" | "getUnusedPaths" | "getUsedPaths">>;
};
//# sourceMappingURL=config_service.mock.d.ts.map