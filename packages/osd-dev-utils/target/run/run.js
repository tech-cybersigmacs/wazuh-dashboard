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
exports.run = void 0;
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
const tooling_log_1 = require("../tooling_log");
const fail_1 = require("./fail");
const flags_1 = require("./flags");
const proc_runner_1 = require("../proc_runner");
const help_1 = require("./help");
const cleanup_1 = require("./cleanup");
async function run(fn, options = {}) {
    var _a, _b, _c;
    const flags = flags_1.getFlags(process.argv.slice(2), options.flags);
    const helpText = help_1.getHelp({
        description: options.description,
        usage: options.usage,
        flagHelp: (_a = options.flags) === null || _a === void 0 ? void 0 : _a.help,
    });
    const log = new tooling_log_1.ToolingLog({
        level: tooling_log_1.pickLevelFromFlags(flags, {
            default: (_b = options.log) === null || _b === void 0 ? void 0 : _b.defaultLevel,
        }),
        writeTo: process.stdout,
    });
    if (flags.help) {
        log.write(helpText);
        process.exit();
    }
    const cleanup = cleanup_1.Cleanup.setup(log, helpText);
    if (!((_c = options.flags) === null || _c === void 0 ? void 0 : _c.allowUnexpected) && flags.unexpected.length) {
        const error = fail_1.createFlagError(`Unknown flag(s) "${flags.unexpected.join('", "')}"`);
        cleanup.execute(error);
        return;
    }
    try {
        await proc_runner_1.withProcRunner(log, async (procRunner) => {
            await fn({
                log,
                flags,
                procRunner,
                addCleanupTask: cleanup.add.bind(cleanup),
            });
        });
    }
    catch (error) {
        cleanup.execute(error);
        // process.exitCode is set by `cleanup` when necessary
        process.exit();
    }
    finally {
        cleanup.execute();
    }
}
exports.run = run;
