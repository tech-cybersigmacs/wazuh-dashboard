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
exports.createCreateIndexStream = void 0;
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
const stream_1 = require("stream");
const util_1 = require("util");
const opensearch_dashboards_index_1 = require("./opensearch_dashboards_index");
const delete_index_1 = require("./delete_index");
function createCreateIndexStream({ client, stats, skipExisting = false, log, }) {
    const skipDocsFromIndices = new Set();
    // If we're trying to import OpenSearch Dashboards index docs, we need to ensure that
    // previous indices are removed so we're starting w/ a clean slate for
    // migrations. This only needs to be done once per archive load operation.
    let opensearchDashboardsIndexAlreadyDeleted = false;
    async function handleDoc(stream, record) {
        if (skipDocsFromIndices.has(record.value.index)) {
            return;
        }
        stream.push(record);
    }
    async function handleIndex(record) {
        const { index, settings, mappings, aliases } = record.value;
        const isOpenSearchDashboards = index.startsWith('.kibana');
        async function attemptToCreate(attemptNumber = 1) {
            var _a, _b, _c, _d, _e;
            try {
                if (isOpenSearchDashboards && !opensearchDashboardsIndexAlreadyDeleted) {
                    await opensearch_dashboards_index_1.deleteOpenSearchDashboardsIndices({ client, stats, log });
                    opensearchDashboardsIndexAlreadyDeleted = true;
                }
                await client.indices.create({
                    method: 'PUT',
                    index,
                    body: {
                        settings,
                        mappings,
                        aliases,
                    },
                });
                stats.createdIndex(index, { settings });
            }
            catch (err) {
                if (((_c = (_b = (_a = err === null || err === void 0 ? void 0 : err.body) === null || _a === void 0 ? void 0 : _a.error) === null || _b === void 0 ? void 0 : _b.reason) === null || _c === void 0 ? void 0 : _c.includes('index exists with the same name as the alias')) &&
                    attemptNumber < 3) {
                    opensearchDashboardsIndexAlreadyDeleted = false;
                    const aliasStr = util_1.inspect(aliases);
                    log.info(`failed to create aliases [${aliasStr}] because OpenSearch indicated an index/alias already exists, trying again`);
                    await attemptToCreate(attemptNumber + 1);
                    return;
                }
                if (((_e = (_d = err === null || err === void 0 ? void 0 : err.body) === null || _d === void 0 ? void 0 : _d.error) === null || _e === void 0 ? void 0 : _e.type) !== 'resource_already_exists_exception' || attemptNumber >= 3) {
                    throw err;
                }
                if (skipExisting) {
                    skipDocsFromIndices.add(index);
                    stats.skippedIndex(index);
                    return;
                }
                await delete_index_1.deleteIndex({ client, stats, index, log });
                await attemptToCreate(attemptNumber + 1);
                return;
            }
        }
        await attemptToCreate();
    }
    return new stream_1.Transform({
        readableObjectMode: true,
        writableObjectMode: true,
        async transform(record, enc, callback) {
            try {
                switch (record && record.type) {
                    case 'index':
                        await handleIndex(record);
                        break;
                    case 'doc':
                        await handleDoc(this, record);
                        break;
                    default:
                        this.push(record);
                        break;
                }
                callback();
            }
            catch (err) {
                callback(err);
            }
        },
    });
}
exports.createCreateIndexStream = createCreateIndexStream;
//# sourceMappingURL=create_index_stream.js.map