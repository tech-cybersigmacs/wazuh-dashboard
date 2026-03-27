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
exports.isValidOptions = void 0;
const tslib_1 = require("tslib");
const stylelint_1 = tslib_1.__importDefault(require("stylelint"));
const { validateOptions } = stylelint_1.default.utils;
/**
 * Validates options for a Stylelint rule.
 *
 * @param postcssResult - The PostCSS result object.
 * @param ruleName - The name of the Stylelint rule.
 * @param primaryOption - The primary option for the rule.
 * @returns {boolean} - A boolean indicating whether the options are valid.
 */
exports.isValidOptions = (postcssResult, ruleName, primaryOption) => {
    return validateOptions(postcssResult, ruleName, {
        actual: primaryOption,
        possible: {
            config: [(input) => typeof input === 'string'],
        },
    });
};
