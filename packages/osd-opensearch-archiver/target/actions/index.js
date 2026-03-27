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
exports.editAction = exports.emptyOpenSearchDashboardsIndexAction = exports.rebuildAllAction = exports.unloadAction = exports.loadAction = exports.saveAction = void 0;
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
var save_1 = require("./save");
Object.defineProperty(exports, "saveAction", { enumerable: true, get: function () { return save_1.saveAction; } });
var load_1 = require("./load");
Object.defineProperty(exports, "loadAction", { enumerable: true, get: function () { return load_1.loadAction; } });
var unload_1 = require("./unload");
Object.defineProperty(exports, "unloadAction", { enumerable: true, get: function () { return unload_1.unloadAction; } });
var rebuild_all_1 = require("./rebuild_all");
Object.defineProperty(exports, "rebuildAllAction", { enumerable: true, get: function () { return rebuild_all_1.rebuildAllAction; } });
var empty_opensearch_dashboards_index_1 = require("./empty_opensearch_dashboards_index");
Object.defineProperty(exports, "emptyOpenSearchDashboardsIndexAction", { enumerable: true, get: function () { return empty_opensearch_dashboards_index_1.emptyOpenSearchDashboardsIndexAction; } });
var edit_1 = require("./edit");
Object.defineProperty(exports, "editAction", { enumerable: true, get: function () { return edit_1.editAction; } });
//# sourceMappingURL=index.js.map