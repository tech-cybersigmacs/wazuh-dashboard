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
exports.parseLogLevel = exports.pickLevelFromFlags = void 0;
const LEVELS = ['silent', 'error', 'warning', 'info', 'debug', 'verbose'];
function pickLevelFromFlags(flags, options = {}) {
    if (flags.verbose)
        return 'verbose';
    if (flags.debug)
        return 'debug';
    if (flags.quiet)
        return 'error';
    if (flags.silent)
        return 'silent';
    return options.default || 'info';
}
exports.pickLevelFromFlags = pickLevelFromFlags;
function parseLogLevel(name) {
    const i = LEVELS.indexOf(name);
    if (i === -1) {
        const msg = `Invalid log level "${name}" ` + `(expected one of ${LEVELS.join(',')})`;
        throw new Error(msg);
    }
    const flags = {};
    LEVELS.forEach((level, levelI) => {
        flags[level] = levelI <= i;
    });
    return {
        name,
        flags: flags,
    };
}
exports.parseLogLevel = parseLogLevel;
