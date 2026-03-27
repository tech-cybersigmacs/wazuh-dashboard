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
exports.runCli = void 0;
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
const execa_1 = tslib_1.__importDefault(require("execa"));
const cross_platform_1 = require("@osd/cross-platform");
const dev_utils_1 = require("@osd/dev-utils");
const casing_1 = require("./casing");
const ask_questions_1 = require("./ask_questions");
const render_template_1 = require("./render_template");
function runCli() {
    dev_utils_1.run(async ({ log, flags }) => {
        const name = flags.name || undefined;
        if (name && typeof name !== 'string') {
            throw dev_utils_1.createFlagError(`expected one --name flag`);
        }
        if (flags.yes && !name) {
            throw dev_utils_1.createFlagError(`passing --yes requires that you specify a name`);
        }
        const overrides = {
            name,
            ui: typeof flags.ui === 'boolean' ? flags.ui : undefined,
            server: typeof flags.server === 'boolean' ? flags.server : undefined,
        };
        const answers = flags.yes ? ask_questions_1.getDefaultAnswers(overrides) : await ask_questions_1.askQuestions(overrides);
        const outputDir = answers.internal
            ? path_1.default.resolve(answers.internalLocation, casing_1.snakeCase(answers.name))
            : path_1.default.resolve(cross_platform_1.REPO_ROOT, 'plugins', casing_1.snakeCase(answers.name));
        if (fs_1.default.existsSync(outputDir)) {
            throw dev_utils_1.createFailError(`Target output directory [${outputDir}] already exists`);
        }
        // process the template directory, creating the actual plugin files
        await render_template_1.renderTemplates({
            outputDir,
            answers,
        });
        // init git repo in third party plugins
        if (!answers.internal) {
            await execa_1.default('git', ['init', outputDir]);
        }
        log.success(`🎉\n\nYour plugin has been created in ${path_1.default.relative(cross_platform_1.PROCESS_WORKING_DIR, outputDir)}\n`);
    }, {
        usage: 'node scripts/generate_plugin',
        description: `
        Generate a fresh OpenSearch Dashboards plugin in the plugins/ directory
      `,
        flags: {
            string: ['name'],
            boolean: ['yes', 'ui', 'server'],
            default: {
                ui: null,
                server: null,
            },
            alias: {
                y: 'yes',
                u: 'ui',
                s: 'server',
            },
            help: `
          --yes, -y          Answer yes to all prompts, requires passing --name
          --name             Set the plugin name
          --ui               Generate a UI plugin
          --server           Generate a Server plugin
        `,
        },
    });
}
exports.runCli = runCli;
//# sourceMappingURL=cli.js.map