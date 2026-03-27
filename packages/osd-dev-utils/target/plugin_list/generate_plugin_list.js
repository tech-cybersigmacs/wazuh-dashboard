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
exports.generatePluginList = void 0;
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
const normalize_path_1 = tslib_1.__importDefault(require("normalize-path"));
const utils_1 = require("@osd/utils");
const sortPlugins = (plugins) => plugins.sort((a, b) => a.id.localeCompare(b.id));
function* printPlugins(plugins, includes) {
    for (const plugin of sortPlugins(plugins)) {
        const path = normalize_path_1.default(plugin.relativeReadmePath || plugin.relativeDir);
        yield '';
        if (plugin.readmeAsciidocAnchor) {
            yield `|<<${plugin.readmeAsciidocAnchor}>>`;
            includes.push(`include::{opensearch-dashboards-root}/${path}[leveloffset=+1]`);
        }
        else {
            yield `|{osd-repo}blob/{branch}/${path}[${plugin.id}]`;
        }
        if (!plugin.relativeReadmePath || plugin.readmeSnippet) {
            yield plugin.readmeSnippet ? `|${plugin.readmeSnippet}` : '|WARNING: Missing README.';
            yield '';
        }
    }
}
function generatePluginList(ossPlugins) {
    const includes = [];
    return `////

NOTE:
  This is an automatically generated file. Please do not edit directly. Instead, run the
  following from within the opensearch-dashboards repository:

    node scripts/build_plugin_list_docs

  You can update the template within ${normalize_path_1.default(path_1.default.relative(utils_1.REPO_ROOT, path_1.default.resolve(__dirname, __filename)))}

////

[[plugin-list]]
== List of {osd} plugins

[discrete]
=== src/plugins

[%header,cols=2*]
|===
|Name
|Description

${Array.from(printPlugins(ossPlugins, includes)).join('\n')}

${Array.from(includes).join('\n')}
`;
}
exports.generatePluginList = generatePluginList;
