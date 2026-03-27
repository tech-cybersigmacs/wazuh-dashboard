/// <reference types="node" />
import { Transform } from 'stream';
import { Client } from '@opensearch-project/opensearch';
import { Stats } from '../stats';
export declare function createGenerateIndexRecordsStream(client: Client, stats: Stats): Transform;
