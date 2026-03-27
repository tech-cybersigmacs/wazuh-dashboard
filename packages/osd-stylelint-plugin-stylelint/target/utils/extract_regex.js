"use strict";
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.extractRegex = void 0;
/**
 * Extracts a regular expression from the provided string value.
 * @param value - The string value to extract the regular expression from.
 * @returns The extracted regular expression if the value is a valid regex, otherwise undefined.
 */
exports.extractRegex = (value) => {
    if (!value.startsWith('/')) {
        return undefined;
    }
    const split = value.split('/');
    split.shift();
    const flags = split.pop();
    if (split.length === 0) {
        return undefined;
    }
    const pattern = split.join('/');
    return new RegExp(pattern, flags);
};
