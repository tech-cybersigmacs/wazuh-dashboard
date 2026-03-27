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
const tslib_1 = require("tslib");
const no_custom_colors_1 = tslib_1.__importDefault(require("./no_custom_colors"));
const no_modifying_global_selectors_1 = tslib_1.__importDefault(require("./no_modifying_global_selectors"));
const no_restricted_properties_1 = tslib_1.__importDefault(require("./no_restricted_properties"));
const no_restricted_values_1 = tslib_1.__importDefault(require("./no_restricted_values"));
// eslint-disable-next-line import/no-default-export
exports.default = {
    no_custom_colors: no_custom_colors_1.default,
    no_modifying_global_selectors: no_modifying_global_selectors_1.default,
    no_restricted_properties: no_restricted_properties_1.default,
    no_restricted_values: no_restricted_values_1.default,
};
