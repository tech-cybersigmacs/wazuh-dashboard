import { Client } from '@opensearch-project/opensearch';
import { ToolingLog, OsdClient } from '@osd/dev-utils';
import { Stats } from '../stats';
/**
 * Deletes all indices that start with `.kibana`
 */
export declare function deleteOpenSearchDashboardsIndices({ client, stats, log, }: {
    client: Client;
    stats: Stats;
    log: ToolingLog;
}): Promise<string[] | undefined>;
/**
 * Given an opensearch client, and a logger, migrates the `.kibana` index. This
 * builds up an object that implements just enough of the osdMigrations interface
 * as is required by migrations.
 */
export declare function migrateOpenSearchDashboardsIndex({ client, osdClient, }: {
    client: Client;
    osdClient: OsdClient;
}): Promise<void>;
export declare function cleanOpenSearchDashboardsIndices({ client, stats, log, opensearchDashboardsPluginIds, }: {
    client: Client;
    stats: Stats;
    log: ToolingLog;
    opensearchDashboardsPluginIds: string[];
}): Promise<string[] | undefined>;
export declare function createDefaultSpace({ index, client }: {
    index: string;
    client: Client;
}): Promise<void>;
