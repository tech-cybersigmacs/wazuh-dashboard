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
exports.getFlags = exports.mergeFlagOptions = void 0;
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
const getopts_1 = tslib_1.__importDefault(require("getopts"));
function mergeFlagOptions(global = {}, local = {}) {
    return {
        alias: {
            ...global.alias,
            ...local.alias,
        },
        boolean: [...(global.boolean || []), ...(local.boolean || [])],
        string: [...(global.string || []), ...(local.string || [])],
        default: {
            ...global.default,
            ...local.default,
        },
        help: local.help,
        allowUnexpected: !!(global.allowUnexpected || local.allowUnexpected),
        guessTypesForUnexpectedFlags: !!(global.allowUnexpected || local.allowUnexpected),
    };
}
exports.mergeFlagOptions = mergeFlagOptions;
function getFlags(argv, flagOptions = {}) {
    const unexpectedNames = new Set();
    const { verbose, quiet, silent, debug, help, _, ...others } = getopts_1.default(argv, {
        string: flagOptions.string,
        boolean: [...(flagOptions.boolean || []), 'verbose', 'quiet', 'silent', 'debug', 'help'],
        alias: {
            ...flagOptions.alias,
            v: 'verbose',
        },
        default: flagOptions.default,
        unknown: (name) => {
            unexpectedNames.add(name);
            return !!flagOptions.guessTypesForUnexpectedFlags;
        },
    });
    const unexpected = [];
    for (const unexpectedName of unexpectedNames) {
        const matchingArgv = [];
        iterArgv: for (const [i, v] of argv.entries()) {
            for (const prefix of ['--', '-']) {
                if (v.startsWith(prefix)) {
                    // -/--name=value
                    if (v.startsWith(`${prefix}${unexpectedName}=`)) {
                        matchingArgv.push(v);
                        continue iterArgv;
                    }
                    // -/--name (value possibly follows)
                    if (v === `${prefix}${unexpectedName}`) {
                        matchingArgv.push(v);
                        // value follows -/--name
                        if (argv.length > i + 1 && !argv[i + 1].startsWith('-')) {
                            matchingArgv.push(argv[i + 1]);
                        }
                        continue iterArgv;
                    }
                }
            }
            // special case for `--no-{flag}` disabling of boolean flags
            if (v === `--no-${unexpectedName}`) {
                matchingArgv.push(v);
                continue iterArgv;
            }
            // special case for shortcut flags formatted as `-abc` where `a`, `b`,
            // and `c` will be three separate unexpected flags
            if (unexpectedName.length === 1 &&
                v[0] === '-' &&
                v[1] !== '-' &&
                !v.includes('=') &&
                v.includes(unexpectedName)) {
                matchingArgv.push(`-${unexpectedName}`);
                continue iterArgv;
            }
        }
        if (matchingArgv.length) {
            unexpected.push(...matchingArgv);
        }
        else {
            throw new Error(`unable to find unexpected flag named "${unexpectedName}"`);
        }
    }
    return {
        verbose,
        quiet,
        silent,
        debug,
        help,
        _,
        unexpected,
        ...others,
    };
}
exports.getFlags = getFlags;
