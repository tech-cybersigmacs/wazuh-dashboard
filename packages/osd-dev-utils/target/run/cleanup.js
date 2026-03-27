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
exports.Cleanup = void 0;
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
const exit_hook_1 = tslib_1.__importDefault(require("exit-hook"));
const fail_1 = require("./fail");
class Cleanup {
    constructor(log, helpText, tasks) {
        this.log = log;
        this.helpText = helpText;
        this.tasks = tasks;
    }
    static setup(log, helpText) {
        const onUnhandledRejection = (error) => {
            log.error('UNHANDLED PROMISE REJECTION');
            log.error(error instanceof Error
                ? error
                : new Error(`non-Error type rejection value: ${util_1.inspect(error)}`));
            process.exit(1);
        };
        process.on('unhandledRejection', onUnhandledRejection);
        const cleanup = new Cleanup(log, helpText, [
            () => process.removeListener('unhandledRejection', onUnhandledRejection),
        ]);
        cleanup.add(exit_hook_1.default(() => cleanup.execute()));
        return cleanup;
    }
    add(task) {
        this.tasks.push(task);
    }
    execute(topLevelError) {
        const tasks = this.tasks.slice(0);
        this.tasks.length = 0;
        for (const task of tasks) {
            try {
                task();
            }
            catch (error) {
                this.onError(error);
            }
        }
        if (topLevelError) {
            this.onError(topLevelError);
        }
    }
    onError(error) {
        if (fail_1.isFailError(error)) {
            this.log.error(error.message);
            if (error.showHelp) {
                this.log.write(this.helpText);
            }
            process.exitCode = error.exitCode;
        }
        else {
            this.log.error('UNHANDLED ERROR');
            this.log.error(error);
            process.exitCode = 1;
        }
    }
}
exports.Cleanup = Cleanup;
