import { ToolingLog, OsdClient } from '@osd/dev-utils';
import { Client } from '@opensearch-project/opensearch';
export declare function loadAction({ name, skipExisting, useCreate, client, dataDir, log, osdClient, }: {
    name: string;
    skipExisting: boolean;
    useCreate: boolean;
    client: Client;
    dataDir: string;
    log: ToolingLog;
    osdClient: OsdClient;
}): Promise<Record<string, import("../lib/stats").IndexStats>>;
