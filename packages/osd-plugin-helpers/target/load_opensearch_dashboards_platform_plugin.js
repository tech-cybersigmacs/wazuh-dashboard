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
exports.loadOpenSearchDashboardsPlatformPlugin = void 0;
const tslib_1 = require("tslib");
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
const path_1 = tslib_1.__importDefault(require("path"));
const utils_1 = require("@osd/utils");
const dev_utils_1 = require("@osd/dev-utils");
function loadOpenSearchDashboardsPlatformPlugin(pluginDir) {
    const parentDir = path_1.default.resolve(pluginDir, '..');
    const isFixture = pluginDir.includes('__fixtures__');
    const isExample = path_1.default.basename(parentDir) === 'examples';
    const isRootPlugin = parentDir === path_1.default.resolve(utils_1.REPO_ROOT, 'plugins');
    if (isFixture || isExample || isRootPlugin) {
        return dev_utils_1.parseOpenSearchDashboardsPlatformPlugin(path_1.default.resolve(pluginDir, 'opensearch_dashboards.json'));
    }
    throw dev_utils_1.createFailError(`Plugin located at [${pluginDir}] must be moved to the plugins directory at the root of the OpenSearch Dashboards repo`);
}
exports.loadOpenSearchDashboardsPlatformPlugin = loadOpenSearchDashboardsPlatformPlugin;
//# sourceMappingURL=load_opensearch_dashboards_platform_plugin.js.map