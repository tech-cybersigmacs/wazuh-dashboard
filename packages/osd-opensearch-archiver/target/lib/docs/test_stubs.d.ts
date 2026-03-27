import { Client } from '@opensearch-project/opensearch';
import { Stats } from '../stats';
export declare const createStubStats: () => Stats;
export declare const createPersonDocRecords: (n: number) => {
    type: string;
    value: {
        index: string;
        type: string;
        id: number;
        source: {
            name: string;
            birthday: Date;
            ssn: string;
        };
    };
}[];
declare type MockClient = Client & {
    assertNoPendingResponses: () => void;
};
export declare const createStubClient: (responses?: ((name: string, params: any) => any | Promise<any>)[]) => MockClient;
export {};
