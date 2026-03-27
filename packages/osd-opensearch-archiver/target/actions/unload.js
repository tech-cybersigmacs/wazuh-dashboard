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
exports.unloadAction = void 0;
/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
const path_1 = require("path");
const fs_1 = require("fs");
const streams_1 = require("../lib/streams");
const lib_1 = require("../lib");
async function unloadAction({ name, client, dataDir, log, osdClient: osdClient, }) {
    const inputDir = path_1.resolve(dataDir, name);
    const stats = lib_1.createStats(name, log);
    const opensearchDashboardsPluginIds = await osdClient.plugins.getEnabledIds();
    const files = lib_1.prioritizeMappings(await lib_1.readDirectory(inputDir));
    for (const filename of files) {
        log.info('[%s] Unloading indices from %j', name, filename);
        await streams_1.createPromiseFromStreams([
            fs_1.createReadStream(path_1.resolve(inputDir, filename)),
            ...lib_1.createParseArchiveStreams({ gzip: lib_1.isGzip(filename) }),
            lib_1.createFilterRecordsStream('index'),
            lib_1.createDeleteIndexStream(client, stats, log, opensearchDashboardsPluginIds),
        ]);
    }
    return stats.toJSON();
}
exports.unloadAction = unloadAction;
//# sourceMappingURL=unload.js.map