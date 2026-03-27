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
exports.NAMESPACE = void 0;
const tslib_1 = require("tslib");
const stylelint_1 = tslib_1.__importDefault(require("stylelint"));
const rules_1 = tslib_1.__importDefault(require("./rules"));
exports.NAMESPACE = '@osd/stylelint';
const rulesPlugins = Object.keys(rules_1.default).map((ruleName) => {
    return stylelint_1.default.createPlugin(`${exports.NAMESPACE}/${ruleName}`, rules_1.default[ruleName]);
});
// eslint-disable-next-line import/no-default-export
exports.default = rulesPlugins;
