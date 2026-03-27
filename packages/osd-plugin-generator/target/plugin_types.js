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
exports.PLUGIN_TYPE_OPTIONS = void 0;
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
exports.PLUGIN_TYPE_OPTIONS = [
    {
        name: 'Installable plugin',
        value: { thirdParty: true, installDir: path_1.default.resolve(utils_1.REPO_ROOT, 'plugins') },
    },
    {
        name: 'OpenSearch Dashboards Example',
        value: { thirdParty: false, installDir: path_1.default.resolve(utils_1.REPO_ROOT, 'examples') },
    },
    {
        name: 'OpenSearch Dashboards OSS',
        value: { thirdParty: false, installDir: path_1.default.resolve(utils_1.REPO_ROOT, 'src/plugins') },
    },
    {
        name: 'OpenSearch Dashboards OSS Functional Testing',
        value: {
            thirdParty: false,
            installDir: path_1.default.resolve(utils_1.REPO_ROOT, 'test/plugin_functional/plugins'),
        },
    },
];
//# sourceMappingURL=plugin_types.js.map