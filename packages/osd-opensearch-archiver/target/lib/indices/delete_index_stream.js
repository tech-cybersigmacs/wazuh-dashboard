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
exports.createDeleteIndexStream = void 0;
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
const delete_index_1 = require("./delete_index");
const opensearch_dashboards_index_1 = require("./opensearch_dashboards_index");
function createDeleteIndexStream(client, stats, log, opensearchDashboardsPluginIds) {
    return new stream_1.Transform({
        readableObjectMode: true,
        writableObjectMode: true,
        async transform(record, enc, callback) {
            try {
                if (!record || record.type === 'index') {
                    const { index } = record.value;
                    if (index.startsWith('.kibana')) {
                        await opensearch_dashboards_index_1.cleanOpenSearchDashboardsIndices({
                            client,
                            stats,
                            log,
                            opensearchDashboardsPluginIds,
                        });
                    }
                    else {
                        await delete_index_1.deleteIndex({ client, stats, log, index });
                    }
                }
                else {
                    this.push(record);
                }
                callback();
            }
            catch (err) {
                callback(err);
            }
        },
    });
}
exports.createDeleteIndexStream = createDeleteIndexStream;
//# sourceMappingURL=delete_index_stream.js.map