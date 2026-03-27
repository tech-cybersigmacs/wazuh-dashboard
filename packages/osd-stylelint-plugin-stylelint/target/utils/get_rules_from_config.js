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
exports.getRuleFromConfig = exports.getRulesFromConfig = void 0;
const tslib_1 = require("tslib");
const path_1 = tslib_1.__importDefault(require("path"));
const fs_1 = require("fs");
const matches_1 = require("./matches");
/**
 * Retrieves rules from a configuration file.
 * @param configPath - The path to the configuration file.
 * @returns Parsed rules from the configuration file.
 */
exports.getRulesFromConfig = (configPath) => {
    const filePath = path_1.default.resolve(__dirname, configPath);
    return JSON.parse(fs_1.readFileSync(filePath, 'utf-8'));
};
/**
 * Retrieves a rule from a file-based configuration.
 * @param rules - The file-based configuration rules.
 * @param value - The value to match against the configuration rules.
 * @returns The rule corresponding to the matched value, or undefined if no match is found.
 */
exports.getRuleFromConfig = (rules, value) => {
    for (const key of Object.keys(rules)) {
        if (matches_1.matches(key, value)) {
            return rules[key];
        }
    }
    return undefined;
};
