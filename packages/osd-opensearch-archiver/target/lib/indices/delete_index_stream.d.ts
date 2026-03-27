/// <reference types="node" />
import { Transform } from 'stream';
import { Client } from '@opensearch-project/opensearch';
import { ToolingLog } from '@osd/dev-utils';
import { Stats } from '../stats';
export declare function createDeleteIndexStream(client: Client, stats: Stats, log: ToolingLog, opensearchDashboardsPluginIds: string[]): Transform;
