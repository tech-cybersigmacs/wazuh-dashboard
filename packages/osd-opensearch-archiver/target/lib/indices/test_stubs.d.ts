import { Client } from '@opensearch-project/opensearch';
import { ToolingLog } from '@osd/dev-utils';
import { Stats } from '../stats';
declare type StubStats = Stats & {
    getTestSummary: () => Record<string, number>;
};
export declare const createStubStats: () => StubStats;
export declare const createStubLogger: () => ToolingLog;
export declare const createStubIndexRecord: (index: string, aliases?: {}) => {
    type: string;
    value: {
        index: string;
        aliases: {};
    };
};
export declare const createStubDocRecord: (index: string, id: number) => {
    type: string;
    value: {
        index: string;
        id: number;
    };
};
declare type StubClient = Client;
export declare const createStubClient: (existingIndices?: string[], aliases?: Record<string, any>) => StubClient;
export {};
