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
/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
const sinon_1 = tslib_1.__importDefault(require("sinon"));
const streams_1 = require("../streams");
const delete_index_stream_1 = require("./delete_index_stream");
const test_stubs_1 = require("./test_stubs");
const log = test_stubs_1.createStubLogger();
describe('opensearchArchiver: createDeleteIndexStream()', () => {
    it('deletes the index without checking if it exists', async () => {
        const stats = test_stubs_1.createStubStats();
        const client = test_stubs_1.createStubClient([]);
        await streams_1.createPromiseFromStreams([
            streams_1.createListStream([test_stubs_1.createStubIndexRecord('index1')]),
            delete_index_stream_1.createDeleteIndexStream(client, stats, log, []),
        ]);
        sinon_1.default.assert.notCalled(stats.deletedIndex);
        sinon_1.default.assert.notCalled(client.indices.create);
        sinon_1.default.assert.calledOnce(client.indices.delete);
        sinon_1.default.assert.notCalled(client.indices.exists);
    });
    it('reports the delete when the index existed', async () => {
        const stats = test_stubs_1.createStubStats();
        const client = test_stubs_1.createStubClient(['index1']);
        await streams_1.createPromiseFromStreams([
            streams_1.createListStream([test_stubs_1.createStubIndexRecord('index1')]),
            delete_index_stream_1.createDeleteIndexStream(client, stats, log, []),
        ]);
        sinon_1.default.assert.calledOnce(stats.deletedIndex);
        sinon_1.default.assert.notCalled(client.indices.create);
        sinon_1.default.assert.calledOnce(client.indices.delete);
        sinon_1.default.assert.notCalled(client.indices.exists);
    });
});
//# sourceMappingURL=delete_index_stream.test.js.map