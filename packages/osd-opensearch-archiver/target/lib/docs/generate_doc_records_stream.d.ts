/// <reference types="node" />
import { Transform } from 'stream';
import { Client } from '@opensearch-project/opensearch';
import { Stats } from '../stats';
import { Progress } from '../progress';
export declare function createGenerateDocRecordsStream({ client, stats, progress, query, }: {
    client: Client;
    stats: Stats;
    progress: Progress;
    query?: Record<string, any>;
}): Transform;
