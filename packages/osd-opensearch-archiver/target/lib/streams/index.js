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
exports.createFilterStream = exports.createReplaceStream = exports.createMapStream = exports.createConcatStream = exports.createPromiseFromStreams = exports.createReduceStream = exports.createListStream = exports.createSplitStream = exports.createIntersperseStream = exports.concatStreamProviders = void 0;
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
var concat_stream_providers_1 = require("./concat_stream_providers");
Object.defineProperty(exports, "concatStreamProviders", { enumerable: true, get: function () { return concat_stream_providers_1.concatStreamProviders; } });
var intersperse_stream_1 = require("./intersperse_stream");
Object.defineProperty(exports, "createIntersperseStream", { enumerable: true, get: function () { return intersperse_stream_1.createIntersperseStream; } });
var split_stream_1 = require("./split_stream");
Object.defineProperty(exports, "createSplitStream", { enumerable: true, get: function () { return split_stream_1.createSplitStream; } });
var list_stream_1 = require("./list_stream");
Object.defineProperty(exports, "createListStream", { enumerable: true, get: function () { return list_stream_1.createListStream; } });
var reduce_stream_1 = require("./reduce_stream");
Object.defineProperty(exports, "createReduceStream", { enumerable: true, get: function () { return reduce_stream_1.createReduceStream; } });
var promise_from_streams_1 = require("./promise_from_streams");
Object.defineProperty(exports, "createPromiseFromStreams", { enumerable: true, get: function () { return promise_from_streams_1.createPromiseFromStreams; } });
var concat_stream_1 = require("./concat_stream");
Object.defineProperty(exports, "createConcatStream", { enumerable: true, get: function () { return concat_stream_1.createConcatStream; } });
var map_stream_1 = require("./map_stream");
Object.defineProperty(exports, "createMapStream", { enumerable: true, get: function () { return map_stream_1.createMapStream; } });
var replace_stream_1 = require("./replace_stream");
Object.defineProperty(exports, "createReplaceStream", { enumerable: true, get: function () { return replace_stream_1.createReplaceStream; } });
var filter_stream_1 = require("./filter_stream");
Object.defineProperty(exports, "createFilterStream", { enumerable: true, get: function () { return filter_stream_1.createFilterStream; } });
//# sourceMappingURL=index.js.map