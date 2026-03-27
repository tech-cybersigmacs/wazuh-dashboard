import { TypeOf } from '@osd/config-schema';
/**
 * Get the path of opensearch_dashboards.yml
 * @internal
 */
export declare const getConfigPath: () => string;
/**
 * Get the directory containing configuration files
 * @internal
 */
export declare const getConfigDirectory: () => string;
/**
 * Get the directory containing runtime data
 * @internal
 */
export declare const getDataPath: () => string;
export declare type PathConfigType = TypeOf<typeof config.schema>;
export declare const config: {
    path: string;
    schema: import("@osd/config-schema").ObjectType<{
        data: import("@osd/config-schema").Type<string>;
    }>;
};
//# sourceMappingURL=index.d.ts.map