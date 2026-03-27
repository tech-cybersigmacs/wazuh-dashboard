import { OsdClientRequester } from './osd_client_requester';
interface Status {
    state: 'green' | 'red' | 'yellow';
    title?: string;
    id?: string;
    icon: string;
    message: string;
    uiColor: string;
    since: string;
}
interface ApiResponseStatus {
    name: string;
    uuid: string;
    version: {
        number: string;
        build_hash: string;
        build_number: number;
        build_snapshot: boolean;
    };
    status: {
        overall: Status;
        statuses: Status[];
    };
    metrics: unknown;
}
export declare class OsdClientStatus {
    private readonly requester;
    constructor(requester: OsdClientRequester);
    /**
     * Get the full server status
     */
    get(): Promise<ApiResponseStatus>;
    /**
     * Get the overall/merged state
     */
    getOverallState(): Promise<"red" | "green" | "yellow">;
}
export {};
//# sourceMappingURL=osd_client_status.d.ts.map