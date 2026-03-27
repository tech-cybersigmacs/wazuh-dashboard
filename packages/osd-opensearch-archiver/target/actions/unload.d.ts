import { Client } from '@opensearch-project/opensearch';
import { ToolingLog, OsdClient } from '@osd/dev-utils';
export declare function unloadAction({ name, client, dataDir, log, osdClient: osdClient, }: {
    name: string;
    client: Client;
    dataDir: string;
    log: ToolingLog;
    osdClient: OsdClient;
}): Promise<Record<string, import("../lib/stats").IndexStats>>;
