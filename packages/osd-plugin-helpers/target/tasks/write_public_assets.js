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
exports.writePublicAssets = void 0;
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
const asyncPipeline = util_1.promisify(stream_1.pipeline);
async function writePublicAssets({ log, plugin, sourceDir, buildDir }) {
    if (!plugin.manifest.ui) {
        return;
    }
    log.info('copying assets from `public/assets` to build');
    await asyncPipeline(vinyl_fs_1.default.src(['public/assets/**/*'], {
        cwd: sourceDir,
        base: sourceDir,
        buffer: true,
        allowEmpty: true,
    }), vinyl_fs_1.default.dest(buildDir));
}
exports.writePublicAssets = writePublicAssets;
//# sourceMappingURL=write_public_assets.js.map