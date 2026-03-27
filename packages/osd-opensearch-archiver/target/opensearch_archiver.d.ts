import { Client } from '@opensearch-project/opensearch';
import { ToolingLog } from '@osd/dev-utils';
export declare class OpenSearchArchiver {
    private readonly client;
    private readonly dataDir;
    private readonly log;
    private readonly osdClient;
    constructor({ client, dataDir, log, opensearchDashboardsUrl, }: {
        client: Client;
        dataDir: string;
        log: ToolingLog;
        opensearchDashboardsUrl: string;
    });
    /**
     *  Extract data and mappings from an opensearch index and store
     *  it in the dataDir so it can be used later to recreate the index.
     *
     *  @param {String} name - the name of this archive, used to determine filename
     *  @param {String|Array<String>} indices - the indices to archive
     *  @param {Object} options
     *  @property {Boolean} options.raw - should the archive be raw (unzipped) or not
     *  @return Promise<Stats>
     */
    save(name: string, indices: string | string[], { raw, query }?: {
        raw?: boolean;
        query?: Record<string, any>;
    }): Promise<Record<string, import("./lib/stats").IndexStats>>;
    /**
     *  Load an index from an archive
     *
     *  @param {String} name - the name of the archive to load
     *  @param {Object} options
     *  @property {Boolean} options.skipExisting - should existing indices
     *                                           be ignored or overwritten
     *  @property {Boolean} options.useCreate - use a create operation instead of index for documents
     *  @return Promise<Stats>
     */
    load(name: string, { skipExisting, useCreate, }?: {
        skipExisting?: boolean;
        useCreate?: boolean;
    }): Promise<Record<string, import("./lib/stats").IndexStats>>;
    /**
     *  Remove the indexes in opensearch that have data in an archive.
     *
     *  @param {String} name
     *  @return Promise<Stats>
     */
    unload(name: string): Promise<Record<string, import("./lib/stats").IndexStats>>;
    /**
     *  Parse and reformat all of the archives. This is primarily helpful
     *  for working on the opensearchArchiver.
     *
     *  @return Promise<Stats>
     */
    rebuildAll(): Promise<void>;
    /**
     *  Extract the gzipped files in an archive, then call the handler. When it
     *  resolves re-archive the gzipped files.
     *
     *  @param {String} prefix optional prefix to limit archives that are extracted
     *  @param {() => Promise<any>} handler
     *  @return Promise<void>
     */
    edit(prefix: string, handler: () => Promise<void>): Promise<void>;
    /**
     *  Just like load, but skips any existing index
     *
     *  @param {String} name
     *  @return Promise<Stats>
     */
    loadIfNeeded(name: string): Promise<Record<string, import("./lib/stats").IndexStats>>;
    /**
     *  Delete any OpenSearchDashboards indices, and initialize the OpenSearchDashboards index as OpenSearchDashboards would do
     *  on startup.
     *
     *  @return Promise
     */
    emptyOpenSearchDashboardsIndex(): Promise<void>;
}
