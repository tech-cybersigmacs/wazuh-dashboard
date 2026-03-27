import { ToolingLog } from '@osd/dev-utils';
import { Plugin } from './load_opensearch_dashboards_platform_plugin';
import { Config } from './config';
export interface BuildContext {
    log: ToolingLog;
    plugin: Plugin;
    config: Config;
    sourceDir: string;
    buildDir: string;
    opensearchDashboardsVersion: string;
}
export interface VersionContext {
    log: ToolingLog;
    sourceDir: string;
    pluginVersion?: string;
    compatibilityVersion?: string;
}
interface NestedObject {
    [key: string]: NestedObject | string | undefined;
}
export interface FileUpdateContext {
    log: ToolingLog;
    file: string;
    updates: NestedObject;
}
export interface ObjectUpdateContext {
    original: {
        [key: string]: any;
    };
    updates: NestedObject;
}
export {};
