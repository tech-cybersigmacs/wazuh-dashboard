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
exports.getDefaultAnswers = exports.askQuestions = exports.QUESTIONS = exports.INTERNAL_PLUGIN_LOCATIONS = void 0;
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
const utils_1 = require("@osd/utils");
const inquirer_1 = tslib_1.__importDefault(require("inquirer"));
exports.INTERNAL_PLUGIN_LOCATIONS = [
    {
        name: 'OpenSearch Dashboards Example',
        value: path_1.default.resolve(utils_1.REPO_ROOT, 'examples'),
    },
    {
        name: 'OpenSearch Dashboards OSS',
        value: path_1.default.resolve(utils_1.REPO_ROOT, 'src/plugins'),
    },
    {
        name: 'OpenSearch Dashboards OSS Functional Testing',
        value: path_1.default.resolve(utils_1.REPO_ROOT, 'test/plugin_functional/plugins'),
    },
];
exports.QUESTIONS = [
    {
        name: 'name',
        message: 'Plugin name (use camelCase)',
        default: undefined,
        validate: (name) => (!name ? 'name is required' : true),
    },
    {
        name: 'internal',
        type: 'confirm',
        message: 'Will this plugin be part of the OpenSearch Dashboards repository?',
        default: false,
    },
    {
        name: 'internalLocation',
        type: 'list',
        message: 'What type of internal plugin would you like to create',
        choices: exports.INTERNAL_PLUGIN_LOCATIONS,
        default: exports.INTERNAL_PLUGIN_LOCATIONS[0].value,
        when: ({ internal }) => internal,
    },
    {
        name: 'ui',
        type: 'confirm',
        message: 'Should an UI plugin be generated?',
        default: true,
    },
    {
        name: 'server',
        type: 'confirm',
        message: 'Should a server plugin be generated?',
        default: true,
    },
];
async function askQuestions(overrides) {
    return await inquirer_1.default.prompt(exports.QUESTIONS, overrides);
}
exports.askQuestions = askQuestions;
function getDefaultAnswers(overrides) {
    return exports.QUESTIONS.reduce((acc, q) => ({
        ...acc,
        [q.name]: overrides[q.name] != null ? overrides[q.name] : q.default,
    }), {});
}
exports.getDefaultAnswers = getDefaultAnswers;
//# sourceMappingURL=ask_questions.js.map