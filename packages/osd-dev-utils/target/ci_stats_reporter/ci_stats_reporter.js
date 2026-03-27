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
exports.CiStatsReporter = void 0;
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
const util_1 = require("util");
const axios_1 = tslib_1.__importDefault(require("axios"));
function parseConfig(log) {
    const configJson = process.env.OPENSEARCH_DASHBOARDS_CI_STATS_CONFIG;
    if (!configJson) {
        log.debug('OPENSEARCH_DASHBOARDS_CI_STATS_CONFIG environment variable not found, disabling CiStatsReporter');
        return;
    }
    let config;
    try {
        config = JSON.parse(configJson);
    }
    catch (_) {
        // handled below
    }
    if (typeof config === 'object' && config !== null) {
        return validateConfig(log, config);
    }
    log.warning('OPENSEARCH_DASHBOARDS_CI_STATS_CONFIG is invalid, stats will not be reported');
    return;
}
function validateConfig(log, config) {
    const validApiUrl = typeof config.apiUrl === 'string' && config.apiUrl.length !== 0;
    if (!validApiUrl) {
        log.warning('OPENSEARCH_DASHBOARDS_CI_STATS_CONFIG is missing a valid api url, stats will not be reported');
        return;
    }
    const validApiToken = typeof config.apiToken === 'string' && config.apiToken.length !== 0;
    if (!validApiToken) {
        log.warning('OPENSEARCH_DASHBOARDS_CI_STATS_CONFIG is missing a valid api token, stats will not be reported');
        return;
    }
    const validId = typeof config.buildId === 'string' && config.buildId.length !== 0;
    if (!validId) {
        log.warning('OPENSEARCH_DASHBOARDS_CI_STATS_CONFIG is missing a valid build id, stats will not be reported');
        return;
    }
    return config;
}
class CiStatsReporter {
    constructor(config, log) {
        this.config = config;
        this.log = log;
    }
    static fromEnv(log) {
        return new CiStatsReporter(parseConfig(log), log);
    }
    isEnabled() {
        return !!this.config;
    }
    async metrics(metrics) {
        var _a;
        if (!this.config) {
            return;
        }
        let attempt = 0;
        const maxAttempts = 5;
        const bodySummary = metrics
            .map(({ group, id, value }) => `[${group}/${id}=${value}]`)
            .join(' ');
        while (true) {
            attempt += 1;
            try {
                await axios_1.default.request({
                    method: 'POST',
                    url: '/v1/metrics',
                    baseURL: this.config.apiUrl,
                    headers: {
                        Authorization: `token ${this.config.apiToken}`,
                    },
                    data: {
                        buildId: this.config.buildId,
                        metrics,
                    },
                });
                return;
            }
            catch (error) {
                if (!(error === null || error === void 0 ? void 0 : error.request)) {
                    // not an axios error, must be a usage error that we should notify user about
                    throw error;
                }
                if ((error === null || error === void 0 ? void 0 : error.response) && error.response.status !== 502) {
                    // error response from service was received so warn the user and move on
                    this.log.warning(`error recording metric [status=${error.response.status}] [resp=${util_1.inspect(error.response.data)}] ${bodySummary}`);
                    return;
                }
                if (attempt === maxAttempts) {
                    this.log.warning(`failed to reach opensearch-dashboards-ci-stats service too many times, unable to record metric ${bodySummary}`);
                    return;
                }
                // we failed to reach the backend and we have remaining attempts, lets retry after a short delay
                const reason = ((_a = error === null || error === void 0 ? void 0 : error.response) === null || _a === void 0 ? void 0 : _a.status) ? `${error.response.status} response`
                    : 'no response';
                this.log.warning(`failed to reach opensearch-dashboards-ci-stats service [reason=${reason}], retrying in ${attempt} seconds`);
                await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
            }
        }
    }
}
exports.CiStatsReporter = CiStatsReporter;
