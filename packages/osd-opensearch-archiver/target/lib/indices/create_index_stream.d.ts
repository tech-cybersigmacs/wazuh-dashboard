/// <reference types="node" />
import { Transform } from 'stream';
import { Client } from '@opensearch-project/opensearch';
import { ToolingLog } from '@osd/dev-utils';
import { Stats } from '../stats';
export declare function createCreateIndexStream({ client, stats, skipExisting, log, }: {
    client: Client;
    stats: Stats;
    skipExisting?: boolean;
    log: ToolingLog;
}): Transform;
