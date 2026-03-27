import { Client } from '@opensearch-project/opensearch';
import { ToolingLog } from '@osd/dev-utils';
export declare function saveAction({ name, indices, client, dataDir, log, raw, query, }: {
    name: string;
    indices: string | string[];
    client: Client;
    dataDir: string;
    log: ToolingLog;
    raw: boolean;
    query?: Record<string, any>;
}): Promise<Record<string, import("../lib/stats").IndexStats>>;
