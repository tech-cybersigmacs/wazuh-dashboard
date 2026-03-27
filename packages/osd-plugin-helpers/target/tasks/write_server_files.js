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
exports.writeServerFiles = void 0;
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
const stream_1 = require("stream");
const util_1 = require("util");
const vinyl_fs_1 = tslib_1.__importDefault(require("vinyl-fs"));
const dev_utils_1 = require("@osd/dev-utils");
const asyncPipeline = util_1.promisify(stream_1.pipeline);
async function writeServerFiles({ log, config, plugin, sourceDir, buildDir, opensearchDashboardsVersion, }) {
    log.info('copying server source into the build and converting with babel');
    // copy source files and apply some babel transformations in the process
    await asyncPipeline(vinyl_fs_1.default.src([
        'opensearch_dashboards.json',
        ...(plugin.manifest.server
            ? config.serverSourcePatterns || [
                'yarn.lock',
                'tsconfig.json',
                'package.json',
                'index.{js,ts}',
                '{lib,server,common,translations}/**/*',
            ]
            : []),
    ], {
        cwd: sourceDir,
        base: sourceDir,
        buffer: true,
        ignore: [
            '**/*.d.ts',
            '**/public/**',
            '**/__tests__/**',
            '**/*.{test,test.mocks,mock,mocks}.*',
        ],
        allowEmpty: true,
    }), 
    // add opensearchDashboardsVersion to opensearch_dashboards.json files and opensearchDashboards.version to package.json files
    // we don't check for `opensearchDashboards.version` in 1.0+ but the plugin helpers can still be used
    // to build plugins for older OpenSearch Dashboards versions so we do our best to support those needs by
    // setting the property if the package.json file is encountered
    dev_utils_1.transformFileStream((file) => {
        if (file.relative !== 'opensearch_dashboards.json' && file.relative !== 'package.json') {
            return;
        }
        const json = file.contents.toString('utf8');
        const parsed = JSON.parse(json);
        file.contents = Buffer.from(JSON.stringify(file.relative === 'opensearch_dashboards.json'
            ? {
                ...parsed,
                opensearchDashboardsVersion,
            }
            : {
                ...parsed,
                opensearchDashboards: {
                    ...parsed.opensearchDashboards,
                    version: opensearchDashboardsVersion,
                },
            }, null, 2));
    }), dev_utils_1.transformFileStream(async (file) => {
        if (file.path.includes('node_modules')) {
            return;
        }
        if (['.js', '.ts', '.tsx'].includes(file.extname)) {
            await dev_utils_1.transformFileWithBabel(file);
        }
    }), vinyl_fs_1.default.dest(buildDir));
}
exports.writeServerFiles = writeServerFiles;
//# sourceMappingURL=write_server_files.js.map