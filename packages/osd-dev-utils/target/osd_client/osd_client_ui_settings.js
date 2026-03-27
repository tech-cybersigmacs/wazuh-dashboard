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
exports.OsdClientUiSettings = void 0;
const osd_client_requester_1 = require("./osd_client_requester");
class OsdClientUiSettings {
    constructor(log, requester, defaults) {
        this.log = log;
        this.requester = requester;
        this.defaults = defaults;
    }
    async get(setting) {
        var _a;
        const all = await this.getAll();
        const value = (_a = all[setting]) === null || _a === void 0 ? void 0 : _a.userValue;
        this.log.verbose('uiSettings.value: %j', value);
        return value;
    }
    /**
     * Gets defaultIndex from the config doc.
     */
    async getDefaultIndex() {
        return await this.get('defaultIndex');
    }
    /**
     * Unset a uiSetting
     */
    async unset(setting) {
        const { data } = await this.requester.request({
            path: osd_client_requester_1.uriencode `/api/opensearch-dashboards/settings/${setting}`,
            method: 'DELETE',
        });
        return data;
    }
    /**
     * Replace all uiSettings with the `doc` values, `doc` is merged
     * with some defaults
     */
    async replace(doc, { retries = 5 } = {}) {
        this.log.debug('replacing opensearch-dashboards config doc: %j', doc);
        const changes = {
            ...this.defaults,
            ...doc,
        };
        for (const [name, { isOverridden }] of Object.entries(await this.getAll())) {
            if (!isOverridden && !changes.hasOwnProperty(name)) {
                changes[name] = null;
            }
        }
        await this.requester.request({
            method: 'POST',
            path: '/api/opensearch-dashboards/settings',
            body: { changes },
            retries,
        });
    }
    /**
     * Add fields to the config doc (like setting timezone and defaultIndex)
     */
    async update(updates) {
        this.log.debug('applying update to opensearch-dashboards config: %j', updates);
        await this.requester.request({
            path: '/api/opensearch-dashboards/settings',
            method: 'POST',
            body: {
                changes: updates,
            },
            retries: 3,
        });
    }
    async getAll() {
        const { data } = await this.requester.request({
            path: '/api/opensearch-dashboards/settings',
            method: 'GET',
        });
        return data.settings;
    }
}
exports.OsdClientUiSettings = OsdClientUiSettings;
