import { ToolingLog } from '@osd/dev-utils';
import { Plugin } from './load_opensearch_dashboards_platform_plugin';
export interface Config {
    skipInstallDependencies: boolean;
    serverSourcePatterns?: string[];
}
export declare function loadConfig(log: ToolingLog, plugin: Plugin): Promise<Config>;
