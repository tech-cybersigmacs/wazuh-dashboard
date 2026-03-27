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
exports.createDefaultSpace = exports.deleteOpenSearchDashboardsIndices = exports.migrateOpenSearchDashboardsIndex = exports.createGenerateIndexRecordsStream = exports.createDeleteIndexStream = exports.createCreateIndexStream = void 0;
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
var create_index_stream_1 = require("./create_index_stream");
Object.defineProperty(exports, "createCreateIndexStream", { enumerable: true, get: function () { return create_index_stream_1.createCreateIndexStream; } });
var delete_index_stream_1 = require("./delete_index_stream");
Object.defineProperty(exports, "createDeleteIndexStream", { enumerable: true, get: function () { return delete_index_stream_1.createDeleteIndexStream; } });
var generate_index_records_stream_1 = require("./generate_index_records_stream");
Object.defineProperty(exports, "createGenerateIndexRecordsStream", { enumerable: true, get: function () { return generate_index_records_stream_1.createGenerateIndexRecordsStream; } });
var opensearch_dashboards_index_1 = require("./opensearch_dashboards_index");
Object.defineProperty(exports, "migrateOpenSearchDashboardsIndex", { enumerable: true, get: function () { return opensearch_dashboards_index_1.migrateOpenSearchDashboardsIndex; } });
Object.defineProperty(exports, "deleteOpenSearchDashboardsIndices", { enumerable: true, get: function () { return opensearch_dashboards_index_1.deleteOpenSearchDashboardsIndices; } });
Object.defineProperty(exports, "createDefaultSpace", { enumerable: true, get: function () { return opensearch_dashboards_index_1.createDefaultSpace; } });
//# sourceMappingURL=index.js.map