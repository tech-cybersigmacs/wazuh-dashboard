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
exports.OsdClientVersion = void 0;
class OsdClientVersion {
    constructor(status) {
        this.status = status;
    }
    async get() {
        if (this.versionCache !== undefined) {
            return this.versionCache;
        }
        const status = await this.status.get();
        this.versionCache = status.version.number + (status.version.build_snapshot ? '-SNAPSHOT' : '');
        return this.versionCache;
    }
}
exports.OsdClientVersion = OsdClientVersion;
