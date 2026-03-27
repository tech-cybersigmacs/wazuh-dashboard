import { ToolingLog } from '@osd/dev-utils';
export declare function editAction({ prefix, dataDir, log, handler, }: {
    prefix: string;
    dataDir: string;
    log: ToolingLog;
    handler: () => Promise<any>;
}): Promise<void>;
