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
exports.simpleOpenSearchDashboardsPlatformPluginDiscovery = void 0;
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
const path_1 = require("path");
const cross_platform_1 = require("@osd/cross-platform");
const globby_1 = tslib_1.__importDefault(require("globby"));
const parse_opensearch_dashboards_platform_plugin_1 = require("./parse_opensearch_dashboards_platform_plugin");
/**
 * Helper to find the new platform plugins.
 */
function simpleOpenSearchDashboardsPlatformPluginDiscovery(scanDirs, pluginPaths) {
    const patterns = Array.from(new Set([
        // find opensearch_dashboards.json files up to 5 levels within the scan dir
        ...scanDirs.reduce((acc, dir) => [
            ...acc,
            path_1.resolve(dir, '*/opensearch_dashboards.json'),
            path_1.resolve(dir, '*/!(build)/opensearch_dashboards.json'),
            path_1.resolve(dir, '*/!(build)/*/opensearch_dashboards.json'),
            path_1.resolve(dir, '*/!(build)/*/*/opensearch_dashboards.json'),
            path_1.resolve(dir, '*/!(build)/*/*/*/opensearch_dashboards.json'),
        ], []),
        ...pluginPaths.map((path) => path_1.resolve(path, `opensearch_dashboards.json`)),
    ]));
    const standardizedPatterns = patterns.map((pattern) => cross_platform_1.standardize(pattern));
    const manifestPaths = globby_1.default
        .sync(standardizedPatterns, { absolute: true })
        .map((path) => cross_platform_1.standardize(path_1.resolve(path)));
    return manifestPaths.map(parse_opensearch_dashboards_platform_plugin_1.parseOpenSearchDashboardsPlatformPlugin);
}
exports.simpleOpenSearchDashboardsPlatformPluginDiscovery = simpleOpenSearchDashboardsPlatformPluginDiscovery;
