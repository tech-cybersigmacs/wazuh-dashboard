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
exports.getHelpForAllCommands = exports.getCommandLevelHelp = exports.getHelp = exports.joinAndTrimLines = exports.indent = exports.GLOBAL_FLAGS = void 0;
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
require("core-js/features/string/repeat");
const dedent_1 = tslib_1.__importDefault(require("dedent"));
const DEFAULT_GLOBAL_USAGE = `node ${path_1.default.relative(process.cwd(), process.argv[1])}`;
exports.GLOBAL_FLAGS = dedent_1.default `
  --verbose, -v      Log verbosely
  --debug            Log debug messages (less than verbose)
  --quiet            Only log errors
  --silent           Don't log anything
  --help             Show this message
`;
function indent(str, depth) {
    const prefix = ' '.repeat(depth);
    return str
        .split('\n')
        .map((line, i) => `${i > 0 ? `\n${prefix}` : ''}${line}`)
        .join('');
}
exports.indent = indent;
function joinAndTrimLines(...strings) {
    return strings.filter(Boolean).join('\n').split('\n').filter(Boolean).join(`\n`);
}
exports.joinAndTrimLines = joinAndTrimLines;
function getHelp({ description, usage, flagHelp, }) {
    const optionHelp = joinAndTrimLines(dedent_1.default(flagHelp || ''), exports.GLOBAL_FLAGS);
    return `
  ${dedent_1.default(usage || '') || DEFAULT_GLOBAL_USAGE}

  ${indent(dedent_1.default(description || 'Runs a dev task'), 2)}

  Options:
    ${indent(optionHelp, 4)}\n\n`;
}
exports.getHelp = getHelp;
function getCommandLevelHelp({ usage, globalFlagHelp, command, }) {
    var _a;
    const globalUsage = dedent_1.default(usage || '') || DEFAULT_GLOBAL_USAGE;
    const globalHelp = joinAndTrimLines(dedent_1.default(globalFlagHelp || ''), exports.GLOBAL_FLAGS);
    const commandUsage = dedent_1.default(command.usage || '') || `${command.name} [...args]`;
    const commandFlags = joinAndTrimLines(dedent_1.default(((_a = command.flags) === null || _a === void 0 ? void 0 : _a.help) || ''));
    return `
  ${globalUsage} ${commandUsage}

  ${indent(dedent_1.default(command.description || 'Runs a dev task'), 2)}

  Command-specific options:
    ${indent(commandFlags, 4)}

  Global options:
    ${indent(globalHelp, 4)}

  To see the help for other commands run:
    ${globalUsage} help [command]

  To see the list of commands run:
    ${globalUsage} --help\n\n`;
}
exports.getCommandLevelHelp = getCommandLevelHelp;
function getHelpForAllCommands({ description, usage, globalFlagHelp, commands, }) {
    const globalUsage = dedent_1.default(usage || '') || DEFAULT_GLOBAL_USAGE;
    const globalHelp = joinAndTrimLines(dedent_1.default(globalFlagHelp || ''), exports.GLOBAL_FLAGS);
    const commandsHelp = commands
        .map((command) => {
        var _a, _b;
        const options = ((_a = command.flags) === null || _a === void 0 ? void 0 : _a.help) ? '\n' +
            dedent_1.default `
            Options:
              ${indent(joinAndTrimLines(dedent_1.default(((_b = command.flags) === null || _b === void 0 ? void 0 : _b.help) || '')), '              '.length)}
          ` +
            '\n'
            : '';
        return [
            dedent_1.default(command.usage || '') || command.name,
            `  ${indent(dedent_1.default(command.description || 'Runs a dev task'), 2)}`,
            ...([indent(options, 2)] || []),
        ].join('\n');
    })
        .join('\n');
    return `
  ${globalUsage} [command] [...args]

  ${indent(dedent_1.default(description || 'Runs a dev task'), 2)}

  Commands:
    ${indent(commandsHelp, 4)}

  Global options:
    ${indent(globalHelp, 4)}

  To show the help information about a specific command run:
    ${globalUsage} help [command]\n\n`;
}
exports.getHelpForAllCommands = getHelpForAllCommands;
