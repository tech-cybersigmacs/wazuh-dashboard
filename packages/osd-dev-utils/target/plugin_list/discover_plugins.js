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
exports.discoverPlugins = void 0;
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
const markdown_it_1 = tslib_1.__importDefault(require("markdown-it"));
const cheerio_1 = tslib_1.__importDefault(require("cheerio"));
const utils_1 = require("@osd/utils");
const simple_opensearch_dashboards_platform_plugin_discovery_1 = require("../simple_opensearch_dashboards_platform_plugin_discovery");
const extract_asciidoc_info_1 = require("./extract_asciidoc_info");
const getReadmeName = (directory) => fs_1.default.readdirSync(directory).find((name) => name.toLowerCase() === 'readme.md');
const getReadmeAsciidocName = (directory) => fs_1.default.readdirSync(directory).find((name) => name.toLowerCase() === 'readme.asciidoc');
exports.discoverPlugins = (pluginsRootDir) => simple_opensearch_dashboards_platform_plugin_discovery_1.simpleOpenSearchDashboardsPlatformPluginDiscovery([pluginsRootDir], []).map(({ directory, manifest: { id } }) => {
    const readmeName = getReadmeName(directory);
    const readmeAsciidocName = getReadmeAsciidocName(directory);
    let relativeReadmePath;
    let readmeSnippet;
    let readmeAsciidocAnchor;
    if (readmeAsciidocName) {
        const readmePath = path_1.default.resolve(directory, readmeAsciidocName);
        relativeReadmePath = path_1.default.relative(utils_1.REPO_ROOT, readmePath);
        const readmeText = fs_1.default.readFileSync(relativeReadmePath).toString();
        const { firstParagraph, anchor } = extract_asciidoc_info_1.extractAsciidocInfo(readmeText);
        readmeSnippet = firstParagraph;
        readmeAsciidocAnchor = anchor;
    }
    else if (readmeName) {
        const readmePath = path_1.default.resolve(directory, readmeName);
        relativeReadmePath = path_1.default.relative(utils_1.REPO_ROOT, readmePath);
        const md = new markdown_it_1.default();
        const parsed = md.render(fs_1.default.readFileSync(readmePath, 'utf8'));
        const $ = cheerio_1.default.load(parsed);
        const firstParagraph = $('p')[0];
        if (firstParagraph) {
            readmeSnippet = $(firstParagraph).text();
        }
    }
    return {
        id,
        relativeReadmePath,
        relativeDir: relativeReadmePath || path_1.default.relative(utils_1.REPO_ROOT, directory),
        readmeSnippet,
        readmeAsciidocAnchor,
    };
});
