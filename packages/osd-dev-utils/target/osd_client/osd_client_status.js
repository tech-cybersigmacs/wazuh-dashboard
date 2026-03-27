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
exports.OsdClientStatus = void 0;
class OsdClientStatus {
    constructor(requester) {
        this.requester = requester;
    }
    /**
     * Get the full server status
     */
    async get() {
        const { data } = await this.requester.request({
            method: 'GET',
            path: 'api/status',
        });
        return data;
    }
    /**
     * Get the overall/merged state
     */
    async getOverallState() {
        const status = await this.get();
        return status.status.overall.state;
    }
}
exports.OsdClientStatus = OsdClientStatus;
