"use strict";

var _devUtils = require("@osd/dev-utils");
var _get_plugin_bundles = require("./get_plugin_bundles");
var _path = _interopRequireDefault(require("path"));
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }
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

expect.addSnapshotSerializer((0, _devUtils.createAbsolutePathSerializer)('/repo', '<repoRoot>'));
expect.addSnapshotSerializer((0, _devUtils.createAbsolutePathSerializer)('/output', '<outputRoot>'));
expect.addSnapshotSerializer((0, _devUtils.createAbsolutePathSerializer)(_path.default.resolve('/output'), '<outputRoot>'));
expect.addSnapshotSerializer((0, _devUtils.createAbsolutePathSerializer)('/outside/of/repo', '<outsideOfRepo>'));
expect.addSnapshotSerializer((0, _devUtils.createAbsolutePathSerializer)(_path.default.resolve('/outside/of/repo'), '<outsideOfRepo>'));
it('returns a bundle for core and each plugin', () => {
  expect((0, _get_plugin_bundles.getPluginBundles)([{
    directory: '/repo/plugins/foo',
    id: 'foo',
    isUiPlugin: true,
    extraPublicDirs: [],
    manifestPath: '/repo/plugins/foo/opensearch_dashboards.json'
  }, {
    directory: '/repo/plugins/bar',
    id: 'bar',
    isUiPlugin: false,
    extraPublicDirs: [],
    manifestPath: '/repo/plugins/bar/opensearch_dashboards.json'
  }, {
    directory: '/outside/of/repo/plugins/baz',
    id: 'baz',
    isUiPlugin: true,
    extraPublicDirs: [],
    manifestPath: '/outside/of/repo/plugins/baz/opensearch_dashboards.json'
  }], '/repo', '/output').map(b => b.toSpec())).toMatchInlineSnapshot(`
    Array [
      Object {
        "banner": undefined,
        "contextDir": <repoRoot>/plugins/foo,
        "id": "foo",
        "manifestPath": <repoRoot>/plugins/foo/opensearch_dashboards.json,
        "outputDir": <outputRoot>/plugins/foo/target/public,
        "publicDirNames": Array [
          "public",
        ],
        "sourceRoot": <repoRoot>,
        "type": "plugin",
      },
      Object {
        "banner": undefined,
        "contextDir": <outsideOfRepo>/plugins/baz,
        "id": "baz",
        "manifestPath": <outsideOfRepo>/plugins/baz/opensearch_dashboards.json,
        "outputDir": <outsideOfRepo>/plugins/baz/target/public,
        "publicDirNames": Array [
          "public",
        ],
        "sourceRoot": <repoRoot>,
        "type": "plugin",
      },
    ]
  `);
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfZGV2VXRpbHMiLCJyZXF1aXJlIiwiX2dldF9wbHVnaW5fYnVuZGxlcyIsIl9wYXRoIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsIm9iaiIsIl9fZXNNb2R1bGUiLCJkZWZhdWx0IiwiZXhwZWN0IiwiYWRkU25hcHNob3RTZXJpYWxpemVyIiwiY3JlYXRlQWJzb2x1dGVQYXRoU2VyaWFsaXplciIsInBhdGgiLCJyZXNvbHZlIiwiaXQiLCJnZXRQbHVnaW5CdW5kbGVzIiwiZGlyZWN0b3J5IiwiaWQiLCJpc1VpUGx1Z2luIiwiZXh0cmFQdWJsaWNEaXJzIiwibWFuaWZlc3RQYXRoIiwibWFwIiwiYiIsInRvU3BlYyIsInRvTWF0Y2hJbmxpbmVTbmFwc2hvdCJdLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9vcHRpbWl6ZXIvZ2V0X3BsdWdpbl9idW5kbGVzLnRlc3QudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgeyBjcmVhdGVBYnNvbHV0ZVBhdGhTZXJpYWxpemVyIH0gZnJvbSAnQG9zZC9kZXYtdXRpbHMnO1xuXG5pbXBvcnQgeyBnZXRQbHVnaW5CdW5kbGVzIH0gZnJvbSAnLi9nZXRfcGx1Z2luX2J1bmRsZXMnO1xuaW1wb3J0IHBhdGggZnJvbSAncGF0aCc7XG5cbmV4cGVjdC5hZGRTbmFwc2hvdFNlcmlhbGl6ZXIoY3JlYXRlQWJzb2x1dGVQYXRoU2VyaWFsaXplcignL3JlcG8nLCAnPHJlcG9Sb290PicpKTtcbmV4cGVjdC5hZGRTbmFwc2hvdFNlcmlhbGl6ZXIoY3JlYXRlQWJzb2x1dGVQYXRoU2VyaWFsaXplcignL291dHB1dCcsICc8b3V0cHV0Um9vdD4nKSk7XG5leHBlY3QuYWRkU25hcHNob3RTZXJpYWxpemVyKGNyZWF0ZUFic29sdXRlUGF0aFNlcmlhbGl6ZXIocGF0aC5yZXNvbHZlKCcvb3V0cHV0JyksICc8b3V0cHV0Um9vdD4nKSk7XG5leHBlY3QuYWRkU25hcHNob3RTZXJpYWxpemVyKGNyZWF0ZUFic29sdXRlUGF0aFNlcmlhbGl6ZXIoJy9vdXRzaWRlL29mL3JlcG8nLCAnPG91dHNpZGVPZlJlcG8+JykpO1xuZXhwZWN0LmFkZFNuYXBzaG90U2VyaWFsaXplcihcbiAgY3JlYXRlQWJzb2x1dGVQYXRoU2VyaWFsaXplcihwYXRoLnJlc29sdmUoJy9vdXRzaWRlL29mL3JlcG8nKSwgJzxvdXRzaWRlT2ZSZXBvPicpXG4pO1xuXG5pdCgncmV0dXJucyBhIGJ1bmRsZSBmb3IgY29yZSBhbmQgZWFjaCBwbHVnaW4nLCAoKSA9PiB7XG4gIGV4cGVjdChcbiAgICBnZXRQbHVnaW5CdW5kbGVzKFxuICAgICAgW1xuICAgICAgICB7XG4gICAgICAgICAgZGlyZWN0b3J5OiAnL3JlcG8vcGx1Z2lucy9mb28nLFxuICAgICAgICAgIGlkOiAnZm9vJyxcbiAgICAgICAgICBpc1VpUGx1Z2luOiB0cnVlLFxuICAgICAgICAgIGV4dHJhUHVibGljRGlyczogW10sXG4gICAgICAgICAgbWFuaWZlc3RQYXRoOiAnL3JlcG8vcGx1Z2lucy9mb28vb3BlbnNlYXJjaF9kYXNoYm9hcmRzLmpzb24nLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgZGlyZWN0b3J5OiAnL3JlcG8vcGx1Z2lucy9iYXInLFxuICAgICAgICAgIGlkOiAnYmFyJyxcbiAgICAgICAgICBpc1VpUGx1Z2luOiBmYWxzZSxcbiAgICAgICAgICBleHRyYVB1YmxpY0RpcnM6IFtdLFxuICAgICAgICAgIG1hbmlmZXN0UGF0aDogJy9yZXBvL3BsdWdpbnMvYmFyL29wZW5zZWFyY2hfZGFzaGJvYXJkcy5qc29uJyxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGRpcmVjdG9yeTogJy9vdXRzaWRlL29mL3JlcG8vcGx1Z2lucy9iYXonLFxuICAgICAgICAgIGlkOiAnYmF6JyxcbiAgICAgICAgICBpc1VpUGx1Z2luOiB0cnVlLFxuICAgICAgICAgIGV4dHJhUHVibGljRGlyczogW10sXG4gICAgICAgICAgbWFuaWZlc3RQYXRoOiAnL291dHNpZGUvb2YvcmVwby9wbHVnaW5zL2Jhei9vcGVuc2VhcmNoX2Rhc2hib2FyZHMuanNvbicsXG4gICAgICAgIH0sXG4gICAgICBdLFxuICAgICAgJy9yZXBvJyxcbiAgICAgICcvb3V0cHV0J1xuICAgICkubWFwKChiKSA9PiBiLnRvU3BlYygpKVxuICApLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgQXJyYXkgW1xuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJiYW5uZXJcIjogdW5kZWZpbmVkLFxuICAgICAgICBcImNvbnRleHREaXJcIjogPHJlcG9Sb290Pi9wbHVnaW5zL2ZvbyxcbiAgICAgICAgXCJpZFwiOiBcImZvb1wiLFxuICAgICAgICBcIm1hbmlmZXN0UGF0aFwiOiA8cmVwb1Jvb3Q+L3BsdWdpbnMvZm9vL29wZW5zZWFyY2hfZGFzaGJvYXJkcy5qc29uLFxuICAgICAgICBcIm91dHB1dERpclwiOiA8b3V0cHV0Um9vdD4vcGx1Z2lucy9mb28vdGFyZ2V0L3B1YmxpYyxcbiAgICAgICAgXCJwdWJsaWNEaXJOYW1lc1wiOiBBcnJheSBbXG4gICAgICAgICAgXCJwdWJsaWNcIixcbiAgICAgICAgXSxcbiAgICAgICAgXCJzb3VyY2VSb290XCI6IDxyZXBvUm9vdD4sXG4gICAgICAgIFwidHlwZVwiOiBcInBsdWdpblwiLFxuICAgICAgfSxcbiAgICAgIE9iamVjdCB7XG4gICAgICAgIFwiYmFubmVyXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgXCJjb250ZXh0RGlyXCI6IDxvdXRzaWRlT2ZSZXBvPi9wbHVnaW5zL2JheixcbiAgICAgICAgXCJpZFwiOiBcImJhelwiLFxuICAgICAgICBcIm1hbmlmZXN0UGF0aFwiOiA8b3V0c2lkZU9mUmVwbz4vcGx1Z2lucy9iYXovb3BlbnNlYXJjaF9kYXNoYm9hcmRzLmpzb24sXG4gICAgICAgIFwib3V0cHV0RGlyXCI6IDxvdXRzaWRlT2ZSZXBvPi9wbHVnaW5zL2Jhei90YXJnZXQvcHVibGljLFxuICAgICAgICBcInB1YmxpY0Rpck5hbWVzXCI6IEFycmF5IFtcbiAgICAgICAgICBcInB1YmxpY1wiLFxuICAgICAgICBdLFxuICAgICAgICBcInNvdXJjZVJvb3RcIjogPHJlcG9Sb290PixcbiAgICAgICAgXCJ0eXBlXCI6IFwicGx1Z2luXCIsXG4gICAgICB9LFxuICAgIF1cbiAgYCk7XG59KTtcbiJdLCJtYXBwaW5ncyI6Ijs7QUE4QkEsSUFBQUEsU0FBQSxHQUFBQyxPQUFBO0FBRUEsSUFBQUMsbUJBQUEsR0FBQUQsT0FBQTtBQUNBLElBQUFFLEtBQUEsR0FBQUMsc0JBQUEsQ0FBQUgsT0FBQTtBQUF3QixTQUFBRyx1QkFBQUMsR0FBQSxXQUFBQSxHQUFBLElBQUFBLEdBQUEsQ0FBQUMsVUFBQSxHQUFBRCxHQUFBLEtBQUFFLE9BQUEsRUFBQUYsR0FBQTtBQWpDeEI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQU9BRyxNQUFNLENBQUNDLHFCQUFxQixDQUFDLElBQUFDLHNDQUE0QixFQUFDLE9BQU8sRUFBRSxZQUFZLENBQUMsQ0FBQztBQUNqRkYsTUFBTSxDQUFDQyxxQkFBcUIsQ0FBQyxJQUFBQyxzQ0FBNEIsRUFBQyxTQUFTLEVBQUUsY0FBYyxDQUFDLENBQUM7QUFDckZGLE1BQU0sQ0FBQ0MscUJBQXFCLENBQUMsSUFBQUMsc0NBQTRCLEVBQUNDLGFBQUksQ0FBQ0MsT0FBTyxDQUFDLFNBQVMsQ0FBQyxFQUFFLGNBQWMsQ0FBQyxDQUFDO0FBQ25HSixNQUFNLENBQUNDLHFCQUFxQixDQUFDLElBQUFDLHNDQUE0QixFQUFDLGtCQUFrQixFQUFFLGlCQUFpQixDQUFDLENBQUM7QUFDakdGLE1BQU0sQ0FBQ0MscUJBQXFCLENBQzFCLElBQUFDLHNDQUE0QixFQUFDQyxhQUFJLENBQUNDLE9BQU8sQ0FBQyxrQkFBa0IsQ0FBQyxFQUFFLGlCQUFpQixDQUNsRixDQUFDO0FBRURDLEVBQUUsQ0FBQywyQ0FBMkMsRUFBRSxNQUFNO0VBQ3BETCxNQUFNLENBQ0osSUFBQU0sb0NBQWdCLEVBQ2QsQ0FDRTtJQUNFQyxTQUFTLEVBQUUsbUJBQW1CO0lBQzlCQyxFQUFFLEVBQUUsS0FBSztJQUNUQyxVQUFVLEVBQUUsSUFBSTtJQUNoQkMsZUFBZSxFQUFFLEVBQUU7SUFDbkJDLFlBQVksRUFBRTtFQUNoQixDQUFDLEVBQ0Q7SUFDRUosU0FBUyxFQUFFLG1CQUFtQjtJQUM5QkMsRUFBRSxFQUFFLEtBQUs7SUFDVEMsVUFBVSxFQUFFLEtBQUs7SUFDakJDLGVBQWUsRUFBRSxFQUFFO0lBQ25CQyxZQUFZLEVBQUU7RUFDaEIsQ0FBQyxFQUNEO0lBQ0VKLFNBQVMsRUFBRSw4QkFBOEI7SUFDekNDLEVBQUUsRUFBRSxLQUFLO0lBQ1RDLFVBQVUsRUFBRSxJQUFJO0lBQ2hCQyxlQUFlLEVBQUUsRUFBRTtJQUNuQkMsWUFBWSxFQUFFO0VBQ2hCLENBQUMsQ0FDRixFQUNELE9BQU8sRUFDUCxTQUNGLENBQUMsQ0FBQ0MsR0FBRyxDQUFFQyxDQUFDLElBQUtBLENBQUMsQ0FBQ0MsTUFBTSxDQUFDLENBQUMsQ0FDekIsQ0FBQyxDQUFDQyxxQkFBcUIsQ0FBRTtBQUMzQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRyxDQUFDO0FBQ0osQ0FBQyxDQUFDIn0=