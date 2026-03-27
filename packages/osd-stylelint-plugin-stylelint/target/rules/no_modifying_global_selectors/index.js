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
const stylelint_1 = tslib_1.__importDefault(require("stylelint"));
const __1 = require("../..");
const utils_1 = require("../../utils");
const { ruleMessages, report } = stylelint_1.default.utils;
const ruleName = 'no_modifying_global_selectors';
const messages = ruleMessages(ruleName, {
    expected: (message) => `${message}`,
});
const ruleFunction = (primaryOption, secondaryOptionObject, context) => {
    return (postcssRoot, postcssResult) => {
        const validOptions = utils_1.isValidOptions(postcssResult, ruleName, primaryOption);
        if (!validOptions) {
            return;
        }
        const rules = utils_1.getRulesFromConfig(primaryOption.config);
        const isAutoFixing = Boolean(context.fix);
        postcssRoot.walkRules((rule) => {
            const selectorRule = utils_1.getRuleFromConfig(rules, rule.selector);
            if (!selectorRule) {
                return;
            }
            let shouldReport = false;
            const file = postcssRoot.source?.input.file;
            if (!file) {
                return;
            }
            const approvedFiles = selectorRule.approved;
            const reportInfo = {
                ruleName: `${__1.NAMESPACE}/${ruleName}`,
                result: postcssResult,
                node: rule,
                message: '',
            };
            if (approvedFiles) {
                shouldReport = !approvedFiles.some((inspectedFile) => {
                    return file.includes(inspectedFile);
                });
            }
            if (shouldReport && isAutoFixing) {
                rule.remove();
                return;
            }
            if (!shouldReport) {
                return;
            }
            reportInfo.message = messages.expected(utils_1.getNotCompliantMessage(`Modifying the global selector "${rule.selector}" is not allowed.`, selectorRule.explanation));
            report(reportInfo);
        });
    };
};
ruleFunction.ruleName = ruleName;
ruleFunction.messages = messages;
// eslint-disable-next-line import/no-default-export
exports.default = ruleFunction;
