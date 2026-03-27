import { Client } from '@opensearch-project/opensearch';
import { ToolingLog, OsdClient } from '@osd/dev-utils';
export declare function emptyOpenSearchDashboardsIndexAction({ client, log, osdClient, }: {
    client: Client;
    log: ToolingLog;
    osdClient: OsdClient;
}): Promise<{
    skippedIndex(index: string): void;
    waitingForInProgressSnapshot(index: string): void;
    deletedIndex(index: string): void;
    createdIndex(index: string, metadata?: Record<string, any>): void;
    archivedIndex(index: string, metadata?: Record<string, any>): void;
    indexedDoc(index: string): void;
    archivedDoc(index: string): void;
    toJSON(): Record<string, import("../lib/stats").IndexStats>;
    forEachIndex(fn: (index: string, stats: import("../lib/stats").IndexStats) => void): void;
}>;
