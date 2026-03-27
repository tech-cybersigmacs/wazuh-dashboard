"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.runTests = runTests;
exports.startServers = startServers;
var _path = require("path");
var Rx = _interopRequireWildcard(require("rxjs"));
var _operators = require("rxjs/operators");
var _devUtils = require("@osd/dev-utils");
var _dedent = _interopRequireDefault(require("dedent"));
var _lib = require("./lib");
var _lib2 = require("../functional_test_runner/lib");
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && Object.prototype.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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

const makeSuccessMessage = options => {
  const installDirFlag = options.installDir ? ` --opensearch-dashboards-install-dir=${options.installDir}` : '';
  return '\n\n' + (0, _dedent.default)`
      OpenSearch and OpenSearch Dashboards are ready for functional testing. Start the functional tests
      in another terminal session by running this command from this directory:

          node ${(0, _path.relative)(process.cwd(), _lib.OPENSEARCH_DASHBOARDS_FTR_SCRIPT)}${installDirFlag}
    ` + '\n\n';
};

/**
 * Run servers and tests for each config
 * @param {object} options                   Optional
 * @property {string[]} options.configs      Array of paths to configs
 * @property {function} options.log          An instance of the ToolingLog
 * @property {string} options.installDir     Optional installation dir from which to run OpenSearch Dashboards
 * @property {boolean} options.bail          Whether to exit test run at the first failure
 * @property {string} options.opensearchFrom         Optionally run from source instead of snapshot
 */
async function runTests(options) {
  if (!process.env.OSD_NP_PLUGINS_BUILT) {
    const log = options.createLogger();
    log.warning('❗️❗️❗️');
    log.warning('❗️❗️❗️');
    log.warning('❗️❗️❗️');
    log.warning("   Don't forget to use `node scripts/build_opensearch_dashboards_platform_plugins` to build plugins you plan on testing");
    log.warning('❗️❗️❗️');
    log.warning('❗️❗️❗️');
    log.warning('❗️❗️❗️');
  }
  for (const configPath of options.configs) {
    const log = options.createLogger();
    const opts = {
      ...options,
      log
    };
    log.info('Running', configPath);
    log.indent(2);
    if (options.assertNoneExcluded) {
      await (0, _lib.assertNoneExcluded)({
        configPath,
        options: opts
      });
      continue;
    }
    if (!(await (0, _lib.hasTests)({
      configPath,
      options: opts
    }))) {
      log.info('Skipping', configPath, 'since all tests are excluded');
      continue;
    }
    await (0, _devUtils.withProcRunner)(log, async procs => {
      const config = await (0, _lib2.readConfigFile)(log, configPath);
      let opensearch;
      try {
        opensearch = await (0, _lib.runOpenSearch)({
          config,
          options: opts
        });
        await (0, _lib.runOpenSearchDashboardsServer)({
          procs,
          config,
          options: opts
        });
        await (0, _lib.runFtr)({
          configPath,
          options: opts
        });
      } finally {
        try {
          await procs.stop('opensearch-dashboards');
        } finally {
          if (opensearch) {
            await opensearch.cleanup();
          }
        }
      }
    });
  }
}

/**
 * Start only servers using single config
 * @param {object} options                   Optional
 * @property {string} options.config         Path to a config file
 * @property {function} options.log          An instance of the ToolingLog
 * @property {string} options.installDir     Optional installation dir from which to run OpenSearch Dashboards
 * @property {string} options.opensearchFrom         Optionally run from source instead of snapshot
 */
async function startServers(options) {
  const log = options.createLogger();
  const opts = {
    ...options,
    log
  };
  await (0, _devUtils.withProcRunner)(log, async procs => {
    const config = await (0, _lib2.readConfigFile)(log, options.config);
    const opensearch = await (0, _lib.runOpenSearch)({
      config,
      options: opts
    });
    await (0, _lib.runOpenSearchDashboardsServer)({
      procs,
      config,
      options: {
        ...opts,
        extraOsdOpts: [...options.extraOsdOpts, ...(options.installDir ? [] : ['--dev', '--no-dev-config'])]
      }
    });

    // wait for 5 seconds of silence before logging the
    // success message so that it doesn't get buried
    await silence(log, 5000);
    log.success(makeSuccessMessage(options));
    await procs.waitForAllToStop();
    await opensearch.cleanup();
  });
}
async function silence(log, milliseconds) {
  await log.getWritten$().pipe((0, _operators.startWith)(null), (0, _operators.switchMap)(() => Rx.timer(milliseconds)), (0, _operators.take)(1)).toPromise();
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfcGF0aCIsInJlcXVpcmUiLCJSeCIsIl9pbnRlcm9wUmVxdWlyZVdpbGRjYXJkIiwiX29wZXJhdG9ycyIsIl9kZXZVdGlscyIsIl9kZWRlbnQiLCJfaW50ZXJvcFJlcXVpcmVEZWZhdWx0IiwiX2xpYiIsIl9saWIyIiwib2JqIiwiX19lc01vZHVsZSIsImRlZmF1bHQiLCJfZ2V0UmVxdWlyZVdpbGRjYXJkQ2FjaGUiLCJlIiwiV2Vha01hcCIsInIiLCJ0IiwiaGFzIiwiZ2V0IiwibiIsIl9fcHJvdG9fXyIsImEiLCJPYmplY3QiLCJkZWZpbmVQcm9wZXJ0eSIsImdldE93blByb3BlcnR5RGVzY3JpcHRvciIsInUiLCJwcm90b3R5cGUiLCJoYXNPd25Qcm9wZXJ0eSIsImNhbGwiLCJpIiwic2V0IiwibWFrZVN1Y2Nlc3NNZXNzYWdlIiwib3B0aW9ucyIsImluc3RhbGxEaXJGbGFnIiwiaW5zdGFsbERpciIsImRlZGVudCIsInJlbGF0aXZlIiwicHJvY2VzcyIsImN3ZCIsIk9QRU5TRUFSQ0hfREFTSEJPQVJEU19GVFJfU0NSSVBUIiwicnVuVGVzdHMiLCJlbnYiLCJPU0RfTlBfUExVR0lOU19CVUlMVCIsImxvZyIsImNyZWF0ZUxvZ2dlciIsIndhcm5pbmciLCJjb25maWdQYXRoIiwiY29uZmlncyIsIm9wdHMiLCJpbmZvIiwiaW5kZW50IiwiYXNzZXJ0Tm9uZUV4Y2x1ZGVkIiwiaGFzVGVzdHMiLCJ3aXRoUHJvY1J1bm5lciIsInByb2NzIiwiY29uZmlnIiwicmVhZENvbmZpZ0ZpbGUiLCJvcGVuc2VhcmNoIiwicnVuT3BlblNlYXJjaCIsInJ1bk9wZW5TZWFyY2hEYXNoYm9hcmRzU2VydmVyIiwicnVuRnRyIiwic3RvcCIsImNsZWFudXAiLCJzdGFydFNlcnZlcnMiLCJleHRyYU9zZE9wdHMiLCJzaWxlbmNlIiwic3VjY2VzcyIsIndhaXRGb3JBbGxUb1N0b3AiLCJtaWxsaXNlY29uZHMiLCJnZXRXcml0dGVuJCIsInBpcGUiLCJzdGFydFdpdGgiLCJzd2l0Y2hNYXAiLCJ0aW1lciIsInRha2UiLCJ0b1Byb21pc2UiXSwic291cmNlcyI6WyIuLi8uLi9zcmMvZnVuY3Rpb25hbF90ZXN0cy90YXNrcy5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IHJlbGF0aXZlIH0gZnJvbSAncGF0aCc7XG5pbXBvcnQgKiBhcyBSeCBmcm9tICdyeGpzJztcbmltcG9ydCB7IHN0YXJ0V2l0aCwgc3dpdGNoTWFwLCB0YWtlIH0gZnJvbSAncnhqcy9vcGVyYXRvcnMnO1xuaW1wb3J0IHsgd2l0aFByb2NSdW5uZXIgfSBmcm9tICdAb3NkL2Rldi11dGlscyc7XG5pbXBvcnQgZGVkZW50IGZyb20gJ2RlZGVudCc7XG5cbmltcG9ydCB7XG4gIHJ1bk9wZW5TZWFyY2gsXG4gIHJ1bk9wZW5TZWFyY2hEYXNoYm9hcmRzU2VydmVyLFxuICBydW5GdHIsXG4gIGFzc2VydE5vbmVFeGNsdWRlZCxcbiAgaGFzVGVzdHMsXG4gIE9QRU5TRUFSQ0hfREFTSEJPQVJEU19GVFJfU0NSSVBULFxufSBmcm9tICcuL2xpYic7XG5cbmltcG9ydCB7IHJlYWRDb25maWdGaWxlIH0gZnJvbSAnLi4vZnVuY3Rpb25hbF90ZXN0X3J1bm5lci9saWInO1xuXG5jb25zdCBtYWtlU3VjY2Vzc01lc3NhZ2UgPSAob3B0aW9ucykgPT4ge1xuICBjb25zdCBpbnN0YWxsRGlyRmxhZyA9IG9wdGlvbnMuaW5zdGFsbERpclxuICAgID8gYCAtLW9wZW5zZWFyY2gtZGFzaGJvYXJkcy1pbnN0YWxsLWRpcj0ke29wdGlvbnMuaW5zdGFsbERpcn1gXG4gICAgOiAnJztcblxuICByZXR1cm4gKFxuICAgICdcXG5cXG4nICtcbiAgICBkZWRlbnRgXG4gICAgICBPcGVuU2VhcmNoIGFuZCBPcGVuU2VhcmNoIERhc2hib2FyZHMgYXJlIHJlYWR5IGZvciBmdW5jdGlvbmFsIHRlc3RpbmcuIFN0YXJ0IHRoZSBmdW5jdGlvbmFsIHRlc3RzXG4gICAgICBpbiBhbm90aGVyIHRlcm1pbmFsIHNlc3Npb24gYnkgcnVubmluZyB0aGlzIGNvbW1hbmQgZnJvbSB0aGlzIGRpcmVjdG9yeTpcblxuICAgICAgICAgIG5vZGUgJHtyZWxhdGl2ZShwcm9jZXNzLmN3ZCgpLCBPUEVOU0VBUkNIX0RBU0hCT0FSRFNfRlRSX1NDUklQVCl9JHtpbnN0YWxsRGlyRmxhZ31cbiAgICBgICtcbiAgICAnXFxuXFxuJ1xuICApO1xufTtcblxuLyoqXG4gKiBSdW4gc2VydmVycyBhbmQgdGVzdHMgZm9yIGVhY2ggY29uZmlnXG4gKiBAcGFyYW0ge29iamVjdH0gb3B0aW9ucyAgICAgICAgICAgICAgICAgICBPcHRpb25hbFxuICogQHByb3BlcnR5IHtzdHJpbmdbXX0gb3B0aW9ucy5jb25maWdzICAgICAgQXJyYXkgb2YgcGF0aHMgdG8gY29uZmlnc1xuICogQHByb3BlcnR5IHtmdW5jdGlvbn0gb3B0aW9ucy5sb2cgICAgICAgICAgQW4gaW5zdGFuY2Ugb2YgdGhlIFRvb2xpbmdMb2dcbiAqIEBwcm9wZXJ0eSB7c3RyaW5nfSBvcHRpb25zLmluc3RhbGxEaXIgICAgIE9wdGlvbmFsIGluc3RhbGxhdGlvbiBkaXIgZnJvbSB3aGljaCB0byBydW4gT3BlblNlYXJjaCBEYXNoYm9hcmRzXG4gKiBAcHJvcGVydHkge2Jvb2xlYW59IG9wdGlvbnMuYmFpbCAgICAgICAgICBXaGV0aGVyIHRvIGV4aXQgdGVzdCBydW4gYXQgdGhlIGZpcnN0IGZhaWx1cmVcbiAqIEBwcm9wZXJ0eSB7c3RyaW5nfSBvcHRpb25zLm9wZW5zZWFyY2hGcm9tICAgICAgICAgT3B0aW9uYWxseSBydW4gZnJvbSBzb3VyY2UgaW5zdGVhZCBvZiBzbmFwc2hvdFxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcnVuVGVzdHMob3B0aW9ucykge1xuICBpZiAoIXByb2Nlc3MuZW52Lk9TRF9OUF9QTFVHSU5TX0JVSUxUKSB7XG4gICAgY29uc3QgbG9nID0gb3B0aW9ucy5jcmVhdGVMb2dnZXIoKTtcbiAgICBsb2cud2FybmluZygn4p2X77iP4p2X77iP4p2X77iPJyk7XG4gICAgbG9nLndhcm5pbmcoJ+Kdl++4j+Kdl++4j+Kdl++4jycpO1xuICAgIGxvZy53YXJuaW5nKCfinZfvuI/inZfvuI/inZfvuI8nKTtcbiAgICBsb2cud2FybmluZyhcbiAgICAgIFwiICAgRG9uJ3QgZm9yZ2V0IHRvIHVzZSBgbm9kZSBzY3JpcHRzL2J1aWxkX29wZW5zZWFyY2hfZGFzaGJvYXJkc19wbGF0Zm9ybV9wbHVnaW5zYCB0byBidWlsZCBwbHVnaW5zIHlvdSBwbGFuIG9uIHRlc3RpbmdcIlxuICAgICk7XG4gICAgbG9nLndhcm5pbmcoJ+Kdl++4j+Kdl++4j+Kdl++4jycpO1xuICAgIGxvZy53YXJuaW5nKCfinZfvuI/inZfvuI/inZfvuI8nKTtcbiAgICBsb2cud2FybmluZygn4p2X77iP4p2X77iP4p2X77iPJyk7XG4gIH1cblxuICBmb3IgKGNvbnN0IGNvbmZpZ1BhdGggb2Ygb3B0aW9ucy5jb25maWdzKSB7XG4gICAgY29uc3QgbG9nID0gb3B0aW9ucy5jcmVhdGVMb2dnZXIoKTtcbiAgICBjb25zdCBvcHRzID0ge1xuICAgICAgLi4ub3B0aW9ucyxcbiAgICAgIGxvZyxcbiAgICB9O1xuXG4gICAgbG9nLmluZm8oJ1J1bm5pbmcnLCBjb25maWdQYXRoKTtcbiAgICBsb2cuaW5kZW50KDIpO1xuXG4gICAgaWYgKG9wdGlvbnMuYXNzZXJ0Tm9uZUV4Y2x1ZGVkKSB7XG4gICAgICBhd2FpdCBhc3NlcnROb25lRXhjbHVkZWQoeyBjb25maWdQYXRoLCBvcHRpb25zOiBvcHRzIH0pO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgaWYgKCEoYXdhaXQgaGFzVGVzdHMoeyBjb25maWdQYXRoLCBvcHRpb25zOiBvcHRzIH0pKSkge1xuICAgICAgbG9nLmluZm8oJ1NraXBwaW5nJywgY29uZmlnUGF0aCwgJ3NpbmNlIGFsbCB0ZXN0cyBhcmUgZXhjbHVkZWQnKTtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cblxuICAgIGF3YWl0IHdpdGhQcm9jUnVubmVyKGxvZywgYXN5bmMgKHByb2NzKSA9PiB7XG4gICAgICBjb25zdCBjb25maWcgPSBhd2FpdCByZWFkQ29uZmlnRmlsZShsb2csIGNvbmZpZ1BhdGgpO1xuXG4gICAgICBsZXQgb3BlbnNlYXJjaDtcbiAgICAgIHRyeSB7XG4gICAgICAgIG9wZW5zZWFyY2ggPSBhd2FpdCBydW5PcGVuU2VhcmNoKHsgY29uZmlnLCBvcHRpb25zOiBvcHRzIH0pO1xuICAgICAgICBhd2FpdCBydW5PcGVuU2VhcmNoRGFzaGJvYXJkc1NlcnZlcih7IHByb2NzLCBjb25maWcsIG9wdGlvbnM6IG9wdHMgfSk7XG4gICAgICAgIGF3YWl0IHJ1bkZ0cih7IGNvbmZpZ1BhdGgsIG9wdGlvbnM6IG9wdHMgfSk7XG4gICAgICB9IGZpbmFsbHkge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGF3YWl0IHByb2NzLnN0b3AoJ29wZW5zZWFyY2gtZGFzaGJvYXJkcycpO1xuICAgICAgICB9IGZpbmFsbHkge1xuICAgICAgICAgIGlmIChvcGVuc2VhcmNoKSB7XG4gICAgICAgICAgICBhd2FpdCBvcGVuc2VhcmNoLmNsZWFudXAoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9KTtcbiAgfVxufVxuXG4vKipcbiAqIFN0YXJ0IG9ubHkgc2VydmVycyB1c2luZyBzaW5nbGUgY29uZmlnXG4gKiBAcGFyYW0ge29iamVjdH0gb3B0aW9ucyAgICAgICAgICAgICAgICAgICBPcHRpb25hbFxuICogQHByb3BlcnR5IHtzdHJpbmd9IG9wdGlvbnMuY29uZmlnICAgICAgICAgUGF0aCB0byBhIGNvbmZpZyBmaWxlXG4gKiBAcHJvcGVydHkge2Z1bmN0aW9ufSBvcHRpb25zLmxvZyAgICAgICAgICBBbiBpbnN0YW5jZSBvZiB0aGUgVG9vbGluZ0xvZ1xuICogQHByb3BlcnR5IHtzdHJpbmd9IG9wdGlvbnMuaW5zdGFsbERpciAgICAgT3B0aW9uYWwgaW5zdGFsbGF0aW9uIGRpciBmcm9tIHdoaWNoIHRvIHJ1biBPcGVuU2VhcmNoIERhc2hib2FyZHNcbiAqIEBwcm9wZXJ0eSB7c3RyaW5nfSBvcHRpb25zLm9wZW5zZWFyY2hGcm9tICAgICAgICAgT3B0aW9uYWxseSBydW4gZnJvbSBzb3VyY2UgaW5zdGVhZCBvZiBzbmFwc2hvdFxuICovXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gc3RhcnRTZXJ2ZXJzKG9wdGlvbnMpIHtcbiAgY29uc3QgbG9nID0gb3B0aW9ucy5jcmVhdGVMb2dnZXIoKTtcbiAgY29uc3Qgb3B0cyA9IHtcbiAgICAuLi5vcHRpb25zLFxuICAgIGxvZyxcbiAgfTtcblxuICBhd2FpdCB3aXRoUHJvY1J1bm5lcihsb2csIGFzeW5jIChwcm9jcykgPT4ge1xuICAgIGNvbnN0IGNvbmZpZyA9IGF3YWl0IHJlYWRDb25maWdGaWxlKGxvZywgb3B0aW9ucy5jb25maWcpO1xuXG4gICAgY29uc3Qgb3BlbnNlYXJjaCA9IGF3YWl0IHJ1bk9wZW5TZWFyY2goeyBjb25maWcsIG9wdGlvbnM6IG9wdHMgfSk7XG4gICAgYXdhaXQgcnVuT3BlblNlYXJjaERhc2hib2FyZHNTZXJ2ZXIoe1xuICAgICAgcHJvY3MsXG4gICAgICBjb25maWcsXG4gICAgICBvcHRpb25zOiB7XG4gICAgICAgIC4uLm9wdHMsXG4gICAgICAgIGV4dHJhT3NkT3B0czogW1xuICAgICAgICAgIC4uLm9wdGlvbnMuZXh0cmFPc2RPcHRzLFxuICAgICAgICAgIC4uLihvcHRpb25zLmluc3RhbGxEaXIgPyBbXSA6IFsnLS1kZXYnLCAnLS1uby1kZXYtY29uZmlnJ10pLFxuICAgICAgICBdLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIC8vIHdhaXQgZm9yIDUgc2Vjb25kcyBvZiBzaWxlbmNlIGJlZm9yZSBsb2dnaW5nIHRoZVxuICAgIC8vIHN1Y2Nlc3MgbWVzc2FnZSBzbyB0aGF0IGl0IGRvZXNuJ3QgZ2V0IGJ1cmllZFxuICAgIGF3YWl0IHNpbGVuY2UobG9nLCA1MDAwKTtcbiAgICBsb2cuc3VjY2VzcyhtYWtlU3VjY2Vzc01lc3NhZ2Uob3B0aW9ucykpO1xuXG4gICAgYXdhaXQgcHJvY3Mud2FpdEZvckFsbFRvU3RvcCgpO1xuICAgIGF3YWl0IG9wZW5zZWFyY2guY2xlYW51cCgpO1xuICB9KTtcbn1cblxuYXN5bmMgZnVuY3Rpb24gc2lsZW5jZShsb2csIG1pbGxpc2Vjb25kcykge1xuICBhd2FpdCBsb2dcbiAgICAuZ2V0V3JpdHRlbiQoKVxuICAgIC5waXBlKFxuICAgICAgc3RhcnRXaXRoKG51bGwpLFxuICAgICAgc3dpdGNoTWFwKCgpID0+IFJ4LnRpbWVyKG1pbGxpc2Vjb25kcykpLFxuICAgICAgdGFrZSgxKVxuICAgIClcbiAgICAudG9Qcm9taXNlKCk7XG59XG4iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUE4QkEsSUFBQUEsS0FBQSxHQUFBQyxPQUFBO0FBQ0EsSUFBQUMsRUFBQSxHQUFBQyx1QkFBQSxDQUFBRixPQUFBO0FBQ0EsSUFBQUcsVUFBQSxHQUFBSCxPQUFBO0FBQ0EsSUFBQUksU0FBQSxHQUFBSixPQUFBO0FBQ0EsSUFBQUssT0FBQSxHQUFBQyxzQkFBQSxDQUFBTixPQUFBO0FBRUEsSUFBQU8sSUFBQSxHQUFBUCxPQUFBO0FBU0EsSUFBQVEsS0FBQSxHQUFBUixPQUFBO0FBQStELFNBQUFNLHVCQUFBRyxHQUFBLFdBQUFBLEdBQUEsSUFBQUEsR0FBQSxDQUFBQyxVQUFBLEdBQUFELEdBQUEsS0FBQUUsT0FBQSxFQUFBRixHQUFBO0FBQUEsU0FBQUcseUJBQUFDLENBQUEsNkJBQUFDLE9BQUEsbUJBQUFDLENBQUEsT0FBQUQsT0FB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