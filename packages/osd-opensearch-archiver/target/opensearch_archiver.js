"use strict";
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.OpenSearchArchiver = void 0;
const dev_utils_1 = require("@osd/dev-utils");
const actions_1 = require("./actions");
class OpenSearchArchiver {
    constructor({ client, dataDir, log, opensearchDashboardsUrl, }) {
        this.client = client;
        this.dataDir = dataDir;
        this.log = log;
        this.osdClient = new dev_utils_1.OsdClient({ log, url: opensearchDashboardsUrl });
    }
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
    async save(name, indices, { raw = false, query } = {}) {
        return await actions_1.saveAction({
            name,
            indices,
            raw,
            client: this.client,
            dataDir: this.dataDir,
            log: this.log,
            query,
        });
    }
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
    async load(name, { skipExisting = false, useCreate = false, } = {}) {
        return await actions_1.loadAction({
            name,
            skipExisting: !!skipExisting,
            useCreate: !!useCreate,
            client: this.client,
            dataDir: this.dataDir,
            log: this.log,
            osdClient: this.osdClient,
        });
    }
    /**
     *  Remove the indexes in opensearch that have data in an archive.
     *
     *  @param {String} name
     *  @return Promise<Stats>
     */
    async unload(name) {
        return await actions_1.unloadAction({
            name,
            client: this.client,
            dataDir: this.dataDir,
            log: this.log,
            osdClient: this.osdClient,
        });
    }
    /**
     *  Parse and reformat all of the archives. This is primarily helpful
     *  for working on the opensearchArchiver.
     *
     *  @return Promise<Stats>
     */
    async rebuildAll() {
        return await actions_1.rebuildAllAction({
            dataDir: this.dataDir,
            log: this.log,
        });
    }
    /**
     *  Extract the gzipped files in an archive, then call the handler. When it
     *  resolves re-archive the gzipped files.
     *
     *  @param {String} prefix optional prefix to limit archives that are extracted
     *  @param {() => Promise<any>} handler
     *  @return Promise<void>
     */
    async edit(prefix, handler) {
        return await actions_1.editAction({
            prefix,
            log: this.log,
            dataDir: this.dataDir,
            handler,
        });
    }
    /**
     *  Just like load, but skips any existing index
     *
     *  @param {String} name
     *  @return Promise<Stats>
     */
    async loadIfNeeded(name) {
        return await this.load(name, { skipExisting: true });
    }
    /**
     *  Delete any OpenSearchDashboards indices, and initialize the OpenSearchDashboards index as OpenSearchDashboards would do
     *  on startup.
     *
     *  @return Promise
     */
    async emptyOpenSearchDashboardsIndex() {
        await actions_1.emptyOpenSearchDashboardsIndexAction({
            client: this.client,
            log: this.log,
            osdClient: this.osdClient,
        });
    }
}
exports.OpenSearchArchiver = OpenSearchArchiver;
//# sourceMappingURL=opensearch_archiver.js.map