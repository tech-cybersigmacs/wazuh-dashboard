"use strict";
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */
Object.defineProperty(exports, "__esModule", { value: true });
const tslib_1 = require("tslib");
const stylelint_1 = tslib_1.__importDefault(require("stylelint"));
const __1 = require("../..");
const utils_1 = require("../../utils");
const { ruleMessages, report } = stylelint_1.default.utils;
const ruleName = 'no_restricted_properties';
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
        postcssRoot.walkDecls((decl) => {
            const propertyRule = utils_1.getRuleFromConfig(rules, decl.prop);
            if (!propertyRule) {
                return;
            }
            let shouldReport = false;
            const file = postcssRoot.source?.input.file;
            if (!file) {
                return;
            }
            const approvedFiles = propertyRule.approved;
            const reportInfo = {
                ruleName: `${__1.NAMESPACE}/${ruleName}`,
                result: postcssResult,
                node: decl,
                message: '',
            };
            if (approvedFiles) {
                shouldReport = !approvedFiles.some((inspectedFile) => {
                    return file.includes(inspectedFile);
                });
            }
            if (shouldReport && isAutoFixing) {
                decl.remove();
                return;
            }
            if (!shouldReport) {
                return;
            }
            reportInfo.message = messages.expected(utils_1.getNotCompliantMessage(`Specifying the "${decl.prop}" property is not allowed.`, propertyRule.explanation));
            report(reportInfo);
        });
    };
};
ruleFunction.ruleName = ruleName;
ruleFunction.messages = messages;
// eslint-disable-next-line import/no-default-export
exports.default = ruleFunction;
