"use strict";

var _stream = require("stream");
var _common = require("../common");
var _observe_stdio = require("./observe_stdio");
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

it('notifies on every line, uncluding partial content at the end without a newline', async () => {
  const chunks = [`foo\nba`, `r\nb`, `az`];
  await expect((0, _common.allValuesFrom)((0, _observe_stdio.observeStdio$)(new _stream.Readable({
    read() {
      this.push(chunks.shift());
      if (!chunks.length) {
        this.push(null);
      }
    }
  })))).resolves.toMatchInlineSnapshot(`
          Array [
            "foo",
            "bar",
            "baz",
          ]
        `);
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfc3RyZWFtIiwicmVxdWlyZSIsIl9jb21tb24iLCJfb2JzZXJ2ZV9zdGRpbyIsIml0IiwiY2h1bmtzIiwiZXhwZWN0IiwiYWxsVmFsdWVzRnJvbSIsIm9ic2VydmVTdGRpbyQiLCJSZWFkYWJsZSIsInJlYWQiLCJwdXNoIiwic2hpZnQiLCJsZW5ndGgiLCJyZXNvbHZlcyIsInRvTWF0Y2hJbmxpbmVTbmFwc2hvdCJdLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9vcHRpbWl6ZXIvb2JzZXJ2ZV9zdGRpby50ZXN0LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuaW1wb3J0IHsgUmVhZGFibGUgfSBmcm9tICdzdHJlYW0nO1xuXG5pbXBvcnQgeyBhbGxWYWx1ZXNGcm9tIH0gZnJvbSAnLi4vY29tbW9uJztcblxuaW1wb3J0IHsgb2JzZXJ2ZVN0ZGlvJCB9IGZyb20gJy4vb2JzZXJ2ZV9zdGRpbyc7XG5cbml0KCdub3RpZmllcyBvbiBldmVyeSBsaW5lLCB1bmNsdWRpbmcgcGFydGlhbCBjb250ZW50IGF0IHRoZSBlbmQgd2l0aG91dCBhIG5ld2xpbmUnLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IGNodW5rcyA9IFtgZm9vXFxuYmFgLCBgclxcbmJgLCBgYXpgXTtcblxuICBhd2FpdCBleHBlY3QoXG4gICAgYWxsVmFsdWVzRnJvbShcbiAgICAgIG9ic2VydmVTdGRpbyQoXG4gICAgICAgIG5ldyBSZWFkYWJsZSh7XG4gICAgICAgICAgcmVhZCgpIHtcbiAgICAgICAgICAgIHRoaXMucHVzaChjaHVua3Muc2hpZnQoKSEpO1xuICAgICAgICAgICAgaWYgKCFjaHVua3MubGVuZ3RoKSB7XG4gICAgICAgICAgICAgIHRoaXMucHVzaChudWxsKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9LFxuICAgICAgICB9KVxuICAgICAgKVxuICAgIClcbiAgKS5yZXNvbHZlcy50b01hdGNoSW5saW5lU25hcHNob3QoYFxuICAgICAgICAgIEFycmF5IFtcbiAgICAgICAgICAgIFwiZm9vXCIsXG4gICAgICAgICAgICBcImJhclwiLFxuICAgICAgICAgICAgXCJiYXpcIixcbiAgICAgICAgICBdXG4gICAgICAgIGApO1xufSk7XG4iXSwibWFwcGluZ3MiOiI7O0FBOEJBLElBQUFBLE9BQUEsR0FBQUMsT0FBQTtBQUVBLElBQUFDLE9BQUEsR0FBQUQsT0FBQTtBQUVBLElBQUFFLGNBQUEsR0FBQUYsT0FBQTtBQWxDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBUUFHLEVBQUUsQ0FBQyxnRkFBZ0YsRUFBRSxZQUFZO0VBQy9GLE1BQU1DLE1BQU0sR0FBRyxDQUFFLFNBQVEsRUFBRyxNQUFLLEVBQUcsSUFBRyxDQUFDO0VBRXhDLE1BQU1DLE1BQU0sQ0FDVixJQUFBQyxxQkFBYSxFQUNYLElBQUFDLDRCQUFhLEVBQ1gsSUFBSUMsZ0JBQVEsQ0FBQztJQUNYQyxJQUFJQSxDQUFBLEVBQUc7TUFDTCxJQUFJLENBQUNDLElBQUksQ0FBQ04sTUFBTSxDQUFDTyxLQUFLLENBQUMsQ0FBRSxDQUFDO01BQzFCLElBQUksQ0FBQ1AsTUFBTSxDQUFDUSxNQUFNLEVBQUU7UUFDbEIsSUFBSSxDQUFDRixJQUFJLENBQUMsSUFBSSxDQUFDO01BQ2pCO0lBQ0Y7RUFDRixDQUFDLENBQ0gsQ0FDRixDQUNGLENBQUMsQ0FBQ0csUUFBUSxDQUFDQyxxQkFBcUIsQ0FBRTtBQUNwQztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBUyxDQUFDO0FBQ1YsQ0FBQyxDQUFDIn0=