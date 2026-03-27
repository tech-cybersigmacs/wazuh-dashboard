import { Client } from '@opensearch-project/opensearch';
import { ToolingLog } from '@osd/dev-utils';
import { Stats } from '../stats';
export declare function deleteIndex(options: {
    client: Client;
    stats: Stats;
    index: string;
    log: ToolingLog;
    retryIfSnapshottingCount?: number;
}): Promise<void>;
/**
 * Determine if an error is complaining about a delete while
 * a snapshot is in progress
 * @param  {Error} error
 * @return {Boolean}
 */
export declare function isDeleteWhileSnapshotInProgressError(error: object): any;
/**
 * Wait for the any snapshot in any repository that is
 * snapshotting this index to complete.
 */
export declare function waitForSnapshotCompletion(client: Client, index: string, log: ToolingLog): Promise<void>;
