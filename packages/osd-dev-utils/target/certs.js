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
exports.OSD_P12_PASSWORD = exports.OSD_P12_PATH = exports.OSD_CERT_PATH = exports.OSD_KEY_PATH = exports.OPENSEARCH_NOPASSWORD_P12_PATH = exports.OPENSEARCH_EMPTYPASSWORD_P12_PATH = exports.OPENSEARCH_P12_PASSWORD = exports.OPENSEARCH_P12_PATH = exports.OPENSEARCH_CERT_PATH = exports.OPENSEARCH_KEY_PATH = exports.CA_CERT_PATH = void 0;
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
const path_1 = require("path");
exports.CA_CERT_PATH = path_1.resolve(__dirname, '../certs/ca.crt');
exports.OPENSEARCH_KEY_PATH = path_1.resolve(__dirname, '../certs/opensearch.key');
exports.OPENSEARCH_CERT_PATH = path_1.resolve(__dirname, '../certs/opensearch.crt');
exports.OPENSEARCH_P12_PATH = path_1.resolve(__dirname, '../certs/opensearch.p12');
exports.OPENSEARCH_P12_PASSWORD = 'storepass';
exports.OPENSEARCH_EMPTYPASSWORD_P12_PATH = path_1.resolve(__dirname, '../certs/opensearch_emptypassword.p12');
exports.OPENSEARCH_NOPASSWORD_P12_PATH = path_1.resolve(__dirname, '../certs/opensearch_nopassword.p12');
exports.OSD_KEY_PATH = path_1.resolve(__dirname, '../certs/opensearch_dashboards.key');
exports.OSD_CERT_PATH = path_1.resolve(__dirname, '../certs/opensearch_dashboards.crt');
exports.OSD_P12_PATH = path_1.resolve(__dirname, '../certs/opensearch_dashboards.p12');
exports.OSD_P12_PASSWORD = 'storepass';
