"use strict";
/*
 * Copyright OpenSearch Contributors
 *  SPDX-License-Identifier: Apache-2.0
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.createStripPromisesSerializer = void 0;
exports.createStripPromisesSerializer = () => ({
    serialize: (value) => value.replace(/("value": Promise) \{[^}]+}/gm, '$1 {}'),
    test: (value) => typeof value === 'string',
});
