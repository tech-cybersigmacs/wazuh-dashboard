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
exports.createStubClient = exports.createPersonDocRecords = exports.createStubStats = void 0;
const tslib_1 = require("tslib");
const sinon_1 = tslib_1.__importDefault(require("sinon"));
const chance_1 = tslib_1.__importDefault(require("chance"));
const lodash_1 = require("lodash");
const chance = new chance_1.default();
exports.createStubStats = () => ({
    indexedDoc: sinon_1.default.stub(),
    archivedDoc: sinon_1.default.stub(),
});
exports.createPersonDocRecords = (n) => lodash_1.times(n, () => ({
    type: 'doc',
    value: {
        index: 'people',
        type: 'person',
        id: chance.natural(),
        source: {
            name: chance.name(),
            birthday: chance.birthday(),
            ssn: chance.ssn(),
        },
    },
}));
exports.createStubClient = (responses = []) => {
    const createStubClientMethod = (name) => sinon_1.default.spy(async (params) => {
        if (responses.length === 0) {
            throw new Error(`unexpected client.${name} call`);
        }
        const response = responses.shift();
        return await response(name, params);
    });
    return {
        search: createStubClientMethod('search'),
        scroll: createStubClientMethod('scroll'),
        bulk: createStubClientMethod('bulk'),
        assertNoPendingResponses() {
            if (responses.length) {
                throw new Error(`There are ${responses.length} unsent responses.`);
            }
        },
    };
};
//# sourceMappingURL=test_stubs.js.map