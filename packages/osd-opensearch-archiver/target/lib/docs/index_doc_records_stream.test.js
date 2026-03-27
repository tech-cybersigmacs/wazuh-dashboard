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
const expect_1 = tslib_1.__importDefault(require("@osd/expect"));
const bluebird_1 = require("bluebird");
const streams_1 = require("../streams");
const progress_1 = require("../progress");
const index_doc_records_stream_1 = require("./index_doc_records_stream");
const test_stubs_1 = require("./test_stubs");
const recordsToBulkBody = (records) => {
    return records.reduce((acc, record) => {
        const { index, id, source } = record.value;
        return [
            ...acc,
            {
                index: {
                    _index: index,
                    // TODO: verify no BWC issues here
                    // Removed: https://github.com/opensearch-project/OpenSearch/pull/2239
                    // _type: type,
                    _id: id,
                },
            },
            source,
        ];
    }, []);
};
describe('opensearchArchiver: createIndexDocRecordsStream()', () => {
    it('consumes doc records and sends to `_bulk` api', async () => {
        const records = test_stubs_1.createPersonDocRecords(1);
        const client = test_stubs_1.createStubClient([
            async (name, params) => {
                expect_1.default(name).to.be('bulk');
                expect_1.default(params).to.eql({ body: recordsToBulkBody(records) });
                return {
                    body: {
                        ok: true,
                    },
                };
            },
        ]);
        const stats = test_stubs_1.createStubStats();
        const progress = new progress_1.Progress();
        await streams_1.createPromiseFromStreams([
            streams_1.createListStream(records),
            index_doc_records_stream_1.createIndexDocRecordsStream(client, stats, progress),
        ]);
        client.assertNoPendingResponses();
        expect_1.default(progress.getComplete()).to.be(1);
        expect_1.default(progress.getTotal()).to.be(undefined);
    });
    it('consumes multiple doc records and sends to `_bulk` api together', async () => {
        const records = test_stubs_1.createPersonDocRecords(10);
        const client = test_stubs_1.createStubClient([
            async (name, params) => {
                expect_1.default(name).to.be('bulk');
                expect_1.default(params).to.eql({ body: recordsToBulkBody(records.slice(0, 1)) });
                return {
                    body: {
                        ok: true,
                    },
                };
            },
            async (name, params) => {
                expect_1.default(name).to.be('bulk');
                expect_1.default(params).to.eql({ body: recordsToBulkBody(records.slice(1)) });
                return {
                    body: {
                        ok: true,
                    },
                };
            },
        ]);
        const stats = test_stubs_1.createStubStats();
        const progress = new progress_1.Progress();
        await streams_1.createPromiseFromStreams([
            streams_1.createListStream(records),
            index_doc_records_stream_1.createIndexDocRecordsStream(client, stats, progress),
        ]);
        client.assertNoPendingResponses();
        expect_1.default(progress.getComplete()).to.be(10);
        expect_1.default(progress.getTotal()).to.be(undefined);
    });
    it('waits until request is complete before sending more', async () => {
        const records = test_stubs_1.createPersonDocRecords(10);
        const stats = test_stubs_1.createStubStats();
        const start = Date.now();
        const delayMs = 1234;
        const client = test_stubs_1.createStubClient([
            async (name, params) => {
                expect_1.default(name).to.be('bulk');
                expect_1.default(params).to.eql({ body: recordsToBulkBody(records.slice(0, 1)) });
                await bluebird_1.delay(delayMs);
                return {
                    body: {
                        ok: true,
                    },
                };
            },
            async (name, params) => {
                expect_1.default(name).to.be('bulk');
                expect_1.default(params).to.eql({ body: recordsToBulkBody(records.slice(1)) });
                expect_1.default(Date.now() - start).to.not.be.lessThan(delayMs);
                return {
                    body: {
                        ok: true,
                    },
                };
            },
        ]);
        const progress = new progress_1.Progress();
        await streams_1.createPromiseFromStreams([
            streams_1.createListStream(records),
            index_doc_records_stream_1.createIndexDocRecordsStream(client, stats, progress),
        ]);
        client.assertNoPendingResponses();
        expect_1.default(progress.getComplete()).to.be(10);
        expect_1.default(progress.getTotal()).to.be(undefined);
    });
    it('sends a maximum of 300 documents at a time', async () => {
        const records = test_stubs_1.createPersonDocRecords(301);
        const stats = test_stubs_1.createStubStats();
        const client = test_stubs_1.createStubClient([
            async (name, params) => {
                expect_1.default(name).to.be('bulk');
                expect_1.default(params.body.length).to.eql(1 * 2);
                return {
                    body: {
                        ok: true,
                    },
                };
            },
            async (name, params) => {
                expect_1.default(name).to.be('bulk');
                expect_1.default(params.body.length).to.eql(299 * 2);
                return {
                    body: {
                        ok: true,
                    },
                };
            },
            async (name, params) => {
                expect_1.default(name).to.be('bulk');
                expect_1.default(params.body.length).to.eql(1 * 2);
                return {
                    body: {
                        ok: true,
                    },
                };
            },
        ]);
        const progress = new progress_1.Progress();
        await streams_1.createPromiseFromStreams([
            streams_1.createListStream(records),
            index_doc_records_stream_1.createIndexDocRecordsStream(client, stats, progress),
        ]);
        client.assertNoPendingResponses();
        expect_1.default(progress.getComplete()).to.be(301);
        expect_1.default(progress.getTotal()).to.be(undefined);
    });
    it('emits an error if any request fails', async () => {
        const records = test_stubs_1.createPersonDocRecords(2);
        const stats = test_stubs_1.createStubStats();
        const client = test_stubs_1.createStubClient([
            async () => ({ body: { ok: true } }),
            async () => ({ body: { errors: true, forcedError: true } }),
        ]);
        const progress = new progress_1.Progress();
        try {
            await streams_1.createPromiseFromStreams([
                streams_1.createListStream(records),
                index_doc_records_stream_1.createIndexDocRecordsStream(client, stats, progress),
            ]);
            throw new Error('expected stream to emit error');
        }
        catch (err) {
            const { message } = err;
            expect_1.default(message).to.match(/"forcedError":\s*true/);
        }
        client.assertNoPendingResponses();
        expect_1.default(progress.getComplete()).to.be(1);
        expect_1.default(progress.getTotal()).to.be(undefined);
    });
});
//# sourceMappingURL=index_doc_records_stream.test.js.map