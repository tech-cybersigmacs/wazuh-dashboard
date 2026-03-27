import { ToolingLog } from '../tooling_log';
import { OsdClientRequester } from './osd_client_requester';
declare type MigrationVersion = Record<string, string>;
interface Reference {
    id: string;
    name: string;
    type: string;
}
interface SavedObjectResponse<Attributes extends Record<string, any>> {
    attributes: Attributes;
    id: string;
    migrationVersion?: MigrationVersion;
    references: Reference[];
    type: string;
    updated_at?: string;
    version?: string;
}
interface GetOptions {
    type: string;
    id: string;
}
interface IndexOptions<Attributes> {
    type: string;
    attributes: Attributes;
    id?: string;
    overwrite?: boolean;
    migrationVersion?: MigrationVersion;
    references?: Reference[];
}
interface UpdateOptions<Attributes> extends IndexOptions<Attributes> {
    id: string;
}
interface MigrateResponse {
    success: boolean;
    result: Array<{
        status: string;
    }>;
}
export declare class OsdClientSavedObjects {
    private readonly log;
    private readonly requester;
    constructor(log: ToolingLog, requester: OsdClientRequester);
    /**
     * Run the saved objects migration
     */
    migrate(): Promise<MigrateResponse>;
    /**
     * Get an object
     */
    get<Attributes extends Record<string, any>>(options: GetOptions): Promise<SavedObjectResponse<Attributes>>;
    /**
     * Create a saved object
     */
    create<Attributes extends Record<string, any>>(options: IndexOptions<Attributes>): Promise<SavedObjectResponse<Attributes>>;
    /**
     * Update a saved object
     */
    update<Attributes extends Record<string, any>>(options: UpdateOptions<Attributes>): Promise<SavedObjectResponse<Attributes>>;
    /**
     * Delete an object
     */
    delete(options: GetOptions): Promise<unknown>;
}
export {};
//# sourceMappingURL=osd_client_saved_objects.d.ts.map