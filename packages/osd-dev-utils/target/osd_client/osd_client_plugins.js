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
exports.OsdClientPlugins = void 0;
const PLUGIN_STATUS_ID = /^plugin:(.+?)@/;
class OsdClientPlugins {
    constructor(status) {
        this.status = status;
    }
    /**
     * Get a list of plugin ids that are enabled on the server
     */
    async getEnabledIds() {
        const pluginIds = [];
        const apiResp = await this.status.get();
        for (const status of apiResp.status.statuses) {
            if (status.id) {
                const match = status.id.match(PLUGIN_STATUS_ID);
                if (match) {
                    pluginIds.push(match[1]);
                }
            }
        }
        return pluginIds;
    }
}
exports.OsdClientPlugins = OsdClientPlugins;
