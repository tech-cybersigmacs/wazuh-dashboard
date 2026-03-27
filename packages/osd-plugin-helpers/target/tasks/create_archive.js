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
exports.createArchive = void 0;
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
const stream_1 = require("stream");
const util_1 = require("util");
const del_1 = tslib_1.__importDefault(require("del"));
const vinyl_fs_1 = tslib_1.__importDefault(require("vinyl-fs"));
const gulp_zip_1 = tslib_1.__importDefault(require("gulp-zip"));
const asyncPipeline = util_1.promisify(stream_1.pipeline);
async function createArchive({ opensearchDashboardsVersion, plugin, log }) {
    const { manifest: { id }, directory, } = plugin;
    const zipName = `${id}-${opensearchDashboardsVersion}.zip`;
    log.info(`compressing plugin into [${zipName}]`);
    const buildDir = path_1.default.resolve(directory, 'build');
    // zip up the build files
    await asyncPipeline(vinyl_fs_1.default.src([`opensearch-dashboards/${id}/**/*`], {
        cwd: buildDir,
        base: buildDir,
        dot: true,
    }), gulp_zip_1.default(zipName), vinyl_fs_1.default.dest(buildDir));
    log.info(`cleaning up compression temporary artifacts`);
    // delete the files that were zipped
    await del_1.default(path_1.default.resolve(buildDir, 'opensearch-dashboards'), { cwd: buildDir });
}
exports.createArchive = createArchive;
//# sourceMappingURL=create_archive.js.map