"use strict";
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.matches = void 0;
const extract_regex_1 = require("./extract_regex");
/**
 * Checks if a given value matches a specified pattern.
 *
 * @param matcher - The pattern to match against (can be a string or regex).
 * @param value - The value to check for a match.
 * @returns {boolean} - A boolean indicating whether the value matches the pattern.
 */
exports.matches = (matcher, value) => {
    const regex = extract_regex_1.extractRegex(matcher);
    if (!regex) {
        return value === matcher;
    }
    return regex.test(value);
};
