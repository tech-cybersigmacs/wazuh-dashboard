/// <reference types="node" />
import { Client } from '@opensearch-project/opensearch';
import { Writable } from 'stream';
import { Stats } from '../stats';
import { Progress } from '../progress';
export declare function createIndexDocRecordsStream(client: Client, stats: Stats, progress: Progress, useCreate?: boolean): Writable;
