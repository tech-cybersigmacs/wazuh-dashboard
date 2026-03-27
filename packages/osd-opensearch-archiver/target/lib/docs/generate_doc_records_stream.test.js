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
const expect_1 = tslib_1.__importDefault(require("@osd/expect"));
const bluebird_1 = require("bluebird");
const streams_1 = require("../streams");
const generate_doc_records_stream_1 = require("./generate_doc_records_stream");
const progress_1 = require("../progress");
const test_stubs_1 = require("./test_stubs");
describe('opensearchArchiver: createGenerateDocRecordsStream()', () => {
    it('scolls 1000 documents at a time', async () => {
        const stats = test_stubs_1.createStubStats();
        const client = test_stubs_1.createStubClient([
            (name, params) => {
                expect_1.default(name).to.be('search');
                expect_1.default(params).to.have.property('index', 'logstash-*');
                expect_1.default(params).to.have.property('size', 1000);
                return {
                    body: {
                        hits: {
                            total: 0,
                            hits: [],
                        },
                    },
                };
            },
        ]);
        const progress = new progress_1.Progress();
        await streams_1.createPromiseFromStreams([
            streams_1.createListStream(['logstash-*']),
            generate_doc_records_stream_1.createGenerateDocRecordsStream({ client, stats, progress }),
        ]);
        expect_1.default(progress.getTotal()).to.be(0);
        expect_1.default(progress.getComplete()).to.be(0);
    });
    it('uses a 1 minute scroll timeout', async () => {
        const stats = test_stubs_1.createStubStats();
        const client = test_stubs_1.createStubClient([
            (name, params) => {
                expect_1.default(name).to.be('search');
                expect_1.default(params).to.have.property('index', 'logstash-*');
                expect_1.default(params).to.have.property('scroll', '1m');
                expect_1.default(params).to.have.property('rest_total_hits_as_int', true);
                return {
                    body: {
                        hits: {
                            total: 0,
                            hits: [],
                        },
                    },
                };
            },
        ]);
        const progress = new progress_1.Progress();
        await streams_1.createPromiseFromStreams([
            streams_1.createListStream(['logstash-*']),
            generate_doc_records_stream_1.createGenerateDocRecordsStream({ client, stats, progress }),
        ]);
        expect_1.default(progress.getTotal()).to.be(0);
        expect_1.default(progress.getComplete()).to.be(0);
    });
    it('consumes index names and scrolls completely before continuing', async () => {
        const stats = test_stubs_1.createStubStats();
        let checkpoint = Date.now();
        const client = test_stubs_1.createStubClient([
            async (name, params) => {
                expect_1.default(name).to.be('search');
                expect_1.default(params).to.have.property('index', 'index1');
                await bluebird_1.delay(200);
                return {
                    body: {
                        _scroll_id: 'index1ScrollId',
                        hits: { total: 2, hits: [{ _id: 1, _index: '.opensearch_dashboards_1' }] },
                    },
                };
            },
            async (name, params) => {
                expect_1.default(name).to.be('scroll');
                expect_1.default(params).to.have.property('scroll_id', 'index1ScrollId');
                expect_1.default(Date.now() - checkpoint).to.not.be.lessThan(200);
                checkpoint = Date.now();
                await bluebird_1.delay(200);
                return { body: { hits: { total: 2, hits: [{ _id: 2, _index: 'foo' }] } } };
            },
            async (name, params) => {
                expect_1.default(name).to.be('search');
                expect_1.default(params).to.have.property('index', 'index2');
                expect_1.default(Date.now() - checkpoint).to.not.be.lessThan(200);
                checkpoint = Date.now();
                await bluebird_1.delay(200);
                return { body: { hits: { total: 0, hits: [] } } };
            },
        ]);
        const progress = new progress_1.Progress();
        const docRecords = await streams_1.createPromiseFromStreams([
            streams_1.createListStream(['index1', 'index2']),
            generate_doc_records_stream_1.createGenerateDocRecordsStream({ client, stats, progress }),
            streams_1.createConcatStream([]),
        ]);
        expect_1.default(docRecords).to.eql([
            {
                type: 'doc',
                value: {
                    index: '.opensearch_dashboards_1',
                    // TODO: verify no BWC issues here
                    // Removed: https://github.com/opensearch-project/OpenSearch/pull/2239
                    // type: undefined,
                    id: 1,
                    source: undefined,
                },
            },
            {
                type: 'doc',
                value: {
                    index: 'foo',
                    // TODO: verify no BWC issues here
                    // Removed: https://github.com/opensearch-project/OpenSearch/pull/2239
                    // type: undefined,
                    id: 2,
                    source: undefined,
                },
            },
        ]);
        sinon_1.default.assert.calledTwice(stats.archivedDoc);
        expect_1.default(progress.getTotal()).to.be(2);
        expect_1.default(progress.getComplete()).to.be(2);
    });
});
//# sourceMappingURL=generate_doc_records_stream.test.js.map