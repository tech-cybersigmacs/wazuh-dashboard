"use strict";

var _path = _interopRequireDefault(require("path"));
var _devUtils = require("@osd/dev-utils");
var _diff = require("diff");
var _fixtures__ = require("./__fixtures__");
var _test_report = require("./test_report");
var _add_messages_to_report = require("./add_messages_to_report");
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

// @ts-ignore

// turns out Jest can't encode xml diffs in their JUnit reports...
expect.addSnapshotSerializer({
  test: v => typeof v === 'string' && (v.includes('<') || v.includes('>')),
  serialize: v => v.replace(/</g, '‹').replace(/>/g, '›').replace(/^\s+$/gm, '')
});
jest.mock('fs', () => {
  const realFs = jest.requireActual('fs');
  return {
    ...realFs,
    writeFile: (...args) => {
      setTimeout(args[args.length - 1], 0);
    }
  };
});
beforeEach(() => {
  jest.resetAllMocks();
});
const log = new _devUtils.ToolingLog();
it('rewrites ftr reports with minimal changes', async () => {
  const xml = await (0, _add_messages_to_report.addMessagesToReport)({
    report: await (0, _test_report.parseTestReport)(_fixtures__.FTR_REPORT),
    messages: [{
      name: 'maps app  maps loaded from sample data ecommerce "before all" hook',
      classname: 'Chrome X-Pack UI Functional Tests.x-pack/test/functional/apps/maps/sample_data·js',
      message: 'foo bar'
    }],
    log,
    reportPath: _path.default.resolve(__dirname, './__fixtures__/ftr_report.xml')
  });
  expect((0, _diff.createPatch)('ftr.xml', _fixtures__.FTR_REPORT, xml, {
    context: 0
  })).toMatchInlineSnapshot(`
    Index: ftr.xml
    ===================================================================
    --- ftr.xml	[object Object]
    +++ ftr.xml
    @@ -1,53 +1,56 @@
     ‹?xml version="1.0" encoding="utf-8"?›
     ‹testsuites›
       ‹testsuite timestamp="2019-06-05T23:37:10" time="903.670" tests="129" failures="5" skipped="71"›
         ‹testcase name="maps app  maps loaded from sample data ecommerce &quot;before all&quot; hook" classname="Chrome X-Pack UI Functional Tests.x-pack/test/functional/apps/maps/sample_data·js" time="154.378"›
    -      ‹system-out›
    -        ‹![CDATA[[00:00:00]       │
    +      ‹system-out›Failed Tests Reporter:
    +  - foo bar
    +
    +
    +        [00:00:00]       │
     [00:07:04]         └-: maps app
     ...
     [00:15:02]                   │
    -]]›
    +
           ‹/system-out›
           ‹failure›
    -        ‹![CDATA[Error: retry.try timeout: TimeoutError: Waiting for element to be located By(css selector, [data-test-subj~="layerTocActionsPanelToggleButtonRoad_Map_-_Bright"])
    +        Error: retry.try timeout: TimeoutError: Waiting for element to be located By(css selector, [data-test-subj~="layerTocActionsPanelToggleButtonRoad_Map_-_Bright"])
     Wait timed out after 10055ms
         at /var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-ciGroup7/node/immutable/kibana/node_modules/selenium-webdriver/lib/webdriver.js:834:17
         at process._tickCallback (internal/process/next_tick.js:68:7)
         at lastError (/var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-ciGroup7/node/immutable/kibana/test/common/services/retry/retry_for_success.ts:28:9)
    -    at onFailure (/var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-ciGroup7/node/immutable/kibana/test/common/services/retry/retry_for_success.ts:68:13)]]›
    +    at onFailure (/var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-ciGroup7/node/immutable/kibana/test/common/services/retry/retry_for_success.ts:68:13)
           ‹/failure›
         ‹/testcase›
         ‹testcase name="maps app &quot;after all&quot; hook" classname="Chrome X-Pack UI Functional Tests.x-pack/test/functional/apps/maps" time="0.179" metadata-json="{&quot;messages&quot;:[&quot;foo&quot;],&quot;screenshots&quot;:[{&quot;name&quot;:&quot;failure[dashboard app using current data dashboard snapshots compare TSVB snapshot]&quot;,&quot;url&quot;:&quot;https://storage.googleapis.com/kibana-ci-artifacts/jobs/elastic+kibana+7.x/1632/kibana-oss-tests/test/functional/screenshots/failure/dashboard%20app%20using%20current%20data%20dashboard%20snapshots%20compare%20TSVB%20snapshot.png&quot;}]}"›
           ‹system-out›
    -        ‹![CDATA[[00:00:00]       │
    +        [00:00:00]       │
     [00:07:04]         └-: maps app
     ...
    -]]›
    +
           ‹/system-out›
           ‹failure›
    -        ‹![CDATA[{ NoSuchSessionError: This driver instance does not have a valid session ID (did you call WebDriver.quit()?) and may no longer be used.
    +        { NoSuchSessionError: This driver instance does not have a valid session ID (did you call WebDriver.quit()?) and may no longer be used.
         at promise.finally (/var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-ciGroup7/node/immutable/kibana/node_modules/selenium-webdriver/lib/webdriver.js:726:38)
         at Object.thenFinally [as finally] (/var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-ciGroup7/node/immutable/kibana/node_modules/selenium-webdriver/lib/promise.js:124:12)
    -    at process._tickCallback (internal/process/next_tick.js:68:7) name: 'NoSuchSessionError', remoteStacktrace: '' }]]›
    +    at process._tickCallback (internal/process/next_tick.js:68:7) name: 'NoSuchSessionError', remoteStacktrace: '' }
           ‹/failure›
         ‹/testcase›
         ‹testcase name="InfraOps app feature controls infrastructure security global infrastructure all privileges shows infrastructure navlink" classname="Chrome X-Pack UI Functional Tests.x-pack/test/functional/apps/infra/feature_controls/infrastructure_security·ts"›
           ‹system-out›
    -        ‹![CDATA[[00:00:00]       │
    +        [00:00:00]       │
     [00:05:13]         └-: InfraOps app
     ...
    -]]›
    +
           ‹/system-out›
           ‹skipped/›
         ‹/testcase›
         ‹testcase name="machine learning anomaly detection saved search  with lucene query job creation opens the advanced section" classname="Firefox XPack UI Functional Tests.x-pack/test/functional/apps/machine_learning/anomaly_detection/saved_search_job·ts" time="6.040"›
    -      ‹system-out›‹![CDATA[[00:21:57]         └-: machine learning...]]›‹/system-out›
    -      ‹failure›‹![CDATA[{ NoSuchSessionError: Tried to run command without establishing a connection
    +      ‹system-out›[00:21:57]         └-: machine learning...‹/system-out›
    +      ‹failure›{ NoSuchSessionError: Tried to run command without establishing a connection
         at Object.throwDecodedError (/dev/shm/workspace/kibana/node_modules/selenium-webdriver/lib/error.js:550:15)
         at parseHttpResponse (/dev/shm/workspace/kibana/node_modules/selenium-webdriver/lib/http.js:563:13)
         at Executor.execute (/dev/shm/workspace/kibana/node_modules/selenium-webdriver/lib/http.js:489:26)
    -    at process._tickCallback (internal/process/next_tick.js:68:7) name: 'NoSuchSessionError', remoteStacktrace: '' }]]›‹/failure›
    +    at process._tickCallback (internal/process/next_tick.js:68:7) name: 'NoSuchSessionError', remoteStacktrace: '' }‹/failure›
         ‹/testcase›
       ‹/testsuite›
    -‹/testsuites›
    +‹/testsuites›
    \\ No newline at end of file

  `);
});
it('rewrites jest reports with minimal changes', async () => {
  const xml = await (0, _add_messages_to_report.addMessagesToReport)({
    report: await (0, _test_report.parseTestReport)(_fixtures__.JEST_REPORT),
    messages: [{
      classname: 'X-Pack Jest Tests.x-pack/legacy/plugins/code/server/lsp',
      name: 'launcher can reconnect if process died',
      message: 'foo bar'
    }],
    log,
    reportPath: _path.default.resolve(__dirname, './__fixtures__/jest_report.xml')
  });
  expect((0, _diff.createPatch)('jest.xml', _fixtures__.JEST_REPORT, xml, {
    context: 0
  })).toMatchInlineSnapshot(`
    Index: jest.xml
    ===================================================================
    --- jest.xml	[object Object]
    +++ jest.xml
    @@ -3,13 +3,17 @@
       ‹testsuite name="x-pack/legacy/plugins/code/server/lsp/abstract_launcher.test.ts" timestamp="2019-06-07T03:42:21" time="14.504" tests="5" failures="1" skipped="0" file="/var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-intake/node/immutable/kibana/x-pack/legacy/plugins/code/server/lsp/abstract_launcher.test.ts"›
         ‹testcase classname="X-Pack Jest Tests.x-pack/legacy/plugins/code/server/lsp" name="launcher can start and end a process" time="1.316"/›
         ‹testcase classname="X-Pack Jest Tests.x-pack/legacy/plugins/code/server/lsp" name="launcher can force kill the process if langServer can not exit" time="3.182"/›
         ‹testcase classname="X-Pack Jest Tests.x-pack/legacy/plugins/code/server/lsp" name="launcher can reconnect if process died" time="7.060"›
    -      ‹failure›
    -        ‹![CDATA[TypeError: Cannot read property '0' of undefined
    -    at Object.‹anonymous›.test (/var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-intake/node/immutable/kibana/x-pack/legacy/plugins/code/server/lsp/abstract_launcher.test.ts:166:10)]]›
    -      ‹/failure›
    +      ‹failure›‹![CDATA[
    +        TypeError: Cannot read property '0' of undefined
    +    at Object.‹anonymous›.test (/var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-intake/node/immutable/kibana/x-pack/legacy/plugins/code/server/lsp/abstract_launcher.test.ts:166:10)
    +      ]]›‹/failure›
    +      ‹system-out›Failed Tests Reporter:
    +  - foo bar
    +
    +‹/system-out›
         ‹/testcase›
         ‹testcase classname="X-Pack Jest Tests.x-pack/legacy/plugins/code/server/lsp" name="passive launcher can start and end a process" time="0.435"/›
         ‹testcase classname="X-Pack Jest Tests.x-pack/legacy/plugins/code/server/lsp" name="passive launcher should restart a process if a process died before connected" time="1.502"/›
       ‹/testsuite›
    -‹/testsuites›
    +‹/testsuites›
    \\ No newline at end of file

  `);
});
it('rewrites mocha reports with minimal changes', async () => {
  const xml = await (0, _add_messages_to_report.addMessagesToReport)({
    report: await (0, _test_report.parseTestReport)(_fixtures__.MOCHA_REPORT),
    messages: [{
      name: 'code in multiple nodes "before all" hook',
      classname: 'X-Pack Mocha Tests.x-pack/legacy/plugins/code/server/__tests__/multi_node·ts',
      message: 'foo bar'
    }],
    log,
    reportPath: _path.default.resolve(__dirname, './__fixtures__/mocha_report.xml')
  });
  expect((0, _diff.createPatch)('mocha.xml', _fixtures__.MOCHA_REPORT, xml, {
    context: 0
  })).toMatchInlineSnapshot(`
    Index: mocha.xml
    ===================================================================
    --- mocha.xml	[object Object]
    +++ mocha.xml
    @@ -1,13 +1,16 @@
     ‹?xml version="1.0" encoding="utf-8"?›
     ‹testsuites›
       ‹testsuite timestamp="2019-06-13T23:29:36" time="30.739" tests="1444" failures="2" skipped="3"›
         ‹testcase name="code in multiple nodes &quot;before all&quot; hook" classname="X-Pack Mocha Tests.x-pack/legacy/plugins/code/server/__tests__/multi_node·ts" time="0.121"›
    -      ‹system-out›
    -        ‹![CDATA[]]›
    +      ‹system-out›Failed Tests Reporter:
    +  - foo bar
    +
    +
    +
           ‹/system-out›
    -      ‹failure›
    -        ‹![CDATA[Error: Unable to read artifact info from https://artifacts-api.opensearch.org/v1/versions/8.0.0-SNAPSHOT/builds/latest/projects/elasticsearch: Service Temporarily Unavailable
    +      ‹failure›‹![CDATA[
    +        Error: Unable to read artifact info from https://artifacts-api.opensearch.org/v1/versions/8.0.0-SNAPSHOT/builds/latest/projects/elasticsearch: Service Temporarily Unavailable
       ‹html›
     ‹head›‹title›503 Service Temporarily Unavailable‹/title›‹/head›
     ‹body bgcolor="white"›
     ‹center›‹h1›503 Service Temporarily Unavailable‹/h1›‹/center›
    @@ -15,24 +18,24 @@
     ‹/body›
     ‹/html›

         at Function.getSnapshot (/var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-intake/node/immutable/kibana/packages/osd-opensearch/src/artifact.js:95:13)
    -    at process._tickCallback (internal/process/next_tick.js:68:7)]]›
    -      ‹/failure›
    +    at process._tickCallback (internal/process/next_tick.js:68:7)
    +      ]]›‹/failure›
         ‹/testcase›
         ‹testcase name="code in multiple nodes &quot;after all&quot; hook" classname="X-Pack Mocha Tests.x-pack/legacy/plugins/code/server/__tests__/multi_node·ts" time="0.003"›
           ‹system-out›
    -        ‹![CDATA[]]›
    +
           ‹/system-out›
           ‹failure›
    -        ‹![CDATA[TypeError: Cannot read property 'shutdown' of undefined
    +        TypeError: Cannot read property 'shutdown' of undefined
         at Context.shutdown (plugins/code/server/__tests__/multi_node.ts:125:23)
    -    at process.topLevelDomainCallback (domain.js:120:23)]]›
    +    at process.topLevelDomainCallback (domain.js:120:23)
           ‹/failure›
         ‹/testcase›
         ‹testcase name="repository service test can not clone a repo by ssh without a key" classname="X-Pack Mocha Tests.x-pack/legacy/plugins/code/server/__tests__/repository_service·ts" time="0.005"›
           ‹system-out›
    -        ‹![CDATA[]]›
    +
           ‹/system-out›
         ‹/testcase›
       ‹/testsuite›
    -‹/testsuites›
    +‹/testsuites›
    \\ No newline at end of file

  `);
});
it('rewrites cypress reports with minimal changes', async () => {
  const xml = await (0, _add_messages_to_report.addMessagesToReport)({
    messages: [{
      classname: '"after each" hook for "toggles open the timeline"',
      name: 'timeline flyout button "after each" hook for "toggles open the timeline"',
      message: 'Some extra content\n'
    }],
    report: await (0, _test_report.parseTestReport)(_fixtures__.CYPRESS_REPORT),
    log,
    reportPath: _path.default.resolve(__dirname, './__fixtures__/cypress_report.xml')
  });
  expect((0, _diff.createPatch)('cypress.xml', _fixtures__.CYPRESS_REPORT, xml, {
    context: 0
  })).toMatchInlineSnapshot(`
    Index: cypress.xml
    ===================================================================
    --- cypress.xml	[object Object]
    +++ cypress.xml
    @@ -1,25 +1,16 @@
    -‹?xml version="1.0" encoding="UTF-8"?›
    +‹?xml version="1.0" encoding="utf-8"?›
     ‹testsuites name="Mocha Tests" time="16.198" tests="2" failures="1"›
    -  ‹testsuite name="Root Suite" timestamp="2020-07-22T15:06:26" tests="0" file="cypress/integration/timeline_flyout_button.spec.ts" failures="0" time="0"›
    -  ‹/testsuite›
    +  ‹testsuite name="Root Suite" timestamp="2020-07-22T15:06:26" tests="0" file="cypress/integration/timeline_flyout_button.spec.ts" failures="0" time="0"/›
       ‹testsuite name="timeline flyout button" timestamp="2020-07-22T15:06:26" tests="2" failures="1" time="16.198"›
    -    ‹testcase name="timeline flyout button toggles open the timeline" time="8.099" classname="toggles open the timeline"›
    -    ‹/testcase›
    +    ‹testcase name="timeline flyout button toggles open the timeline" time="8.099" classname="toggles open the timeline"/›
         ‹testcase name="timeline flyout button &quot;after each&quot; hook for &quot;toggles open the timeline&quot;" time="8.099" classname="&quot;after each&quot; hook for &quot;toggles open the timeline&quot;"›
    -      ‹failure message="Timed out retrying: \`cy.click()\` could not be issued because this element is currently animating:
    +      ‹failure message="Timed out retrying: \`cy.click()\` could not be issued because this element is currently animating:&#xA;&#xA;\`&lt;button class=&quot;euiButtonEmpty euiButtonEmpty--text&quot; type=&quot;button&quot; data-test-subj=&quot;timeline-new&quot;›...&lt;/button›\`&#xA;&#xA;You can fix this problem by:&#xA;  - Passing \`{force: true}\` which disables all error checking&#xA;  - Passing \`{waitForAnimations: false}\` which disables waiting on animations&#xA;  - Passing \`{animationDistanceThreshold: 20}\` which decreases the sensitivity&#xA;&#xA;https://on.cypress.io/element-is-animating&#xA;&#xA;Because this error occurred during a \`after each\` hook we are skipping the remaining tests in the current suite: \`timeline flyout button\`" type="CypressError"›‹![CDATA[Failed Tests Reporter:
    +  - Some extra content

    -\`&lt;button class=&quot;euiButtonEmpty euiButtonEmpty--text&quot; type=&quot;button&quot; data-test-subj=&quot;timeline-new&quot;&gt;...&lt;/button&gt;\`

    -You can fix this problem by:
    -  - Passing \`{force: true}\` which disables all error checking
    -  - Passing \`{waitForAnimations: false}\` which disables waiting on animations
    -  - Passing \`{animationDistanceThreshold: 20}\` which decreases the sensitivity
    +CypressError: Timed out retrying: \`cy.click()\` could not be issued because this element is currently animating:

    -https://on.cypress.io/element-is-animating
    -
    -Because this error occurred during a \`after each\` hook we are skipping the remaining tests in the current suite: \`timeline flyout button\`" type="CypressError"›‹![CDATA[CypressError: Timed out retrying: \`cy.click()\` could not be issued because this element is currently animating:
    -
     \`‹button class="euiButtonEmpty euiButtonEmpty--text" type="button" data-test-subj="timeline-new"›...‹/button›\`

     You can fix this problem by:
       - Passing \`{force: true}\` which disables all error checking
    @@ -46,5 +37,5 @@
         at Promise._settlePromise (https://example.com/__cypress/runner/cypress_runner.js:7057:18)
         at Promise._settlePromise0 (https://example.com/__cypress/runner/cypress_runner.js:7102:10)]]›‹/failure›
         ‹/testcase›
       ‹/testsuite›
    -‹/testsuites›
    +‹/testsuites›
    \\ No newline at end of file

  `);
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfcGF0aCIsIl9pbnRlcm9wUmVxdWlyZURlZmF1bHQiLCJyZXF1aXJlIiwiX2RldlV0aWxzIiwiX2RpZmYiLCJfZml4dHVyZXNfXyIsIl90ZXN0X3JlcG9ydCIsIl9hZGRfbWVzc2FnZXNfdG9fcmVwb3J0Iiwib2JqIiwiX19lc01vZHVsZSIsImRlZmF1bHQiLCJleHBlY3QiLCJhZGRTbmFwc2hvdFNlcmlhbGl6ZXIiLCJ0ZXN0IiwidiIsImluY2x1ZGVzIiwic2VyaWFsaXplIiwicmVwbGFjZSIsImplc3QiLCJtb2NrIiwicmVhbEZzIiwicmVxdWlyZUFjdHVhbCIsIndyaXRlRmlsZSIsImFyZ3MiLCJzZXRUaW1lb3V0IiwibGVuZ3RoIiwiYmVmb3JlRWFjaCIsInJlc2V0QWxsTW9ja3MiLCJsb2ciLCJUb29saW5nTG9nIiwiaXQiLCJ4bWwiLCJhZGRNZXNzYWdlc1RvUmVwb3J0IiwicmVwb3J0IiwicGFyc2VUZXN0UmVwb3J0IiwiRlRSX1JFUE9SVCIsIm1lc3NhZ2VzIiwibmFtZSIsImNsYXNzbmFtZSIsIm1lc3NhZ2UiLCJyZXBvcnRQYXRoIiwiUGF0aCIsInJlc29sdmUiLCJfX2Rpcm5hbWUiLCJjcmVhdGVQYXRjaCIsImNvbnRleHQiLCJ0b01hdGNoSW5saW5lU25hcHNob3QiLCJKRVNUX1JFUE9SVCIsIk1PQ0hBX1JFUE9SVCIsIkNZUFJFU1NfUkVQT1JUIl0sInNvdXJjZXMiOlsiLi4vLi4vc3JjL2ZhaWxlZF90ZXN0c19yZXBvcnRlci9hZGRfbWVzc2FnZXNfdG9fcmVwb3J0LnRlc3QudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgUGF0aCBmcm9tICdwYXRoJztcblxuaW1wb3J0IHsgVG9vbGluZ0xvZyB9IGZyb20gJ0Bvc2QvZGV2LXV0aWxzJztcbi8vIEB0cy1pZ25vcmVcbmltcG9ydCB7IGNyZWF0ZVBhdGNoIH0gZnJvbSAnZGlmZic7XG5cbi8vIHR1cm5zIG91dCBKZXN0IGNhbid0IGVuY29kZSB4bWwgZGlmZnMgaW4gdGhlaXIgSlVuaXQgcmVwb3J0cy4uLlxuZXhwZWN0LmFkZFNuYXBzaG90U2VyaWFsaXplcih7XG4gIHRlc3Q6ICh2KSA9PiB0eXBlb2YgdiA9PT0gJ3N0cmluZycgJiYgKHYuaW5jbHVkZXMoJzwnKSB8fCB2LmluY2x1ZGVzKCc+JykpLFxuICBzZXJpYWxpemU6ICh2KSA9PiB2LnJlcGxhY2UoLzwvZywgJ+KAuScpLnJlcGxhY2UoLz4vZywgJ+KAuicpLnJlcGxhY2UoL15cXHMrJC9nbSwgJycpLFxufSk7XG5cbmplc3QubW9jaygnZnMnLCAoKSA9PiB7XG4gIGNvbnN0IHJlYWxGcyA9IGplc3QucmVxdWlyZUFjdHVhbCgnZnMnKTtcbiAgcmV0dXJuIHtcbiAgICAuLi5yZWFsRnMsXG4gICAgd3JpdGVGaWxlOiAoLi4uYXJnczogYW55W10pID0+IHtcbiAgICAgIHNldFRpbWVvdXQoYXJnc1thcmdzLmxlbmd0aCAtIDFdLCAwKTtcbiAgICB9LFxuICB9O1xufSk7XG5cbmltcG9ydCB7IEZUUl9SRVBPUlQsIEpFU1RfUkVQT1JULCBNT0NIQV9SRVBPUlQsIENZUFJFU1NfUkVQT1JUIH0gZnJvbSAnLi9fX2ZpeHR1cmVzX18nO1xuaW1wb3J0IHsgcGFyc2VUZXN0UmVwb3J0IH0gZnJvbSAnLi90ZXN0X3JlcG9ydCc7XG5pbXBvcnQgeyBhZGRNZXNzYWdlc1RvUmVwb3J0IH0gZnJvbSAnLi9hZGRfbWVzc2FnZXNfdG9fcmVwb3J0JztcblxuYmVmb3JlRWFjaCgoKSA9PiB7XG4gIGplc3QucmVzZXRBbGxNb2NrcygpO1xufSk7XG5cbmNvbnN0IGxvZyA9IG5ldyBUb29saW5nTG9nKCk7XG5cbml0KCdyZXdyaXRlcyBmdHIgcmVwb3J0cyB3aXRoIG1pbmltYWwgY2hhbmdlcycsIGFzeW5jICgpID0+IHtcbiAgY29uc3QgeG1sID0gYXdhaXQgYWRkTWVzc2FnZXNUb1JlcG9ydCh7XG4gICAgcmVwb3J0OiBhd2FpdCBwYXJzZVRlc3RSZXBvcnQoRlRSX1JFUE9SVCksXG4gICAgbWVzc2FnZXM6IFtcbiAgICAgIHtcbiAgICAgICAgbmFtZTogJ21hcHMgYXBwICBtYXBzIGxvYWRlZCBmcm9tIHNhbXBsZSBkYXRhIGVjb21tZXJjZSBcImJlZm9yZSBhbGxcIiBob29rJyxcbiAgICAgICAgY2xhc3NuYW1lOlxuICAgICAgICAgICdDaHJvbWUgWC1QYWNrIFVJIEZ1bmN0aW9uYWwgVGVzdHMueC1wYWNrL3Rlc3QvZnVuY3Rpb25hbC9hcHBzL21hcHMvc2FtcGxlX2RhdGHCt2pzJyxcbiAgICAgICAgbWVzc2FnZTogJ2ZvbyBiYXInLFxuICAgICAgfSxcbiAgICBdLFxuICAgIGxvZyxcbiAgICByZXBvcnRQYXRoOiBQYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLi9fX2ZpeHR1cmVzX18vZnRyX3JlcG9ydC54bWwnKSxcbiAgfSk7XG5cbiAgZXhwZWN0KGNyZWF0ZVBhdGNoKCdmdHIueG1sJywgRlRSX1JFUE9SVCwgeG1sLCB7IGNvbnRleHQ6IDAgfSkpLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgSW5kZXg6IGZ0ci54bWxcbiAgICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gICAgLS0tIGZ0ci54bWxcdFtvYmplY3QgT2JqZWN0XVxuICAgICsrKyBmdHIueG1sXG4gICAgQEAgLTEsNTMgKzEsNTYgQEBcbiAgICAg4oC5P3htbCB2ZXJzaW9uPVwiMS4wXCIgZW5jb2Rpbmc9XCJ1dGYtOFwiP+KAulxuICAgICDigLl0ZXN0c3VpdGVz4oC6XG4gICAgICAg4oC5dGVzdHN1aXRlIHRpbWVzdGFtcD1cIjIwMTktMDYtMDVUMjM6Mzc6MTBcIiB0aW1lPVwiOTAzLjY3MFwiIHRlc3RzPVwiMTI5XCIgZmFpbHVyZXM9XCI1XCIgc2tpcHBlZD1cIjcxXCLigLpcbiAgICAgICAgIOKAuXRlc3RjYXNlIG5hbWU9XCJtYXBzIGFwcCAgbWFwcyBsb2FkZWQgZnJvbSBzYW1wbGUgZGF0YSBlY29tbWVyY2UgJnF1b3Q7YmVmb3JlIGFsbCZxdW90OyBob29rXCIgY2xhc3NuYW1lPVwiQ2hyb21lIFgtUGFjayBVSSBGdW5jdGlvbmFsIFRlc3RzLngtcGFjay90ZXN0L2Z1bmN0aW9uYWwvYXBwcy9tYXBzL3NhbXBsZV9kYXRhwrdqc1wiIHRpbWU9XCIxNTQuMzc4XCLigLpcbiAgICAtICAgICAg4oC5c3lzdGVtLW91dOKAulxuICAgIC0gICAgICAgIOKAuSFbQ0RBVEFbWzAwOjAwOjAwXSAgICAgICDilIJcbiAgICArICAgICAg4oC5c3lzdGVtLW91dOKAukZhaWxlZCBUZXN0cyBSZXBvcnRlcjpcbiAgICArICAtIGZvbyBiYXJcbiAgICArXG4gICAgK1xuICAgICsgICAgICAgIFswMDowMDowMF0gICAgICAg4pSCXG4gICAgIFswMDowNzowNF0gICAgICAgICDilJQtOiBtYXBzIGFwcFxuICAgICAuLi5cbiAgICAgWzAwOjE1OjAyXSAgICAgICAgICAgICAgICAgICDilIJcbiAgICAtXV3igLpcbiAgICArXG4gICAgICAgICAgIOKAuS9zeXN0ZW0tb3V04oC6XG4gICAgICAgICAgIOKAuWZhaWx1cmXigLpcbiAgICAtICAgICAgICDigLkhW0NEQVRBW0Vycm9yOiByZXRyeS50cnkgdGltZW91dDogVGltZW91dEVycm9yOiBXYWl0aW5nIGZvciBlbGVtZW50IHRvIGJlIGxvY2F0ZWQgQnkoY3NzIHNlbGVjdG9yLCBbZGF0YS10ZXN0LXN1Ymp+PVwibGF5ZXJUb2NBY3Rpb25zUGFuZWxUb2dnbGVCdXR0b25Sb2FkX01hcF8tX0JyaWdodFwiXSlcbiAgICArICAgICAgICBFcnJvcjogcmV0cnkudHJ5IHRpbWVvdXQ6IFRpbWVvdXRFcnJvcjogV2FpdGluZyBmb3IgZWxlbWVudCB0byBiZSBsb2NhdGVkIEJ5KGNzcyBzZWxlY3RvciwgW2RhdGEtdGVzdC1zdWJqfj1cImxheWVyVG9jQWN0aW9uc1BhbmVsVG9nZ2xlQnV0dG9uUm9hZF9NYXBfLV9CcmlnaHRcIl0pXG4gICAgIFdhaXQgdGltZWQgb3V0IGFmdGVyIDEwMDU1bXNcbiAgICAgICAgIGF0IC92YXIvbGliL2plbmtpbnMvd29ya3NwYWNlL2VsYXN0aWMra2liYW5hK21hc3Rlci9KT0IveC1wYWNrLWNpR3JvdXA3L25vZGUvaW1tdXRhYmxlL2tpYmFuYS9ub2RlX21vZHVsZXMvc2VsZW5pdW0td2ViZHJpdmVyL2xpYi93ZWJkcml2ZXIuanM6ODM0OjE3XG4gICAgICAgICBhdCBwcm9jZXNzLl90aWNrQ2FsbGJhY2sgKGludGVybmFsL3Byb2Nlc3MvbmV4dF90aWNrLmpzOjY4OjcpXG4gICAgICAgICBhdCBsYXN0RXJyb3IgKC92YXIvbGliL2plbmtpbnMvd29ya3NwYWNlL2VsYXN0aWMra2liYW5hK21hc3Rlci9KT0IveC1wYWNrLWNpR3JvdXA3L25vZGUvaW1tdXRhYmxlL2tpYmFuYS90ZXN0L2NvbW1vbi9zZXJ2aWNlcy9yZXRyeS9yZXRyeV9mb3Jfc3VjY2Vzcy50czoyODo5KVxuICAgIC0gICAgYXQgb25GYWlsdXJlICgvdmFyL2xpYi9qZW5raW5zL3dvcmtzcGFjZS9lbGFzdGljK2tpYmFuYSttYXN0ZXIvSk9CL3gtcGFjay1jaUdyb3VwNy9ub2RlL2ltbXV0YWJsZS9raWJhbmEvdGVzdC9jb21tb24vc2VydmljZXMvcmV0cnkvcmV0cnlfZm9yX3N1Y2Nlc3MudHM6Njg6MTMpXV3igLpcbiAgICArICAgIGF0IG9uRmFpbHVyZSAoL3Zhci9saWIvamVua2lucy93b3Jrc3BhY2UvZWxhc3RpYytraWJhbmErbWFzdGVyL0pPQi94LXBhY2stY2lHcm91cDcvbm9kZS9pbW11dGFibGUva2liYW5hL3Rlc3QvY29tbW9uL3NlcnZpY2VzL3JldHJ5L3JldHJ5X2Zvcl9zdWNjZXNzLnRzOjY4OjEzKVxuICAgICAgICAgICDigLkvZmFpbHVyZeKAulxuICAgICAgICAg4oC5L3Rlc3RjYXNl4oC6XG4gICAgICAgICDigLl0ZXN0Y2FzZSBuYW1lPVwibWFwcyBhcHAgJnF1b3Q7YWZ0ZXIgYWxsJnF1b3Q7IGhvb2tcIiBjbGFzc25hbWU9XCJDaHJvbWUgWC1QYWNrIFVJIEZ1bmN0aW9uYWwgVGVzdHMueC1wYWNrL3Rlc3QvZnVuY3Rpb25hbC9hcHBzL21hcHNcIiB0aW1lPVwiMC4xNzlcIiBtZXRhZGF0YS1qc29uPVwieyZxdW90O21lc3NhZ2VzJnF1b3Q7OlsmcXVvdDtmb28mcXVvdDtdLCZxdW90O3NjcmVlbnNob3RzJnF1b3Q7Olt7JnF1b3Q7bmFtZSZxdW90OzomcXVvdDtmYWlsdXJlW2Rhc2hib2FyZCBhcHAgdXNpbmcgY3VycmVudCBkYXRhIGRhc2hib2FyZCBzbmFwc2hvdHMgY29tcGFyZSBUU1ZCIHNuYXBzaG90XSZxdW90OywmcXVvdDt1cmwmcXVvdDs6JnF1b3Q7aHR0cHM6Ly9zdG9yYWdlLmdvb2dsZWFwaXMuY29tL2tpYmFuYS1jaS1hcnRpZmFjdHMvam9icy9lbGFzdGljK2tpYmFuYSs3LngvMTYzMi9raWJhbmEtb3NzLXRlc3RzL3Rlc3QvZnVuY3Rpb25hbC9zY3JlZW5zaG90cy9mYWlsdXJlL2Rhc2hib2FyZCUyMGFwcCUyMHVzaW5nJTIwY3VycmVudCUyMGRhdGElMjBkYXNoYm9hcmQlMjBzbmFwc2hvdHMlMjBjb21wYXJlJTIwVFNWQiUyMHNuYXBzaG90LnBuZyZxdW90O31dfVwi4oC6XG4gICAgICAgICAgIOKAuXN5c3RlbS1vdXTigLpcbiAgICAtICAgICAgICDigLkhW0NEQVRBW1swMDowMDowMF0gICAgICAg4pSCXG4gICAgKyAgICAgICAgWzAwOjAwOjAwXSAgICAgICDilIJcbiAgICAgWzAwOjA3OjA0XSAgICAgICAgIOKUlC06IG1hcHMgYXBwXG4gICAgIC4uLlxuICAgIC1dXeKAulxuICAgICtcbiAgICAgICAgICAg4oC5L3N5c3RlbS1vdXTigLpcbiAgICAgICAgICAg4oC5ZmFpbHVyZeKAulxuICAgIC0gICAgICAgIOKAuSFbQ0RBVEFbeyBOb1N1Y2hTZXNzaW9uRXJyb3I6IFRoaXMgZHJpdmVyIGluc3RhbmNlIGRvZXMgbm90IGhhdmUgYSB2YWxpZCBzZXNzaW9uIElEIChkaWQgeW91IGNhbGwgV2ViRHJpdmVyLnF1aXQoKT8pIGFuZCBtYXkgbm8gbG9uZ2VyIGJlIHVzZWQuXG4gICAgKyAgICAgICAgeyBOb1N1Y2hTZXNzaW9uRXJyb3I6IFRoaXMgZHJpdmVyIGluc3RhbmNlIGRvZXMgbm90IGhhdmUgYSB2YWxpZCBzZXNzaW9uIElEIChkaWQgeW91IGNhbGwgV2ViRHJpdmVyLnF1aXQoKT8pIGFuZCBtYXkgbm8gbG9uZ2VyIGJlIHVzZWQuXG4gICAgICAgICBhdCBwcm9taXNlLmZpbmFsbHkgKC92YXIvbGliL2plbmtpbnMvd29ya3NwYWNlL2VsYXN0aWMra2liYW5hK21hc3Rlci9KT0IveC1wYWNrLWNpR3JvdXA3L25vZGUvaW1tdXRhYmxlL2tpYmFuYS9ub2RlX21vZHVsZXMvc2VsZW5pdW0td2ViZHJpdmVyL2xpYi93ZWJkcml2ZXIuanM6NzI2OjM4KVxuICAgICAgICAgYXQgT2JqZWN0LnRoZW5GaW5hbGx5IFthcyBmaW5hbGx5XSAoL3Zhci9saWIvamVua2lucy93b3Jrc3BhY2UvZWxhc3RpYytraWJhbmErbWFzdGVyL0pPQi94LXBhY2stY2lHcm91cDcvbm9kZS9pbW11dGFibGUva2liYW5hL25vZGVfbW9kdWxlcy9zZWxlbml1bS13ZWJkcml2ZXIvbGliL3Byb21pc2UuanM6MTI0OjEyKVxuICAgIC0gICAgYXQgcHJvY2Vzcy5fdGlja0NhbGxiYWNrIChpbnRlcm5hbC9wcm9jZXNzL25leHRfdGljay5qczo2ODo3KSBuYW1lOiAnTm9TdWNoU2Vzc2lvbkVycm9yJywgcmVtb3RlU3RhY2t0cmFjZTogJycgfV1d4oC6XG4gICAgKyAgICBhdCBwcm9jZXNzLl90aWNrQ2FsbGJhY2sgKGludGVybmFsL3Byb2Nlc3MvbmV4dF90aWNrLmpzOjY4OjcpIG5hbWU6ICdOb1N1Y2hTZXNzaW9uRXJyb3InLCByZW1vdGVTdGFja3RyYWNlOiAnJyB9XG4gICAgICAgICAgIOKAuS9mYWlsdXJl4oC6XG4gICAgICAgICDigLkvdGVzdGNhc2XigLpcbiAgICAgICAgIOKAuXRlc3RjYXNlIG5hbWU9XCJJbmZyYU9wcyBhcHAgZmVhdHVyZSBjb250cm9scyBpbmZyYXN0cnVjdHVyZSBzZWN1cml0eSBnbG9iYWwgaW5mcmFzdHJ1Y3R1cmUgYWxsIHByaXZpbGVnZXMgc2hvd3MgaW5mcmFzdHJ1Y3R1cmUgbmF2bGlua1wiIGNsYXNzbmFtZT1cIkNocm9tZSBYLVBhY2sgVUkgRnVuY3Rpb25hbCBUZXN0cy54LXBhY2svdGVzdC9mdW5jdGlvbmFsL2FwcHMvaW5mcmEvZmVhdHVyZV9jb250cm9scy9pbmZyYXN0cnVjdHVyZV9zZWN1cml0ecK3dHNcIuKAulxuICAgICAgICAgICDigLlzeXN0ZW0tb3V04oC6XG4gICAgLSAgICAgICAg4oC5IVtDREFUQVtbMDA6MDA6MDBdICAgICAgIOKUglxuICAgICsgICAgICAgIFswMDowMDowMF0gICAgICAg4pSCXG4gICAgIFswMDowNToxM10gICAgICAgICDilJQtOiBJbmZyYU9wcyBhcHBcbiAgICAgLi4uXG4gICAgLV1d4oC6XG4gICAgK1xuICAgICAgICAgICDigLkvc3lzdGVtLW91dOKAulxuICAgICAgICAgICDigLlza2lwcGVkL+KAulxuICAgICAgICAg4oC5L3Rlc3RjYXNl4oC6XG4gICAgICAgICDigLl0ZXN0Y2FzZSBuYW1lPVwibWFjaGluZSBsZWFybmluZyBhbm9tYWx5IGRldGVjdGlvbiBzYXZlZCBzZWFyY2ggIHdpdGggbHVjZW5lIHF1ZXJ5IGpvYiBjcmVhdGlvbiBvcGVucyB0aGUgYWR2YW5jZWQgc2VjdGlvblwiIGNsYXNzbmFtZT1cIkZpcmVmb3ggWFBhY2sgVUkgRnVuY3Rpb25hbCBUZXN0cy54LXBhY2svdGVzdC9mdW5jdGlvbmFsL2FwcHMvbWFjaGluZV9sZWFybmluZy9hbm9tYWx5X2RldGVjdGlvbi9zYXZlZF9zZWFyY2hfam9iwrd0c1wiIHRpbWU9XCI2LjA0MFwi4oC6XG4gICAgLSAgICAgIOKAuXN5c3RlbS1vdXTigLrigLkhW0NEQVRBW1swMDoyMTo1N10gICAgICAgICDilJQtOiBtYWNoaW5lIGxlYXJuaW5nLi4uXV3igLrigLkvc3lzdGVtLW91dOKAulxuICAgIC0gICAgICDigLlmYWlsdXJl4oC64oC5IVtDREFUQVt7IE5vU3VjaFNlc3Npb25FcnJvcjogVHJpZWQgdG8gcnVuIGNvbW1hbmQgd2l0aG91dCBlc3RhYmxpc2hpbmcgYSBjb25uZWN0aW9uXG4gICAgKyAgICAgIOKAuXN5c3RlbS1vdXTigLpbMDA6MjE6NTddICAgICAgICAg4pSULTogbWFjaGluZSBsZWFybmluZy4uLuKAuS9zeXN0ZW0tb3V04oC6XG4gICAgKyAgICAgIOKAuWZhaWx1cmXigLp7IE5vU3VjaFNlc3Npb25FcnJvcjogVHJpZWQgdG8gcnVuIGNvbW1hbmQgd2l0aG91dCBlc3RhYmxpc2hpbmcgYSBjb25uZWN0aW9uXG4gICAgICAgICBhdCBPYmplY3QudGhyb3dEZWNvZGVkRXJyb3IgKC9kZXYvc2htL3dvcmtzcGFjZS9raWJhbmEvbm9kZV9tb2R1bGVzL3NlbGVuaXVtLXdlYmRyaXZlci9saWIvZXJyb3IuanM6NTUwOjE1KVxuICAgICAgICAgYXQgcGFyc2VIdHRwUmVzcG9uc2UgKC9kZXYvc2htL3dvcmtzcGFjZS9raWJhbmEvbm9kZV9tb2R1bGVzL3NlbGVuaXVtLXdlYmRyaXZlci9saWIvaHR0cC5qczo1NjM6MTMpXG4gICAgICAgICBhdCBFeGVjdXRvci5leGVjdXRlICgvZGV2L3NobS93b3Jrc3BhY2Uva2liYW5hL25vZGVfbW9kdWxlcy9zZWxlbml1bS13ZWJkcml2ZXIvbGliL2h0dHAuanM6NDg5OjI2KVxuICAgIC0gICAgYXQgcHJvY2Vzcy5fdGlja0NhbGxiYWNrIChpbnRlcm5hbC9wcm9jZXNzL25leHRfdGljay5qczo2ODo3KSBuYW1lOiAnTm9TdWNoU2Vzc2lvbkVycm9yJywgcmVtb3RlU3RhY2t0cmFjZTogJycgfV1d4oC64oC5L2ZhaWx1cmXigLpcbiAgICArICAgIGF0IHByb2Nlc3MuX3RpY2tDYWxsYmFjayAoaW50ZXJuYWwvcHJvY2Vzcy9uZXh0X3RpY2suanM6Njg6NykgbmFtZTogJ05vU3VjaFNlc3Npb25FcnJvcicsIHJlbW90ZVN0YWNrdHJhY2U6ICcnIH3igLkvZmFpbHVyZeKAulxuICAgICAgICAg4oC5L3Rlc3RjYXNl4oC6XG4gICAgICAg4oC5L3Rlc3RzdWl0ZeKAulxuICAgIC3igLkvdGVzdHN1aXRlc+KAulxuICAgICvigLkvdGVzdHN1aXRlc+KAulxuICAgIFxcXFwgTm8gbmV3bGluZSBhdCBlbmQgb2YgZmlsZVxuXG4gIGApO1xufSk7XG5cbml0KCdyZXdyaXRlcyBqZXN0IHJlcG9ydHMgd2l0aCBtaW5pbWFsIGNoYW5nZXMnLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IHhtbCA9IGF3YWl0IGFkZE1lc3NhZ2VzVG9SZXBvcnQoe1xuICAgIHJlcG9ydDogYXdhaXQgcGFyc2VUZXN0UmVwb3J0KEpFU1RfUkVQT1JUKSxcbiAgICBtZXNzYWdlczogW1xuICAgICAge1xuICAgICAgICBjbGFzc25hbWU6ICdYLVBhY2sgSmVzdCBUZXN0cy54LXBhY2svbGVnYWN5L3BsdWdpbnMvY29kZS9zZXJ2ZXIvbHNwJyxcbiAgICAgICAgbmFtZTogJ2xhdW5jaGVyIGNhbiByZWNvbm5lY3QgaWYgcHJvY2VzcyBkaWVkJyxcbiAgICAgICAgbWVzc2FnZTogJ2ZvbyBiYXInLFxuICAgICAgfSxcbiAgICBdLFxuICAgIGxvZyxcbiAgICByZXBvcnRQYXRoOiBQYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLi9fX2ZpeHR1cmVzX18vamVzdF9yZXBvcnQueG1sJyksXG4gIH0pO1xuXG4gIGV4cGVjdChjcmVhdGVQYXRjaCgnamVzdC54bWwnLCBKRVNUX1JFUE9SVCwgeG1sLCB7IGNvbnRleHQ6IDAgfSkpLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgSW5kZXg6IGplc3QueG1sXG4gICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAgIC0tLSBqZXN0LnhtbFx0W29iamVjdCBPYmplY3RdXG4gICAgKysrIGplc3QueG1sXG4gICAgQEAgLTMsMTMgKzMsMTcgQEBcbiAgICAgICDigLl0ZXN0c3VpdGUgbmFtZT1cIngtcGFjay9sZWdhY3kvcGx1Z2lucy9jb2RlL3NlcnZlci9sc3AvYWJzdHJhY3RfbGF1bmNoZXIudGVzdC50c1wiIHRpbWVzdGFtcD1cIjIwMTktMDYtMDdUMDM6NDI6MjFcIiB0aW1lPVwiMTQuNTA0XCIgdGVzdHM9XCI1XCIgZmFpbHVyZXM9XCIxXCIgc2tpcHBlZD1cIjBcIiBmaWxlPVwiL3Zhci9saWIvamVua2lucy93b3Jrc3BhY2UvZWxhc3RpYytraWJhbmErbWFzdGVyL0pPQi94LXBhY2staW50YWtlL25vZGUvaW1tdXRhYmxlL2tpYmFuYS94LXBhY2svbGVnYWN5L3BsdWdpbnMvY29kZS9zZXJ2ZXIvbHNwL2Fic3RyYWN0X2xhdW5jaGVyLnRlc3QudHNcIuKAulxuICAgICAgICAg4oC5dGVzdGNhc2UgY2xhc3NuYW1lPVwiWC1QYWNrIEplc3QgVGVzdHMueC1wYWNrL2xlZ2FjeS9wbHVnaW5zL2NvZGUvc2VydmVyL2xzcFwiIG5hbWU9XCJsYXVuY2hlciBjYW4gc3RhcnQgYW5kIGVuZCBhIHByb2Nlc3NcIiB0aW1lPVwiMS4zMTZcIi/igLpcbiAgICAgICAgIOKAuXRlc3RjYXNlIGNsYXNzbmFtZT1cIlgtUGFjayBKZXN0IFRlc3RzLngtcGFjay9sZWdhY3kvcGx1Z2lucy9jb2RlL3NlcnZlci9sc3BcIiBuYW1lPVwibGF1bmNoZXIgY2FuIGZvcmNlIGtpbGwgdGhlIHByb2Nlc3MgaWYgbGFuZ1NlcnZlciBjYW4gbm90IGV4aXRcIiB0aW1lPVwiMy4xODJcIi/igLpcbiAgICAgICAgIOKAuXRlc3RjYXNlIGNsYXNzbmFtZT1cIlgtUGFjayBKZXN0IFRlc3RzLngtcGFjay9sZWdhY3kvcGx1Z2lucy9jb2RlL3NlcnZlci9sc3BcIiBuYW1lPVwibGF1bmNoZXIgY2FuIHJlY29ubmVjdCBpZiBwcm9jZXNzIGRpZWRcIiB0aW1lPVwiNy4wNjBcIuKAulxuICAgIC0gICAgICDigLlmYWlsdXJl4oC6XG4gICAgLSAgICAgICAg4oC5IVtDREFUQVtUeXBlRXJyb3I6IENhbm5vdCByZWFkIHByb3BlcnR5ICcwJyBvZiB1bmRlZmluZWRcbiAgICAtICAgIGF0IE9iamVjdC7igLlhbm9ueW1vdXPigLoudGVzdCAoL3Zhci9saWIvamVua2lucy93b3Jrc3BhY2UvZWxhc3RpYytraWJhbmErbWFzdGVyL0pPQi94LXBhY2staW50YWtlL25vZGUvaW1tdXRhYmxlL2tpYmFuYS94LXBhY2svbGVnYWN5L3BsdWdpbnMvY29kZS9zZXJ2ZXIvbHNwL2Fic3RyYWN0X2xhdW5jaGVyLnRlc3QudHM6MTY2OjEwKV1d4oC6XG4gICAgLSAgICAgIOKAuS9mYWlsdXJl4oC6XG4gICAgKyAgICAgIOKAuWZhaWx1cmXigLrigLkhW0NEQVRBW1xuICAgICsgICAgICAgIFR5cGVFcnJvcjogQ2Fubm90IHJlYWQgcHJvcGVydHkgJzAnIG9mIHVuZGVmaW5lZFxuICAgICsgICAgYXQgT2JqZWN0LuKAuWFub255bW91c+KAui50ZXN0ICgvdmFyL2xpYi9qZW5raW5zL3dvcmtzcGFjZS9lbGFzdGljK2tpYmFuYSttYXN0ZXIvSk9CL3gtcGFjay1pbnRha2Uvbm9kZS9pbW11dGFibGUva2liYW5hL3gtcGFjay9sZWdhY3kvcGx1Z2lucy9jb2RlL3NlcnZlci9sc3AvYWJzdHJhY3RfbGF1bmNoZXIudGVzdC50czoxNjY6MTApXG4gICAgKyAgICAgIF1d4oC64oC5L2ZhaWx1cmXigLpcbiAgICArICAgICAg4oC5c3lzdGVtLW91dOKAukZhaWxlZCBUZXN0cyBSZXBvcnRlcjpcbiAgICArICAtIGZvbyBiYXJcbiAgICArXG4gICAgK+KAuS9zeXN0ZW0tb3V04oC6XG4gICAgICAgICDigLkvdGVzdGNhc2XigLpcbiAgICAgICAgIOKAuXRlc3RjYXNlIGNsYXNzbmFtZT1cIlgtUGFjayBKZXN0IFRlc3RzLngtcGFjay9sZWdhY3kvcGx1Z2lucy9jb2RlL3NlcnZlci9sc3BcIiBuYW1lPVwicGFzc2l2ZSBsYXVuY2hlciBjYW4gc3RhcnQgYW5kIGVuZCBhIHByb2Nlc3NcIiB0aW1lPVwiMC40MzVcIi/igLpcbiAgICAgICAgIOKAuXRlc3RjYXNlIGNsYXNzbmFtZT1cIlgtUGFjayBKZXN0IFRlc3RzLngtcGFjay9sZWdhY3kvcGx1Z2lucy9jb2RlL3NlcnZlci9sc3BcIiBuYW1lPVwicGFzc2l2ZSBsYXVuY2hlciBzaG91bGQgcmVzdGFydCBhIHByb2Nlc3MgaWYgYSBwcm9jZXNzIGRpZWQgYmVmb3JlIGNvbm5lY3RlZFwiIHRpbWU9XCIxLjUwMlwiL+KAulxuICAgICAgIOKAuS90ZXN0c3VpdGXigLpcbiAgICAt4oC5L3Rlc3RzdWl0ZXPigLpcbiAgICAr4oC5L3Rlc3RzdWl0ZXPigLpcbiAgICBcXFxcIE5vIG5ld2xpbmUgYXQgZW5kIG9mIGZpbGVcblxuICBgKTtcbn0pO1xuXG5pdCgncmV3cml0ZXMgbW9jaGEgcmVwb3J0cyB3aXRoIG1pbmltYWwgY2hhbmdlcycsIGFzeW5jICgpID0+IHtcbiAgY29uc3QgeG1sID0gYXdhaXQgYWRkTWVzc2FnZXNUb1JlcG9ydCh7XG4gICAgcmVwb3J0OiBhd2FpdCBwYXJzZVRlc3RSZXBvcnQoTU9DSEFfUkVQT1JUKSxcbiAgICBtZXNzYWdlczogW1xuICAgICAge1xuICAgICAgICBuYW1lOiAnY29kZSBpbiBtdWx0aXBsZSBub2RlcyBcImJlZm9yZSBhbGxcIiBob29rJyxcbiAgICAgICAgY2xhc3NuYW1lOiAnWC1QYWNrIE1vY2hhIFRlc3RzLngtcGFjay9sZWdhY3kvcGx1Z2lucy9jb2RlL3NlcnZlci9fX3Rlc3RzX18vbXVsdGlfbm9kZcK3dHMnLFxuICAgICAgICBtZXNzYWdlOiAnZm9vIGJhcicsXG4gICAgICB9LFxuICAgIF0sXG4gICAgbG9nLFxuICAgIHJlcG9ydFBhdGg6IFBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICcuL19fZml4dHVyZXNfXy9tb2NoYV9yZXBvcnQueG1sJyksXG4gIH0pO1xuXG4gIGV4cGVjdChjcmVhdGVQYXRjaCgnbW9jaGEueG1sJywgTU9DSEFfUkVQT1JULCB4bWwsIHsgY29udGV4dDogMCB9KSkudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICBJbmRleDogbW9jaGEueG1sXG4gICAgPT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PVxuICAgIC0tLSBtb2NoYS54bWxcdFtvYmplY3QgT2JqZWN0XVxuICAgICsrKyBtb2NoYS54bWxcbiAgICBAQCAtMSwxMyArMSwxNiBAQFxuICAgICDigLk/eG1sIHZlcnNpb249XCIxLjBcIiBlbmNvZGluZz1cInV0Zi04XCI/4oC6XG4gICAgIOKAuXRlc3RzdWl0ZXPigLpcbiAgICAgICDigLl0ZXN0c3VpdGUgdGltZXN0YW1wPVwiMjAxOS0wNi0xM1QyMzoyOTozNlwiIHRpbWU9XCIzMC43MzlcIiB0ZXN0cz1cIjE0NDRcIiBmYWlsdXJlcz1cIjJcIiBza2lwcGVkPVwiM1wi4oC6XG4gICAgICAgICDigLl0ZXN0Y2FzZSBuYW1lPVwiY29kZSBpbiBtdWx0aXBsZSBub2RlcyAmcXVvdDtiZWZvcmUgYWxsJnF1b3Q7IGhvb2tcIiBjbGFzc25hbWU9XCJYLVBhY2sgTW9jaGEgVGVzdHMueC1wYWNrL2xlZ2FjeS9wbHVnaW5zL2NvZGUvc2VydmVyL19fdGVzdHNfXy9tdWx0aV9ub2Rlwrd0c1wiIHRpbWU9XCIwLjEyMVwi4oC6XG4gICAgLSAgICAgIOKAuXN5c3RlbS1vdXTigLpcbiAgICAtICAgICAgICDigLkhW0NEQVRBW11d4oC6XG4gICAgKyAgICAgIOKAuXN5c3RlbS1vdXTigLpGYWlsZWQgVGVzdHMgUmVwb3J0ZXI6XG4gICAgKyAgLSBmb28gYmFyXG4gICAgK1xuICAgICtcbiAgICArXG4gICAgICAgICAgIOKAuS9zeXN0ZW0tb3V04oC6XG4gICAgLSAgICAgIOKAuWZhaWx1cmXigLpcbiAgICAtICAgICAgICDigLkhW0NEQVRBW0Vycm9yOiBVbmFibGUgdG8gcmVhZCBhcnRpZmFjdCBpbmZvIGZyb20gaHR0cHM6Ly9hcnRpZmFjdHMtYXBpLm9wZW5zZWFyY2gub3JnL3YxL3ZlcnNpb25zLzguMC4wLVNOQVBTSE9UL2J1aWxkcy9sYXRlc3QvcHJvamVjdHMvZWxhc3RpY3NlYXJjaDogU2VydmljZSBUZW1wb3JhcmlseSBVbmF2YWlsYWJsZVxuICAgICsgICAgICDigLlmYWlsdXJl4oC64oC5IVtDREFUQVtcbiAgICArICAgICAgICBFcnJvcjogVW5hYmxlIHRvIHJlYWQgYXJ0aWZhY3QgaW5mbyBmcm9tIGh0dHBzOi8vYXJ0aWZhY3RzLWFwaS5vcGVuc2VhcmNoLm9yZy92MS92ZXJzaW9ucy84LjAuMC1TTkFQU0hPVC9idWlsZHMvbGF0ZXN0L3Byb2plY3RzL2VsYXN0aWNzZWFyY2g6IFNlcnZpY2UgVGVtcG9yYXJpbHkgVW5hdmFpbGFibGVcbiAgICAgICDigLlodG1s4oC6XG4gICAgIOKAuWhlYWTigLrigLl0aXRsZeKAujUwMyBTZXJ2aWNlIFRlbXBvcmFyaWx5IFVuYXZhaWxhYmxl4oC5L3RpdGxl4oC64oC5L2hlYWTigLpcbiAgICAg4oC5Ym9keSBiZ2NvbG9yPVwid2hpdGVcIuKAulxuICAgICDigLljZW50ZXLigLrigLloMeKAujUwMyBTZXJ2aWNlIFRlbXBvcmFyaWx5IFVuYXZhaWxhYmxl4oC5L2gx4oC64oC5L2NlbnRlcuKAulxuICAgIEBAIC0xNSwyNCArMTgsMjQgQEBcbiAgICAg4oC5L2JvZHnigLpcbiAgICAg4oC5L2h0bWzigLpcblxuICAgICAgICAgYXQgRnVuY3Rpb24uZ2V0U25hcHNob3QgKC92YXIvbGliL2plbmtpbnMvd29ya3NwYWNlL2VsYXN0aWMra2liYW5hK21hc3Rlci9KT0IveC1wYWNrLWludGFrZS9ub2RlL2ltbXV0YWJsZS9raWJhbmEvcGFja2FnZXMvb3NkLW9wZW5zZWFyY2gvc3JjL2FydGlmYWN0LmpzOjk1OjEzKVxuICAgIC0gICAgYXQgcHJvY2Vzcy5fdGlja0NhbGxiYWNrIChpbnRlcm5hbC9wcm9jZXNzL25leHRfdGljay5qczo2ODo3KV1d4oC6XG4gICAgLSAgICAgIOKAuS9mYWlsdXJl4oC6XG4gICAgKyAgICBhdCBwcm9jZXNzLl90aWNrQ2FsbGJhY2sgKGludGVybmFsL3Byb2Nlc3MvbmV4dF90aWNrLmpzOjY4OjcpXG4gICAgKyAgICAgIF1d4oC64oC5L2ZhaWx1cmXigLpcbiAgICAgICAgIOKAuS90ZXN0Y2FzZeKAulxuICAgICAgICAg4oC5dGVzdGNhc2UgbmFtZT1cImNvZGUgaW4gbXVsdGlwbGUgbm9kZXMgJnF1b3Q7YWZ0ZXIgYWxsJnF1b3Q7IGhvb2tcIiBjbGFzc25hbWU9XCJYLVBhY2sgTW9jaGEgVGVzdHMueC1wYWNrL2xlZ2FjeS9wbHVnaW5zL2NvZGUvc2VydmVyL19fdGVzdHNfXy9tdWx0aV9ub2Rlwrd0c1wiIHRpbWU9XCIwLjAwM1wi4oC6XG4gICAgICAgICAgIOKAuXN5c3RlbS1vdXTigLpcbiAgICAtICAgICAgICDigLkhW0NEQVRBW11d4oC6XG4gICAgK1xuICAgICAgICAgICDigLkvc3lzdGVtLW91dOKAulxuICAgICAgICAgICDigLlmYWlsdXJl4oC6XG4gICAgLSAgICAgICAg4oC5IVtDREFUQVtUeXBlRXJyb3I6IENhbm5vdCByZWFkIHByb3BlcnR5ICdzaHV0ZG93bicgb2YgdW5kZWZpbmVkXG4gICAgKyAgICAgICAgVHlwZUVycm9yOiBDYW5ub3QgcmVhZCBwcm9wZXJ0eSAnc2h1dGRvd24nIG9mIHVuZGVmaW5lZFxuICAgICAgICAgYXQgQ29udGV4dC5zaHV0ZG93biAocGx1Z2lucy9jb2RlL3NlcnZlci9fX3Rlc3RzX18vbXVsdGlfbm9kZS50czoxMjU6MjMpXG4gICAgLSAgICBhdCBwcm9jZXNzLnRvcExldmVsRG9tYWluQ2FsbGJhY2sgKGRvbWFpbi5qczoxMjA6MjMpXV3igLpcbiAgICArICAgIGF0IHByb2Nlc3MudG9wTGV2ZWxEb21haW5DYWxsYmFjayAoZG9tYWluLmpzOjEyMDoyMylcbiAgICAgICAgICAg4oC5L2ZhaWx1cmXigLpcbiAgICAgICAgIOKAuS90ZXN0Y2FzZeKAulxuICAgICAgICAg4oC5dGVzdGNhc2UgbmFtZT1cInJlcG9zaXRvcnkgc2VydmljZSB0ZXN0IGNhbiBub3QgY2xvbmUgYSByZXBvIGJ5IHNzaCB3aXRob3V0IGEga2V5XCIgY2xhc3NuYW1lPVwiWC1QYWNrIE1vY2hhIFRlc3RzLngtcGFjay9sZWdhY3kvcGx1Z2lucy9jb2RlL3NlcnZlci9fX3Rlc3RzX18vcmVwb3NpdG9yeV9zZXJ2aWNlwrd0c1wiIHRpbWU9XCIwLjAwNVwi4oC6XG4gICAgICAgICAgIOKAuXN5c3RlbS1vdXTigLpcbiAgICAtICAgICAgICDigLkhW0NEQVRBW11d4oC6XG4gICAgK1xuICAgICAgICAgICDigLkvc3lzdGVtLW91dOKAulxuICAgICAgICAg4oC5L3Rlc3RjYXNl4oC6XG4gICAgICAg4oC5L3Rlc3RzdWl0ZeKAulxuICAgIC3igLkvdGVzdHN1aXRlc+KAulxuICAgICvigLkvdGVzdHN1aXRlc+KAulxuICAgIFxcXFwgTm8gbmV3bGluZSBhdCBlbmQgb2YgZmlsZVxuXG4gIGApO1xufSk7XG5cbml0KCdyZXdyaXRlcyBjeXByZXNzIHJlcG9ydHMgd2l0aCBtaW5pbWFsIGNoYW5nZXMnLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IHhtbCA9IGF3YWl0IGFkZE1lc3NhZ2VzVG9SZXBvcnQoe1xuICAgIG1lc3NhZ2VzOiBbXG4gICAgICB7XG4gICAgICAgIGNsYXNzbmFtZTogJ1wiYWZ0ZXIgZWFjaFwiIGhvb2sgZm9yIFwidG9nZ2xlcyBvcGVuIHRoZSB0aW1lbGluZVwiJyxcbiAgICAgICAgbmFtZTogJ3RpbWVsaW5lIGZseW91dCBidXR0b24gXCJhZnRlciBlYWNoXCIgaG9vayBmb3IgXCJ0b2dnbGVzIG9wZW4gdGhlIHRpbWVsaW5lXCInLFxuICAgICAgICBtZXNzYWdlOiAnU29tZSBleHRyYSBjb250ZW50XFxuJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgICByZXBvcnQ6IGF3YWl0IHBhcnNlVGVzdFJlcG9ydChDWVBSRVNTX1JFUE9SVCksXG4gICAgbG9nLFxuICAgIHJlcG9ydFBhdGg6IFBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICcuL19fZml4dHVyZXNfXy9jeXByZXNzX3JlcG9ydC54bWwnKSxcbiAgfSk7XG5cbiAgZXhwZWN0KGNyZWF0ZVBhdGNoKCdjeXByZXNzLnhtbCcsIENZUFJFU1NfUkVQT1JULCB4bWwsIHsgY29udGV4dDogMCB9KSkudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICBJbmRleDogY3lwcmVzcy54bWxcbiAgICA9PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09PT09XG4gICAgLS0tIGN5cHJlc3MueG1sXHRbb2JqZWN0IE9iamVjdF1cbiAgICArKysgY3lwcmVzcy54bWxcbiAgICBAQCAtMSwyNSArMSwxNiBAQFxuICAgIC3igLk/eG1sIHZlcnNpb249XCIxLjBcIiBlbmNvZGluZz1cIlVURi04XCI/4oC6XG4gICAgK+KAuT94bWwgdmVyc2lvbj1cIjEuMFwiIGVuY29kaW5nPVwidXRmLThcIj/igLpcbiAgICAg4oC5dGVzdHN1aXRlcyBuYW1lPVwiTW9jaGEgVGVzdHNcIiB0aW1lPVwiMTYuMTk4XCIgdGVzdHM9XCIyXCIgZmFpbHVyZXM9XCIxXCLigLpcbiAgICAtICDigLl0ZXN0c3VpdGUgbmFtZT1cIlJvb3QgU3VpdGVcIiB0aW1lc3RhbXA9XCIyMDIwLTA3LTIyVDE1OjA2OjI2XCIgdGVzdHM9XCIwXCIgZmlsZT1cImN5cHJlc3MvaW50ZWdyYXRpb24vdGltZWxpbmVfZmx5b3V0X2J1dHRvbi5zcGVjLnRzXCIgZmFpbHVyZXM9XCIwXCIgdGltZT1cIjBcIuKAulxuICAgIC0gIOKAuS90ZXN0c3VpdGXigLpcbiAgICArICDigLl0ZXN0c3VpdGUgbmFtZT1cIlJvb3QgU3VpdGVcIiB0aW1lc3RhbXA9XCIyMDIwLTA3LTIyVDE1OjA2OjI2XCIgdGVzdHM9XCIwXCIgZmlsZT1cImN5cHJlc3MvaW50ZWdyYXRpb24vdGltZWxpbmVfZmx5b3V0X2J1dHRvbi5zcGVjLnRzXCIgZmFpbHVyZXM9XCIwXCIgdGltZT1cIjBcIi/igLpcbiAgICAgICDigLl0ZXN0c3VpdGUgbmFtZT1cInRpbWVsaW5lIGZseW91dCBidXR0b25cIiB0aW1lc3RhbXA9XCIyMDIwLTA3LTIyVDE1OjA2OjI2XCIgdGVzdHM9XCIyXCIgZmFpbHVyZXM9XCIxXCIgdGltZT1cIjE2LjE5OFwi4oC6XG4gICAgLSAgICDigLl0ZXN0Y2FzZSBuYW1lPVwidGltZWxpbmUgZmx5b3V0IGJ1dHRvbiB0b2dnbGVzIG9wZW4gdGhlIHRpbWVsaW5lXCIgdGltZT1cIjguMDk5XCIgY2xhc3NuYW1lPVwidG9nZ2xlcyBvcGVuIHRoZSB0aW1lbGluZVwi4oC6XG4gICAgLSAgICDigLkvdGVzdGNhc2XigLpcbiAgICArICAgIOKAuXRlc3RjYXNlIG5hbWU9XCJ0aW1lbGluZSBmbHlvdXQgYnV0dG9uIHRvZ2dsZXMgb3BlbiB0aGUgdGltZWxpbmVcIiB0aW1lPVwiOC4wOTlcIiBjbGFzc25hbWU9XCJ0b2dnbGVzIG9wZW4gdGhlIHRpbWVsaW5lXCIv4oC6XG4gICAgICAgICDigLl0ZXN0Y2FzZSBuYW1lPVwidGltZWxpbmUgZmx5b3V0IGJ1dHRvbiAmcXVvdDthZnRlciBlYWNoJnF1b3Q7IGhvb2sgZm9yICZxdW90O3RvZ2dsZXMgb3BlbiB0aGUgdGltZWxpbmUmcXVvdDtcIiB0aW1lPVwiOC4wOTlcIiBjbGFzc25hbWU9XCImcXVvdDthZnRlciBlYWNoJnF1b3Q7IGhvb2sgZm9yICZxdW90O3RvZ2dsZXMgb3BlbiB0aGUgdGltZWxpbmUmcXVvdDtcIuKAulxuICAgIC0gICAgICDigLlmYWlsdXJlIG1lc3NhZ2U9XCJUaW1lZCBvdXQgcmV0cnlpbmc6IFxcYGN5LmNsaWNrKClcXGAgY291bGQgbm90IGJlIGlzc3VlZCBiZWNhdXNlIHRoaXMgZWxlbWVudCBpcyBjdXJyZW50bHkgYW5pbWF0aW5nOlxuICAgICsgICAgICDigLlmYWlsdXJlIG1lc3NhZ2U9XCJUaW1lZCBvdXQgcmV0cnlpbmc6IFxcYGN5LmNsaWNrKClcXGAgY291bGQgbm90IGJlIGlzc3VlZCBiZWNhdXNlIHRoaXMgZWxlbWVudCBpcyBjdXJyZW50bHkgYW5pbWF0aW5nOiYjeEE7JiN4QTtcXGAmbHQ7YnV0dG9uIGNsYXNzPSZxdW90O2V1aUJ1dHRvbkVtcHR5IGV1aUJ1dHRvbkVtcHR5LS10ZXh0JnF1b3Q7IHR5cGU9JnF1b3Q7YnV0dG9uJnF1b3Q7IGRhdGEtdGVzdC1zdWJqPSZxdW90O3RpbWVsaW5lLW5ldyZxdW90O+KAui4uLiZsdDsvYnV0dG9u4oC6XFxgJiN4QTsmI3hBO1lvdSBjYW4gZml4IHRoaXMgcHJvYmxlbSBieTomI3hBOyAgLSBQYXNzaW5nIFxcYHtmb3JjZTogdHJ1ZX1cXGAgd2hpY2ggZGlzYWJsZXMgYWxsIGVycm9yIGNoZWNraW5nJiN4QTsgIC0gUGFzc2luZyBcXGB7d2FpdEZvckFuaW1hdGlvbnM6IGZhbHNlfVxcYCB3aGljaCBkaXNhYmxlcyB3YWl0aW5nIG9uIGFuaW1hdGlvbnMmI3hBOyAgLSBQYXNzaW5nIFxcYHthbmltYXRpb25EaXN0YW5jZVRocmVzaG9sZDogMjB9XFxgIHdoaWNoIGRlY3JlYXNlcyB0aGUgc2Vuc2l0aXZpdHkmI3hBOyYjeEE7aHR0cHM6Ly9vbi5jeXByZXNzLmlvL2VsZW1lbnQtaXMtYW5pbWF0aW5nJiN4QTsmI3hBO0JlY2F1c2UgdGhpcyBlcnJvciBvY2N1cnJlZCBkdXJpbmcgYSBcXGBhZnRlciBlYWNoXFxgIGhvb2sgd2UgYXJlIHNraXBwaW5nIHRoZSByZW1haW5pbmcgdGVzdHMgaW4gdGhlIGN1cnJlbnQgc3VpdGU6IFxcYHRpbWVsaW5lIGZseW91dCBidXR0b25cXGBcIiB0eXBlPVwiQ3lwcmVzc0Vycm9yXCLigLrigLkhW0NEQVRBW0ZhaWxlZCBUZXN0cyBSZXBvcnRlcjpcbiAgICArICAtIFNvbWUgZXh0cmEgY29udGVudFxuXG4gICAgLVxcYCZsdDtidXR0b24gY2xhc3M9JnF1b3Q7ZXVpQnV0dG9uRW1wdHkgZXVpQnV0dG9uRW1wdHktLXRleHQmcXVvdDsgdHlwZT0mcXVvdDtidXR0b24mcXVvdDsgZGF0YS10ZXN0LXN1Ymo9JnF1b3Q7dGltZWxpbmUtbmV3JnF1b3Q7Jmd0Oy4uLiZsdDsvYnV0dG9uJmd0O1xcYFxuXG4gICAgLVlvdSBjYW4gZml4IHRoaXMgcHJvYmxlbSBieTpcbiAgICAtICAtIFBhc3NpbmcgXFxge2ZvcmNlOiB0cnVlfVxcYCB3aGljaCBkaXNhYmxlcyBhbGwgZXJyb3IgY2hlY2tpbmdcbiAgICAtICAtIFBhc3NpbmcgXFxge3dhaXRGb3JBbmltYXRpb25zOiBmYWxzZX1cXGAgd2hpY2ggZGlzYWJsZXMgd2FpdGluZyBvbiBhbmltYXRpb25zXG4gICAgLSAgLSBQYXNzaW5nIFxcYHthbmltYXRpb25EaXN0YW5jZVRocmVzaG9sZDogMjB9XFxgIHdoaWNoIGRlY3JlYXNlcyB0aGUgc2Vuc2l0aXZpdHlcbiAgICArQ3lwcmVzc0Vycm9yOiBUaW1lZCBvdXQgcmV0cnlpbmc6IFxcYGN5LmNsaWNrKClcXGAgY291bGQgbm90IGJlIGlzc3VlZCBiZWNhdXNlIHRoaXMgZWxlbWVudCBpcyBjdXJyZW50bHkgYW5pbWF0aW5nOlxuXG4gICAgLWh0dHBzOi8vb24uY3lwcmVzcy5pby9lbGVtZW50LWlzLWFuaW1hdGluZ1xuICAgIC1cbiAgICAtQmVjYXVzZSB0aGlzIGVycm9yIG9jY3VycmVkIGR1cmluZyBhIFxcYGFmdGVyIGVhY2hcXGAgaG9vayB3ZSBhcmUgc2tpcHBpbmcgdGhlIHJlbWFpbmluZyB0ZXN0cyBpbiB0aGUgY3VycmVudCBzdWl0ZTogXFxgdGltZWxpbmUgZmx5b3V0IGJ1dHRvblxcYFwiIHR5cGU9XCJDeXByZXNzRXJyb3JcIuKAuuKAuSFbQ0RBVEFbQ3lwcmVzc0Vycm9yOiBUaW1lZCBvdXQgcmV0cnlpbmc6IFxcYGN5LmNsaWNrKClcXGAgY291bGQgbm90IGJlIGlzc3VlZCBiZWNhdXNlIHRoaXMgZWxlbWVudCBpcyBjdXJyZW50bHkgYW5pbWF0aW5nOlxuICAgIC1cbiAgICAgXFxg4oC5YnV0dG9uIGNsYXNzPVwiZXVpQnV0dG9uRW1wdHkgZXVpQnV0dG9uRW1wdHktLXRleHRcIiB0eXBlPVwiYnV0dG9uXCIgZGF0YS10ZXN0LXN1Ymo9XCJ0aW1lbGluZS1uZXdcIuKAui4uLuKAuS9idXR0b27igLpcXGBcblxuICAgICBZb3UgY2FuIGZpeCB0aGlzIHByb2JsZW0gYnk6XG4gICAgICAgLSBQYXNzaW5nIFxcYHtmb3JjZTogdHJ1ZX1cXGAgd2hpY2ggZGlzYWJsZXMgYWxsIGVycm9yIGNoZWNraW5nXG4gICAgQEAgLTQ2LDUgKzM3LDUgQEBcbiAgICAgICAgIGF0IFByb21pc2UuX3NldHRsZVByb21pc2UgKGh0dHBzOi8vZXhhbXBsZS5jb20vX19jeXByZXNzL3J1bm5lci9jeXByZXNzX3J1bm5lci5qczo3MDU3OjE4KVxuICAgICAgICAgYXQgUHJvbWlzZS5fc2V0dGxlUHJvbWlzZTAgKGh0dHBzOi8vZXhhbXBsZS5jb20vX19jeXByZXNzL3J1bm5lci9jeXByZXNzX3J1bm5lci5qczo3MTAyOjEwKV1d4oC64oC5L2ZhaWx1cmXigLpcbiAgICAgICAgIOKAuS90ZXN0Y2FzZeKAulxuICAgICAgIOKAuS90ZXN0c3VpdGXigLpcbiAgICAt4oC5L3Rlc3RzdWl0ZXPigLpcbiAgICAr4oC5L3Rlc3RzdWl0ZXPigLpcbiAgICBcXFxcIE5vIG5ld2xpbmUgYXQgZW5kIG9mIGZpbGVcblxuICBgKTtcbn0pO1xuIl0sIm1hcHBpbmdzIjoiOztBQThCQSxJQUFBQSxLQUFBLEdBQUFDLHNCQUFBLENBQUFDLE9BQUE7QUFFQSxJQUFBQyxTQUFBLEdBQUFELE9BQUE7QUFFQSxJQUFBRSxLQUFBLEdBQUFGLE9BQUE7QUFrQkEsSUFBQUcsV0FBQSxHQUFBSCxPQUFBO0FBQ0EsSUFBQUksWUFBQSxHQUFBSixPQUFBO0FBQ0EsSUFBQUssdUJBQUEsR0FBQUwsT0FBQTtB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O0VBQ3ZFLENBQUMsQ0FBQztFQUVGaEMsTUFBTSxDQUFDLElBQUFpQyxpQkFBVyxFQUFDLFdBQVcsRUFBRUksd0JBQVksRUFBRWpCLEdBQUcsRUFBRTtJQUFFYyxPQUFPLEVBQUU7RUFBRSxDQUFDLENBQUMsQ0FBQyxDQUFDQyxxQkFBcUIsQ0FBRTtBQUM3RjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRyxDQUFDO0FBQ0osQ0FBQyxDQUFDO0FBRUZoQixFQUFFLENBQUMsK0NBQStDLEVBQUUsWUFBWTtFQUM5RCxNQUFNQyxHQUFHLEdBQUcsTUFBTSxJQUFBQywyQ0FBbUIsRUFBQztJQUNwQ0ksUUFBUSxFQUFFLENBQ1I7TUFDRUUsU0FBUyxFQUFFLG1EQUFtRDtNQUM5REQsSUFBSSxFQUFFLDBFQUEwRTtNQUNoRkUsT0FBTyxFQUFFO0lBQ1gsQ0FBQyxDQUNGO0lBQ0ROLE1BQU0sRUFBRSxNQUFNLElBQUFDLDRCQUFlLEVBQUNlLDBCQUFjLENBQUM7SUFDN0NyQixHQUFHO0lBQ0hZLFVBQVUsRUFBRUMsYUFBSSxDQUFDQyxPQUFPLENBQUNDLFNBQVMsRUFBRSxtQ0FBbUM7RUFDekUsQ0FBQyxDQUFDO0VBRUZoQyxNQUFNLENBQUMsSUFBQWlDLGlCQUFXLEVBQUMsYUFBYSxFQUFFSywwQkFBYyxFQUFFbEIsR0FBRyxFQUFFO0lBQUVjLE9BQU8sRUFBRTtFQUFFLENBQUMsQ0FBQyxDQUFDLENBQUNDLHFCQUFxQixDQUFFO0FBQ2pHO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUcsQ0FBQztBQUNKLENBQUMsQ0FBQyJ9