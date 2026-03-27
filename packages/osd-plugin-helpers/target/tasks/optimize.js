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
exports.optimize = void 0;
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
const fs_1 = tslib_1.__importDefault(require("fs"));
const path_1 = tslib_1.__importDefault(require("path"));
const util_1 = require("util");
const utils_1 = require("@osd/utils");
const optimizer_1 = require("@osd/optimizer");
const asyncRename = util_1.promisify(fs_1.default.rename);
async function optimize({ log, plugin, sourceDir, buildDir }) {
    if (!plugin.manifest.ui) {
        return;
    }
    log.info('running @osd/optimizer');
    log.indent(2);
    // build bundles into target
    const config = optimizer_1.OptimizerConfig.create({
        repoRoot: utils_1.REPO_ROOT,
        pluginPaths: [sourceDir],
        cache: false,
        dist: true,
        pluginScanDirs: [],
    });
    await optimizer_1.runOptimizer(config).pipe(optimizer_1.logOptimizerState(log, config)).toPromise();
    // move target into buildDir
    await asyncRename(path_1.default.resolve(sourceDir, 'target'), path_1.default.resolve(buildDir, 'target'));
    log.indent(-2);
}
exports.optimize = optimize;
//# sourceMappingURL=optimize.js.map