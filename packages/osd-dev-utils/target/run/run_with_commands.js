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
exports.RunWithCommands = void 0;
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
const flags_1 = require("./flags");
const cleanup_1 = require("./cleanup");
const help_1 = require("./help");
const fail_1 = require("./fail");
const proc_runner_1 = require("../proc_runner");
class RunWithCommands {
    constructor(options, commands = []) {
        this.options = options;
        this.commands = commands;
    }
    command(options) {
        return new RunWithCommands(this.options, this.commands.concat(options));
    }
    async execute() {
        var _a, _b, _c;
        const globalFlags = flags_1.getFlags(process.argv.slice(2), {
            allowUnexpected: true,
        });
        const isHelpCommand = globalFlags._[0] === 'help';
        const commandName = isHelpCommand ? globalFlags._[1] : globalFlags._[0];
        const command = this.commands.find((c) => c.name === commandName);
        const log = new tooling_log_1.ToolingLog({
            level: tooling_log_1.pickLevelFromFlags(globalFlags, {
                default: (_a = this.options.log) === null || _a === void 0 ? void 0 : _a.defaultLevel,
            }),
            writeTo: process.stdout,
        });
        const globalHelp = help_1.getHelpForAllCommands({
            description: this.options.description,
            usage: this.options.usage,
            globalFlagHelp: (_b = this.options.globalFlags) === null || _b === void 0 ? void 0 : _b.help,
            commands: this.commands,
        });
        const cleanup = cleanup_1.Cleanup.setup(log, globalHelp);
        if (!command) {
            if (globalFlags.help) {
                log.write(globalHelp);
                process.exit();
            }
            const error = fail_1.createFlagError(commandName ? `unknown command [${commandName}]` : `missing command name`);
            cleanup.execute(error);
            process.exit(1);
        }
        const commandFlagOptions = flags_1.mergeFlagOptions(this.options.globalFlags, command.flags);
        const commandFlags = flags_1.getFlags(process.argv.slice(2), commandFlagOptions);
        // strip command name plus "help" if we're actually executing the fake "help" command
        if (isHelpCommand) {
            commandFlags._.splice(0, 2);
        }
        else {
            commandFlags._.splice(0, 1);
        }
        const commandHelp = help_1.getCommandLevelHelp({
            usage: this.options.usage,
            globalFlagHelp: (_c = this.options.globalFlags) === null || _c === void 0 ? void 0 : _c.help,
            command,
        });
        cleanup.helpText = commandHelp;
        if (commandFlags.help || isHelpCommand) {
            cleanup.execute();
            log.write(commandHelp);
            process.exit();
        }
        if (!commandFlagOptions.allowUnexpected && commandFlags.unexpected.length) {
            cleanup.execute(fail_1.createFlagError(`Unknown flag(s) "${commandFlags.unexpected.join('", "')}"`));
            return;
        }
        try {
            await proc_runner_1.withProcRunner(log, async (procRunner) => {
                const context = {
                    log,
                    flags: commandFlags,
                    procRunner,
                    addCleanupTask: cleanup.add.bind(cleanup),
                };
                const extendedContext = {
                    ...context,
                    ...(this.options.extendContext ? await this.options.extendContext(context) : {}),
                };
                await command.run(extendedContext);
            });
        }
        catch (error) {
            cleanup.execute(error);
            // exitCode is set by `cleanup` when necessary
            process.exit();
        }
        finally {
            cleanup.execute();
        }
    }
}
exports.RunWithCommands = RunWithCommands;
