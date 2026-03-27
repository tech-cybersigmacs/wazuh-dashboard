"use strict";

var _path = _interopRequireDefault(require("path"));
var _fs = require("fs");
var _utils = require("@osd/utils");
var _devUtils = require("@osd/dev-utils");
var _optimizer_config = require("./optimizer_config");
var _common = require("../common");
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

jest.mock('./assign_bundles_to_workers.ts');
jest.mock('./opensearch_dashboards_platform_plugins.ts');
jest.mock('./get_plugin_bundles.ts');
jest.mock('../common/theme_tags.ts');
jest.mock('./filter_by_id.ts');
jest.mock('../limits.ts');
jest.mock('os', () => {
  const realOs = jest.requireActual('os');
  jest.spyOn(realOs, 'cpus').mockImplementation(() => {
    return ['foo'];
  });
  return realOs;
});
jest.mock('fs', () => {
  const originalFs = jest.requireActual('fs');
  return {
    ...originalFs,
    existsSync: jest.fn(),
    realpathSync: originalFs.realpathSync
  };
});
expect.addSnapshotSerializer((0, _devUtils.createAbsolutePathSerializer)());
beforeEach(() => {
  delete process.env.OSD_OPTIMIZER_MAX_WORKERS;
  delete process.env.OSD_OPTIMIZER_NO_CACHE;
  delete process.env.OSD_OPTIMIZER_THEMES;
  jest.clearAllMocks();
});
describe('OptimizerConfig::parseOptions()', () => {
  it('validates that repoRoot is absolute', () => {
    expect(() => _optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: 'foo/bar'
    })).toThrowErrorMatchingInlineSnapshot(`"repoRoot must be an absolute path"`);
  });
  it('validates that pluginScanDirs are absolute', () => {
    expect(() => _optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      pluginScanDirs: ['foo/bar']
    })).toThrowErrorMatchingInlineSnapshot(`"pluginScanDirs must all be absolute paths"`);
  });
  it('validates that pluginPaths are absolute', () => {
    expect(() => _optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      pluginPaths: ['foo/bar']
    })).toThrowErrorMatchingInlineSnapshot(`"pluginPaths must all be absolute paths"`);
  });
  it('validates that extraPluginScanDirs are absolute', () => {
    expect(() => _optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      extraPluginScanDirs: ['foo/bar']
    })).toThrowErrorMatchingInlineSnapshot(`"extraPluginScanDirs must all be absolute paths"`);
  });
  it('validates that maxWorkerCount is a number', () => {
    expect(() => {
      _optimizer_config.OptimizerConfig.parseOptions({
        repoRoot: _utils.REPO_ROOT,
        maxWorkerCount: NaN
      });
    }).toThrowErrorMatchingInlineSnapshot(`"worker count must be a number"`);
  });
  it('defaults to * theme when dist = true', () => {
    _optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      dist: true
    });
    expect(_common.parseThemeTags).toBeCalledWith('*');
  });
  it('defaults to OSD_OPTIMIZER_THEMES when dist = false', () => {
    process.env.OSD_OPTIMIZER_THEMES = 'foo';
    _optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      dist: false
    });
    expect(_common.parseThemeTags).toBeCalledWith('foo');
  });
  it('applies defaults if opensearch-dashboards-extra path does not exist', () => {
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT
    })).toMatchInlineSnapshot(`
      Object {
        "cache": true,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 2,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [
          <absolute path>/src/plugins,
          <absolute path>/plugins,
          <absolute path>/opensearch-dashboards-extra,
        ],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      cache: false
    })).toMatchInlineSnapshot(`
      Object {
        "cache": false,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 2,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [
          <absolute path>/src/plugins,
          <absolute path>/plugins,
          <absolute path>/opensearch-dashboards-extra,
        ],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      examples: true
    })).toMatchInlineSnapshot(`
      Object {
        "cache": true,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 2,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [
          <absolute path>/src/plugins,
          <absolute path>/plugins,
          <absolute path>/examples,
          <absolute path>/opensearch-dashboards-extra,
        ],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT
    })).toMatchInlineSnapshot(`
      Object {
        "cache": true,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 2,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [
          <absolute path>/src/plugins,
          <absolute path>/plugins,
          <absolute path>/opensearch-dashboards-extra,
        ],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      pluginScanDirs: [_path.default.resolve(_utils.REPO_ROOT, 'x/y/z'), '/outside/of/repo']
    })).toMatchInlineSnapshot(`
      Object {
        "cache": true,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 2,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [
          <absolute path>/x/y/z,
          "/outside/of/repo",
        ],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    process.env.OSD_OPTIMIZER_MAX_WORKERS = '100';
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      pluginScanDirs: []
    })).toMatchInlineSnapshot(`
      Object {
        "cache": true,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 100,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    process.env.OSD_OPTIMIZER_NO_CACHE = '0';
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      pluginScanDirs: []
    })).toMatchInlineSnapshot(`
      Object {
        "cache": false,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 100,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    process.env.OSD_OPTIMIZER_NO_CACHE = '1';
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      pluginScanDirs: []
    })).toMatchInlineSnapshot(`
      Object {
        "cache": false,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 100,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    process.env.OSD_OPTIMIZER_NO_CACHE = '1';
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      pluginScanDirs: [],
      cache: true
    })).toMatchInlineSnapshot(`
      Object {
        "cache": false,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 100,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    delete process.env.OSD_OPTIMIZER_NO_CACHE;
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      pluginScanDirs: [],
      cache: true
    })).toMatchInlineSnapshot(`
      Object {
        "cache": true,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 100,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
  });
  it('applies defaults if opensearch-dashboards-extra path exists', () => {
    _fs.existsSync.mockReturnValue(true);
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT
    })).toMatchInlineSnapshot(`
      Object {
        "cache": true,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 2,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [
          <absolute path>/src/plugins,
          <absolute path>/plugins,
          <absolute path>/opensearch-dashboards-extra,
        ],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      cache: false
    })).toMatchInlineSnapshot(`
      Object {
        "cache": false,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 2,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [
          <absolute path>/src/plugins,
          <absolute path>/plugins,
          <absolute path>/opensearch-dashboards-extra,
        ],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      examples: true
    })).toMatchInlineSnapshot(`
      Object {
        "cache": true,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 2,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [
          <absolute path>/src/plugins,
          <absolute path>/plugins,
          <absolute path>/examples,
          <absolute path>/opensearch-dashboards-extra,
        ],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT
    })).toMatchInlineSnapshot(`
      Object {
        "cache": true,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 2,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [
          <absolute path>/src/plugins,
          <absolute path>/plugins,
          <absolute path>/opensearch-dashboards-extra,
        ],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      pluginScanDirs: [_path.default.resolve(_utils.REPO_ROOT, 'x/y/z'), '/outside/of/repo']
    })).toMatchInlineSnapshot(`
      Object {
        "cache": true,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 2,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [
          <absolute path>/x/y/z,
          "/outside/of/repo",
        ],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    process.env.OSD_OPTIMIZER_MAX_WORKERS = '100';
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      pluginScanDirs: []
    })).toMatchInlineSnapshot(`
      Object {
        "cache": true,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 100,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    process.env.OSD_OPTIMIZER_NO_CACHE = '0';
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      pluginScanDirs: []
    })).toMatchInlineSnapshot(`
      Object {
        "cache": false,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 100,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    process.env.OSD_OPTIMIZER_NO_CACHE = '1';
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      pluginScanDirs: []
    })).toMatchInlineSnapshot(`
      Object {
        "cache": false,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 100,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    process.env.OSD_OPTIMIZER_NO_CACHE = '1';
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      pluginScanDirs: [],
      cache: true
    })).toMatchInlineSnapshot(`
      Object {
        "cache": false,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 100,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
    delete process.env.OSD_OPTIMIZER_NO_CACHE;
    expect(_optimizer_config.OptimizerConfig.parseOptions({
      repoRoot: _utils.REPO_ROOT,
      pluginScanDirs: [],
      cache: true
    })).toMatchInlineSnapshot(`
      Object {
        "cache": true,
        "dist": false,
        "filters": Array [],
        "includeCoreBundle": false,
        "inspectWorkers": false,
        "maxWorkerCount": 100,
        "outputRoot": <absolute path>,
        "pluginPaths": Array [],
        "pluginScanDirs": Array [],
        "profileWebpack": false,
        "repoRoot": <absolute path>,
        "themeTags": undefined,
        "watch": false,
      }
    `);
  });
});

/**
 * NOTE: this method is basically just calling others, so we're mocking out the return values
 * of each function with a Symbol, including the return values of OptimizerConfig.parseOptions
 * and just making sure that the arguments are coming from where we expect
 */
describe('OptimizerConfig::create()', () => {
  const assignBundlesToWorkers = jest.requireMock('./assign_bundles_to_workers.ts').assignBundlesToWorkers;
  const findOpenSearchDashboardsPlatformPlugins = jest.requireMock('./opensearch_dashboards_platform_plugins.ts').findOpenSearchDashboardsPlatformPlugins;
  const getPluginBundles = jest.requireMock('./get_plugin_bundles.ts').getPluginBundles;
  const filterById = jest.requireMock('./filter_by_id.ts').filterById;
  const readLimits = jest.requireMock('../limits.ts').readLimits;
  beforeEach(() => {
    if ('mock' in _optimizer_config.OptimizerConfig.parseOptions) {
      _optimizer_config.OptimizerConfig.parseOptions.mockRestore();
    }
    assignBundlesToWorkers.mockReturnValue([{
      config: Symbol('worker config 1')
    }, {
      config: Symbol('worker config 2')
    }]);
    findOpenSearchDashboardsPlatformPlugins.mockReturnValue(Symbol('new platform plugins'));
    getPluginBundles.mockReturnValue([Symbol('bundle1'), Symbol('bundle2')]);
    filterById.mockReturnValue(Symbol('filtered bundles'));
    readLimits.mockReturnValue(Symbol('limits'));
    jest.spyOn(_optimizer_config.OptimizerConfig, 'parseOptions').mockImplementation(() => ({
      cache: Symbol('parsed cache'),
      dist: Symbol('parsed dist'),
      maxWorkerCount: Symbol('parsed max worker count'),
      pluginPaths: Symbol('parsed plugin paths'),
      pluginScanDirs: Symbol('parsed plugin scan dirs'),
      repoRoot: Symbol('parsed repo root'),
      outputRoot: Symbol('parsed output root'),
      watch: Symbol('parsed watch'),
      themeTags: Symbol('theme tags'),
      inspectWorkers: Symbol('parsed inspect workers'),
      profileWebpack: Symbol('parsed profile webpack'),
      filters: [],
      includeCoreBundle: false
    }));
  });
  it('passes parsed options to findOpenSearchDashboardsPlatformPlugins, getBundles, and assignBundlesToWorkers', () => {
    const config = _optimizer_config.OptimizerConfig.create({
      repoRoot: _utils.REPO_ROOT
    });
    expect(config).toMatchInlineSnapshot(`
      OptimizerConfig {
        "bundles": Symbol(filtered bundles),
        "cache": Symbol(parsed cache),
        "dist": Symbol(parsed dist),
        "inspectWorkers": Symbol(parsed inspect workers),
        "limits": Symbol(limits),
        "maxWorkerCount": Symbol(parsed max worker count),
        "plugins": Symbol(new platform plugins),
        "profileWebpack": Symbol(parsed profile webpack),
        "repoRoot": Symbol(parsed repo root),
        "themeTags": Symbol(theme tags),
        "watch": Symbol(parsed watch),
      }
    `);
    expect(findOpenSearchDashboardsPlatformPlugins.mock).toMatchInlineSnapshot(`
      Object {
        "calls": Array [
          Array [
            Symbol(parsed plugin scan dirs),
            Symbol(parsed plugin paths),
          ],
        ],
        "instances": Array [
          [Window],
        ],
        "invocationCallOrder": Array [
          39,
        ],
        "lastCall": Array [
          Symbol(parsed plugin scan dirs),
          Symbol(parsed plugin paths),
        ],
        "results": Array [
          Object {
            "type": "return",
            "value": Symbol(new platform plugins),
          },
        ],
      }
    `);
    expect(filterById.mock).toMatchInlineSnapshot(`
      Object {
        "calls": Array [
          Array [
            Array [],
            Array [
              Symbol(bundle1),
              Symbol(bundle2),
            ],
          ],
        ],
        "instances": Array [
          [Window],
        ],
        "invocationCallOrder": Array [
          41,
        ],
        "lastCall": Array [
          Array [],
          Array [
            Symbol(bundle1),
            Symbol(bundle2),
          ],
        ],
        "results": Array [
          Object {
            "type": "return",
            "value": Symbol(filtered bundles),
          },
        ],
      }
    `);
    expect(getPluginBundles.mock).toMatchInlineSnapshot(`
      Object {
        "calls": Array [
          Array [
            Symbol(new platform plugins),
            Symbol(parsed repo root),
            Symbol(parsed output root),
          ],
        ],
        "instances": Array [
          [Window],
        ],
        "invocationCallOrder": Array [
          40,
        ],
        "lastCall": Array [
          Symbol(new platform plugins),
          Symbol(parsed repo root),
          Symbol(parsed output root),
        ],
        "results": Array [
          Object {
            "type": "return",
            "value": Array [
              Symbol(bundle1),
              Symbol(bundle2),
            ],
          },
        ],
      }
    `);
  });
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfcGF0aCIsIl9pbnRlcm9wUmVxdWlyZURlZmF1bHQiLCJyZXF1aXJlIiwiX2ZzIiwiX3V0aWxzIiwiX2RldlV0aWxzIiwiX29wdGltaXplcl9jb25maWciLCJfY29tbW9uIiwib2JqIiwiX19lc01vZHVsZSIsImRlZmF1bHQiLCJqZXN0IiwibW9jayIsInJlYWxPcyIsInJlcXVpcmVBY3R1YWwiLCJzcHlPbiIsIm1vY2tJbXBsZW1lbnRhdGlvbiIsIm9yaWdpbmFsRnMiLCJleGlzdHNTeW5jIiwiZm4iLCJyZWFscGF0aFN5bmMiLCJleHBlY3QiLCJhZGRTbmFwc2hvdFNlcmlhbGl6ZXIiLCJjcmVhdGVBYnNvbHV0ZVBhdGhTZXJpYWxpemVyIiwiYmVmb3JlRWFjaCIsInByb2Nlc3MiLCJlbnYiLCJPU0RfT1BUSU1JWkVSX01BWF9XT1JLRVJTIiwiT1NEX09QVElNSVpFUl9OT19DQUNIRSIsIk9TRF9PUFRJTUlaRVJfVEhFTUVTIiwiY2xlYXJBbGxNb2NrcyIsImRlc2NyaWJlIiwiaXQiLCJPcHRpbWl6ZXJDb25maWciLCJwYXJzZU9wdGlvbnMiLCJyZXBvUm9vdCIsInRvVGhyb3dFcnJvck1hdGNoaW5nSW5saW5lU25hcHNob3QiLCJSRVBPX1JPT1QiLCJwbHVnaW5TY2FuRGlycyIsInBsdWdpblBhdGhzIiwiZXh0cmFQbHVnaW5TY2FuRGlycyIsIm1heFdvcmtlckNvdW50IiwiTmFOIiwiZGlzdCIsInBhcnNlVGhlbWVUYWdzIiwidG9CZUNhbGxlZFdpdGgiLCJ0b01hdGNoSW5saW5lU25hcHNob3QiLCJjYWNoZSIsImV4YW1wbGVzIiwiUGF0aCIsInJlc29sdmUiLCJtb2NrUmV0dXJuVmFsdWUiLCJhc3NpZ25CdW5kbGVzVG9Xb3JrZXJzIiwicmVxdWlyZU1vY2siLCJmaW5kT3BlblNlYXJjaERhc2hib2FyZHNQbGF0Zm9ybVBsdWdpbnMiLCJnZXRQbHVnaW5CdW5kbGVzIiwiZmlsdGVyQnlJZCIsInJlYWRMaW1pdHMiLCJtb2NrUmVzdG9yZSIsImNvbmZpZyIsIlN5bWJvbCIsIm91dHB1dFJvb3QiLCJ3YXRjaCIsInRoZW1lVGFncyIsImluc3BlY3RXb3JrZXJzIiwicHJvZmlsZVdlYnBhY2siLCJmaWx0ZXJzIiwiaW5jbHVkZUNvcmVCdW5kbGUiLCJjcmVhdGUiXSwic291cmNlcyI6WyIuLi8uLi9zcmMvb3B0aW1pemVyL29wdGltaXplcl9jb25maWcudGVzdC50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmplc3QubW9jaygnLi9hc3NpZ25fYnVuZGxlc190b193b3JrZXJzLnRzJyk7XG5qZXN0Lm1vY2soJy4vb3BlbnNlYXJjaF9kYXNoYm9hcmRzX3BsYXRmb3JtX3BsdWdpbnMudHMnKTtcbmplc3QubW9jaygnLi9nZXRfcGx1Z2luX2J1bmRsZXMudHMnKTtcbmplc3QubW9jaygnLi4vY29tbW9uL3RoZW1lX3RhZ3MudHMnKTtcbmplc3QubW9jaygnLi9maWx0ZXJfYnlfaWQudHMnKTtcbmplc3QubW9jaygnLi4vbGltaXRzLnRzJyk7XG5cbmplc3QubW9jaygnb3MnLCAoKSA9PiB7XG4gIGNvbnN0IHJlYWxPcyA9IGplc3QucmVxdWlyZUFjdHVhbCgnb3MnKTtcbiAgamVzdC5zcHlPbihyZWFsT3MsICdjcHVzJykubW9ja0ltcGxlbWVudGF0aW9uKCgpID0+IHtcbiAgICByZXR1cm4gWydmb28nXSBhcyBhbnk7XG4gIH0pO1xuICByZXR1cm4gcmVhbE9zO1xufSk7XG5cbmplc3QubW9jaygnZnMnLCAoKSA9PiB7XG4gIGNvbnN0IG9yaWdpbmFsRnMgPSBqZXN0LnJlcXVpcmVBY3R1YWwoJ2ZzJyk7XG4gIHJldHVybiB7XG4gICAgLi4ub3JpZ2luYWxGcyxcbiAgICBleGlzdHNTeW5jOiBqZXN0LmZuKCksXG4gICAgcmVhbHBhdGhTeW5jOiBvcmlnaW5hbEZzLnJlYWxwYXRoU3luYyxcbiAgfTtcbn0pO1xuXG5pbXBvcnQgUGF0aCBmcm9tICdwYXRoJztcbmltcG9ydCB7IGV4aXN0c1N5bmMgfSBmcm9tICdmcyc7XG5pbXBvcnQgeyBSRVBPX1JPT1QgfSBmcm9tICdAb3NkL3V0aWxzJztcbmltcG9ydCB7IGNyZWF0ZUFic29sdXRlUGF0aFNlcmlhbGl6ZXIgfSBmcm9tICdAb3NkL2Rldi11dGlscyc7XG5cbmltcG9ydCB7IE9wdGltaXplckNvbmZpZywgUGFyc2VkT3B0aW9ucyB9IGZyb20gJy4vb3B0aW1pemVyX2NvbmZpZyc7XG5pbXBvcnQgeyBwYXJzZVRoZW1lVGFncyB9IGZyb20gJy4uL2NvbW1vbic7XG5cbmV4cGVjdC5hZGRTbmFwc2hvdFNlcmlhbGl6ZXIoY3JlYXRlQWJzb2x1dGVQYXRoU2VyaWFsaXplcigpKTtcblxuYmVmb3JlRWFjaCgoKSA9PiB7XG4gIGRlbGV0ZSBwcm9jZXNzLmVudi5PU0RfT1BUSU1JWkVSX01BWF9XT1JLRVJTO1xuICBkZWxldGUgcHJvY2Vzcy5lbnYuT1NEX09QVElNSVpFUl9OT19DQUNIRTtcbiAgZGVsZXRlIHByb2Nlc3MuZW52Lk9TRF9PUFRJTUlaRVJfVEhFTUVTO1xuICBqZXN0LmNsZWFyQWxsTW9ja3MoKTtcbn0pO1xuXG5kZXNjcmliZSgnT3B0aW1pemVyQ29uZmlnOjpwYXJzZU9wdGlvbnMoKScsICgpID0+IHtcbiAgaXQoJ3ZhbGlkYXRlcyB0aGF0IHJlcG9Sb290IGlzIGFic29sdXRlJywgKCkgPT4ge1xuICAgIGV4cGVjdCgoKSA9PlxuICAgICAgT3B0aW1pemVyQ29uZmlnLnBhcnNlT3B0aW9ucyh7IHJlcG9Sb290OiAnZm9vL2JhcicgfSlcbiAgICApLnRvVGhyb3dFcnJvck1hdGNoaW5nSW5saW5lU25hcHNob3QoYFwicmVwb1Jvb3QgbXVzdCBiZSBhbiBhYnNvbHV0ZSBwYXRoXCJgKTtcbiAgfSk7XG5cbiAgaXQoJ3ZhbGlkYXRlcyB0aGF0IHBsdWdpblNjYW5EaXJzIGFyZSBhYnNvbHV0ZScsICgpID0+IHtcbiAgICBleHBlY3QoKCkgPT5cbiAgICAgIE9wdGltaXplckNvbmZpZy5wYXJzZU9wdGlvbnMoe1xuICAgICAgICByZXBvUm9vdDogUkVQT19ST09ULFxuICAgICAgICBwbHVnaW5TY2FuRGlyczogWydmb28vYmFyJ10sXG4gICAgICB9KVxuICAgICkudG9UaHJvd0Vycm9yTWF0Y2hpbmdJbmxpbmVTbmFwc2hvdChgXCJwbHVnaW5TY2FuRGlycyBtdXN0IGFsbCBiZSBhYnNvbHV0ZSBwYXRoc1wiYCk7XG4gIH0pO1xuXG4gIGl0KCd2YWxpZGF0ZXMgdGhhdCBwbHVnaW5QYXRocyBhcmUgYWJzb2x1dGUnLCAoKSA9PiB7XG4gICAgZXhwZWN0KCgpID0+XG4gICAgICBPcHRpbWl6ZXJDb25maWcucGFyc2VPcHRpb25zKHtcbiAgICAgICAgcmVwb1Jvb3Q6IFJFUE9fUk9PVCxcbiAgICAgICAgcGx1Z2luUGF0aHM6IFsnZm9vL2JhciddLFxuICAgICAgfSlcbiAgICApLnRvVGhyb3dFcnJvck1hdGNoaW5nSW5saW5lU25hcHNob3QoYFwicGx1Z2luUGF0aHMgbXVzdCBhbGwgYmUgYWJzb2x1dGUgcGF0aHNcImApO1xuICB9KTtcblxuICBpdCgndmFsaWRhdGVzIHRoYXQgZXh0cmFQbHVnaW5TY2FuRGlycyBhcmUgYWJzb2x1dGUnLCAoKSA9PiB7XG4gICAgZXhwZWN0KCgpID0+XG4gICAgICBPcHRpbWl6ZXJDb25maWcucGFyc2VPcHRpb25zKHtcbiAgICAgICAgcmVwb1Jvb3Q6IFJFUE9fUk9PVCxcbiAgICAgICAgZXh0cmFQbHVnaW5TY2FuRGlyczogWydmb28vYmFyJ10sXG4gICAgICB9KVxuICAgICkudG9UaHJvd0Vycm9yTWF0Y2hpbmdJbmxpbmVTbmFwc2hvdChgXCJleHRyYVBsdWdpblNjYW5EaXJzIG11c3QgYWxsIGJlIGFic29sdXRlIHBhdGhzXCJgKTtcbiAgfSk7XG5cbiAgaXQoJ3ZhbGlkYXRlcyB0aGF0IG1heFdvcmtlckNvdW50IGlzIGEgbnVtYmVyJywgKCkgPT4ge1xuICAgIGV4cGVjdCgoKSA9PiB7XG4gICAgICBPcHRpbWl6ZXJDb25maWcucGFyc2VPcHRpb25zKHtcbiAgICAgICAgcmVwb1Jvb3Q6IFJFUE9fUk9PVCxcbiAgICAgICAgbWF4V29ya2VyQ291bnQ6IE5hTixcbiAgICAgIH0pO1xuICAgIH0pLnRvVGhyb3dFcnJvck1hdGNoaW5nSW5saW5lU25hcHNob3QoYFwid29ya2VyIGNvdW50IG11c3QgYmUgYSBudW1iZXJcImApO1xuICB9KTtcblxuICBpdCgnZGVmYXVsdHMgdG8gKiB0aGVtZSB3aGVuIGRpc3QgPSB0cnVlJywgKCkgPT4ge1xuICAgIE9wdGltaXplckNvbmZpZy5wYXJzZU9wdGlvbnMoe1xuICAgICAgcmVwb1Jvb3Q6IFJFUE9fUk9PVCxcbiAgICAgIGRpc3Q6IHRydWUsXG4gICAgfSk7XG5cbiAgICBleHBlY3QocGFyc2VUaGVtZVRhZ3MpLnRvQmVDYWxsZWRXaXRoKCcqJyk7XG4gIH0pO1xuXG4gIGl0KCdkZWZhdWx0cyB0byBPU0RfT1BUSU1JWkVSX1RIRU1FUyB3aGVuIGRpc3QgPSBmYWxzZScsICgpID0+IHtcbiAgICBwcm9jZXNzLmVudi5PU0RfT1BUSU1JWkVSX1RIRU1FUyA9ICdmb28nO1xuXG4gICAgT3B0aW1pemVyQ29uZmlnLnBhcnNlT3B0aW9ucyh7XG4gICAgICByZXBvUm9vdDogUkVQT19ST09ULFxuICAgICAgZGlzdDogZmFsc2UsXG4gICAgfSk7XG5cbiAgICBleHBlY3QocGFyc2VUaGVtZVRhZ3MpLnRvQmVDYWxsZWRXaXRoKCdmb28nKTtcbiAgfSk7XG5cbiAgaXQoJ2FwcGxpZXMgZGVmYXVsdHMgaWYgb3BlbnNlYXJjaC1kYXNoYm9hcmRzLWV4dHJhIHBhdGggZG9lcyBub3QgZXhpc3QnLCAoKSA9PiB7XG4gICAgZXhwZWN0KFxuICAgICAgT3B0aW1pemVyQ29uZmlnLnBhcnNlT3B0aW9ucyh7XG4gICAgICAgIHJlcG9Sb290OiBSRVBPX1JPT1QsXG4gICAgICB9KVxuICAgICkudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICAgIE9iamVjdCB7XG4gICAgICAgIFwiY2FjaGVcIjogdHJ1ZSxcbiAgICAgICAgXCJkaXN0XCI6IGZhbHNlLFxuICAgICAgICBcImZpbHRlcnNcIjogQXJyYXkgW10sXG4gICAgICAgIFwiaW5jbHVkZUNvcmVCdW5kbGVcIjogZmFsc2UsXG4gICAgICAgIFwiaW5zcGVjdFdvcmtlcnNcIjogZmFsc2UsXG4gICAgICAgIFwibWF4V29ya2VyQ291bnRcIjogMixcbiAgICAgICAgXCJvdXRwdXRSb290XCI6IDxhYnNvbHV0ZSBwYXRoPixcbiAgICAgICAgXCJwbHVnaW5QYXRoc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJwbHVnaW5TY2FuRGlyc1wiOiBBcnJheSBbXG4gICAgICAgICAgPGFic29sdXRlIHBhdGg+L3NyYy9wbHVnaW5zLFxuICAgICAgICAgIDxhYnNvbHV0ZSBwYXRoPi9wbHVnaW5zLFxuICAgICAgICAgIDxhYnNvbHV0ZSBwYXRoPi9vcGVuc2VhcmNoLWRhc2hib2FyZHMtZXh0cmEsXG4gICAgICAgIF0sXG4gICAgICAgIFwicHJvZmlsZVdlYnBhY2tcIjogZmFsc2UsXG4gICAgICAgIFwicmVwb1Jvb3RcIjogPGFic29sdXRlIHBhdGg+LFxuICAgICAgICBcInRoZW1lVGFnc1wiOiB1bmRlZmluZWQsXG4gICAgICAgIFwid2F0Y2hcIjogZmFsc2UsXG4gICAgICB9XG4gICAgYCk7XG5cbiAgICBleHBlY3QoXG4gICAgICBPcHRpbWl6ZXJDb25maWcucGFyc2VPcHRpb25zKHtcbiAgICAgICAgcmVwb1Jvb3Q6IFJFUE9fUk9PVCxcbiAgICAgICAgY2FjaGU6IGZhbHNlLFxuICAgICAgfSlcbiAgICApLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImNhY2hlXCI6IGZhbHNlLFxuICAgICAgICBcImRpc3RcIjogZmFsc2UsXG4gICAgICAgIFwiZmlsdGVyc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJpbmNsdWRlQ29yZUJ1bmRsZVwiOiBmYWxzZSxcbiAgICAgICAgXCJpbnNwZWN0V29ya2Vyc1wiOiBmYWxzZSxcbiAgICAgICAgXCJtYXhXb3JrZXJDb3VudFwiOiAyLFxuICAgICAgICBcIm91dHB1dFJvb3RcIjogPGFic29sdXRlIHBhdGg+LFxuICAgICAgICBcInBsdWdpblBhdGhzXCI6IEFycmF5IFtdLFxuICAgICAgICBcInBsdWdpblNjYW5EaXJzXCI6IEFycmF5IFtcbiAgICAgICAgICA8YWJzb2x1dGUgcGF0aD4vc3JjL3BsdWdpbnMsXG4gICAgICAgICAgPGFic29sdXRlIHBhdGg+L3BsdWdpbnMsXG4gICAgICAgICAgPGFic29sdXRlIHBhdGg+L29wZW5zZWFyY2gtZGFzaGJvYXJkcy1leHRyYSxcbiAgICAgICAgXSxcbiAgICAgICAgXCJwcm9maWxlV2VicGFja1wiOiBmYWxzZSxcbiAgICAgICAgXCJyZXBvUm9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwidGhlbWVUYWdzXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgXCJ3YXRjaFwiOiBmYWxzZSxcbiAgICAgIH1cbiAgICBgKTtcblxuICAgIGV4cGVjdChcbiAgICAgIE9wdGltaXplckNvbmZpZy5wYXJzZU9wdGlvbnMoe1xuICAgICAgICByZXBvUm9vdDogUkVQT19ST09ULFxuICAgICAgICBleGFtcGxlczogdHJ1ZSxcbiAgICAgIH0pXG4gICAgKS50b01hdGNoSW5saW5lU25hcHNob3QoYFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJjYWNoZVwiOiB0cnVlLFxuICAgICAgICBcImRpc3RcIjogZmFsc2UsXG4gICAgICAgIFwiZmlsdGVyc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJpbmNsdWRlQ29yZUJ1bmRsZVwiOiBmYWxzZSxcbiAgICAgICAgXCJpbnNwZWN0V29ya2Vyc1wiOiBmYWxzZSxcbiAgICAgICAgXCJtYXhXb3JrZXJDb3VudFwiOiAyLFxuICAgICAgICBcIm91dHB1dFJvb3RcIjogPGFic29sdXRlIHBhdGg+LFxuICAgICAgICBcInBsdWdpblBhdGhzXCI6IEFycmF5IFtdLFxuICAgICAgICBcInBsdWdpblNjYW5EaXJzXCI6IEFycmF5IFtcbiAgICAgICAgICA8YWJzb2x1dGUgcGF0aD4vc3JjL3BsdWdpbnMsXG4gICAgICAgICAgPGFic29sdXRlIHBhdGg+L3BsdWdpbnMsXG4gICAgICAgICAgPGFic29sdXRlIHBhdGg+L2V4YW1wbGVzLFxuICAgICAgICAgIDxhYnNvbHV0ZSBwYXRoPi9vcGVuc2VhcmNoLWRhc2hib2FyZHMtZXh0cmEsXG4gICAgICAgIF0sXG4gICAgICAgIFwicHJvZmlsZVdlYnBhY2tcIjogZmFsc2UsXG4gICAgICAgIFwicmVwb1Jvb3RcIjogPGFic29sdXRlIHBhdGg+LFxuICAgICAgICBcInRoZW1lVGFnc1wiOiB1bmRlZmluZWQsXG4gICAgICAgIFwid2F0Y2hcIjogZmFsc2UsXG4gICAgICB9XG4gICAgYCk7XG5cbiAgICBleHBlY3QoXG4gICAgICBPcHRpbWl6ZXJDb25maWcucGFyc2VPcHRpb25zKHtcbiAgICAgICAgcmVwb1Jvb3Q6IFJFUE9fUk9PVCxcbiAgICAgIH0pXG4gICAgKS50b01hdGNoSW5saW5lU25hcHNob3QoYFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJjYWNoZVwiOiB0cnVlLFxuICAgICAgICBcImRpc3RcIjogZmFsc2UsXG4gICAgICAgIFwiZmlsdGVyc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJpbmNsdWRlQ29yZUJ1bmRsZVwiOiBmYWxzZSxcbiAgICAgICAgXCJpbnNwZWN0V29ya2Vyc1wiOiBmYWxzZSxcbiAgICAgICAgXCJtYXhXb3JrZXJDb3VudFwiOiAyLFxuICAgICAgICBcIm91dHB1dFJvb3RcIjogPGFic29sdXRlIHBhdGg+LFxuICAgICAgICBcInBsdWdpblBhdGhzXCI6IEFycmF5IFtdLFxuICAgICAgICBcInBsdWdpblNjYW5EaXJzXCI6IEFycmF5IFtcbiAgICAgICAgICA8YWJzb2x1dGUgcGF0aD4vc3JjL3BsdWdpbnMsXG4gICAgICAgICAgPGFic29sdXRlIHBhdGg+L3BsdWdpbnMsXG4gICAgICAgICAgPGFic29sdXRlIHBhdGg+L29wZW5zZWFyY2gtZGFzaGJvYXJkcy1leHRyYSxcbiAgICAgICAgXSxcbiAgICAgICAgXCJwcm9maWxlV2VicGFja1wiOiBmYWxzZSxcbiAgICAgICAgXCJyZXBvUm9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwidGhlbWVUYWdzXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgXCJ3YXRjaFwiOiBmYWxzZSxcbiAgICAgIH1cbiAgICBgKTtcblxuICAgIGV4cGVjdChcbiAgICAgIE9wdGltaXplckNvbmZpZy5wYXJzZU9wdGlvbnMoe1xuICAgICAgICByZXBvUm9vdDogUkVQT19ST09ULFxuICAgICAgICBwbHVnaW5TY2FuRGlyczogW1BhdGgucmVzb2x2ZShSRVBPX1JPT1QsICd4L3kveicpLCAnL291dHNpZGUvb2YvcmVwbyddLFxuICAgICAgfSlcbiAgICApLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImNhY2hlXCI6IHRydWUsXG4gICAgICAgIFwiZGlzdFwiOiBmYWxzZSxcbiAgICAgICAgXCJmaWx0ZXJzXCI6IEFycmF5IFtdLFxuICAgICAgICBcImluY2x1ZGVDb3JlQnVuZGxlXCI6IGZhbHNlLFxuICAgICAgICBcImluc3BlY3RXb3JrZXJzXCI6IGZhbHNlLFxuICAgICAgICBcIm1heFdvcmtlckNvdW50XCI6IDIsXG4gICAgICAgIFwib3V0cHV0Um9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwicGx1Z2luUGF0aHNcIjogQXJyYXkgW10sXG4gICAgICAgIFwicGx1Z2luU2NhbkRpcnNcIjogQXJyYXkgW1xuICAgICAgICAgIDxhYnNvbHV0ZSBwYXRoPi94L3kveixcbiAgICAgICAgICBcIi9vdXRzaWRlL29mL3JlcG9cIixcbiAgICAgICAgXSxcbiAgICAgICAgXCJwcm9maWxlV2VicGFja1wiOiBmYWxzZSxcbiAgICAgICAgXCJyZXBvUm9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwidGhlbWVUYWdzXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgXCJ3YXRjaFwiOiBmYWxzZSxcbiAgICAgIH1cbiAgICBgKTtcblxuICAgIHByb2Nlc3MuZW52Lk9TRF9PUFRJTUlaRVJfTUFYX1dPUktFUlMgPSAnMTAwJztcbiAgICBleHBlY3QoXG4gICAgICBPcHRpbWl6ZXJDb25maWcucGFyc2VPcHRpb25zKHtcbiAgICAgICAgcmVwb1Jvb3Q6IFJFUE9fUk9PVCxcbiAgICAgICAgcGx1Z2luU2NhbkRpcnM6IFtdLFxuICAgICAgfSlcbiAgICApLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImNhY2hlXCI6IHRydWUsXG4gICAgICAgIFwiZGlzdFwiOiBmYWxzZSxcbiAgICAgICAgXCJmaWx0ZXJzXCI6IEFycmF5IFtdLFxuICAgICAgICBcImluY2x1ZGVDb3JlQnVuZGxlXCI6IGZhbHNlLFxuICAgICAgICBcImluc3BlY3RXb3JrZXJzXCI6IGZhbHNlLFxuICAgICAgICBcIm1heFdvcmtlckNvdW50XCI6IDEwMCxcbiAgICAgICAgXCJvdXRwdXRSb290XCI6IDxhYnNvbHV0ZSBwYXRoPixcbiAgICAgICAgXCJwbHVnaW5QYXRoc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJwbHVnaW5TY2FuRGlyc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJwcm9maWxlV2VicGFja1wiOiBmYWxzZSxcbiAgICAgICAgXCJyZXBvUm9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwidGhlbWVUYWdzXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgXCJ3YXRjaFwiOiBmYWxzZSxcbiAgICAgIH1cbiAgICBgKTtcblxuICAgIHByb2Nlc3MuZW52Lk9TRF9PUFRJTUlaRVJfTk9fQ0FDSEUgPSAnMCc7XG4gICAgZXhwZWN0KFxuICAgICAgT3B0aW1pemVyQ29uZmlnLnBhcnNlT3B0aW9ucyh7XG4gICAgICAgIHJlcG9Sb290OiBSRVBPX1JPT1QsXG4gICAgICAgIHBsdWdpblNjYW5EaXJzOiBbXSxcbiAgICAgIH0pXG4gICAgKS50b01hdGNoSW5saW5lU25hcHNob3QoYFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJjYWNoZVwiOiBmYWxzZSxcbiAgICAgICAgXCJkaXN0XCI6IGZhbHNlLFxuICAgICAgICBcImZpbHRlcnNcIjogQXJyYXkgW10sXG4gICAgICAgIFwiaW5jbHVkZUNvcmVCdW5kbGVcIjogZmFsc2UsXG4gICAgICAgIFwiaW5zcGVjdFdvcmtlcnNcIjogZmFsc2UsXG4gICAgICAgIFwibWF4V29ya2VyQ291bnRcIjogMTAwLFxuICAgICAgICBcIm91dHB1dFJvb3RcIjogPGFic29sdXRlIHBhdGg+LFxuICAgICAgICBcInBsdWdpblBhdGhzXCI6IEFycmF5IFtdLFxuICAgICAgICBcInBsdWdpblNjYW5EaXJzXCI6IEFycmF5IFtdLFxuICAgICAgICBcInByb2ZpbGVXZWJwYWNrXCI6IGZhbHNlLFxuICAgICAgICBcInJlcG9Sb290XCI6IDxhYnNvbHV0ZSBwYXRoPixcbiAgICAgICAgXCJ0aGVtZVRhZ3NcIjogdW5kZWZpbmVkLFxuICAgICAgICBcIndhdGNoXCI6IGZhbHNlLFxuICAgICAgfVxuICAgIGApO1xuXG4gICAgcHJvY2Vzcy5lbnYuT1NEX09QVElNSVpFUl9OT19DQUNIRSA9ICcxJztcbiAgICBleHBlY3QoXG4gICAgICBPcHRpbWl6ZXJDb25maWcucGFyc2VPcHRpb25zKHtcbiAgICAgICAgcmVwb1Jvb3Q6IFJFUE9fUk9PVCxcbiAgICAgICAgcGx1Z2luU2NhbkRpcnM6IFtdLFxuICAgICAgfSlcbiAgICApLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImNhY2hlXCI6IGZhbHNlLFxuICAgICAgICBcImRpc3RcIjogZmFsc2UsXG4gICAgICAgIFwiZmlsdGVyc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJpbmNsdWRlQ29yZUJ1bmRsZVwiOiBmYWxzZSxcbiAgICAgICAgXCJpbnNwZWN0V29ya2Vyc1wiOiBmYWxzZSxcbiAgICAgICAgXCJtYXhXb3JrZXJDb3VudFwiOiAxMDAsXG4gICAgICAgIFwib3V0cHV0Um9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwicGx1Z2luUGF0aHNcIjogQXJyYXkgW10sXG4gICAgICAgIFwicGx1Z2luU2NhbkRpcnNcIjogQXJyYXkgW10sXG4gICAgICAgIFwicHJvZmlsZVdlYnBhY2tcIjogZmFsc2UsXG4gICAgICAgIFwicmVwb1Jvb3RcIjogPGFic29sdXRlIHBhdGg+LFxuICAgICAgICBcInRoZW1lVGFnc1wiOiB1bmRlZmluZWQsXG4gICAgICAgIFwid2F0Y2hcIjogZmFsc2UsXG4gICAgICB9XG4gICAgYCk7XG5cbiAgICBwcm9jZXNzLmVudi5PU0RfT1BUSU1JWkVSX05PX0NBQ0hFID0gJzEnO1xuICAgIGV4cGVjdChcbiAgICAgIE9wdGltaXplckNvbmZpZy5wYXJzZU9wdGlvbnMoe1xuICAgICAgICByZXBvUm9vdDogUkVQT19ST09ULFxuICAgICAgICBwbHVnaW5TY2FuRGlyczogW10sXG4gICAgICAgIGNhY2hlOiB0cnVlLFxuICAgICAgfSlcbiAgICApLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImNhY2hlXCI6IGZhbHNlLFxuICAgICAgICBcImRpc3RcIjogZmFsc2UsXG4gICAgICAgIFwiZmlsdGVyc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJpbmNsdWRlQ29yZUJ1bmRsZVwiOiBmYWxzZSxcbiAgICAgICAgXCJpbnNwZWN0V29ya2Vyc1wiOiBmYWxzZSxcbiAgICAgICAgXCJtYXhXb3JrZXJDb3VudFwiOiAxMDAsXG4gICAgICAgIFwib3V0cHV0Um9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwicGx1Z2luUGF0aHNcIjogQXJyYXkgW10sXG4gICAgICAgIFwicGx1Z2luU2NhbkRpcnNcIjogQXJyYXkgW10sXG4gICAgICAgIFwicHJvZmlsZVdlYnBhY2tcIjogZmFsc2UsXG4gICAgICAgIFwicmVwb1Jvb3RcIjogPGFic29sdXRlIHBhdGg+LFxuICAgICAgICBcInRoZW1lVGFnc1wiOiB1bmRlZmluZWQsXG4gICAgICAgIFwid2F0Y2hcIjogZmFsc2UsXG4gICAgICB9XG4gICAgYCk7XG5cbiAgICBkZWxldGUgcHJvY2Vzcy5lbnYuT1NEX09QVElNSVpFUl9OT19DQUNIRTtcbiAgICBleHBlY3QoXG4gICAgICBPcHRpbWl6ZXJDb25maWcucGFyc2VPcHRpb25zKHtcbiAgICAgICAgcmVwb1Jvb3Q6IFJFUE9fUk9PVCxcbiAgICAgICAgcGx1Z2luU2NhbkRpcnM6IFtdLFxuICAgICAgICBjYWNoZTogdHJ1ZSxcbiAgICAgIH0pXG4gICAgKS50b01hdGNoSW5saW5lU25hcHNob3QoYFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJjYWNoZVwiOiB0cnVlLFxuICAgICAgICBcImRpc3RcIjogZmFsc2UsXG4gICAgICAgIFwiZmlsdGVyc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJpbmNsdWRlQ29yZUJ1bmRsZVwiOiBmYWxzZSxcbiAgICAgICAgXCJpbnNwZWN0V29ya2Vyc1wiOiBmYWxzZSxcbiAgICAgICAgXCJtYXhXb3JrZXJDb3VudFwiOiAxMDAsXG4gICAgICAgIFwib3V0cHV0Um9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwicGx1Z2luUGF0aHNcIjogQXJyYXkgW10sXG4gICAgICAgIFwicGx1Z2luU2NhbkRpcnNcIjogQXJyYXkgW10sXG4gICAgICAgIFwicHJvZmlsZVdlYnBhY2tcIjogZmFsc2UsXG4gICAgICAgIFwicmVwb1Jvb3RcIjogPGFic29sdXRlIHBhdGg+LFxuICAgICAgICBcInRoZW1lVGFnc1wiOiB1bmRlZmluZWQsXG4gICAgICAgIFwid2F0Y2hcIjogZmFsc2UsXG4gICAgICB9XG4gICAgYCk7XG4gIH0pO1xuXG4gIGl0KCdhcHBsaWVzIGRlZmF1bHRzIGlmIG9wZW5zZWFyY2gtZGFzaGJvYXJkcy1leHRyYSBwYXRoIGV4aXN0cycsICgpID0+IHtcbiAgICAoZXhpc3RzU3luYyBhcyBqZXN0Lk1vY2spLm1vY2tSZXR1cm5WYWx1ZSh0cnVlKTtcbiAgICBleHBlY3QoXG4gICAgICBPcHRpbWl6ZXJDb25maWcucGFyc2VPcHRpb25zKHtcbiAgICAgICAgcmVwb1Jvb3Q6IFJFUE9fUk9PVCxcbiAgICAgIH0pXG4gICAgKS50b01hdGNoSW5saW5lU25hcHNob3QoYFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJjYWNoZVwiOiB0cnVlLFxuICAgICAgICBcImRpc3RcIjogZmFsc2UsXG4gICAgICAgIFwiZmlsdGVyc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJpbmNsdWRlQ29yZUJ1bmRsZVwiOiBmYWxzZSxcbiAgICAgICAgXCJpbnNwZWN0V29ya2Vyc1wiOiBmYWxzZSxcbiAgICAgICAgXCJtYXhXb3JrZXJDb3VudFwiOiAyLFxuICAgICAgICBcIm91dHB1dFJvb3RcIjogPGFic29sdXRlIHBhdGg+LFxuICAgICAgICBcInBsdWdpblBhdGhzXCI6IEFycmF5IFtdLFxuICAgICAgICBcInBsdWdpblNjYW5EaXJzXCI6IEFycmF5IFtcbiAgICAgICAgICA8YWJzb2x1dGUgcGF0aD4vc3JjL3BsdWdpbnMsXG4gICAgICAgICAgPGFic29sdXRlIHBhdGg+L3BsdWdpbnMsXG4gICAgICAgICAgPGFic29sdXRlIHBhdGg+L29wZW5zZWFyY2gtZGFzaGJvYXJkcy1leHRyYSxcbiAgICAgICAgXSxcbiAgICAgICAgXCJwcm9maWxlV2VicGFja1wiOiBmYWxzZSxcbiAgICAgICAgXCJyZXBvUm9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwidGhlbWVUYWdzXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgXCJ3YXRjaFwiOiBmYWxzZSxcbiAgICAgIH1cbiAgICBgKTtcblxuICAgIGV4cGVjdChcbiAgICAgIE9wdGltaXplckNvbmZpZy5wYXJzZU9wdGlvbnMoe1xuICAgICAgICByZXBvUm9vdDogUkVQT19ST09ULFxuICAgICAgICBjYWNoZTogZmFsc2UsXG4gICAgICB9KVxuICAgICkudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICAgIE9iamVjdCB7XG4gICAgICAgIFwiY2FjaGVcIjogZmFsc2UsXG4gICAgICAgIFwiZGlzdFwiOiBmYWxzZSxcbiAgICAgICAgXCJmaWx0ZXJzXCI6IEFycmF5IFtdLFxuICAgICAgICBcImluY2x1ZGVDb3JlQnVuZGxlXCI6IGZhbHNlLFxuICAgICAgICBcImluc3BlY3RXb3JrZXJzXCI6IGZhbHNlLFxuICAgICAgICBcIm1heFdvcmtlckNvdW50XCI6IDIsXG4gICAgICAgIFwib3V0cHV0Um9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwicGx1Z2luUGF0aHNcIjogQXJyYXkgW10sXG4gICAgICAgIFwicGx1Z2luU2NhbkRpcnNcIjogQXJyYXkgW1xuICAgICAgICAgIDxhYnNvbHV0ZSBwYXRoPi9zcmMvcGx1Z2lucyxcbiAgICAgICAgICA8YWJzb2x1dGUgcGF0aD4vcGx1Z2lucyxcbiAgICAgICAgICA8YWJzb2x1dGUgcGF0aD4vb3BlbnNlYXJjaC1kYXNoYm9hcmRzLWV4dHJhLFxuICAgICAgICBdLFxuICAgICAgICBcInByb2ZpbGVXZWJwYWNrXCI6IGZhbHNlLFxuICAgICAgICBcInJlcG9Sb290XCI6IDxhYnNvbHV0ZSBwYXRoPixcbiAgICAgICAgXCJ0aGVtZVRhZ3NcIjogdW5kZWZpbmVkLFxuICAgICAgICBcIndhdGNoXCI6IGZhbHNlLFxuICAgICAgfVxuICAgIGApO1xuXG4gICAgZXhwZWN0KFxuICAgICAgT3B0aW1pemVyQ29uZmlnLnBhcnNlT3B0aW9ucyh7XG4gICAgICAgIHJlcG9Sb290OiBSRVBPX1JPT1QsXG4gICAgICAgIGV4YW1wbGVzOiB0cnVlLFxuICAgICAgfSlcbiAgICApLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImNhY2hlXCI6IHRydWUsXG4gICAgICAgIFwiZGlzdFwiOiBmYWxzZSxcbiAgICAgICAgXCJmaWx0ZXJzXCI6IEFycmF5IFtdLFxuICAgICAgICBcImluY2x1ZGVDb3JlQnVuZGxlXCI6IGZhbHNlLFxuICAgICAgICBcImluc3BlY3RXb3JrZXJzXCI6IGZhbHNlLFxuICAgICAgICBcIm1heFdvcmtlckNvdW50XCI6IDIsXG4gICAgICAgIFwib3V0cHV0Um9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwicGx1Z2luUGF0aHNcIjogQXJyYXkgW10sXG4gICAgICAgIFwicGx1Z2luU2NhbkRpcnNcIjogQXJyYXkgW1xuICAgICAgICAgIDxhYnNvbHV0ZSBwYXRoPi9zcmMvcGx1Z2lucyxcbiAgICAgICAgICA8YWJzb2x1dGUgcGF0aD4vcGx1Z2lucyxcbiAgICAgICAgICA8YWJzb2x1dGUgcGF0aD4vZXhhbXBsZXMsXG4gICAgICAgICAgPGFic29sdXRlIHBhdGg+L29wZW5zZWFyY2gtZGFzaGJvYXJkcy1leHRyYSxcbiAgICAgICAgXSxcbiAgICAgICAgXCJwcm9maWxlV2VicGFja1wiOiBmYWxzZSxcbiAgICAgICAgXCJyZXBvUm9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwidGhlbWVUYWdzXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgXCJ3YXRjaFwiOiBmYWxzZSxcbiAgICAgIH1cbiAgICBgKTtcblxuICAgIGV4cGVjdChcbiAgICAgIE9wdGltaXplckNvbmZpZy5wYXJzZU9wdGlvbnMoe1xuICAgICAgICByZXBvUm9vdDogUkVQT19ST09ULFxuICAgICAgfSlcbiAgICApLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImNhY2hlXCI6IHRydWUsXG4gICAgICAgIFwiZGlzdFwiOiBmYWxzZSxcbiAgICAgICAgXCJmaWx0ZXJzXCI6IEFycmF5IFtdLFxuICAgICAgICBcImluY2x1ZGVDb3JlQnVuZGxlXCI6IGZhbHNlLFxuICAgICAgICBcImluc3BlY3RXb3JrZXJzXCI6IGZhbHNlLFxuICAgICAgICBcIm1heFdvcmtlckNvdW50XCI6IDIsXG4gICAgICAgIFwib3V0cHV0Um9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwicGx1Z2luUGF0aHNcIjogQXJyYXkgW10sXG4gICAgICAgIFwicGx1Z2luU2NhbkRpcnNcIjogQXJyYXkgW1xuICAgICAgICAgIDxhYnNvbHV0ZSBwYXRoPi9zcmMvcGx1Z2lucyxcbiAgICAgICAgICA8YWJzb2x1dGUgcGF0aD4vcGx1Z2lucyxcbiAgICAgICAgICA8YWJzb2x1dGUgcGF0aD4vb3BlbnNlYXJjaC1kYXNoYm9hcmRzLWV4dHJhLFxuICAgICAgICBdLFxuICAgICAgICBcInByb2ZpbGVXZWJwYWNrXCI6IGZhbHNlLFxuICAgICAgICBcInJlcG9Sb290XCI6IDxhYnNvbHV0ZSBwYXRoPixcbiAgICAgICAgXCJ0aGVtZVRhZ3NcIjogdW5kZWZpbmVkLFxuICAgICAgICBcIndhdGNoXCI6IGZhbHNlLFxuICAgICAgfVxuICAgIGApO1xuXG4gICAgZXhwZWN0KFxuICAgICAgT3B0aW1pemVyQ29uZmlnLnBhcnNlT3B0aW9ucyh7XG4gICAgICAgIHJlcG9Sb290OiBSRVBPX1JPT1QsXG4gICAgICAgIHBsdWdpblNjYW5EaXJzOiBbUGF0aC5yZXNvbHZlKFJFUE9fUk9PVCwgJ3gveS96JyksICcvb3V0c2lkZS9vZi9yZXBvJ10sXG4gICAgICB9KVxuICAgICkudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICAgIE9iamVjdCB7XG4gICAgICAgIFwiY2FjaGVcIjogdHJ1ZSxcbiAgICAgICAgXCJkaXN0XCI6IGZhbHNlLFxuICAgICAgICBcImZpbHRlcnNcIjogQXJyYXkgW10sXG4gICAgICAgIFwiaW5jbHVkZUNvcmVCdW5kbGVcIjogZmFsc2UsXG4gICAgICAgIFwiaW5zcGVjdFdvcmtlcnNcIjogZmFsc2UsXG4gICAgICAgIFwibWF4V29ya2VyQ291bnRcIjogMixcbiAgICAgICAgXCJvdXRwdXRSb290XCI6IDxhYnNvbHV0ZSBwYXRoPixcbiAgICAgICAgXCJwbHVnaW5QYXRoc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJwbHVnaW5TY2FuRGlyc1wiOiBBcnJheSBbXG4gICAgICAgICAgPGFic29sdXRlIHBhdGg+L3gveS96LFxuICAgICAgICAgIFwiL291dHNpZGUvb2YvcmVwb1wiLFxuICAgICAgICBdLFxuICAgICAgICBcInByb2ZpbGVXZWJwYWNrXCI6IGZhbHNlLFxuICAgICAgICBcInJlcG9Sb290XCI6IDxhYnNvbHV0ZSBwYXRoPixcbiAgICAgICAgXCJ0aGVtZVRhZ3NcIjogdW5kZWZpbmVkLFxuICAgICAgICBcIndhdGNoXCI6IGZhbHNlLFxuICAgICAgfVxuICAgIGApO1xuXG4gICAgcHJvY2Vzcy5lbnYuT1NEX09QVElNSVpFUl9NQVhfV09SS0VSUyA9ICcxMDAnO1xuICAgIGV4cGVjdChcbiAgICAgIE9wdGltaXplckNvbmZpZy5wYXJzZU9wdGlvbnMoe1xuICAgICAgICByZXBvUm9vdDogUkVQT19ST09ULFxuICAgICAgICBwbHVnaW5TY2FuRGlyczogW10sXG4gICAgICB9KVxuICAgICkudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICAgIE9iamVjdCB7XG4gICAgICAgIFwiY2FjaGVcIjogdHJ1ZSxcbiAgICAgICAgXCJkaXN0XCI6IGZhbHNlLFxuICAgICAgICBcImZpbHRlcnNcIjogQXJyYXkgW10sXG4gICAgICAgIFwiaW5jbHVkZUNvcmVCdW5kbGVcIjogZmFsc2UsXG4gICAgICAgIFwiaW5zcGVjdFdvcmtlcnNcIjogZmFsc2UsXG4gICAgICAgIFwibWF4V29ya2VyQ291bnRcIjogMTAwLFxuICAgICAgICBcIm91dHB1dFJvb3RcIjogPGFic29sdXRlIHBhdGg+LFxuICAgICAgICBcInBsdWdpblBhdGhzXCI6IEFycmF5IFtdLFxuICAgICAgICBcInBsdWdpblNjYW5EaXJzXCI6IEFycmF5IFtdLFxuICAgICAgICBcInByb2ZpbGVXZWJwYWNrXCI6IGZhbHNlLFxuICAgICAgICBcInJlcG9Sb290XCI6IDxhYnNvbHV0ZSBwYXRoPixcbiAgICAgICAgXCJ0aGVtZVRhZ3NcIjogdW5kZWZpbmVkLFxuICAgICAgICBcIndhdGNoXCI6IGZhbHNlLFxuICAgICAgfVxuICAgIGApO1xuXG4gICAgcHJvY2Vzcy5lbnYuT1NEX09QVElNSVpFUl9OT19DQUNIRSA9ICcwJztcbiAgICBleHBlY3QoXG4gICAgICBPcHRpbWl6ZXJDb25maWcucGFyc2VPcHRpb25zKHtcbiAgICAgICAgcmVwb1Jvb3Q6IFJFUE9fUk9PVCxcbiAgICAgICAgcGx1Z2luU2NhbkRpcnM6IFtdLFxuICAgICAgfSlcbiAgICApLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImNhY2hlXCI6IGZhbHNlLFxuICAgICAgICBcImRpc3RcIjogZmFsc2UsXG4gICAgICAgIFwiZmlsdGVyc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJpbmNsdWRlQ29yZUJ1bmRsZVwiOiBmYWxzZSxcbiAgICAgICAgXCJpbnNwZWN0V29ya2Vyc1wiOiBmYWxzZSxcbiAgICAgICAgXCJtYXhXb3JrZXJDb3VudFwiOiAxMDAsXG4gICAgICAgIFwib3V0cHV0Um9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwicGx1Z2luUGF0aHNcIjogQXJyYXkgW10sXG4gICAgICAgIFwicGx1Z2luU2NhbkRpcnNcIjogQXJyYXkgW10sXG4gICAgICAgIFwicHJvZmlsZVdlYnBhY2tcIjogZmFsc2UsXG4gICAgICAgIFwicmVwb1Jvb3RcIjogPGFic29sdXRlIHBhdGg+LFxuICAgICAgICBcInRoZW1lVGFnc1wiOiB1bmRlZmluZWQsXG4gICAgICAgIFwid2F0Y2hcIjogZmFsc2UsXG4gICAgICB9XG4gICAgYCk7XG5cbiAgICBwcm9jZXNzLmVudi5PU0RfT1BUSU1JWkVSX05PX0NBQ0hFID0gJzEnO1xuICAgIGV4cGVjdChcbiAgICAgIE9wdGltaXplckNvbmZpZy5wYXJzZU9wdGlvbnMoe1xuICAgICAgICByZXBvUm9vdDogUkVQT19ST09ULFxuICAgICAgICBwbHVnaW5TY2FuRGlyczogW10sXG4gICAgICB9KVxuICAgICkudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICAgIE9iamVjdCB7XG4gICAgICAgIFwiY2FjaGVcIjogZmFsc2UsXG4gICAgICAgIFwiZGlzdFwiOiBmYWxzZSxcbiAgICAgICAgXCJmaWx0ZXJzXCI6IEFycmF5IFtdLFxuICAgICAgICBcImluY2x1ZGVDb3JlQnVuZGxlXCI6IGZhbHNlLFxuICAgICAgICBcImluc3BlY3RXb3JrZXJzXCI6IGZhbHNlLFxuICAgICAgICBcIm1heFdvcmtlckNvdW50XCI6IDEwMCxcbiAgICAgICAgXCJvdXRwdXRSb290XCI6IDxhYnNvbHV0ZSBwYXRoPixcbiAgICAgICAgXCJwbHVnaW5QYXRoc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJwbHVnaW5TY2FuRGlyc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJwcm9maWxlV2VicGFja1wiOiBmYWxzZSxcbiAgICAgICAgXCJyZXBvUm9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwidGhlbWVUYWdzXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgXCJ3YXRjaFwiOiBmYWxzZSxcbiAgICAgIH1cbiAgICBgKTtcblxuICAgIHByb2Nlc3MuZW52Lk9TRF9PUFRJTUlaRVJfTk9fQ0FDSEUgPSAnMSc7XG4gICAgZXhwZWN0KFxuICAgICAgT3B0aW1pemVyQ29uZmlnLnBhcnNlT3B0aW9ucyh7XG4gICAgICAgIHJlcG9Sb290OiBSRVBPX1JPT1QsXG4gICAgICAgIHBsdWdpblNjYW5EaXJzOiBbXSxcbiAgICAgICAgY2FjaGU6IHRydWUsXG4gICAgICB9KVxuICAgICkudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICAgIE9iamVjdCB7XG4gICAgICAgIFwiY2FjaGVcIjogZmFsc2UsXG4gICAgICAgIFwiZGlzdFwiOiBmYWxzZSxcbiAgICAgICAgXCJmaWx0ZXJzXCI6IEFycmF5IFtdLFxuICAgICAgICBcImluY2x1ZGVDb3JlQnVuZGxlXCI6IGZhbHNlLFxuICAgICAgICBcImluc3BlY3RXb3JrZXJzXCI6IGZhbHNlLFxuICAgICAgICBcIm1heFdvcmtlckNvdW50XCI6IDEwMCxcbiAgICAgICAgXCJvdXRwdXRSb290XCI6IDxhYnNvbHV0ZSBwYXRoPixcbiAgICAgICAgXCJwbHVnaW5QYXRoc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJwbHVnaW5TY2FuRGlyc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJwcm9maWxlV2VicGFja1wiOiBmYWxzZSxcbiAgICAgICAgXCJyZXBvUm9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwidGhlbWVUYWdzXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgXCJ3YXRjaFwiOiBmYWxzZSxcbiAgICAgIH1cbiAgICBgKTtcblxuICAgIGRlbGV0ZSBwcm9jZXNzLmVudi5PU0RfT1BUSU1JWkVSX05PX0NBQ0hFO1xuICAgIGV4cGVjdChcbiAgICAgIE9wdGltaXplckNvbmZpZy5wYXJzZU9wdGlvbnMoe1xuICAgICAgICByZXBvUm9vdDogUkVQT19ST09ULFxuICAgICAgICBwbHVnaW5TY2FuRGlyczogW10sXG4gICAgICAgIGNhY2hlOiB0cnVlLFxuICAgICAgfSlcbiAgICApLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImNhY2hlXCI6IHRydWUsXG4gICAgICAgIFwiZGlzdFwiOiBmYWxzZSxcbiAgICAgICAgXCJmaWx0ZXJzXCI6IEFycmF5IFtdLFxuICAgICAgICBcImluY2x1ZGVDb3JlQnVuZGxlXCI6IGZhbHNlLFxuICAgICAgICBcImluc3BlY3RXb3JrZXJzXCI6IGZhbHNlLFxuICAgICAgICBcIm1heFdvcmtlckNvdW50XCI6IDEwMCxcbiAgICAgICAgXCJvdXRwdXRSb290XCI6IDxhYnNvbHV0ZSBwYXRoPixcbiAgICAgICAgXCJwbHVnaW5QYXRoc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJwbHVnaW5TY2FuRGlyc1wiOiBBcnJheSBbXSxcbiAgICAgICAgXCJwcm9maWxlV2VicGFja1wiOiBmYWxzZSxcbiAgICAgICAgXCJyZXBvUm9vdFwiOiA8YWJzb2x1dGUgcGF0aD4sXG4gICAgICAgIFwidGhlbWVUYWdzXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgXCJ3YXRjaFwiOiBmYWxzZSxcbiAgICAgIH1cbiAgICBgKTtcbiAgfSk7XG59KTtcblxuLyoqXG4gKiBOT1RFOiB0aGlzIG1ldGhvZCBpcyBiYXNpY2FsbHkganVzdCBjYWxsaW5nIG90aGVycywgc28gd2UncmUgbW9ja2luZyBvdXQgdGhlIHJldHVybiB2YWx1ZXNcbiAqIG9mIGVhY2ggZnVuY3Rpb24gd2l0aCBhIFN5bWJvbCwgaW5jbHVkaW5nIHRoZSByZXR1cm4gdmFsdWVzIG9mIE9wdGltaXplckNvbmZpZy5wYXJzZU9wdGlvbnNcbiAqIGFuZCBqdXN0IG1ha2luZyBzdXJlIHRoYXQgdGhlIGFyZ3VtZW50cyBhcmUgY29taW5nIGZyb20gd2hlcmUgd2UgZXhwZWN0XG4gKi9cbmRlc2NyaWJlKCdPcHRpbWl6ZXJDb25maWc6OmNyZWF0ZSgpJywgKCkgPT4ge1xuICBjb25zdCBhc3NpZ25CdW5kbGVzVG9Xb3JrZXJzOiBqZXN0Lk1vY2sgPSBqZXN0LnJlcXVpcmVNb2NrKCcuL2Fzc2lnbl9idW5kbGVzX3RvX3dvcmtlcnMudHMnKVxuICAgIC5hc3NpZ25CdW5kbGVzVG9Xb3JrZXJzO1xuICBjb25zdCBmaW5kT3BlblNlYXJjaERhc2hib2FyZHNQbGF0Zm9ybVBsdWdpbnM6IGplc3QuTW9jayA9IGplc3QucmVxdWlyZU1vY2soXG4gICAgJy4vb3BlbnNlYXJjaF9kYXNoYm9hcmRzX3BsYXRmb3JtX3BsdWdpbnMudHMnXG4gICkuZmluZE9wZW5TZWFyY2hEYXNoYm9hcmRzUGxhdGZvcm1QbHVnaW5zO1xuICBjb25zdCBnZXRQbHVnaW5CdW5kbGVzOiBqZXN0Lk1vY2sgPSBqZXN0LnJlcXVpcmVNb2NrKCcuL2dldF9wbHVnaW5fYnVuZGxlcy50cycpLmdldFBsdWdpbkJ1bmRsZXM7XG4gIGNvbnN0IGZpbHRlckJ5SWQ6IGplc3QuTW9jayA9IGplc3QucmVxdWlyZU1vY2soJy4vZmlsdGVyX2J5X2lkLnRzJykuZmlsdGVyQnlJZDtcbiAgY29uc3QgcmVhZExpbWl0czogamVzdC5Nb2NrID0gamVzdC5yZXF1aXJlTW9jaygnLi4vbGltaXRzLnRzJykucmVhZExpbWl0cztcblxuICBiZWZvcmVFYWNoKCgpID0+IHtcbiAgICBpZiAoJ21vY2snIGluIE9wdGltaXplckNvbmZpZy5wYXJzZU9wdGlvbnMpIHtcbiAgICAgIChPcHRpbWl6ZXJDb25maWcucGFyc2VPcHRpb25zIGFzIGplc3QuTW9jaykubW9ja1Jlc3RvcmUoKTtcbiAgICB9XG5cbiAgICBhc3NpZ25CdW5kbGVzVG9Xb3JrZXJzLm1vY2tSZXR1cm5WYWx1ZShbXG4gICAgICB7IGNvbmZpZzogU3ltYm9sKCd3b3JrZXIgY29uZmlnIDEnKSB9LFxuICAgICAgeyBjb25maWc6IFN5bWJvbCgnd29ya2VyIGNvbmZpZyAyJykgfSxcbiAgICBdKTtcbiAgICBmaW5kT3BlblNlYXJjaERhc2hib2FyZHNQbGF0Zm9ybVBsdWdpbnMubW9ja1JldHVyblZhbHVlKFN5bWJvbCgnbmV3IHBsYXRmb3JtIHBsdWdpbnMnKSk7XG4gICAgZ2V0UGx1Z2luQnVuZGxlcy5tb2NrUmV0dXJuVmFsdWUoW1N5bWJvbCgnYnVuZGxlMScpLCBTeW1ib2woJ2J1bmRsZTInKV0pO1xuICAgIGZpbHRlckJ5SWQubW9ja1JldHVyblZhbHVlKFN5bWJvbCgnZmlsdGVyZWQgYnVuZGxlcycpKTtcbiAgICByZWFkTGltaXRzLm1vY2tSZXR1cm5WYWx1ZShTeW1ib2woJ2xpbWl0cycpKTtcblxuICAgIGplc3Quc3B5T24oT3B0aW1pemVyQ29uZmlnLCAncGFyc2VPcHRpb25zJykubW9ja0ltcGxlbWVudGF0aW9uKCgpOiB7XG4gICAgICBba2V5IGluIGtleW9mIFBhcnNlZE9wdGlvbnNdOiBhbnk7XG4gICAgfSA9PiAoe1xuICAgICAgY2FjaGU6IFN5bWJvbCgncGFyc2VkIGNhY2hlJyksXG4gICAgICBkaXN0OiBTeW1ib2woJ3BhcnNlZCBkaXN0JyksXG4gICAgICBtYXhXb3JrZXJDb3VudDogU3ltYm9sKCdwYXJzZWQgbWF4IHdvcmtlciBjb3VudCcpLFxuICAgICAgcGx1Z2luUGF0aHM6IFN5bWJvbCgncGFyc2VkIHBsdWdpbiBwYXRocycpLFxuICAgICAgcGx1Z2luU2NhbkRpcnM6IFN5bWJvbCgncGFyc2VkIHBsdWdpbiBzY2FuIGRpcnMnKSxcbiAgICAgIHJlcG9Sb290OiBTeW1ib2woJ3BhcnNlZCByZXBvIHJvb3QnKSxcbiAgICAgIG91dHB1dFJvb3Q6IFN5bWJvbCgncGFyc2VkIG91dHB1dCByb290JyksXG4gICAgICB3YXRjaDogU3ltYm9sKCdwYXJzZWQgd2F0Y2gnKSxcbiAgICAgIHRoZW1lVGFnczogU3ltYm9sKCd0aGVtZSB0YWdzJyksXG4gICAgICBpbnNwZWN0V29ya2VyczogU3ltYm9sKCdwYXJzZWQgaW5zcGVjdCB3b3JrZXJzJyksXG4gICAgICBwcm9maWxlV2VicGFjazogU3ltYm9sKCdwYXJzZWQgcHJvZmlsZSB3ZWJwYWNrJyksXG4gICAgICBmaWx0ZXJzOiBbXSxcbiAgICAgIGluY2x1ZGVDb3JlQnVuZGxlOiBmYWxzZSxcbiAgICB9KSk7XG4gIH0pO1xuXG4gIGl0KCdwYXNzZXMgcGFyc2VkIG9wdGlvbnMgdG8gZmluZE9wZW5TZWFyY2hEYXNoYm9hcmRzUGxhdGZvcm1QbHVnaW5zLCBnZXRCdW5kbGVzLCBhbmQgYXNzaWduQnVuZGxlc1RvV29ya2VycycsICgpID0+IHtcbiAgICBjb25zdCBjb25maWcgPSBPcHRpbWl6ZXJDb25maWcuY3JlYXRlKHtcbiAgICAgIHJlcG9Sb290OiBSRVBPX1JPT1QsXG4gICAgfSk7XG5cbiAgICBleHBlY3QoY29uZmlnKS50b01hdGNoSW5saW5lU25hcHNob3QoYFxuICAgICAgT3B0aW1pemVyQ29uZmlnIHtcbiAgICAgICAgXCJidW5kbGVzXCI6IFN5bWJvbChmaWx0ZXJlZCBidW5kbGVzKSxcbiAgICAgICAgXCJjYWNoZVwiOiBTeW1ib2wocGFyc2VkIGNhY2hlKSxcbiAgICAgICAgXCJkaXN0XCI6IFN5bWJvbChwYXJzZWQgZGlzdCksXG4gICAgICAgIFwiaW5zcGVjdFdvcmtlcnNcIjogU3ltYm9sKHBhcnNlZCBpbnNwZWN0IHdvcmtlcnMpLFxuICAgICAgICBcImxpbWl0c1wiOiBTeW1ib2wobGltaXRzKSxcbiAgICAgICAgXCJtYXhXb3JrZXJDb3VudFwiOiBTeW1ib2wocGFyc2VkIG1heCB3b3JrZXIgY291bnQpLFxuICAgICAgICBcInBsdWdpbnNcIjogU3ltYm9sKG5ldyBwbGF0Zm9ybSBwbHVnaW5zKSxcbiAgICAgICAgXCJwcm9maWxlV2VicGFja1wiOiBTeW1ib2wocGFyc2VkIHByb2ZpbGUgd2VicGFjayksXG4gICAgICAgIFwicmVwb1Jvb3RcIjogU3ltYm9sKHBhcnNlZCByZXBvIHJvb3QpLFxuICAgICAgICBcInRoZW1lVGFnc1wiOiBTeW1ib2wodGhlbWUgdGFncyksXG4gICAgICAgIFwid2F0Y2hcIjogU3ltYm9sKHBhcnNlZCB3YXRjaCksXG4gICAgICB9XG4gICAgYCk7XG5cbiAgICBleHBlY3QoZmluZE9wZW5TZWFyY2hEYXNoYm9hcmRzUGxhdGZvcm1QbHVnaW5zLm1vY2spLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImNhbGxzXCI6IEFycmF5IFtcbiAgICAgICAgICBBcnJheSBbXG4gICAgICAgICAgICBTeW1ib2wocGFyc2VkIHBsdWdpbiBzY2FuIGRpcnMpLFxuICAgICAgICAgICAgU3ltYm9sKHBhcnNlZCBwbHVnaW4gcGF0aHMpLFxuICAgICAgICAgIF0sXG4gICAgICAgIF0sXG4gICAgICAgIFwiaW5zdGFuY2VzXCI6IEFycmF5IFtcbiAgICAgICAgICBbV2luZG93XSxcbiAgICAgICAgXSxcbiAgICAgICAgXCJpbnZvY2F0aW9uQ2FsbE9yZGVyXCI6IEFycmF5IFtcbiAgICAgICAgICAzOSxcbiAgICAgICAgXSxcbiAgICAgICAgXCJsYXN0Q2FsbFwiOiBBcnJheSBbXG4gICAgICAgICAgU3ltYm9sKHBhcnNlZCBwbHVnaW4gc2NhbiBkaXJzKSxcbiAgICAgICAgICBTeW1ib2wocGFyc2VkIHBsdWdpbiBwYXRocyksXG4gICAgICAgIF0sXG4gICAgICAgIFwicmVzdWx0c1wiOiBBcnJheSBbXG4gICAgICAgICAgT2JqZWN0IHtcbiAgICAgICAgICAgIFwidHlwZVwiOiBcInJldHVyblwiLFxuICAgICAgICAgICAgXCJ2YWx1ZVwiOiBTeW1ib2wobmV3IHBsYXRmb3JtIHBsdWdpbnMpLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9XG4gICAgYCk7XG5cbiAgICBleHBlY3QoZmlsdGVyQnlJZC5tb2NrKS50b01hdGNoSW5saW5lU25hcHNob3QoYFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJjYWxsc1wiOiBBcnJheSBbXG4gICAgICAgICAgQXJyYXkgW1xuICAgICAgICAgICAgQXJyYXkgW10sXG4gICAgICAgICAgICBBcnJheSBbXG4gICAgICAgICAgICAgIFN5bWJvbChidW5kbGUxKSxcbiAgICAgICAgICAgICAgU3ltYm9sKGJ1bmRsZTIpLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICBdLFxuICAgICAgICBdLFxuICAgICAgICBcImluc3RhbmNlc1wiOiBBcnJheSBbXG4gICAgICAgICAgW1dpbmRvd10sXG4gICAgICAgIF0sXG4gICAgICAgIFwiaW52b2NhdGlvbkNhbGxPcmRlclwiOiBBcnJheSBbXG4gICAgICAgICAgNDEsXG4gICAgICAgIF0sXG4gICAgICAgIFwibGFzdENhbGxcIjogQXJyYXkgW1xuICAgICAgICAgIEFycmF5IFtdLFxuICAgICAgICAgIEFycmF5IFtcbiAgICAgICAgICAgIFN5bWJvbChidW5kbGUxKSxcbiAgICAgICAgICAgIFN5bWJvbChidW5kbGUyKSxcbiAgICAgICAgICBdLFxuICAgICAgICBdLFxuICAgICAgICBcInJlc3VsdHNcIjogQXJyYXkgW1xuICAgICAgICAgIE9iamVjdCB7XG4gICAgICAgICAgICBcInR5cGVcIjogXCJyZXR1cm5cIixcbiAgICAgICAgICAgIFwidmFsdWVcIjogU3ltYm9sKGZpbHRlcmVkIGJ1bmRsZXMpLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9XG4gICAgYCk7XG5cbiAgICBleHBlY3QoZ2V0UGx1Z2luQnVuZGxlcy5tb2NrKS50b01hdGNoSW5saW5lU25hcHNob3QoYFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJjYWxsc1wiOiBBcnJheSBbXG4gICAgICAgICAgQXJyYXkgW1xuICAgICAgICAgICAgU3ltYm9sKG5ldyBwbGF0Zm9ybSBwbHVnaW5zKSxcbiAgICAgICAgICAgIFN5bWJvbChwYXJzZWQgcmVwbyByb290KSxcbiAgICAgICAgICAgIFN5bWJvbChwYXJzZWQgb3V0cHV0IHJvb3QpLFxuICAgICAgICAgIF0sXG4gICAgICAgIF0sXG4gICAgICAgIFwiaW5zdGFuY2VzXCI6IEFycmF5IFtcbiAgICAgICAgICBbV2luZG93XSxcbiAgICAgICAgXSxcbiAgICAgICAgXCJpbnZvY2F0aW9uQ2FsbE9yZGVyXCI6IEFycmF5IFtcbiAgICAgICAgICA0MCxcbiAgICAgICAgXSxcbiAgICAgICAgXCJsYXN0Q2FsbFwiOiBBcnJheSBbXG4gICAgICAgICAgU3ltYm9sKG5ldyBwbGF0Zm9ybSBwbHVnaW5zKSxcbiAgICAgICAgICBTeW1ib2wocGFyc2VkIHJlcG8gcm9vdCksXG4gICAgICAgICAgU3ltYm9sKHBhcnNlZCBvdXRwdXQgcm9vdCksXG4gICAgICAgIF0sXG4gICAgICAgIFwicmVzdWx0c1wiOiBBcnJheSBbXG4gICAgICAgICAgT2JqZWN0IHtcbiAgICAgICAgICAgIFwidHlwZVwiOiBcInJldHVyblwiLFxuICAgICAgICAgICAgXCJ2YWx1ZVwiOiBBcnJheSBbXG4gICAgICAgICAgICAgIFN5bWJvbChidW5kbGUxKSxcbiAgICAgICAgICAgICAgU3ltYm9sKGJ1bmRsZTIpLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfVxuICAgIGApO1xuICB9KTtcbn0pO1xuIl0sIm1hcHBpbmdzIjoiOztBQXNEQSxJQUFBQSxLQUFBLEdBQUFDLHNCQUFBLENBQUFDLE9BQUE7QUFDQSxJQUFBQyxHQUFBLEdBQUFELE9BQUE7QUFDQSxJQUFBRSxNQUFBLEdBQUFGLE9BQUE7QUFDQSxJQUFBRyxTQUFBLEdBQUFILE9BQUE7QUFFQSxJQUFBSSxpQkFBQSxHQUFBSixPQUFBO0FBQ0EsSUFBQUssT0FBQSxHQUFBTCxPQUFBO0FBQTJDLFNBQUFELHVCQUFBTyxHQUFBLFdBQUFBLEdBQUEsSUFBQUEsR0FBQSxDQUFBQyxVQUFBLEdBQUFELEdBQUEsS0FBQUUsT0FBQSxFQUFBRixHQUFBO0FBNUQzQztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUFHLElBQUksQ0FBQ0MsSUFBSSxDQUFDLGdDQUFnQyxDQUFDO0FBQzNDRCxJQUFJLENBQUNDLElBQUksQ0FBQyw2Q0FBNkMsQ0FBQztBQUN4REQsSUFBSSxDQUFDQyxJQUFJLENBQUMseUJBQXlCLENBQUM7QUFDcENELElBQUksQ0FBQ0MsSUFBSSxDQUFDLHlCQUF5QixDQUFDO0FBQ3BDRCxJQUFJLENBQUNDLElBQUksQ0FBQyxtQkFBbUIsQ0FBQztBQUM5QkQsSUFBSSxDQUFDQyxJQUFJLENBQUMsY0FBYyxDQUFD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