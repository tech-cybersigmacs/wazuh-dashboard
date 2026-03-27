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
exports.createStubClient = exports.createStubDocRecord = exports.createStubIndexRecord = exports.createStubLogger = exports.createStubStats = void 0;
const tslib_1 = require("tslib");
const sinon_1 = tslib_1.__importDefault(require("sinon"));
exports.createStubStats = () => ({
    createdIndex: sinon_1.default.stub(),
    createdAliases: sinon_1.default.stub(),
    deletedIndex: sinon_1.default.stub(),
    skippedIndex: sinon_1.default.stub(),
    archivedIndex: sinon_1.default.stub(),
    getTestSummary() {
        const summary = {};
        Object.keys(this).forEach((key) => {
            if (this[key].callCount) {
                summary[key] = this[key].callCount;
            }
        });
        return summary;
    },
});
exports.createStubLogger = () => ({
    debug: sinon_1.default.stub(),
    info: sinon_1.default.stub(),
    success: sinon_1.default.stub(),
    warning: sinon_1.default.stub(),
    error: sinon_1.default.stub(),
});
exports.createStubIndexRecord = (index, aliases = {}) => ({
    type: 'index',
    value: { index, aliases },
});
exports.createStubDocRecord = (index, id) => ({
    type: 'doc',
    value: { index, id },
});
const createOpenSearchClientError = (errorType) => {
    const err = new Error(`OpenSearch Client Error Stub "${errorType}"`);
    err.body = {
        error: {
            type: errorType,
        },
    };
    return err;
};
const indexAlias = (aliases, index) => Object.keys(aliases).find((k) => aliases[k] === index);
exports.createStubClient = (existingIndices = [], aliases = {}) => ({
    indices: {
        get: sinon_1.default.spy(async ({ index }) => {
            if (!existingIndices.includes(index)) {
                throw createOpenSearchClientError('index_not_found_exception');
            }
            return {
                [index]: {
                    mappings: {},
                    settings: {},
                },
            };
        }),
        existsAlias: sinon_1.default.spy(({ name }) => {
            return Promise.resolve(aliases.hasOwnProperty(name));
        }),
        getAlias: sinon_1.default.spy(async ({ index, name }) => {
            if (index && existingIndices.indexOf(index) >= 0) {
                const result = indexAlias(aliases, index);
                return { body: { [index]: { aliases: result ? { [result]: {} } : {} } } };
            }
            if (name && aliases[name]) {
                return { body: { [aliases[name]]: { aliases: { [name]: {} } } } };
            }
            return { statusCode: 404 };
        }),
        updateAliases: sinon_1.default.spy(async ({ body }) => {
            body.actions.forEach(({ add: { index, alias } }) => {
                if (!existingIndices.includes(index)) {
                    throw createOpenSearchClientError('index_not_found_exception');
                }
                existingIndices.push({ index, alias });
            });
            return { ok: true };
        }),
        create: sinon_1.default.spy(async ({ index }) => {
            if (existingIndices.includes(index) || aliases.hasOwnProperty(index)) {
                throw createOpenSearchClientError('resource_already_exists_exception');
            }
            else {
                existingIndices.push(index);
                return { ok: true };
            }
        }),
        delete: sinon_1.default.spy(async ({ index }) => {
            const indices = Array.isArray(index) ? index : [index];
            if (indices.every((ix) => existingIndices.includes(ix))) {
                // Delete aliases associated with our indices
                indices.forEach((ix) => {
                    const alias = Object.keys(aliases).find((k) => aliases[k] === ix);
                    if (alias) {
                        delete aliases[alias];
                    }
                });
                indices.forEach((ix) => existingIndices.splice(existingIndices.indexOf(ix), 1));
                return { ok: true };
            }
            else {
                throw createOpenSearchClientError('index_not_found_exception');
            }
        }),
        exists: sinon_1.default.spy(async () => {
            throw new Error('Do not use indices.exists(). React to errors instead.');
        }),
    },
});
//# sourceMappingURL=test_stubs.js.map