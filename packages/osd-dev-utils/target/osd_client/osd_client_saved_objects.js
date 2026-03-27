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
exports.OsdClientSavedObjects = void 0;
const osd_client_requester_1 = require("./osd_client_requester");
class OsdClientSavedObjects {
    constructor(log, requester) {
        this.log = log;
        this.requester = requester;
    }
    /**
     * Run the saved objects migration
     */
    async migrate() {
        this.log.debug('Migrating saved objects');
        const { data } = await this.requester.request({
            description: 'migrate saved objects',
            path: osd_client_requester_1.uriencode `/internal/saved_objects/_migrate`,
            method: 'POST',
            body: {},
        });
        return data;
    }
    /**
     * Get an object
     */
    async get(options) {
        this.log.debug('Gettings saved object: %j', options);
        const { data } = await this.requester.request({
            description: 'get saved object',
            path: osd_client_requester_1.uriencode `/api/saved_objects/${options.type}/${options.id}`,
            method: 'GET',
        });
        return data;
    }
    /**
     * Create a saved object
     */
    async create(options) {
        this.log.debug('Creating saved object: %j', options);
        const { data } = await this.requester.request({
            description: 'update saved object',
            path: options.id
                ? osd_client_requester_1.uriencode `/api/saved_objects/${options.type}/${options.id}`
                : osd_client_requester_1.uriencode `/api/saved_objects/${options.type}`,
            query: {
                overwrite: options.overwrite,
            },
            method: 'POST',
            body: {
                attributes: options.attributes,
                migrationVersion: options.migrationVersion,
                references: options.references,
            },
        });
        return data;
    }
    /**
     * Update a saved object
     */
    async update(options) {
        this.log.debug('Updating saved object: %j', options);
        const { data } = await this.requester.request({
            description: 'update saved object',
            path: osd_client_requester_1.uriencode `/api/saved_objects/${options.type}/${options.id}`,
            query: {
                overwrite: options.overwrite,
            },
            method: 'PUT',
            body: {
                attributes: options.attributes,
                migrationVersion: options.migrationVersion,
                references: options.references,
            },
        });
        return data;
    }
    /**
     * Delete an object
     */
    async delete(options) {
        this.log.debug('Deleting saved object %s/%s', options);
        const { data } = await this.requester.request({
            description: 'delete saved object',
            path: osd_client_requester_1.uriencode `/api/saved_objects/${options.type}/${options.id}`,
            method: 'DELETE',
        });
        return data;
    }
}
exports.OsdClientSavedObjects = OsdClientSavedObjects;
