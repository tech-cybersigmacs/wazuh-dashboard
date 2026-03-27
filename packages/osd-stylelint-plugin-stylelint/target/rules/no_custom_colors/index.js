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
const isOuiAuditEnabled = Boolean(process.env.OUI_AUDIT_ENABLED);
const { ruleMessages, report } = stylelint_1.default.utils;
const engine = utils_1.ComplianceEngine.default;
const ruleName = 'no_custom_colors';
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
            const parent = utils_1.getColorPropertyParent(decl);
            if (!parent) {
                return;
            }
            let shouldReport = false;
            const nodeInfo = {
                selector: parent.selector,
                prop: decl.prop,
                value: decl.value,
            };
            const reportInfo = {
                ruleName: `${__1.NAMESPACE}/${ruleName}`,
                result: postcssResult,
                node: decl,
                message: '',
            };
            if (isOuiAuditEnabled && !engine.isTracked(rules, nodeInfo)) {
                reportInfo.message = messages.expected(utils_1.getUntrackedMessage(nodeInfo));
                report(reportInfo);
                return;
            }
            const ruleObject = engine.getComplianceRule(rules, nodeInfo);
            if (!ruleObject) {
                if (isOuiAuditEnabled) {
                    reportInfo.message = messages.expected(utils_1.getTrackedMessage(nodeInfo));
                    report(reportInfo);
                }
                return;
            }
            shouldReport = !ruleObject.isComplaint;
            if (shouldReport && isAutoFixing && ruleObject.expected) {
                decl.value = ruleObject.expected;
                return;
            }
            if (!shouldReport) {
                return;
            }
            reportInfo.message = messages.expected(utils_1.getNotCompliantMessage(ruleObject.message));
            report(reportInfo);
        });
    };
};
ruleFunction.ruleName = ruleName;
ruleFunction.messages = messages;
// eslint-disable-next-line import/no-default-export
exports.default = ruleFunction;
