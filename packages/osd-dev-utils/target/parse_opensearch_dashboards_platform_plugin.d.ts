export interface OpenSearchDashboardsPlatformPlugin {
    readonly directory: string;
    readonly manifestPath: string;
    readonly manifest: {
        id: string;
        ui: boolean;
        server: boolean;
        [key: string]: unknown;
    };
}
export declare function parseOpenSearchDashboardsPlatformPlugin(manifestPath: string): OpenSearchDashboardsPlatformPlugin;
//# sourceMappingURL=parse_opensearch_dashboards_platform_plugin.d.ts.map