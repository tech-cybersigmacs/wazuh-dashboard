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
exports.createIndexDocRecordsStream = void 0;
const stream_1 = require("stream");
function createIndexDocRecordsStream(client, stats, progress, useCreate = false) {
    async function indexDocs(docs) {
        const body = [];
        const operation = useCreate === true ? 'create' : 'index';
        docs.forEach((doc) => {
            stats.indexedDoc(doc.index);
            body.push({
                [operation]: {
                    _index: doc.index,
                    // TODO: verify no BWC issues here
                    // Removed: https://github.com/opensearch-project/OpenSearch/pull/2239
                    // _type: doc.type,
                    _id: doc.id,
                },
            }, doc.source);
        });
        const resp = await client.bulk({ body }, { requestTimeout: 2 * 60 * 1000 });
        if (resp.body.errors) {
            throw new Error(`Failed to index all documents: ${JSON.stringify(resp, null, 2)}`);
        }
    }
    return new stream_1.Writable({
        highWaterMark: 300,
        objectMode: true,
        async write(record, enc, callback) {
            try {
                await indexDocs([record.value]);
                progress.addToComplete(1);
                callback(null);
            }
            catch (err) {
                callback(err);
            }
        },
        async writev(chunks, callback) {
            try {
                await indexDocs(chunks.map(({ chunk: record }) => record.value));
                progress.addToComplete(chunks.length);
                callback(null);
            }
            catch (err) {
                callback(err);
            }
        },
    });
}
exports.createIndexDocRecordsStream = createIndexDocRecordsStream;
//# sourceMappingURL=index_doc_records_stream.js.map