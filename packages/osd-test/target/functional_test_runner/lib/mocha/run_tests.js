"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.runTests = runTests;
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

/**
 *  Run the tests that have already been loaded into
 *  mocha. aborts tests on 'cleanup' lifecycle runs
 *
 *  @param  {Lifecycle} lifecycle
 *  @param  {ToolingLog} log
 *  @param  {Mocha} mocha
 *  @return {Promise<Number>} resolves to the number of test failures
 */
async function runTests(lifecycle, mocha) {
  let runComplete = false;
  const runner = mocha.run(() => {
    runComplete = true;
  });
  lifecycle.cleanup.add(() => {
    if (!runComplete) runner.abort();
  });
  return new Promise(resolve => {
    const respond = () => resolve(runner.failures);

    // if there are no tests, mocha.run() is sync
    // and the 'end' event can't be listened to
    if (runComplete) {
      respond();
    } else {
      runner.on('end', respond);
    }
  });
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJydW5UZXN0cyIsImxpZmVjeWNsZSIsIm1vY2hhIiwicnVuQ29tcGxldGUiLCJydW5uZXIiLCJydW4iLCJjbGVhbnVwIiwiYWRkIiwiYWJvcnQiLCJQcm9taXNlIiwicmVzb2x2ZSIsInJlc3BvbmQiLCJmYWlsdXJlcyIsIm9uIl0sInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL2Z1bmN0aW9uYWxfdGVzdF9ydW5uZXIvbGliL21vY2hhL3J1bl90ZXN0cy50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IExpZmVjeWNsZSB9IGZyb20gJy4uL2xpZmVjeWNsZSc7XG5pbXBvcnQgeyBNb2NoYSB9IGZyb20gJy4uLy4uL2Zha2VfbW9jaGFfdHlwZXMnO1xuXG4vKipcbiAqICBSdW4gdGhlIHRlc3RzIHRoYXQgaGF2ZSBhbHJlYWR5IGJlZW4gbG9hZGVkIGludG9cbiAqICBtb2NoYS4gYWJvcnRzIHRlc3RzIG9uICdjbGVhbnVwJyBsaWZlY3ljbGUgcnVuc1xuICpcbiAqICBAcGFyYW0gIHtMaWZlY3ljbGV9IGxpZmVjeWNsZVxuICogIEBwYXJhbSAge1Rvb2xpbmdMb2d9IGxvZ1xuICogIEBwYXJhbSAge01vY2hhfSBtb2NoYVxuICogIEByZXR1cm4ge1Byb21pc2U8TnVtYmVyPn0gcmVzb2x2ZXMgdG8gdGhlIG51bWJlciBvZiB0ZXN0IGZhaWx1cmVzXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBydW5UZXN0cyhsaWZlY3ljbGU6IExpZmVjeWNsZSwgbW9jaGE6IE1vY2hhKSB7XG4gIGxldCBydW5Db21wbGV0ZSA9IGZhbHNlO1xuICBjb25zdCBydW5uZXIgPSBtb2NoYS5ydW4oKCkgPT4ge1xuICAgIHJ1bkNvbXBsZXRlID0gdHJ1ZTtcbiAgfSk7XG5cbiAgbGlmZWN5Y2xlLmNsZWFudXAuYWRkKCgpID0+IHtcbiAgICBpZiAoIXJ1bkNvbXBsZXRlKSBydW5uZXIuYWJvcnQoKTtcbiAgfSk7XG5cbiAgcmV0dXJuIG5ldyBQcm9taXNlKChyZXNvbHZlKSA9PiB7XG4gICAgY29uc3QgcmVzcG9uZCA9ICgpID0+IHJlc29sdmUocnVubmVyLmZhaWx1cmVzKTtcblxuICAgIC8vIGlmIHRoZXJlIGFyZSBubyB0ZXN0cywgbW9jaGEucnVuKCkgaXMgc3luY1xuICAgIC8vIGFuZCB0aGUgJ2VuZCcgZXZlbnQgY2FuJ3QgYmUgbGlzdGVuZWQgdG9cbiAgICBpZiAocnVuQ29tcGxldGUpIHtcbiAgICAgIHJlc3BvbmQoKTtcbiAgICB9IGVsc2Uge1xuICAgICAgcnVubmVyLm9uKCdlbmQnLCByZXNwb25kKTtcbiAgICB9XG4gIH0pO1xufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7QUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBS0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ08sZUFBZUEsUUFBUUEsQ0FBQ0MsU0FBb0IsRUFBRUMsS0FBWSxFQUFFO0VBQ2pFLElBQUlDLFdBQVcsR0FBRyxLQUFLO0VBQ3ZCLE1BQU1DLE1BQU0sR0FBR0YsS0FBSyxDQUFDRyxHQUFHLENBQUMsTUFBTTtJQUM3QkYsV0FBVyxHQUFHLElBQUk7RUFDcEIsQ0FBQyxDQUFDO0VBRUZGLFNBQVMsQ0FBQ0ssT0FBTyxDQUFDQyxHQUFHLENBQUMsTUFBTTtJQUMxQixJQUFJLENBQUNKLFdBQVcsRUFBRUMsTUFBTSxDQUFDSSxLQUFLLENBQUMsQ0FBQztFQUNsQyxDQUFDLENBQUM7RUFFRixPQUFPLElBQUlDLE9BQU8sQ0FBRUMsT0FBTyxJQUFLO0lBQzlCLE1BQU1DLE9BQU8sR0FBR0EsQ0FBQSxLQUFNRCxPQUFPLENBQUNOLE1BQU0sQ0FBQ1EsUUFBUSxDQUFDOztJQUU5QztJQUNBO0lBQ0EsSUFBSVQsV0FBVyxFQUFFO01BQ2ZRLE9BQU8sQ0FBQyxDQUFDO0lBQ1gsQ0FBQyxNQUFNO01BQ0xQLE1BQU0sQ0FBQ1MsRUFBRSxDQUFDLEtBQUssRUFBRUYsT0FBTyxDQUFDO0lBQzNCO0VBQ0YsQ0FBQyxDQUFDO0FBQ0oifQ==