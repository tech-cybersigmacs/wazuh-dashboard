"use strict";

var _get_failures = require("./get_failures");
var _test_report = require("./test_report");
var _fixtures__ = require("./__fixtures__");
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

it('discovers failures in ftr report', async () => {
  const failures = (0, _get_failures.getFailures)(await (0, _test_report.parseTestReport)(_fixtures__.FTR_REPORT));
  expect(failures).toMatchInlineSnapshot(`
    Array [
      Object {
        "classname": "Chrome X-Pack UI Functional Tests.x-pack/test/functional/apps/maps/sample_data·js",
        "failure": "
            Error: retry.try timeout: TimeoutError: Waiting for element to be located By(css selector, [data-test-subj~=\\"layerTocActionsPanelToggleButtonRoad_Map_-_Bright\\"])
    Wait timed out after 10055ms
        at /var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-ciGroup7/node/immutable/kibana/node_modules/selenium-webdriver/lib/webdriver.js:834:17
        at process._tickCallback (internal/process/next_tick.js:68:7)
        at lastError (/var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-ciGroup7/node/immutable/kibana/test/common/services/retry/retry_for_success.ts:28:9)
        at onFailure (/var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-ciGroup7/node/immutable/kibana/test/common/services/retry/retry_for_success.ts:68:13)
          ",
        "likelyIrrelevant": false,
        "name": "maps app  maps loaded from sample data ecommerce \\"before all\\" hook",
        "time": "154.378",
      },
      Object {
        "classname": "Chrome X-Pack UI Functional Tests.x-pack/test/functional/apps/maps",
        "failure": "
            { NoSuchSessionError: This driver instance does not have a valid session ID (did you call WebDriver.quit()?) and may no longer be used.
        at promise.finally (/var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-ciGroup7/node/immutable/kibana/node_modules/selenium-webdriver/lib/webdriver.js:726:38)
        at Object.thenFinally [as finally] (/var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-ciGroup7/node/immutable/kibana/node_modules/selenium-webdriver/lib/promise.js:124:12)
        at process._tickCallback (internal/process/next_tick.js:68:7) name: 'NoSuchSessionError', remoteStacktrace: '' }
          ",
        "likelyIrrelevant": true,
        "metadata-json": "{\\"messages\\":[\\"foo\\"],\\"screenshots\\":[{\\"name\\":\\"failure[dashboard app using current data dashboard snapshots compare TSVB snapshot]\\",\\"url\\":\\"https://storage.googleapis.com/kibana-ci-artifacts/jobs/elastic+kibana+7.x/1632/kibana-oss-tests/test/functional/screenshots/failure/dashboard%20app%20using%20current%20data%20dashboard%20snapshots%20compare%20TSVB%20snapshot.png\\"}]}",
        "name": "maps app \\"after all\\" hook",
        "time": "0.179",
      },
      Object {
        "classname": "Firefox XPack UI Functional Tests.x-pack/test/functional/apps/machine_learning/anomaly_detection/saved_search_job·ts",
        "failure": "{ NoSuchSessionError: Tried to run command without establishing a connection
        at Object.throwDecodedError (/dev/shm/workspace/kibana/node_modules/selenium-webdriver/lib/error.js:550:15)
        at parseHttpResponse (/dev/shm/workspace/kibana/node_modules/selenium-webdriver/lib/http.js:563:13)
        at Executor.execute (/dev/shm/workspace/kibana/node_modules/selenium-webdriver/lib/http.js:489:26)
        at process._tickCallback (internal/process/next_tick.js:68:7) name: 'NoSuchSessionError', remoteStacktrace: '' }",
        "likelyIrrelevant": true,
        "name": "machine learning anomaly detection saved search  with lucene query job creation opens the advanced section",
        "time": "6.040",
      },
    ]
  `);
});
it('discovers failures in jest report', async () => {
  const failures = (0, _get_failures.getFailures)(await (0, _test_report.parseTestReport)(_fixtures__.JEST_REPORT));
  expect(failures).toMatchInlineSnapshot(`
    Array [
      Object {
        "classname": "X-Pack Jest Tests.x-pack/legacy/plugins/code/server/lsp",
        "failure": "
            TypeError: Cannot read property '0' of undefined
        at Object.<anonymous>.test (/var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-intake/node/immutable/kibana/x-pack/legacy/plugins/code/server/lsp/abstract_launcher.test.ts:166:10)
          ",
        "likelyIrrelevant": false,
        "name": "launcher can reconnect if process died",
        "time": "7.060",
      },
    ]
  `);
});
it('discovers failures in mocha report', async () => {
  const failures = (0, _get_failures.getFailures)(await (0, _test_report.parseTestReport)(_fixtures__.MOCHA_REPORT));
  expect(failures).toMatchInlineSnapshot(`
    Array [
      Object {
        "classname": "X-Pack Mocha Tests.x-pack/legacy/plugins/code/server/__tests__/multi_node·ts",
        "failure": "
            Error: Unable to read artifact info from https://artifacts-api.opensearch.org/v1/versions/8.0.0-SNAPSHOT/builds/latest/projects/elasticsearch: Service Temporarily Unavailable
      <html>
    <head><title>503 Service Temporarily Unavailable</title></head>
    <body bgcolor=\\"white\\">
    <center><h1>503 Service Temporarily Unavailable</h1></center>
    <hr><center>nginx/1.13.7</center>
    </body>
    </html>

        at Function.getSnapshot (/var/lib/jenkins/workspace/elastic+kibana+master/JOB/x-pack-intake/node/immutable/kibana/packages/osd-opensearch/src/artifact.js:95:13)
        at process._tickCallback (internal/process/next_tick.js:68:7)
          ",
        "likelyIrrelevant": true,
        "name": "code in multiple nodes \\"before all\\" hook",
        "time": "0.121",
      },
      Object {
        "classname": "X-Pack Mocha Tests.x-pack/legacy/plugins/code/server/__tests__/multi_node·ts",
        "failure": "
            TypeError: Cannot read property 'shutdown' of undefined
        at Context.shutdown (plugins/code/server/__tests__/multi_node.ts:125:23)
        at process.topLevelDomainCallback (domain.js:120:23)
          ",
        "likelyIrrelevant": true,
        "name": "code in multiple nodes \\"after all\\" hook",
        "time": "0.003",
      },
    ]
  `);
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfZ2V0X2ZhaWx1cmVzIiwicmVxdWlyZSIsIl90ZXN0X3JlcG9ydCIsIl9maXh0dXJlc19fIiwiaXQiLCJmYWlsdXJlcyIsImdldEZhaWx1cmVzIiwicGFyc2VUZXN0UmVwb3J0IiwiRlRSX1JFUE9SVCIsImV4cGVjdCIsInRvTWF0Y2hJbmxpbmVTbmFwc2hvdCIsIkpFU1RfUkVQT1JUIiwiTU9DSEFfUkVQT1JUIl0sInNvdXJjZXMiOlsiLi4vLi4vc3JjL2ZhaWxlZF90ZXN0c19yZXBvcnRlci9nZXRfZmFpbHVyZXMudGVzdC50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IGdldEZhaWx1cmVzIH0gZnJvbSAnLi9nZXRfZmFpbHVyZXMnO1xuaW1wb3J0IHsgcGFyc2VUZXN0UmVwb3J0IH0gZnJvbSAnLi90ZXN0X3JlcG9ydCc7XG5pbXBvcnQgeyBGVFJfUkVQT1JULCBKRVNUX1JFUE9SVCwgTU9DSEFfUkVQT1JUIH0gZnJvbSAnLi9fX2ZpeHR1cmVzX18nO1xuXG5pdCgnZGlzY292ZXJzIGZhaWx1cmVzIGluIGZ0ciByZXBvcnQnLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IGZhaWx1cmVzID0gZ2V0RmFpbHVyZXMoYXdhaXQgcGFyc2VUZXN0UmVwb3J0KEZUUl9SRVBPUlQpKTtcbiAgZXhwZWN0KGZhaWx1cmVzKS50b01hdGNoSW5saW5lU25hcHNob3QoYFxuICAgIEFycmF5IFtcbiAgICAgIE9iamVjdCB7XG4gICAgICAgIFwiY2xhc3NuYW1lXCI6IFwiQ2hyb21lIFgtUGFjayBVSSBGdW5jdGlvbmFsIFRlc3RzLngtcGFjay90ZXN0L2Z1bmN0aW9uYWwvYXBwcy9tYXBzL3NhbXBsZV9kYXRhwrdqc1wiLFxuICAgICAgICBcImZhaWx1cmVcIjogXCJcbiAgICAgICAgICAgIEVycm9yOiByZXRyeS50cnkgdGltZW91dDogVGltZW91dEVycm9yOiBXYWl0aW5nIGZvciBlbGVtZW50IHRvIGJlIGxvY2F0ZWQgQnkoY3NzIHNlbGVjdG9yLCBbZGF0YS10ZXN0LXN1Ymp+PVxcXFxcImxheWVyVG9jQWN0aW9uc1BhbmVsVG9nZ2xlQnV0dG9uUm9hZF9NYXBfLV9CcmlnaHRcXFxcXCJdKVxuICAgIFdhaXQgdGltZWQgb3V0IGFmdGVyIDEwMDU1bXNcbiAgICAgICAgYXQgL3Zhci9saWIvamVua2lucy93b3Jrc3BhY2UvZWxhc3RpYytraWJhbmErbWFzdGVyL0pPQi94LXBhY2stY2lHcm91cDcvbm9kZS9pbW11dGFibGUva2liYW5hL25vZGVfbW9kdWxlcy9zZWxlbml1bS13ZWJkcml2ZXIvbGliL3dlYmRyaXZlci5qczo4MzQ6MTdcbiAgICAgICAgYXQgcHJvY2Vzcy5fdGlja0NhbGxiYWNrIChpbnRlcm5hbC9wcm9jZXNzL25leHRfdGljay5qczo2ODo3KVxuICAgICAgICBhdCBsYXN0RXJyb3IgKC92YXIvbGliL2plbmtpbnMvd29ya3NwYWNlL2VsYXN0aWMra2liYW5hK21hc3Rlci9KT0IveC1wYWNrLWNpR3JvdXA3L25vZGUvaW1tdXRhYmxlL2tpYmFuYS90ZXN0L2NvbW1vbi9zZXJ2aWNlcy9yZXRyeS9yZXRyeV9mb3Jfc3VjY2Vzcy50czoyODo5KVxuICAgICAgICBhdCBvbkZhaWx1cmUgKC92YXIvbGliL2plbmtpbnMvd29ya3NwYWNlL2VsYXN0aWMra2liYW5hK21hc3Rlci9KT0IveC1wYWNrLWNpR3JvdXA3L25vZGUvaW1tdXRhYmxlL2tpYmFuYS90ZXN0L2NvbW1vbi9zZXJ2aWNlcy9yZXRyeS9yZXRyeV9mb3Jfc3VjY2Vzcy50czo2ODoxMylcbiAgICAgICAgICBcIixcbiAgICAgICAgXCJsaWtlbHlJcnJlbGV2YW50XCI6IGZhbHNlLFxuICAgICAgICBcIm5hbWVcIjogXCJtYXBzIGFwcCAgbWFwcyBsb2FkZWQgZnJvbSBzYW1wbGUgZGF0YSBlY29tbWVyY2UgXFxcXFwiYmVmb3JlIGFsbFxcXFxcIiBob29rXCIsXG4gICAgICAgIFwidGltZVwiOiBcIjE1NC4zNzhcIixcbiAgICAgIH0sXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImNsYXNzbmFtZVwiOiBcIkNocm9tZSBYLVBhY2sgVUkgRnVuY3Rpb25hbCBUZXN0cy54LXBhY2svdGVzdC9mdW5jdGlvbmFsL2FwcHMvbWFwc1wiLFxuICAgICAgICBcImZhaWx1cmVcIjogXCJcbiAgICAgICAgICAgIHsgTm9TdWNoU2Vzc2lvbkVycm9yOiBUaGlzIGRyaXZlciBpbnN0YW5jZSBkb2VzIG5vdCBoYXZlIGEgdmFsaWQgc2Vzc2lvbiBJRCAoZGlkIHlvdSBjYWxsIFdlYkRyaXZlci5xdWl0KCk/KSBhbmQgbWF5IG5vIGxvbmdlciBiZSB1c2VkLlxuICAgICAgICBhdCBwcm9taXNlLmZpbmFsbHkgKC92YXIvbGliL2plbmtpbnMvd29ya3NwYWNlL2VsYXN0aWMra2liYW5hK21hc3Rlci9KT0IveC1wYWNrLWNpR3JvdXA3L25vZGUvaW1tdXRhYmxlL2tpYmFuYS9ub2RlX21vZHVsZXMvc2VsZW5pdW0td2ViZHJpdmVyL2xpYi93ZWJkcml2ZXIuanM6NzI2OjM4KVxuICAgICAgICBhdCBPYmplY3QudGhlbkZpbmFsbHkgW2FzIGZpbmFsbHldICgvdmFyL2xpYi9qZW5raW5zL3dvcmtzcGFjZS9lbGFzdGljK2tpYmFuYSttYXN0ZXIvSk9CL3gtcGFjay1jaUdyb3VwNy9ub2RlL2ltbXV0YWJsZS9raWJhbmEvbm9kZV9tb2R1bGVzL3NlbGVuaXVtLXdlYmRyaXZlci9saWIvcHJvbWlzZS5qczoxMjQ6MTIpXG4gICAgICAgIGF0IHByb2Nlc3MuX3RpY2tDYWxsYmFjayAoaW50ZXJuYWwvcHJvY2Vzcy9uZXh0X3RpY2suanM6Njg6NykgbmFtZTogJ05vU3VjaFNlc3Npb25FcnJvcicsIHJlbW90ZVN0YWNrdHJhY2U6ICcnIH1cbiAgICAgICAgICBcIixcbiAgICAgICAgXCJsaWtlbHlJcnJlbGV2YW50XCI6IHRydWUsXG4gICAgICAgIFwibWV0YWRhdGEtanNvblwiOiBcIntcXFxcXCJtZXNzYWdlc1xcXFxcIjpbXFxcXFwiZm9vXFxcXFwiXSxcXFxcXCJzY3JlZW5zaG90c1xcXFxcIjpbe1xcXFxcIm5hbWVcXFxcXCI6XFxcXFwiZmFpbHVyZVtkYXNoYm9hcmQgYXBwIHVzaW5nIGN1cnJlbnQgZGF0YSBkYXNoYm9hcmQgc25hcHNob3RzIGNvbXBhcmUgVFNWQiBzbmFwc2hvdF1cXFxcXCIsXFxcXFwidXJsXFxcXFwiOlxcXFxcImh0dHBzOi8vc3RvcmFnZS5nb29nbGVhcGlzLmNvbS9raWJhbmEtY2ktYXJ0aWZhY3RzL2pvYnMvZWxhc3RpYytraWJhbmErNy54LzE2MzIva2liYW5hLW9zcy10ZXN0cy90ZXN0L2Z1bmN0aW9uYWwvc2NyZWVuc2hvdHMvZmFpbHVyZS9kYXNoYm9hcmQlMjBhcHAlMjB1c2luZyUyMGN1cnJlbnQlMjBkYXRhJTIwZGFzaGJvYXJkJTIwc25hcHNob3RzJTIwY29tcGFyZSUyMFRTVkIlMjBzbmFwc2hvdC5wbmdcXFxcXCJ9XX1cIixcbiAgICAgICAgXCJuYW1lXCI6IFwibWFwcyBhcHAgXFxcXFwiYWZ0ZXIgYWxsXFxcXFwiIGhvb2tcIixcbiAgICAgICAgXCJ0aW1lXCI6IFwiMC4xNzlcIixcbiAgICAgIH0sXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImNsYXNzbmFtZVwiOiBcIkZpcmVmb3ggWFBhY2sgVUkgRnVuY3Rpb25hbCBUZXN0cy54LXBhY2svdGVzdC9mdW5jdGlvbmFsL2FwcHMvbWFjaGluZV9sZWFybmluZy9hbm9tYWx5X2RldGVjdGlvbi9zYXZlZF9zZWFyY2hfam9iwrd0c1wiLFxuICAgICAgICBcImZhaWx1cmVcIjogXCJ7IE5vU3VjaFNlc3Npb25FcnJvcjogVHJpZWQgdG8gcnVuIGNvbW1hbmQgd2l0aG91dCBlc3RhYmxpc2hpbmcgYSBjb25uZWN0aW9uXG4gICAgICAgIGF0IE9iamVjdC50aHJvd0RlY29kZWRFcnJvciAoL2Rldi9zaG0vd29ya3NwYWNlL2tpYmFuYS9ub2RlX21vZHVsZXMvc2VsZW5pdW0td2ViZHJpdmVyL2xpYi9lcnJvci5qczo1NTA6MTUpXG4gICAgICAgIGF0IHBhcnNlSHR0cFJlc3BvbnNlICgvZGV2L3NobS93b3Jrc3BhY2Uva2liYW5hL25vZGVfbW9kdWxlcy9zZWxlbml1bS13ZWJkcml2ZXIvbGliL2h0dHAuanM6NTYzOjEzKVxuICAgICAgICBhdCBFeGVjdXRvci5leGVjdXRlICgvZGV2L3NobS93b3Jrc3BhY2Uva2liYW5hL25vZGVfbW9kdWxlcy9zZWxlbml1bS13ZWJkcml2ZXIvbGliL2h0dHAuanM6NDg5OjI2KVxuICAgICAgICBhdCBwcm9jZXNzLl90aWNrQ2FsbGJhY2sgKGludGVybmFsL3Byb2Nlc3MvbmV4dF90aWNrLmpzOjY4OjcpIG5hbWU6ICdOb1N1Y2hTZXNzaW9uRXJyb3InLCByZW1vdGVTdGFja3RyYWNlOiAnJyB9XCIsXG4gICAgICAgIFwibGlrZWx5SXJyZWxldmFudFwiOiB0cnVlLFxuICAgICAgICBcIm5hbWVcIjogXCJtYWNoaW5lIGxlYXJuaW5nIGFub21hbHkgZGV0ZWN0aW9uIHNhdmVkIHNlYXJjaCAgd2l0aCBsdWNlbmUgcXVlcnkgam9iIGNyZWF0aW9uIG9wZW5zIHRoZSBhZHZhbmNlZCBzZWN0aW9uXCIsXG4gICAgICAgIFwidGltZVwiOiBcIjYuMDQwXCIsXG4gICAgICB9LFxuICAgIF1cbiAgYCk7XG59KTtcblxuaXQoJ2Rpc2NvdmVycyBmYWlsdXJlcyBpbiBqZXN0IHJlcG9ydCcsIGFzeW5jICgpID0+IHtcbiAgY29uc3QgZmFpbHVyZXMgPSBnZXRGYWlsdXJlcyhhd2FpdCBwYXJzZVRlc3RSZXBvcnQoSkVTVF9SRVBPUlQpKTtcbiAgZXhwZWN0KGZhaWx1cmVzKS50b01hdGNoSW5saW5lU25hcHNob3QoYFxuICAgIEFycmF5IFtcbiAgICAgIE9iamVjdCB7XG4gICAgICAgIFwiY2xhc3NuYW1lXCI6IFwiWC1QYWNrIEplc3QgVGVzdHMueC1wYWNrL2xlZ2FjeS9wbHVnaW5zL2NvZGUvc2VydmVyL2xzcFwiLFxuICAgICAgICBcImZhaWx1cmVcIjogXCJcbiAgICAgICAgICAgIFR5cGVFcnJvcjogQ2Fubm90IHJlYWQgcHJvcGVydHkgJzAnIG9mIHVuZGVmaW5lZFxuICAgICAgICBhdCBPYmplY3QuPGFub255bW91cz4udGVzdCAoL3Zhci9saWIvamVua2lucy93b3Jrc3BhY2UvZWxhc3RpYytraWJhbmErbWFzdGVyL0pPQi94LXBhY2staW50YWtlL25vZGUvaW1tdXRhYmxlL2tpYmFuYS94LXBhY2svbGVnYWN5L3BsdWdpbnMvY29kZS9zZXJ2ZXIvbHNwL2Fic3RyYWN0X2xhdW5jaGVyLnRlc3QudHM6MTY2OjEwKVxuICAgICAgICAgIFwiLFxuICAgICAgICBcImxpa2VseUlycmVsZXZhbnRcIjogZmFsc2UsXG4gICAgICAgIFwibmFtZVwiOiBcImxhdW5jaGVyIGNhbiByZWNvbm5lY3QgaWYgcHJvY2VzcyBkaWVkXCIsXG4gICAgICAgIFwidGltZVwiOiBcIjcuMDYwXCIsXG4gICAgICB9LFxuICAgIF1cbiAgYCk7XG59KTtcblxuaXQoJ2Rpc2NvdmVycyBmYWlsdXJlcyBpbiBtb2NoYSByZXBvcnQnLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IGZhaWx1cmVzID0gZ2V0RmFpbHVyZXMoYXdhaXQgcGFyc2VUZXN0UmVwb3J0KE1PQ0hBX1JFUE9SVCkpO1xuICBleHBlY3QoZmFpbHVyZXMpLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgQXJyYXkgW1xuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJjbGFzc25hbWVcIjogXCJYLVBhY2sgTW9jaGEgVGVzdHMueC1wYWNrL2xlZ2FjeS9wbHVnaW5zL2NvZGUvc2VydmVyL19fdGVzdHNfXy9tdWx0aV9ub2Rlwrd0c1wiLFxuICAgICAgICBcImZhaWx1cmVcIjogXCJcbiAgICAgICAgICAgIEVycm9yOiBVbmFibGUgdG8gcmVhZCBhcnRpZmFjdCBpbmZvIGZyb20gaHR0cHM6Ly9hcnRpZmFjdHMtYXBpLm9wZW5zZWFyY2gub3JnL3YxL3ZlcnNpb25zLzguMC4wLVNOQVBTSE9UL2J1aWxkcy9sYXRlc3QvcHJvamVjdHMvZWxhc3RpY3NlYXJjaDogU2VydmljZSBUZW1wb3JhcmlseSBVbmF2YWlsYWJsZVxuICAgICAgPGh0bWw+XG4gICAgPGhlYWQ+PHRpdGxlPjUwMyBTZXJ2aWNlIFRlbXBvcmFyaWx5IFVuYXZhaWxhYmxlPC90aXRsZT48L2hlYWQ+XG4gICAgPGJvZHkgYmdjb2xvcj1cXFxcXCJ3aGl0ZVxcXFxcIj5cbiAgICA8Y2VudGVyPjxoMT41MDMgU2VydmljZSBUZW1wb3JhcmlseSBVbmF2YWlsYWJsZTwvaDE+PC9jZW50ZXI+XG4gICAgPGhyPjxjZW50ZXI+bmdpbngvMS4xMy43PC9jZW50ZXI+XG4gICAgPC9ib2R5PlxuICAgIDwvaHRtbD5cblxuICAgICAgICBhdCBGdW5jdGlvbi5nZXRTbmFwc2hvdCAoL3Zhci9saWIvamVua2lucy93b3Jrc3BhY2UvZWxhc3RpYytraWJhbmErbWFzdGVyL0pPQi94LXBhY2staW50YWtlL25vZGUvaW1tdXRhYmxlL2tpYmFuYS9wYWNrYWdlcy9vc2Qtb3BlbnNlYXJjaC9zcmMvYXJ0aWZhY3QuanM6OTU6MTMpXG4gICAgICAgIGF0IHByb2Nlc3MuX3RpY2tDYWxsYmFjayAoaW50ZXJuYWwvcHJvY2Vzcy9uZXh0X3RpY2suanM6Njg6NylcbiAgICAgICAgICBcIixcbiAgICAgICAgXCJsaWtlbHlJcnJlbGV2YW50XCI6IHRydWUsXG4gICAgICAgIFwibmFtZVwiOiBcImNvZGUgaW4gbXVsdGlwbGUgbm9kZXMgXFxcXFwiYmVmb3JlIGFsbFxcXFxcIiBob29rXCIsXG4gICAgICAgIFwidGltZVwiOiBcIjAuMTIxXCIsXG4gICAgICB9LFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJjbGFzc25hbWVcIjogXCJYLVBhY2sgTW9jaGEgVGVzdHMueC1wYWNrL2xlZ2FjeS9wbHVnaW5zL2NvZGUvc2VydmVyL19fdGVzdHNfXy9tdWx0aV9ub2Rlwrd0c1wiLFxuICAgICAgICBcImZhaWx1cmVcIjogXCJcbiAgICAgICAgICAgIFR5cGVFcnJvcjogQ2Fubm90IHJlYWQgcHJvcGVydHkgJ3NodXRkb3duJyBvZiB1bmRlZmluZWRcbiAgICAgICAgYXQgQ29udGV4dC5zaHV0ZG93biAocGx1Z2lucy9jb2RlL3NlcnZlci9fX3Rlc3RzX18vbXVsdGlfbm9kZS50czoxMjU6MjMpXG4gICAgICAgIGF0IHByb2Nlc3MudG9wTGV2ZWxEb21haW5DYWxsYmFjayAoZG9tYWluLmpzOjEyMDoyMylcbiAgICAgICAgICBcIixcbiAgICAgICAgXCJsaWtlbHlJcnJlbGV2YW50XCI6IHRydWUsXG4gICAgICAgIFwibmFtZVwiOiBcImNvZGUgaW4gbXVsdGlwbGUgbm9kZXMgXFxcXFwiYWZ0ZXIgYWxsXFxcXFwiIGhvb2tcIixcbiAgICAgICAgXCJ0aW1lXCI6IFwiMC4wMDNcIixcbiAgICAgIH0sXG4gICAgXVxuICBgKTtcbn0pO1xuIl0sIm1hcHBpbmdzIjoiOztBQThCQSxJQUFBQSxhQUFBLEdBQUFDLE9BQUE7QUFDQSxJQUFBQyxZQUFBLEdBQUFELE9BQUE7QUFDQSxJQUFBRSxXQUFBLEdBQUFGLE9BQUE7QUFoQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQU1BRyxFQUFFLENBQUMsa0NBQWtDLEVBQUUsWUFBWTtFQUNqRCxNQUFNQyxRQUFRLEdBQUcsSUFBQUMseUJBQVcsRUFBQyxNQUFNLElBQUFDLDRCQUFlLEVBQUNDLHNCQUFVLENBQUMsQ0FBQztFQUMvREMsTUFBTSxDQUFDSixRQUFRLENBQUMsQ0FBQ0sscUJBQXFCLENBQUU7QUFDMUM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHLENBQUM7QUFDSixDQUFDLENBQUM7QUFFRk4sRUFBRSxDQUFDLG1DQUFtQyxFQUFFLFlBQVk7RUFDbEQsTUFBTUMsUUFBUSxHQUFHLElBQUFDLHlCQUFXLEVBQUMsTUFBTSxJQUFBQyw0QkFBZSxFQUFDSSx1QkFBVyxDQUFDLENBQUM7RUFDaEVGLE1BQU0sQ0FBQ0osUUFBUSxDQUFDLENBQUNLLHFCQUFxQixDQUFFO0FBQzFDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUcsQ0FBQztBQUNKLENBQUMsQ0FBQztBQUVGTixFQUFFLENBQUMsb0NBQW9DLEVBQUUsWUFBWTtFQUNuRCxNQUFNQyxRQUFRLEdBQUcsSUFBQUMseUJBQVcsRUFBQyxNQUFNLElBQUFDLDRCQUFlLEVBQUNLLHdCQUFZLENBQUMsQ0FBQztFQUNqRUgsTUFBTSxDQUFDSixRQUFRLENBQUMsQ0FBQ0sscUJBQXFCLENBQUU7QUFDMUM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUcsQ0FBQztBQUNKLENBQUMsQ0FBQyJ9