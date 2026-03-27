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
exports.runPluginListCli = void 0;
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
const fs_1 = tslib_1.__importDefault(require("fs"));
const utils_1 = require("@osd/utils");
const run_1 = require("../run");
const discover_plugins_1 = require("./discover_plugins");
const generate_plugin_list_1 = require("./generate_plugin_list");
const OSS_PLUGIN_DIR = path_1.default.resolve(utils_1.REPO_ROOT, 'src/plugins');
const OUTPUT_PATH = path_1.default.resolve(utils_1.REPO_ROOT, 'docs/developer/plugin-list.asciidoc');
function runPluginListCli() {
    run_1.run(async ({ log }) => {
        log.info('looking for oss plugins');
        const ossPlugins = discover_plugins_1.discoverPlugins(OSS_PLUGIN_DIR);
        log.success(`found ${ossPlugins.length} plugins`);
        log.info('writing plugin list to', OUTPUT_PATH);
        fs_1.default.writeFileSync(OUTPUT_PATH, generate_plugin_list_1.generatePluginList(ossPlugins));
    });
}
exports.runPluginListCli = runPluginListCli;
