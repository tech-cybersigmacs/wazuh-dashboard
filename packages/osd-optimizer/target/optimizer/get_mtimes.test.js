"use strict";

var _get_mtimes = require("./get_mtimes");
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

jest.mock('fs');
const {
  stat
} = jest.requireMock('fs');
it('returns mtimes Map', async () => {
  stat.mockImplementation((path, cb) => {
    if (path.includes('missing')) {
      const error = new Error('file not found');
      error.code = 'ENOENT';
      cb(error);
    } else {
      cb(null, {
        mtimeMs: 1234
      });
    }
  });
  await expect((0, _get_mtimes.getMtimes)(['/foo/bar', '/foo/missing', '/foo/baz', '/foo/bar'])).resolves.toMatchInlineSnapshot(`
    Map {
      "/foo/bar" => 1234,
      "/foo/baz" => 1234,
    }
  `);
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfZ2V0X210aW1lcyIsInJlcXVpcmUiLCJqZXN0IiwibW9jayIsInN0YXQiLCJyZXF1aXJlTW9jayIsIml0IiwibW9ja0ltcGxlbWVudGF0aW9uIiwicGF0aCIsImNiIiwiaW5jbHVkZXMiLCJlcnJvciIsIkVycm9yIiwiY29kZSIsIm10aW1lTXMiLCJleHBlY3QiLCJnZXRNdGltZXMiLCJyZXNvbHZlcyIsInRvTWF0Y2hJbmxpbmVTbmFwc2hvdCJdLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9vcHRpbWl6ZXIvZ2V0X210aW1lcy50ZXN0LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuamVzdC5tb2NrKCdmcycpO1xuXG5pbXBvcnQgeyBnZXRNdGltZXMgfSBmcm9tICcuL2dldF9tdGltZXMnO1xuXG5jb25zdCB7IHN0YXQgfTogeyBzdGF0OiBqZXN0Lk1vY2sgfSA9IGplc3QucmVxdWlyZU1vY2soJ2ZzJyk7XG5cbml0KCdyZXR1cm5zIG10aW1lcyBNYXAnLCBhc3luYyAoKSA9PiB7XG4gIHN0YXQubW9ja0ltcGxlbWVudGF0aW9uKChwYXRoLCBjYikgPT4ge1xuICAgIGlmIChwYXRoLmluY2x1ZGVzKCdtaXNzaW5nJykpIHtcbiAgICAgIGNvbnN0IGVycm9yID0gbmV3IEVycm9yKCdmaWxlIG5vdCBmb3VuZCcpO1xuICAgICAgKGVycm9yIGFzIGFueSkuY29kZSA9ICdFTk9FTlQnO1xuICAgICAgY2IoZXJyb3IpO1xuICAgIH0gZWxzZSB7XG4gICAgICBjYihudWxsLCB7XG4gICAgICAgIG10aW1lTXM6IDEyMzQsXG4gICAgICB9KTtcbiAgICB9XG4gIH0pO1xuXG4gIGF3YWl0IGV4cGVjdChnZXRNdGltZXMoWycvZm9vL2JhcicsICcvZm9vL21pc3NpbmcnLCAnL2Zvby9iYXonLCAnL2Zvby9iYXInXSkpLnJlc29sdmVzXG4gICAgLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgTWFwIHtcbiAgICAgIFwiL2Zvby9iYXJcIiA9PiAxMjM0LFxuICAgICAgXCIvZm9vL2JhelwiID0+IDEyMzQsXG4gICAgfVxuICBgKTtcbn0pO1xuIl0sIm1hcHBpbmdzIjoiOztBQWdDQSxJQUFBQSxXQUFBLEdBQUFDLE9BQUE7QUFoQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBQyxJQUFJLENBQUNDLElBQUksQ0FBQyxJQUFJLENBQUM7QUFJZixNQUFNO0VBQUVDO0FBQTBCLENBQUMsR0FBR0YsSUFBSSxDQUFDRyxXQUFXLENBQUMsSUFBSSxDQUFDO0FBRTVEQyxFQUFFLENBQUMsb0JBQW9CLEVBQUUsWUFBWTtFQUNuQ0YsSUFBSSxDQUFDRyxrQkFBa0IsQ0FBQyxDQUFDQyxJQUFJLEVBQUVDLEVBQUUsS0FBSztJQUNwQyxJQUFJRCxJQUFJLENBQUNFLFFBQVEsQ0FBQyxTQUFTLENBQUMsRUFBRTtNQUM1QixNQUFNQyxLQUFLLEdBQUcsSUFBSUMsS0FBSyxDQUFDLGdCQUFnQixDQUFDO01BQ3hDRCxLQUFLLENBQVNFLElBQUksR0FBRyxRQUFRO01BQzlCSixFQUFFLENBQUNFLEtBQUssQ0FBQztJQUNYLENBQUMsTUFBTTtNQUNMRixFQUFFLENBQUMsSUFBSSxFQUFFO1FBQ1BLLE9BQU8sRUFBRTtNQUNYLENBQUMsQ0FBQztJQUNKO0VBQ0YsQ0FBQyxDQUFDO0VBRUYsTUFBTUMsTUFBTSxDQUFDLElBQUFDLHFCQUFTLEVBQUMsQ0FBQyxVQUFVLEVBQUUsY0FBYyxFQUFFLFVBQVUsRUFBRSxVQUFVLENBQUMsQ0FBQyxDQUFDLENBQUNDLFFBQVEsQ0FDbkZDLHFCQUFxQixDQUFFO0FBQzVCO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRyxDQUFDO0FBQ0osQ0FBQyxDQUFDIn0=