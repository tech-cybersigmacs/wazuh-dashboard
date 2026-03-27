"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.assertNoneExcluded = assertNoneExcluded;
exports.hasTests = hasTests;
exports.runFtr = runFtr;
var _functional_test_runner = require("../../functional_test_runner");
var _run_cli = require("./run_cli");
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

async function createFtr({
  configPath,
  options: {
    installDir,
    log,
    bail,
    grep,
    updateBaselines,
    suiteFiles,
    suiteTags
  }
}) {
  const config = await (0, _functional_test_runner.readConfigFile)(log, configPath);
  return {
    config,
    ftr: new _functional_test_runner.FunctionalTestRunner(log, configPath, {
      mochaOpts: {
        bail: !!bail,
        grep
      },
      osdTestServer: {
        installDir
      },
      updateBaselines,
      suiteFiles: {
        include: [...suiteFiles.include, ...config.get('suiteFiles.include')],
        exclude: [...suiteFiles.exclude, ...config.get('suiteFiles.exclude')]
      },
      suiteTags: {
        include: [...suiteTags.include, ...config.get('suiteTags.include')],
        exclude: [...suiteTags.exclude, ...config.get('suiteTags.exclude')]
      }
    })
  };
}
async function assertNoneExcluded({
  configPath,
  options
}) {
  const {
    config,
    ftr
  } = await createFtr({
    configPath,
    options
  });
  if (config.get('testRunner')) {
    // tests with custom test runners are not included in this check
    return;
  }
  const stats = await ftr.getTestStats();
  if (stats.excludedTests.length > 0) {
    throw new _run_cli.CliError(`
      ${stats.excludedTests.length} tests in the ${configPath} config
      are excluded when filtering by the tags run on CI. Make sure that all suites are
      tagged with one of the following tags, or extend the list of tags in test/scripts/jenkins_xpack.sh

      tags: ${JSON.stringify(options.suiteTags)}

      - ${stats.excludedTests.join('\n      - ')}
    `);
  }
}
async function runFtr({
  configPath,
  options
}) {
  const {
    ftr
  } = await createFtr({
    configPath,
    options
  });
  const failureCount = await ftr.run();
  if (failureCount > 0) {
    throw new _run_cli.CliError(`${failureCount} functional test ${failureCount === 1 ? 'failure' : 'failures'}`);
  }
}
async function hasTests({
  configPath,
  options
}) {
  const {
    ftr,
    config
  } = await createFtr({
    configPath,
    options
  });
  if (config.get('testRunner')) {
    // configs with custom test runners are assumed to always have tests
    return true;
  }
  const stats = await ftr.getTestStats();
  return stats.testCount > 0;
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfZnVuY3Rpb25hbF90ZXN0X3J1bm5lciIsInJlcXVpcmUiLCJfcnVuX2NsaSIsImNyZWF0ZUZ0ciIsImNvbmZpZ1BhdGgiLCJvcHRpb25zIiwiaW5zdGFsbERpciIsImxvZyIsImJhaWwiLCJncmVwIiwidXBkYXRlQmFzZWxpbmVzIiwic3VpdGVGaWxlcyIsInN1aXRlVGFncyIsImNvbmZpZyIsInJlYWRDb25maWdGaWxlIiwiZnRyIiwiRnVuY3Rpb25hbFRlc3RSdW5uZXIiLCJtb2NoYU9wdHMiLCJvc2RUZXN0U2VydmVyIiwiaW5jbHVkZSIsImdldCIsImV4Y2x1ZGUiLCJhc3NlcnROb25lRXhjbHVkZWQiLCJzdGF0cyIsImdldFRlc3RTdGF0cyIsImV4Y2x1ZGVkVGVzdHMiLCJsZW5ndGgiLCJDbGlFcnJvciIsIkpTT04iLCJzdHJpbmdpZnkiLCJqb2luIiwicnVuRnRyIiwiZmFpbHVyZUNvdW50IiwicnVuIiwiaGFzVGVzdHMiLCJ0ZXN0Q291bnQiXSwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvZnVuY3Rpb25hbF90ZXN0cy9saWIvcnVuX2Z0ci5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IEZ1bmN0aW9uYWxUZXN0UnVubmVyLCByZWFkQ29uZmlnRmlsZSB9IGZyb20gJy4uLy4uL2Z1bmN0aW9uYWxfdGVzdF9ydW5uZXInO1xuaW1wb3J0IHsgQ2xpRXJyb3IgfSBmcm9tICcuL3J1bl9jbGknO1xuXG5hc3luYyBmdW5jdGlvbiBjcmVhdGVGdHIoe1xuICBjb25maWdQYXRoLFxuICBvcHRpb25zOiB7IGluc3RhbGxEaXIsIGxvZywgYmFpbCwgZ3JlcCwgdXBkYXRlQmFzZWxpbmVzLCBzdWl0ZUZpbGVzLCBzdWl0ZVRhZ3MgfSxcbn0pIHtcbiAgY29uc3QgY29uZmlnID0gYXdhaXQgcmVhZENvbmZpZ0ZpbGUobG9nLCBjb25maWdQYXRoKTtcblxuICByZXR1cm4ge1xuICAgIGNvbmZpZyxcbiAgICBmdHI6IG5ldyBGdW5jdGlvbmFsVGVzdFJ1bm5lcihsb2csIGNvbmZpZ1BhdGgsIHtcbiAgICAgIG1vY2hhT3B0czoge1xuICAgICAgICBiYWlsOiAhIWJhaWwsXG4gICAgICAgIGdyZXAsXG4gICAgICB9LFxuICAgICAgb3NkVGVzdFNlcnZlcjoge1xuICAgICAgICBpbnN0YWxsRGlyLFxuICAgICAgfSxcbiAgICAgIHVwZGF0ZUJhc2VsaW5lcyxcbiAgICAgIHN1aXRlRmlsZXM6IHtcbiAgICAgICAgaW5jbHVkZTogWy4uLnN1aXRlRmlsZXMuaW5jbHVkZSwgLi4uY29uZmlnLmdldCgnc3VpdGVGaWxlcy5pbmNsdWRlJyldLFxuICAgICAgICBleGNsdWRlOiBbLi4uc3VpdGVGaWxlcy5leGNsdWRlLCAuLi5jb25maWcuZ2V0KCdzdWl0ZUZpbGVzLmV4Y2x1ZGUnKV0sXG4gICAgICB9LFxuICAgICAgc3VpdGVUYWdzOiB7XG4gICAgICAgIGluY2x1ZGU6IFsuLi5zdWl0ZVRhZ3MuaW5jbHVkZSwgLi4uY29uZmlnLmdldCgnc3VpdGVUYWdzLmluY2x1ZGUnKV0sXG4gICAgICAgIGV4Y2x1ZGU6IFsuLi5zdWl0ZVRhZ3MuZXhjbHVkZSwgLi4uY29uZmlnLmdldCgnc3VpdGVUYWdzLmV4Y2x1ZGUnKV0sXG4gICAgICB9LFxuICAgIH0pLFxuICB9O1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gYXNzZXJ0Tm9uZUV4Y2x1ZGVkKHsgY29uZmlnUGF0aCwgb3B0aW9ucyB9KSB7XG4gIGNvbnN0IHsgY29uZmlnLCBmdHIgfSA9IGF3YWl0IGNyZWF0ZUZ0cih7IGNvbmZpZ1BhdGgsIG9wdGlvbnMgfSk7XG5cbiAgaWYgKGNvbmZpZy5nZXQoJ3Rlc3RSdW5uZXInKSkge1xuICAgIC8vIHRlc3RzIHdpdGggY3VzdG9tIHRlc3QgcnVubmVycyBhcmUgbm90IGluY2x1ZGVkIGluIHRoaXMgY2hlY2tcbiAgICByZXR1cm47XG4gIH1cblxuICBjb25zdCBzdGF0cyA9IGF3YWl0IGZ0ci5nZXRUZXN0U3RhdHMoKTtcbiAgaWYgKHN0YXRzLmV4Y2x1ZGVkVGVzdHMubGVuZ3RoID4gMCkge1xuICAgIHRocm93IG5ldyBDbGlFcnJvcihgXG4gICAgICAke3N0YXRzLmV4Y2x1ZGVkVGVzdHMubGVuZ3RofSB0ZXN0cyBpbiB0aGUgJHtjb25maWdQYXRofSBjb25maWdcbiAgICAgIGFyZSBleGNsdWRlZCB3aGVuIGZpbHRlcmluZyBieSB0aGUgdGFncyBydW4gb24gQ0kuIE1ha2Ugc3VyZSB0aGF0IGFsbCBzdWl0ZXMgYXJlXG4gICAgICB0YWdnZWQgd2l0aCBvbmUgb2YgdGhlIGZvbGxvd2luZyB0YWdzLCBvciBleHRlbmQgdGhlIGxpc3Qgb2YgdGFncyBpbiB0ZXN0L3NjcmlwdHMvamVua2luc194cGFjay5zaFxuXG4gICAgICB0YWdzOiAke0pTT04uc3RyaW5naWZ5KG9wdGlvbnMuc3VpdGVUYWdzKX1cblxuICAgICAgLSAke3N0YXRzLmV4Y2x1ZGVkVGVzdHMuam9pbignXFxuICAgICAgLSAnKX1cbiAgICBgKTtcbiAgfVxufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gcnVuRnRyKHsgY29uZmlnUGF0aCwgb3B0aW9ucyB9KSB7XG4gIGNvbnN0IHsgZnRyIH0gPSBhd2FpdCBjcmVhdGVGdHIoeyBjb25maWdQYXRoLCBvcHRpb25zIH0pO1xuXG4gIGNvbnN0IGZhaWx1cmVDb3VudCA9IGF3YWl0IGZ0ci5ydW4oKTtcbiAgaWYgKGZhaWx1cmVDb3VudCA+IDApIHtcbiAgICB0aHJvdyBuZXcgQ2xpRXJyb3IoXG4gICAgICBgJHtmYWlsdXJlQ291bnR9IGZ1bmN0aW9uYWwgdGVzdCAke2ZhaWx1cmVDb3VudCA9PT0gMSA/ICdmYWlsdXJlJyA6ICdmYWlsdXJlcyd9YFxuICAgICk7XG4gIH1cbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIGhhc1Rlc3RzKHsgY29uZmlnUGF0aCwgb3B0aW9ucyB9KSB7XG4gIGNvbnN0IHsgZnRyLCBjb25maWcgfSA9IGF3YWl0IGNyZWF0ZUZ0cih7IGNvbmZpZ1BhdGgsIG9wdGlvbnMgfSk7XG5cbiAgaWYgKGNvbmZpZy5nZXQoJ3Rlc3RSdW5uZXInKSkge1xuICAgIC8vIGNvbmZpZ3Mgd2l0aCBjdXN0b20gdGVzdCBydW5uZXJzIGFyZSBhc3N1bWVkIHRvIGFsd2F5cyBoYXZlIHRlc3RzXG4gICAgcmV0dXJuIHRydWU7XG4gIH1cbiAgY29uc3Qgc3RhdHMgPSBhd2FpdCBmdHIuZ2V0VGVzdFN0YXRzKCk7XG4gIHJldHVybiBzdGF0cy50ZXN0Q291bnQgPiAwO1xufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7OztBQThCQSxJQUFBQSx1QkFBQSxHQUFBQyxPQUFBO0FBQ0EsSUFBQUMsUUFBQSxHQUFBRCxPQUFBO0FBL0JBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFLQSxlQUFlRSxTQUFTQSxDQUFDO0VBQ3ZCQyxVQUFVO0VBQ1ZDLE9BQU8sRUFBRTtJQUFFQyxVQUFVO0lBQUVDLEdBQUc7SUFBRUMsSUFBSTtJQUFFQyxJQUFJO0lBQUVDLGVBQWU7SUFBRUMsVUFBVTtJQUFFQztFQUFVO0FBQ2pGLENBQUMsRUFBRTtFQUNELE1BQU1DLE1BQU0sR0FBRyxNQUFNLElBQUFDLHNDQUFjLEVBQUNQLEdBQUcsRUFBRUgsVUFBVSxDQUFDO0VBRXBELE9BQU87SUFDTFMsTUFBTTtJQUNORSxHQUFHLEVBQUUsSUFBSUMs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