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
const fs_1 = require("fs");
const util_1 = require("util");
const utils_1 = require("@osd/utils");
const run_1 = require("../run");
const run_2 = require("../run");
const script_source_1 = require("./script_source");
const get_git_dir_1 = require("./get_git_dir");
const chmodAsync = util_1.promisify(fs_1.chmod);
const writeFileAsync = util_1.promisify(fs_1.writeFile);
function validateGitDir(gitDir) {
    if (gitDir === '--git-common-dir') {
        throw run_2.createFailError(`--git-common-dir not accessible on current git version. Skipping installation of pre-commit git hook.`);
    }
}
run_1.run(async ({ log }) => {
    try {
        const gitDir = await get_git_dir_1.getGitDir();
        validateGitDir(gitDir);
        const installPath = path_1.default.resolve(utils_1.REPO_ROOT, gitDir, 'hooks/pre-commit');
        log.info(`Registering OpenSearch Dashboards pre-commit git hook...`);
        await writeFileAsync(installPath, script_source_1.SCRIPT_SOURCE);
        await chmodAsync(installPath, 0o755);
        log.success(`OpenSearch Dashboards pre-commit git hook was installed successfully.`);
    }
    catch (e) {
        if (run_2.isFailError(e)) {
            return;
        }
        log.error(`OpenSearch Dashboards pre-commit git hook was not installed as an error occur.`);
        throw e;
    }
}, {
    description: 'Register git hooks in the local repo',
});
