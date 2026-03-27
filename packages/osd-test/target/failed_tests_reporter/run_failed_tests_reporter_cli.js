"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.runFailedTestsReporterCli = runFailedTestsReporterCli;
var _path = _interopRequireDefault(require("path"));
var _utils = require("@osd/utils");
var _devUtils = require("@osd/dev-utils");
var _globby = _interopRequireDefault(require("globby"));
var _get_failures = require("./get_failures");
var _github_api = require("./github_api");
var _report_failure = require("./report_failure");
var _issue_metadata = require("./issue_metadata");
var _test_report = require("./test_report");
var _add_messages_to_report = require("./add_messages_to_report");
var _report_metadata = require("./report_metadata");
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

const DEFAULT_PATTERNS = [_path.default.resolve(_utils.REPO_ROOT, 'target/junit/**/*.xml')];
function runFailedTestsReporterCli() {
  (0, _devUtils.run)(async ({
    log,
    flags
  }) => {
    let updateGithub = flags['github-update'];
    if (updateGithub && !process.env.GITHUB_TOKEN) {
      throw (0, _devUtils.createFailError)('GITHUB_TOKEN environment variable must be set, otherwise use --no-github-update flag');
    }
    if (updateGithub) {
      // JOB_NAME is formatted as `elastic+kibana+7.x` in some places and `elastic+kibana+7.x/JOB=kibana-intake,node=immutable` in others
      const jobNameSplit = (process.env.JOB_NAME || '').split(/\+|\//);
      const branch = jobNameSplit.length >= 3 ? jobNameSplit[2] : process.env.GIT_BRANCH;
      if (!branch) {
        throw (0, _devUtils.createFailError)('Unable to determine originating branch from job name or other environment variables');
      }
      const isPr = !!process.env.ghprbPullId;
      const isMainOrVersion = branch === 'main' || branch.match(/^\d+\.(x|\d+)$/);
      if (!isMainOrVersion || isPr) {
        log.info('Failure issues only created on main/version branch jobs');
        updateGithub = false;
      }
    }
    const githubApi = new _github_api.GithubApi({
      log,
      token: process.env.GITHUB_TOKEN,
      dryRun: !updateGithub
    });
    const buildUrl = flags['build-url'] || (updateGithub ? '' : 'http://buildUrl');
    if (typeof buildUrl !== 'string' || !buildUrl) {
      throw (0, _devUtils.createFlagError)('Missing --build-url or process.env.BUILD_URL');
    }
    const patterns = flags._.length ? flags._ : DEFAULT_PATTERNS;
    log.info('Searching for reports at', patterns);
    const reportPaths = await (0, _globby.default)(patterns, {
      absolute: true
    });
    if (!reportPaths.length) {
      throw (0, _devUtils.createFailError)(`Unable to find any junit reports with patterns [${patterns}]`);
    }
    log.info('found', reportPaths.length, 'junit reports', reportPaths);
    const newlyCreatedIssues = [];
    for (const reportPath of reportPaths) {
      const report = await (0, _test_report.readTestReport)(reportPath);
      const messages = Array.from((0, _report_metadata.getReportMessageIter)(report));
      for (const failure of await (0, _get_failures.getFailures)(report)) {
        const pushMessage = msg => {
          messages.push({
            classname: failure.classname,
            name: failure.name,
            message: msg
          });
        };
        if (failure.likelyIrrelevant) {
          pushMessage('Failure is likely irrelevant' + (updateGithub ? ', so an issue was not created or updated' : ''));
          continue;
        }
        let existingIssue = await githubApi.findFailedTestIssue(i => (0, _issue_metadata.getIssueMetadata)(i.body, 'test.class') === failure.classname && (0, _issue_metadata.getIssueMetadata)(i.body, 'test.name') === failure.name);
        if (!existingIssue) {
          const newlyCreated = newlyCreatedIssues.find(({
            failure: f
          }) => f.classname === failure.classname && f.name === failure.name);
          if (newlyCreated) {
            existingIssue = newlyCreated.newIssue;
          }
        }
        if (existingIssue) {
          const newFailureCount = await (0, _report_failure.updateFailureIssue)(buildUrl, existingIssue, githubApi);
          const url = existingIssue.html_url;
          pushMessage(`Test has failed ${newFailureCount - 1} times on tracked branches: ${url}`);
          if (updateGithub) {
            pushMessage(`Updated existing issue: ${url} (fail count: ${newFailureCount})`);
          }
          continue;
        }
        const newIssue = await (0, _report_failure.createFailureIssue)(buildUrl, failure, githubApi);
        pushMessage('Test has not failed recently on tracked branches');
        if (updateGithub) {
          pushMessage(`Created new issue: ${newIssue.html_url}`);
        }
        newlyCreatedIssues.push({
          failure,
          newIssue
        });
      }

      // mutates report to include messages and writes updated report to disk
      await (0, _add_messages_to_report.addMessagesToReport)({
        report,
        messages,
        log,
        reportPath,
        dryRun: !flags['report-update']
      });
    }
  }, {
    description: `a cli that opens issues or updates existing issues based on junit reports`,
    flags: {
      boolean: ['github-update', 'report-update'],
      string: ['build-url'],
      default: {
        'github-update': true,
        'report-update': true,
        'build-url': process.env.BUILD_URL
      },
      help: `
          --no-github-update Execute the CLI without writing to Github
          --no-report-update Execute the CLI without writing to the JUnit reports
          --build-url        URL of the failed build, defaults to process.env.BUILD_URL
        `
    }
  });
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfcGF0aCIsIl9pbnRlcm9wUmVxdWlyZURlZmF1bHQiLCJyZXF1aXJlIiwiX3V0aWxzIiwiX2RldlV0aWxzIiwiX2dsb2JieSIsIl9nZXRfZmFpbHVyZXMiLCJfZ2l0aHViX2FwaSIsIl9yZXBvcnRfZmFpbHVyZSIsIl9pc3N1ZV9tZXRhZGF0YSIsIl90ZXN0X3JlcG9ydCIsIl9hZGRfbWVzc2FnZXNfdG9fcmVwb3J0IiwiX3JlcG9ydF9tZXRhZGF0YSIsIm9iaiIsIl9fZXNNb2R1bGUiLCJkZWZhdWx0IiwiREVGQVVMVF9QQVRURVJOUyIsIlBhdGgiLCJyZXNvbHZlIiwiUkVQT19ST09UIiwicnVuRmFpbGVkVGVzdHNSZXBvcnRlckNsaSIsInJ1biIsImxvZyIsImZsYWdzIiwidXBkYXRlR2l0aHViIiwicHJvY2VzcyIsImVudiIsIkdJVEhVQl9UT0tFTiIsImNyZWF0ZUZhaWxFcnJvciIsImpvYk5hbWVTcGxpdCIsIkpPQl9OQU1FIiwic3BsaXQiLCJicmFuY2giLCJsZW5ndGgiLCJHSVRfQlJBTkNIIiwiaXNQciIsImdocHJiUHVsbElkIiwiaXNNYWluT3JWZXJzaW9uIiwibWF0Y2giLCJpbmZvIiwiZ2l0aHViQXBpIiwiR2l0aHViQXBpIiwidG9rZW4iLCJkcnlSdW4iLCJidWlsZFVybCIsImNyZWF0ZUZsYWdFcnJvciIsInBhdHRlcm5zIiwiXyIsInJlcG9ydFBhdGhzIiwiZ2xvYmJ5IiwiYWJzb2x1dGUiLCJuZXdseUNyZWF0ZWRJc3N1ZXMiLCJyZXBvcnRQYXRoIiwicmVwb3J0IiwicmVhZFRlc3RSZXBvcnQiLCJtZXNzYWdlcyIsIkFycmF5IiwiZnJvbSIsImdldFJlcG9ydE1lc3NhZ2VJdGVyIiwiZmFpbHVyZSIsImdldEZhaWx1cmVzIiwicHVzaE1lc3NhZ2UiLCJtc2ciLCJwdXNoIiwiY2xhc3NuYW1lIiwibmFtZSIsIm1lc3NhZ2UiLCJsaWtlbHlJcnJlbGV2YW50IiwiZXhpc3RpbmdJc3N1ZSIsImZpbmRGYWlsZWRUZXN0SXNzdWUiLCJpIiwiZ2V0SXNzdWVNZXRhZGF0YSIsImJvZHkiLCJuZXdseUNyZWF0ZWQiLCJmaW5kIiwiZiIsIm5ld0lzc3VlIiwibmV3RmFpbHVyZUNvdW50IiwidXBkYXRlRmFpbHVyZUlzc3VlIiwidXJsIiwiaHRtbF91cmwiLCJjcmVhdGVGYWlsdXJlSXNzdWUiLCJhZGRNZXNzYWdlc1RvUmVwb3J0IiwiZGVzY3JpcHRpb24iLCJib29sZWFuIiwic3RyaW5nIiwiQlVJTERfVVJMIiwiaGVscCJdLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9mYWlsZWRfdGVzdHNfcmVwb3J0ZXIvcnVuX2ZhaWxlZF90ZXN0c19yZXBvcnRlcl9jbGkudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgUGF0aCBmcm9tICdwYXRoJztcblxuaW1wb3J0IHsgUkVQT19ST09UIH0gZnJvbSAnQG9zZC91dGlscyc7XG5pbXBvcnQgeyBydW4sIGNyZWF0ZUZhaWxFcnJvciwgY3JlYXRlRmxhZ0Vycm9yIH0gZnJvbSAnQG9zZC9kZXYtdXRpbHMnO1xuaW1wb3J0IGdsb2JieSBmcm9tICdnbG9iYnknO1xuXG5pbXBvcnQgeyBnZXRGYWlsdXJlcywgVGVzdEZhaWx1cmUgfSBmcm9tICcuL2dldF9mYWlsdXJlcyc7XG5pbXBvcnQgeyBHaXRodWJBcGksIEdpdGh1Yklzc3VlTWluaSB9IGZyb20gJy4vZ2l0aHViX2FwaSc7XG5pbXBvcnQgeyB1cGRhdGVGYWlsdXJlSXNzdWUsIGNyZWF0ZUZhaWx1cmVJc3N1ZSB9IGZyb20gJy4vcmVwb3J0X2ZhaWx1cmUnO1xuaW1wb3J0IHsgZ2V0SXNzdWVNZXRhZGF0YSB9IGZyb20gJy4vaXNzdWVfbWV0YWRhdGEnO1xuaW1wb3J0IHsgcmVhZFRlc3RSZXBvcnQgfSBmcm9tICcuL3Rlc3RfcmVwb3J0JztcbmltcG9ydCB7IGFkZE1lc3NhZ2VzVG9SZXBvcnQgfSBmcm9tICcuL2FkZF9tZXNzYWdlc190b19yZXBvcnQnO1xuaW1wb3J0IHsgZ2V0UmVwb3J0TWVzc2FnZUl0ZXIgfSBmcm9tICcuL3JlcG9ydF9tZXRhZGF0YSc7XG5cbmNvbnN0IERFRkFVTFRfUEFUVEVSTlMgPSBbUGF0aC5yZXNvbHZlKFJFUE9fUk9PVCwgJ3RhcmdldC9qdW5pdC8qKi8qLnhtbCcpXTtcblxuZXhwb3J0IGZ1bmN0aW9uIHJ1bkZhaWxlZFRlc3RzUmVwb3J0ZXJDbGkoKSB7XG4gIHJ1bihcbiAgICBhc3luYyAoeyBsb2csIGZsYWdzIH0pID0+IHtcbiAgICAgIGxldCB1cGRhdGVHaXRodWIgPSBmbGFnc1snZ2l0aHViLXVwZGF0ZSddO1xuICAgICAgaWYgKHVwZGF0ZUdpdGh1YiAmJiAhcHJvY2Vzcy5lbnYuR0lUSFVCX1RPS0VOKSB7XG4gICAgICAgIHRocm93IGNyZWF0ZUZhaWxFcnJvcihcbiAgICAgICAgICAnR0lUSFVCX1RPS0VOIGVudmlyb25tZW50IHZhcmlhYmxlIG11c3QgYmUgc2V0LCBvdGhlcndpc2UgdXNlIC0tbm8tZ2l0aHViLXVwZGF0ZSBmbGFnJ1xuICAgICAgICApO1xuICAgICAgfVxuXG4gICAgICBpZiAodXBkYXRlR2l0aHViKSB7XG4gICAgICAgIC8vIEpPQl9OQU1FIGlzIGZvcm1hdHRlZCBhcyBgZWxhc3RpYytraWJhbmErNy54YCBpbiBzb21lIHBsYWNlcyBhbmQgYGVsYXN0aWMra2liYW5hKzcueC9KT0I9a2liYW5hLWludGFrZSxub2RlPWltbXV0YWJsZWAgaW4gb3RoZXJzXG4gICAgICAgIGNvbnN0IGpvYk5hbWVTcGxpdCA9IChwcm9jZXNzLmVudi5KT0JfTkFNRSB8fCAnJykuc3BsaXQoL1xcK3xcXC8vKTtcbiAgICAgICAgY29uc3QgYnJhbmNoID0gam9iTmFtZVNwbGl0Lmxlbmd0aCA+PSAzID8gam9iTmFtZVNwbGl0WzJdIDogcHJvY2Vzcy5lbnYuR0lUX0JSQU5DSDtcbiAgICAgICAgaWYgKCFicmFuY2gpIHtcbiAgICAgICAgICB0aHJvdyBjcmVhdGVGYWlsRXJyb3IoXG4gICAgICAgICAgICAnVW5hYmxlIHRvIGRldGVybWluZSBvcmlnaW5hdGluZyBicmFuY2ggZnJvbSBqb2IgbmFtZSBvciBvdGhlciBlbnZpcm9ubWVudCB2YXJpYWJsZXMnXG4gICAgICAgICAgKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IGlzUHIgPSAhIXByb2Nlc3MuZW52LmdocHJiUHVsbElkO1xuICAgICAgICBjb25zdCBpc01haW5PclZlcnNpb24gPSBicmFuY2ggPT09ICdtYWluJyB8fCBicmFuY2gubWF0Y2goL15cXGQrXFwuKHh8XFxkKykkLyk7XG4gICAgICAgIGlmICghaXNNYWluT3JWZXJzaW9uIHx8IGlzUHIpIHtcbiAgICAgICAgICBsb2cuaW5mbygnRmFpbHVyZSBpc3N1ZXMgb25seSBjcmVhdGVkIG9uIG1haW4vdmVyc2lvbiBicmFuY2ggam9icycpO1xuICAgICAgICAgIHVwZGF0ZUdpdGh1YiA9IGZhbHNlO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGdpdGh1YkFwaSA9IG5ldyBHaXRodWJBcGkoe1xuICAgICAgICBsb2csXG4gICAgICAgIHRva2VuOiBwcm9jZXNzLmVudi5HSVRIVUJfVE9LRU4sXG4gICAgICAgIGRyeVJ1bjogIXVwZGF0ZUdpdGh1YixcbiAgICAgIH0pO1xuXG4gICAgICBjb25zdCBidWlsZFVybCA9IGZsYWdzWydidWlsZC11cmwnXSB8fCAodXBkYXRlR2l0aHViID8gJycgOiAnaHR0cDovL2J1aWxkVXJsJyk7XG4gICAgICBpZiAodHlwZW9mIGJ1aWxkVXJsICE9PSAnc3RyaW5nJyB8fCAhYnVpbGRVcmwpIHtcbiAgICAgICAgdGhyb3cgY3JlYXRlRmxhZ0Vycm9yKCdNaXNzaW5nIC0tYnVpbGQtdXJsIG9yIHByb2Nlc3MuZW52LkJVSUxEX1VSTCcpO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBwYXR0ZXJucyA9IGZsYWdzLl8ubGVuZ3RoID8gZmxhZ3MuXyA6IERFRkFVTFRfUEFUVEVSTlM7XG4gICAgICBsb2cuaW5mbygnU2VhcmNoaW5nIGZvciByZXBvcnRzIGF0JywgcGF0dGVybnMpO1xuICAgICAgY29uc3QgcmVwb3J0UGF0aHMgPSBhd2FpdCBnbG9iYnkocGF0dGVybnMsIHtcbiAgICAgICAgYWJzb2x1dGU6IHRydWUsXG4gICAgICB9KTtcblxuICAgICAgaWYgKCFyZXBvcnRQYXRocy5sZW5ndGgpIHtcbiAgICAgICAgdGhyb3cgY3JlYXRlRmFpbEVycm9yKGBVbmFibGUgdG8gZmluZCBhbnkganVuaXQgcmVwb3J0cyB3aXRoIHBhdHRlcm5zIFske3BhdHRlcm5zfV1gKTtcbiAgICAgIH1cblxuICAgICAgbG9nLmluZm8oJ2ZvdW5kJywgcmVwb3J0UGF0aHMubGVuZ3RoLCAnanVuaXQgcmVwb3J0cycsIHJlcG9ydFBhdGhzKTtcbiAgICAgIGNvbnN0IG5ld2x5Q3JlYXRlZElzc3VlczogQXJyYXk8e1xuICAgICAgICBmYWlsdXJlOiBUZXN0RmFpbHVyZTtcbiAgICAgICAgbmV3SXNzdWU6IEdpdGh1Yklzc3VlTWluaTtcbiAgICAgIH0+ID0gW107XG5cbiAgICAgIGZvciAoY29uc3QgcmVwb3J0UGF0aCBvZiByZXBvcnRQYXRocykge1xuICAgICAgICBjb25zdCByZXBvcnQgPSBhd2FpdCByZWFkVGVzdFJlcG9ydChyZXBvcnRQYXRoKTtcbiAgICAgICAgY29uc3QgbWVzc2FnZXMgPSBBcnJheS5mcm9tKGdldFJlcG9ydE1lc3NhZ2VJdGVyKHJlcG9ydCkpO1xuXG4gICAgICAgIGZvciAoY29uc3QgZmFpbHVyZSBvZiBhd2FpdCBnZXRGYWlsdXJlcyhyZXBvcnQpKSB7XG4gICAgICAgICAgY29uc3QgcHVzaE1lc3NhZ2UgPSAobXNnOiBzdHJpbmcpID0+IHtcbiAgICAgICAgICAgIG1lc3NhZ2VzLnB1c2goe1xuICAgICAgICAgICAgICBjbGFzc25hbWU6IGZhaWx1cmUuY2xhc3NuYW1lLFxuICAgICAgICAgICAgICBuYW1lOiBmYWlsdXJlLm5hbWUsXG4gICAgICAgICAgICAgIG1lc3NhZ2U6IG1zZyxcbiAgICAgICAgICAgIH0pO1xuICAgICAgICAgIH07XG5cbiAgICAgICAgICBpZiAoZmFpbHVyZS5saWtlbHlJcnJlbGV2YW50KSB7XG4gICAgICAgICAgICBwdXNoTWVzc2FnZShcbiAgICAgICAgICAgICAgJ0ZhaWx1cmUgaXMgbGlrZWx5IGlycmVsZXZhbnQnICtcbiAgICAgICAgICAgICAgICAodXBkYXRlR2l0aHViID8gJywgc28gYW4gaXNzdWUgd2FzIG5vdCBjcmVhdGVkIG9yIHVwZGF0ZWQnIDogJycpXG4gICAgICAgICAgICApO1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbGV0IGV4aXN0aW5nSXNzdWU6IEdpdGh1Yklzc3VlTWluaSB8IHVuZGVmaW5lZCA9IGF3YWl0IGdpdGh1YkFwaS5maW5kRmFpbGVkVGVzdElzc3VlKFxuICAgICAgICAgICAgKGkpID0+XG4gICAgICAgICAgICAgIGdldElzc3VlTWV0YWRhdGEoaS5ib2R5LCAndGVzdC5jbGFzcycpID09PSBmYWlsdXJlLmNsYXNzbmFtZSAmJlxuICAgICAgICAgICAgICBnZXRJc3N1ZU1ldGFkYXRhKGkuYm9keSwgJ3Rlc3QubmFtZScpID09PSBmYWlsdXJlLm5hbWVcbiAgICAgICAgICApO1xuXG4gICAgICAgICAgaWYgKCFleGlzdGluZ0lzc3VlKSB7XG4gICAgICAgICAgICBjb25zdCBuZXdseUNyZWF0ZWQgPSBuZXdseUNyZWF0ZWRJc3N1ZXMuZmluZChcbiAgICAgICAgICAgICAgKHsgZmFpbHVyZTogZiB9KSA9PiBmLmNsYXNzbmFtZSA9PT0gZmFpbHVyZS5jbGFzc25hbWUgJiYgZi5uYW1lID09PSBmYWlsdXJlLm5hbWVcbiAgICAgICAgICAgICk7XG5cbiAgICAgICAgICAgIGlmIChuZXdseUNyZWF0ZWQpIHtcbiAgICAgICAgICAgICAgZXhpc3RpbmdJc3N1ZSA9IG5ld2x5Q3JlYXRlZC5uZXdJc3N1ZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAoZXhpc3RpbmdJc3N1ZSkge1xuICAgICAgICAgICAgY29uc3QgbmV3RmFpbHVyZUNvdW50ID0gYXdhaXQgdXBkYXRlRmFpbHVyZUlzc3VlKGJ1aWxkVXJsLCBleGlzdGluZ0lzc3VlLCBnaXRodWJBcGkpO1xuICAgICAgICAgICAgY29uc3QgdXJsID0gZXhpc3RpbmdJc3N1ZS5odG1sX3VybDtcbiAgICAgICAgICAgIHB1c2hNZXNzYWdlKGBUZXN0IGhhcyBmYWlsZWQgJHtuZXdGYWlsdXJlQ291bnQgLSAxfSB0aW1lcyBvbiB0cmFja2VkIGJyYW5jaGVzOiAke3VybH1gKTtcbiAgICAgICAgICAgIGlmICh1cGRhdGVHaXRodWIpIHtcbiAgICAgICAgICAgICAgcHVzaE1lc3NhZ2UoYFVwZGF0ZWQgZXhpc3RpbmcgaXNzdWU6ICR7dXJsfSAoZmFpbCBjb3VudDogJHtuZXdGYWlsdXJlQ291bnR9KWApO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgY29uc3QgbmV3SXNzdWUgPSBhd2FpdCBjcmVhdGVGYWlsdXJlSXNzdWUoYnVpbGRVcmwsIGZhaWx1cmUsIGdpdGh1YkFwaSk7XG4gICAgICAgICAgcHVzaE1lc3NhZ2UoJ1Rlc3QgaGFzIG5vdCBmYWlsZWQgcmVjZW50bHkgb24gdHJhY2tlZCBicmFuY2hlcycpO1xuICAgICAgICAgIGlmICh1cGRhdGVHaXRodWIpIHtcbiAgICAgICAgICAgIHB1c2hNZXNzYWdlKGBDcmVhdGVkIG5ldyBpc3N1ZTogJHtuZXdJc3N1ZS5odG1sX3VybH1gKTtcbiAgICAgICAgICB9XG4gICAgICAgICAgbmV3bHlDcmVhdGVkSXNzdWVzLnB1c2goeyBmYWlsdXJlLCBuZXdJc3N1ZSB9KTtcbiAgICAgICAgfVxuXG4gICAgICAgIC8vIG11dGF0ZXMgcmVwb3J0IHRvIGluY2x1ZGUgbWVzc2FnZXMgYW5kIHdyaXRlcyB1cGRhdGVkIHJlcG9ydCB0byBkaXNrXG4gICAgICAgIGF3YWl0IGFkZE1lc3NhZ2VzVG9SZXBvcnQoe1xuICAgICAgICAgIHJlcG9ydCxcbiAgICAgICAgICBtZXNzYWdlcyxcbiAgICAgICAgICBsb2csXG4gICAgICAgICAgcmVwb3J0UGF0aCxcbiAgICAgICAgICBkcnlSdW46ICFmbGFnc1sncmVwb3J0LXVwZGF0ZSddLFxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9LFxuICAgIHtcbiAgICAgIGRlc2NyaXB0aW9uOiBgYSBjbGkgdGhhdCBvcGVucyBpc3N1ZXMgb3IgdXBkYXRlcyBleGlzdGluZyBpc3N1ZXMgYmFzZWQgb24ganVuaXQgcmVwb3J0c2AsXG4gICAgICBmbGFnczoge1xuICAgICAgICBib29sZWFuOiBbJ2dpdGh1Yi11cGRhdGUnLCAncmVwb3J0LXVwZGF0ZSddLFxuICAgICAgICBzdHJpbmc6IFsnYnVpbGQtdXJsJ10sXG4gICAgICAgIGRlZmF1bHQ6IHtcbiAgICAgICAgICAnZ2l0aHViLXVwZGF0ZSc6IHRydWUsXG4gICAgICAgICAgJ3JlcG9ydC11cGRhdGUnOiB0cnVlLFxuICAgICAgICAgICdidWlsZC11cmwnOiBwcm9jZXNzLmVudi5CVUlMRF9VUkwsXG4gICAgICAgIH0sXG4gICAgICAgIGhlbHA6IGBcbiAgICAgICAgICAtLW5vLWdpdGh1Yi11cGRhdGUgRXhlY3V0ZSB0aGUgQ0xJIHdpdGhvdXQgd3JpdGluZyB0byBHaXRodWJcbiAgICAgICAgICAtLW5vLXJlcG9ydC11cGRhdGUgRXhlY3V0ZSB0aGUgQ0xJIHdpdGhvdXQgd3JpdGluZyB0byB0aGUgSlVuaXQgcmVwb3J0c1xuICAgICAgICAgIC0tYnVpbGQtdXJsICAgICAgICBVUkwgb2YgdGhlIGZhaWxlZCBidWlsZCwgZGVmYXVsdHMgdG8gcHJvY2Vzcy5lbnYuQlVJTERfVVJMXG4gICAgICAgIGAsXG4gICAgICB9LFxuICAgIH1cbiAgKTtcbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBOEJBLElBQUFBLEtBQUEsR0FBQUMsc0JBQUEsQ0FBQUMsT0FBQTtBQUVBLElBQUFDLE1BQUEsR0FBQUQsT0FBQTtBQUNBLElBQUFFLFNBQUEsR0FBQUYsT0FBQTtBQUNBLElBQUFHLE9BQUEsR0FBQUosc0JBQUEsQ0FBQUMsT0FBQTtBQUVBLElBQUFJLGFBQUEsR0FBQUosT0FBQTtBQUNBLElBQUFLLFdBQUEsR0FBQUwsT0FBQTtBQUNBLElBQUFNLGVBQUEsR0FBQU4sT0FBQTtBQUNBLElBQUFPLGVBQUEsR0FBQVAsT0FBQTtBQUNBLElBQUFRLFlBQUEsR0FBQVIsT0FBQTtBQUNBLElBQUFTLHVCQUFBLEdBQUFULE9BQUE7QUFDQSxJQUFBVSxnQkFBQSxHQUFBVixPQUFBO0FBQXlELFNBQUFELHVCQUFBWSxHQUFBLFdBQUFBLEdBQUEsSUFBQUEsR0FBQSxDQUFBQyxVQUFBLEdBQUFELEdBQUEsS0FBQUUsT0FBQSxFQUFBRixHQUFBO0FBMUN6RDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBZ0JBLE1BQU1HLGdCQUFnQixHQUFHLENBQUNDLGFBQUksQ0FBQ0MsT0FBTyxDQUFDQyxnQkFBUyxFQUFFLHVCQUF1QixDQUFDLENBQUM7QUFFcEUsU0FBU0MseUJBQXlCQSxDQUFBLEVBQUc7RUFDMUMsSUFBQUMsYUFBRyxFQUNELE9BQU87SUFBRUMsR0FBRztJQUFFQztFQUFNLENBQUMsS0FBSztJQUN4QixJQUFJQyxZQUFZLEdBQUdELEtBQUssQ0FBQyxlQUFlLENBQUM7SUFDekMsSUFBSUMsWUFBWSxJQUFJLENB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