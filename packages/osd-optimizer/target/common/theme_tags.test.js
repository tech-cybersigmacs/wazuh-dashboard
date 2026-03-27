"use strict";

var _theme_tags = require("./theme_tags");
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

it('returns default tags when passed undefined', () => {
  expect((0, _theme_tags.parseThemeTags)()).toMatchInlineSnapshot(`
    Array [
      "v7dark",
      "v7light",
      "v8dark",
      "v8light",
    ]
  `);
});
it('returns all tags when passed *', () => {
  expect((0, _theme_tags.parseThemeTags)('*')).toMatchInlineSnapshot(`
    Array [
      "v7dark",
      "v7light",
      "v8dark",
      "v8light",
    ]
  `);
});
it('returns specific tag when passed a single value', () => {
  expect((0, _theme_tags.parseThemeTags)('v8light')).toMatchInlineSnapshot(`
    Array [
      "v8light",
    ]
  `);
});
it('returns specific tags when passed a comma separated list', () => {
  expect((0, _theme_tags.parseThemeTags)('v8light, v7dark,v7light')).toMatchInlineSnapshot(`
    Array [
      "v7dark",
      "v7light",
      "v8light",
    ]
  `);
});
it('returns specific tags when passed an array', () => {
  expect((0, _theme_tags.parseThemeTags)(['v8light', 'v7light'])).toMatchInlineSnapshot(`
    Array [
      "v7light",
      "v8light",
    ]
  `);
});
it('throws when an invalid tag is in the array', () => {
  expect(() => (0, _theme_tags.parseThemeTags)(['v8light', 'v7light', 'bar'])).toThrowErrorMatchingInlineSnapshot(`"Invalid theme tags [bar], options: [v7dark, v7light, v8dark, v8light]"`);
});
it('throws when an invalid tags in comma separated list', () => {
  expect(() => (0, _theme_tags.parseThemeTags)('v8light ,v7light,bar,box ')).toThrowErrorMatchingInlineSnapshot(`"Invalid theme tags [bar, box], options: [v7dark, v7light, v8dark, v8light]"`);
});
it('returns tags in alphabetical order', () => {
  const tags = (0, _theme_tags.parseThemeTags)(['v7light', 'v8light']);
  expect(tags).toEqual(tags.slice().sort((a, b) => a.localeCompare(b)));
});
it('returns an immutable array', () => {
  expect(() => {
    const tags = (0, _theme_tags.parseThemeTags)('v8light');
    // @ts-expect-error
    tags.push('foo');
  }).toThrowErrorMatchingInlineSnapshot(`"Cannot add property 1, object is not extensible"`);
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfdGhlbWVfdGFncyIsInJlcXVpcmUiLCJpdCIsImV4cGVjdCIsInBhcnNlVGhlbWVUYWdzIiwidG9NYXRjaElubGluZVNuYXBzaG90IiwidG9UaHJvd0Vycm9yTWF0Y2hpbmdJbmxpbmVTbmFwc2hvdCIsInRhZ3MiLCJ0b0VxdWFsIiwic2xpY2UiLCJzb3J0IiwiYSIsImIiLCJsb2NhbGVDb21wYXJlIiwicHVzaCJdLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9jb21tb24vdGhlbWVfdGFncy50ZXN0LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuaW1wb3J0IHsgcGFyc2VUaGVtZVRhZ3MgfSBmcm9tICcuL3RoZW1lX3RhZ3MnO1xuXG5pdCgncmV0dXJucyBkZWZhdWx0IHRhZ3Mgd2hlbiBwYXNzZWQgdW5kZWZpbmVkJywgKCkgPT4ge1xuICBleHBlY3QocGFyc2VUaGVtZVRhZ3MoKSkudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICBBcnJheSBbXG4gICAgICBcInY3ZGFya1wiLFxuICAgICAgXCJ2N2xpZ2h0XCIsXG4gICAgICBcInY4ZGFya1wiLFxuICAgICAgXCJ2OGxpZ2h0XCIsXG4gICAgXVxuICBgKTtcbn0pO1xuXG5pdCgncmV0dXJucyBhbGwgdGFncyB3aGVuIHBhc3NlZCAqJywgKCkgPT4ge1xuICBleHBlY3QocGFyc2VUaGVtZVRhZ3MoJyonKSkudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICBBcnJheSBbXG4gICAgICBcInY3ZGFya1wiLFxuICAgICAgXCJ2N2xpZ2h0XCIsXG4gICAgICBcInY4ZGFya1wiLFxuICAgICAgXCJ2OGxpZ2h0XCIsXG4gICAgXVxuICBgKTtcbn0pO1xuXG5pdCgncmV0dXJucyBzcGVjaWZpYyB0YWcgd2hlbiBwYXNzZWQgYSBzaW5nbGUgdmFsdWUnLCAoKSA9PiB7XG4gIGV4cGVjdChwYXJzZVRoZW1lVGFncygndjhsaWdodCcpKS50b01hdGNoSW5saW5lU25hcHNob3QoYFxuICAgIEFycmF5IFtcbiAgICAgIFwidjhsaWdodFwiLFxuICAgIF1cbiAgYCk7XG59KTtcblxuaXQoJ3JldHVybnMgc3BlY2lmaWMgdGFncyB3aGVuIHBhc3NlZCBhIGNvbW1hIHNlcGFyYXRlZCBsaXN0JywgKCkgPT4ge1xuICBleHBlY3QocGFyc2VUaGVtZVRhZ3MoJ3Y4bGlnaHQsIHY3ZGFyayx2N2xpZ2h0JykpLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgQXJyYXkgW1xuICAgICAgXCJ2N2RhcmtcIixcbiAgICAgIFwidjdsaWdodFwiLFxuICAgICAgXCJ2OGxpZ2h0XCIsXG4gICAgXVxuICBgKTtcbn0pO1xuXG5pdCgncmV0dXJucyBzcGVjaWZpYyB0YWdzIHdoZW4gcGFzc2VkIGFuIGFycmF5JywgKCkgPT4ge1xuICBleHBlY3QocGFyc2VUaGVtZVRhZ3MoWyd2OGxpZ2h0JywgJ3Y3bGlnaHQnXSkpLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgQXJyYXkgW1xuICAgICAgXCJ2N2xpZ2h0XCIsXG4gICAgICBcInY4bGlnaHRcIixcbiAgICBdXG4gIGApO1xufSk7XG5cbml0KCd0aHJvd3Mgd2hlbiBhbiBpbnZhbGlkIHRhZyBpcyBpbiB0aGUgYXJyYXknLCAoKSA9PiB7XG4gIGV4cGVjdCgoKSA9PiBwYXJzZVRoZW1lVGFncyhbJ3Y4bGlnaHQnLCAndjdsaWdodCcsICdiYXInXSkpLnRvVGhyb3dFcnJvck1hdGNoaW5nSW5saW5lU25hcHNob3QoXG4gICAgYFwiSW52YWxpZCB0aGVtZSB0YWdzIFtiYXJdLCBvcHRpb25zOiBbdjdkYXJrLCB2N2xpZ2h0LCB2OGRhcmssIHY4bGlnaHRdXCJgXG4gICk7XG59KTtcblxuaXQoJ3Rocm93cyB3aGVuIGFuIGludmFsaWQgdGFncyBpbiBjb21tYSBzZXBhcmF0ZWQgbGlzdCcsICgpID0+IHtcbiAgZXhwZWN0KCgpID0+IHBhcnNlVGhlbWVUYWdzKCd2OGxpZ2h0ICx2N2xpZ2h0LGJhcixib3jCoCcpKS50b1Rocm93RXJyb3JNYXRjaGluZ0lubGluZVNuYXBzaG90KFxuICAgIGBcIkludmFsaWQgdGhlbWUgdGFncyBbYmFyLCBib3hdLCBvcHRpb25zOiBbdjdkYXJrLCB2N2xpZ2h0LCB2OGRhcmssIHY4bGlnaHRdXCJgXG4gICk7XG59KTtcblxuaXQoJ3JldHVybnMgdGFncyBpbiBhbHBoYWJldGljYWwgb3JkZXInLCAoKSA9PiB7XG4gIGNvbnN0IHRhZ3MgPSBwYXJzZVRoZW1lVGFncyhbJ3Y3bGlnaHQnLCAndjhsaWdodCddKTtcbiAgZXhwZWN0KHRhZ3MpLnRvRXF1YWwodGFncy5zbGljZSgpLnNvcnQoKGEsIGIpID0+IGEubG9jYWxlQ29tcGFyZShiKSkpO1xufSk7XG5cbml0KCdyZXR1cm5zIGFuIGltbXV0YWJsZSBhcnJheScsICgpID0+IHtcbiAgZXhwZWN0KCgpID0+IHtcbiAgICBjb25zdCB0YWdzID0gcGFyc2VUaGVtZVRhZ3MoJ3Y4bGlnaHQnKTtcbiAgICAvLyBAdHMtZXhwZWN0LWVycm9yXG4gICAgdGFncy5wdXNoKCdmb28nKTtcbiAgfSkudG9UaHJvd0Vycm9yTWF0Y2hpbmdJbmxpbmVTbmFwc2hvdChgXCJDYW5ub3QgYWRkIHByb3BlcnR5IDEsIG9iamVjdCBpcyBub3QgZXh0ZW5zaWJsZVwiYCk7XG59KTtcbiJdLCJtYXBwaW5ncyI6Ijs7QUE4QkEsSUFBQUEsV0FBQSxHQUFBQyxPQUFBO0FBOUJBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtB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