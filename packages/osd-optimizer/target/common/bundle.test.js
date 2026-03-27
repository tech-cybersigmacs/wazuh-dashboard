"use strict";

var _path = require("path");
var _bundle = require("./bundle");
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
const SPEC = {
  contextDir: '/foo/bar',
  publicDirNames: ['public'],
  id: 'bar',
  outputDir: '/foo/bar/target',
  sourceRoot: '/foo',
  type: 'plugin'
};
it('creates cache keys', () => {
  const bundle = new _bundle.Bundle(SPEC);
  expect(bundle.createCacheKey(['/foo/bar/a', '/foo/bar/c'], new Map([['/foo/bar/a', 123], ['/foo/bar/b', 456], ['/foo/bar/c', 789]]))).toMatchInlineSnapshot(`
    Object {
      "mtimes": Object {
        "/foo/bar/a": 123,
        "/foo/bar/c": 789,
      },
      "spec": Object {
        "banner": undefined,
        "contextDir": "/foo/bar",
        "id": "bar",
        "manifestPath": undefined,
        "outputDir": "/foo/bar/target",
        "publicDirNames": Array [
          "public",
        ],
        "sourceRoot": "/foo",
        "type": "plugin",
      },
    }
  `);
});
it('provides serializable versions of itself', () => {
  const bundle = new _bundle.Bundle(SPEC);
  expect(bundle.toSpec()).toEqual(SPEC);
});
it('provides the module count from the cache', () => {
  const bundle = new _bundle.Bundle(SPEC);
  expect(bundle.cache.getModuleCount()).toBe(undefined);
  bundle.cache.set({
    moduleCount: 123
  });
  expect(bundle.cache.getModuleCount()).toBe(123);
});
it('parses bundles from JSON specs', () => {
  var _process;
  const bundles = (0, _bundle.parseBundles)(JSON.stringify([SPEC]));
  let expectedCachePath = (0, _path.resolve)('/foo/bar/target/.osd-optimizer-cache');
  // Cannot use `standardize` from `@osd/util` due to mocking of fs
  if (((_process = process) === null || _process === void 0 ? void 0 : _process.platform) === 'win32') expectedCachePath = expectedCachePath.replace(/\\/g, '\\\\');
  expect(bundles).toMatchInlineSnapshot(`
    Array [
      Bundle {
        "banner": undefined,
        "cache": BundleCache {
          "path": "${expectedCachePath}",
          "state": undefined,
        },
        "contextDir": "/foo/bar",
        "id": "bar",
        "manifestPath": undefined,
        "outputDir": "/foo/bar/target",
        "publicDirNames": Array [
          "public",
        ],
        "sourceRoot": "/foo",
        "type": "plugin",
      },
    ]
  `);
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfcGF0aCIsInJlcXVpcmUiLCJfYnVuZGxlIiwiamVzdCIsIm1vY2siLCJTUEVDIiwiY29udGV4dERpciIsInB1YmxpY0Rpck5hbWVzIiwiaWQiLCJvdXRwdXREaXIiLCJzb3VyY2VSb290IiwidHlwZSIsIml0IiwiYnVuZGxlIiwiQnVuZGxlIiwiZXhwZWN0IiwiY3JlYXRlQ2FjaGVLZXkiLCJNYXAiLCJ0b01hdGNoSW5saW5lU25hcHNob3QiLCJ0b1NwZWMiLCJ0b0VxdWFsIiwiY2FjaGUiLCJnZXRNb2R1bGVDb3VudCIsInRvQmUiLCJ1bmRlZmluZWQiLCJzZXQiLCJtb2R1bGVDb3VudCIsIl9wcm9jZXNzIiwiYnVuZGxlcyIsInBhcnNlQnVuZGxlcyIsIkpTT04iLCJzdHJpbmdpZnkiLCJleHBlY3RlZENhY2hlUGF0aCIsInJlc29sdmUiLCJwcm9jZXNzIiwicGxhdGZvcm0iLCJyZXBsYWNlIl0sInNvdXJjZXMiOlsiLi4vLi4vc3JjL2NvbW1vbi9idW5kbGUudGVzdC50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IHJlc29sdmUgfSBmcm9tICdwYXRoJztcbmltcG9ydCB7IEJ1bmRsZSwgQnVuZGxlU3BlYywgcGFyc2VCdW5kbGVzIH0gZnJvbSAnLi9idW5kbGUnO1xuXG5qZXN0Lm1vY2soJ2ZzJyk7XG5cbmNvbnN0IFNQRUM6IEJ1bmRsZVNwZWMgPSB7XG4gIGNvbnRleHREaXI6ICcvZm9vL2JhcicsXG4gIHB1YmxpY0Rpck5hbWVzOiBbJ3B1YmxpYyddLFxuICBpZDogJ2JhcicsXG4gIG91dHB1dERpcjogJy9mb28vYmFyL3RhcmdldCcsXG4gIHNvdXJjZVJvb3Q6ICcvZm9vJyxcbiAgdHlwZTogJ3BsdWdpbicsXG59O1xuXG5pdCgnY3JlYXRlcyBjYWNoZSBrZXlzJywgKCkgPT4ge1xuICBjb25zdCBidW5kbGUgPSBuZXcgQnVuZGxlKFNQRUMpO1xuICBleHBlY3QoXG4gICAgYnVuZGxlLmNyZWF0ZUNhY2hlS2V5KFxuICAgICAgWycvZm9vL2Jhci9hJywgJy9mb28vYmFyL2MnXSxcbiAgICAgIG5ldyBNYXAoW1xuICAgICAgICBbJy9mb28vYmFyL2EnLCAxMjNdLFxuICAgICAgICBbJy9mb28vYmFyL2InLCA0NTZdLFxuICAgICAgICBbJy9mb28vYmFyL2MnLCA3ODldLFxuICAgICAgXSlcbiAgICApXG4gICkudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICBPYmplY3Qge1xuICAgICAgXCJtdGltZXNcIjogT2JqZWN0IHtcbiAgICAgICAgXCIvZm9vL2Jhci9hXCI6IDEyMyxcbiAgICAgICAgXCIvZm9vL2Jhci9jXCI6IDc4OSxcbiAgICAgIH0sXG4gICAgICBcInNwZWNcIjogT2JqZWN0IHtcbiAgICAgICAgXCJiYW5uZXJcIjogdW5kZWZpbmVkLFxuICAgICAgICBcImNvbnRleHREaXJcIjogXCIvZm9vL2JhclwiLFxuICAgICAgICBcImlkXCI6IFwiYmFyXCIsXG4gICAgICAgIFwibWFuaWZlc3RQYXRoXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgXCJvdXRwdXREaXJcIjogXCIvZm9vL2Jhci90YXJnZXRcIixcbiAgICAgICAgXCJwdWJsaWNEaXJOYW1lc1wiOiBBcnJheSBbXG4gICAgICAgICAgXCJwdWJsaWNcIixcbiAgICAgICAgXSxcbiAgICAgICAgXCJzb3VyY2VSb290XCI6IFwiL2Zvb1wiLFxuICAgICAgICBcInR5cGVcIjogXCJwbHVnaW5cIixcbiAgICAgIH0sXG4gICAgfVxuICBgKTtcbn0pO1xuXG5pdCgncHJvdmlkZXMgc2VyaWFsaXphYmxlIHZlcnNpb25zIG9mIGl0c2VsZicsICgpID0+IHtcbiAgY29uc3QgYnVuZGxlID0gbmV3IEJ1bmRsZShTUEVDKTtcbiAgZXhwZWN0KGJ1bmRsZS50b1NwZWMoKSkudG9FcXVhbChTUEVDKTtcbn0pO1xuXG5pdCgncHJvdmlkZXMgdGhlIG1vZHVsZSBjb3VudCBmcm9tIHRoZSBjYWNoZScsICgpID0+IHtcbiAgY29uc3QgYnVuZGxlID0gbmV3IEJ1bmRsZShTUEVDKTtcbiAgZXhwZWN0KGJ1bmRsZS5jYWNoZS5nZXRNb2R1bGVDb3VudCgpKS50b0JlKHVuZGVmaW5lZCk7XG4gIGJ1bmRsZS5jYWNoZS5zZXQoeyBtb2R1bGVDb3VudDogMTIzIH0pO1xuICBleHBlY3QoYnVuZGxlLmNhY2hlLmdldE1vZHVsZUNvdW50KCkpLnRvQmUoMTIzKTtcbn0pO1xuXG5pdCgncGFyc2VzIGJ1bmRsZXMgZnJvbSBKU09OIHNwZWNzJywgKCkgPT4ge1xuICBjb25zdCBidW5kbGVzID0gcGFyc2VCdW5kbGVzKEpTT04uc3RyaW5naWZ5KFtTUEVDXSkpO1xuICBsZXQgZXhwZWN0ZWRDYWNoZVBhdGggPSByZXNvbHZlKCcvZm9vL2Jhci90YXJnZXQvLm9zZC1vcHRpbWl6ZXItY2FjaGUnKTtcbiAgLy8gQ2Fubm90IHVzZSBgc3RhbmRhcmRpemVgIGZyb20gYEBvc2QvdXRpbGAgZHVlIHRvIG1vY2tpbmcgb2YgZnNcbiAgaWYgKHByb2Nlc3M/LnBsYXRmb3JtID09PSAnd2luMzInKSBleHBlY3RlZENhY2hlUGF0aCA9IGV4cGVjdGVkQ2FjaGVQYXRoLnJlcGxhY2UoL1xcXFwvZywgJ1xcXFxcXFxcJyk7XG5cbiAgZXhwZWN0KGJ1bmRsZXMpLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgQXJyYXkgW1xuICAgICAgQnVuZGxlIHtcbiAgICAgICAgXCJiYW5uZXJcIjogdW5kZWZpbmVkLFxuICAgICAgICBcImNhY2hlXCI6IEJ1bmRsZUNhY2hlIHtcbiAgICAgICAgICBcInBhdGhcIjogXCIke2V4cGVjdGVkQ2FjaGVQYXRofVwiLFxuICAgICAgICAgIFwic3RhdGVcIjogdW5kZWZpbmVkLFxuICAgICAgICB9LFxuICAgICAgICBcImNvbnRleHREaXJcIjogXCIvZm9vL2JhclwiLFxuICAgICAgICBcImlkXCI6IFwiYmFyXCIsXG4gICAgICAgIFwibWFuaWZlc3RQYXRoXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgXCJvdXRwdXREaXJcIjogXCIvZm9vL2Jhci90YXJnZXRcIixcbiAgICAgICAgXCJwdWJsaWNEaXJOYW1lc1wiOiBBcnJheSBbXG4gICAgICAgICAgXCJwdWJsaWNcIixcbiAgICAgICAgXSxcbiAgICAgICAgXCJzb3VyY2VSb290XCI6IFwiL2Zvb1wiLFxuICAgICAgICBcInR5cGVcIjogXCJwbHVnaW5cIixcbiAgICAgIH0sXG4gICAgXVxuICBgKTtcbn0pO1xuIl0sIm1hcHBpbmdzIjoiOztBQThCQSxJQUFBQSxLQUFBLEdBQUFDLE9BQUE7QUFDQSxJQUFBQyxPQUFBLEdBQUFELE9BQUE7QUEvQkE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUtBRSxJQUFJLENBQUNDLElBQUksQ0FBQyxJQUFJLENBQUM7QUFFZixNQUFNQyxJQUFnQixHQUFHO0VBQ3ZCQyxVQUFVLEVBQUUsVUFBVTtFQUN0QkMsY0FBYyxFQUFFLENBQUMsUUFBUSxDQUFDO0VBQzFCQyxFQUFFLEVBQUUsS0FBSztFQUNUQyxTQUFTLEVBQUUsaUJBQWlCO0VBQzVCQyxVQUFVLEVBQUUsTUFBTTtFQUNsQkMsSUFBSSxFQUFFO0FBQ1IsQ0FBQztBQUVEQyxFQUFFLENBQUMsb0JBQW9CLEVBQUUsTUFBTTtFQUM3QixNQUFNQyxNQUFNLEdBQUcsSUFBSUMsY0FBTSxDQUFDVCxJQUFJLENBQUM7RUFDL0JVLE1BQU0sQ0FDSkYsTUFBTSxDQUFDRyxjQUFjLENBQ25CLENBQUMsWUFBWSxFQUFFLFlBQVksQ0FBQyxFQUM1QixJQUFJQyxHQUFHLENBQUMsQ0FDTixDQUFDLFlBQVksRUFBRSxHQUFHLENBQUMsRUFDbkIsQ0FBQyxZQUFZLEVBQUUsR0FBRyxDQUFDLEVBQ25CLENBQUMsWUFBWSxFQUFFLEdBQUcsQ0FBQyxDQUNwQixDQUNILENBQ0YsQ0FBQyxDQUFDQyxxQkFBcUIsQ0FBRTtBQUMzQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHLENBQUM7QUFDSixDQUFDLENBQUM7QUFFRk4sRUFBRSxDQUFDLDBDQUEwQyxFQUFFLE1BQU07RUFDbkQsTUFBTUMsTUFBTSxHQUFHLElBQUlDLGNBQU0sQ0FBQ1QsSUFBSSxDQUFDO0VBQy9CVSxNQUFNLENBQUNGLE1BQU0sQ0FBQ00sTUFBTSxDQUFDLENBQUMsQ0FBQyxDQUFDQyxPQUFPLENBQUNmLElBQUksQ0FBQztBQUN2QyxDQUFDLENBQUM7QUFFRk8sRUFBRSxDQUFDLDBDQUEwQyxFQUFFLE1BQU07RUFDbkQsTUFBTUMsTUFBTSxHQUFHLElBQUlDLGNBQU0sQ0FBQ1QsSUFBSSxDQUFDO0VBQy9CVSxNQUFNLENBQUNGLE1BQU0sQ0FBQ1EsS0FBSyxDQUFDQyxjQUFjLENBQUMsQ0FBQyxDQUFDLENBQUNDLElBQUksQ0FBQ0MsU0FBUyxDQUFDO0VBQ3JEWCxNQUFNLENBQUNRLEtBQUssQ0FBQ0ksR0FBRyxDQUFDO0lBQUVDLFdBQVcsRUFBRTtFQUFJLENBQUMsQ0FBQztFQUN0Q1gsTUFBTSxDQUFDRixNQUFNLENBQUNRLEtBQUssQ0FBQ0MsY0FBYyxDQUFDLENBQUMsQ0FBQyxDQUFDQyxJQUFJLENBQUMsR0FBRyxDQUFDO0FBQ2pELENBQUMsQ0FBQztBQUVGWCxFQUFFLENBQUMsZ0NBQWdDLEVBQUUsTUFBTTtFQUFBLElBQUFlLFFBQUE7RUFDekMsTUFBTUMsT0FBTyxHQUFHLElBQUFDLG9CQUFZLEVBQUNDLElBQUksQ0FBQ0MsU0FBUyxDQUFDLENBQUMxQixJQUFJLENBQUMsQ0FBQyxDQUFDO0VBQ3BELElBQUkyQixpQkFBaUIsR0FBRyxJQUFBQyxhQUFPLEVBQUMsc0NBQXNDLENBQUM7RUFDdkU7RUFDQSxJQUFJLEVBQUFOLFFBQUEsR0FBQU8sT0FBTyxjQUFBUCxRQUFBLHVCQUFQQSxRQUFBLENBQVNRLFFBQVEsTUFBSyxPQUFPLEVBQUVILGlCQUFpQixHQUFHQSxpQkFBaUIsQ0FBQ0ksT0FBTyxDQUFDLEtBQUssRUFBRSxNQUFNLENBQUM7RUFFL0ZyQixNQUFNLENBQUNhLE9BQU8sQ0FBQyxDQUFDVixxQkFBcUIsQ0FBRTtBQUN6QztBQUNBO0FBQ0E7QUFDQTtBQUNBLHFCQUFxQmMsaUJBQWtCO0FBQ3ZDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRyxDQUFDO0FBQ0osQ0FBQyxDQUFDIn0=