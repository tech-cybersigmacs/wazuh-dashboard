"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.runTestsCli = runTestsCli;
var _tasks = require("../../tasks");
var _lib = require("../../lib");
var _args = require("./args");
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
 * Run servers and tests for each config
 * Only cares about --config option. Other options
 * are passed directly to functional_test_runner, such as
 * --bail, --verbose, etc.
 * @param {string[]} defaultConfigPaths Optional paths to configs
 *                                      if no config option is passed
 */
async function runTestsCli(defaultConfigPaths) {
  await (0, _lib.runCli)(_args.displayHelp, async userOptions => {
    const options = (0, _args.processOptions)(userOptions, defaultConfigPaths);
    await (0, _tasks.runTests)(options);
  });
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfdGFza3MiLCJyZXF1aXJlIiwiX2xpYiIsIl9hcmdzIiwicnVuVGVzdHNDbGkiLCJkZWZhdWx0Q29uZmlnUGF0aHMiLCJydW5DbGkiLCJkaXNwbGF5SGVscCIsInVzZXJPcHRpb25zIiwib3B0aW9ucyIsInByb2Nlc3NPcHRpb25zIiwicnVuVGVzdHMiXSwic291cmNlcyI6WyIuLi8uLi8uLi8uLi9zcmMvZnVuY3Rpb25hbF90ZXN0cy9jbGkvcnVuX3Rlc3RzL2NsaS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IHJ1blRlc3RzIH0gZnJvbSAnLi4vLi4vdGFza3MnO1xuaW1wb3J0IHsgcnVuQ2xpIH0gZnJvbSAnLi4vLi4vbGliJztcbmltcG9ydCB7IHByb2Nlc3NPcHRpb25zLCBkaXNwbGF5SGVscCB9IGZyb20gJy4vYXJncyc7XG5cbi8qKlxuICogUnVuIHNlcnZlcnMgYW5kIHRlc3RzIGZvciBlYWNoIGNvbmZpZ1xuICogT25seSBjYXJlcyBhYm91dCAtLWNvbmZpZyBvcHRpb24uIE90aGVyIG9wdGlvbnNcbiAqIGFyZSBwYXNzZWQgZGlyZWN0bHkgdG8gZnVuY3Rpb25hbF90ZXN0X3J1bm5lciwgc3VjaCBhc1xuICogLS1iYWlsLCAtLXZlcmJvc2UsIGV0Yy5cbiAqIEBwYXJhbSB7c3RyaW5nW119IGRlZmF1bHRDb25maWdQYXRocyBPcHRpb25hbCBwYXRocyB0byBjb25maWdzXG4gKiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgaWYgbm8gY29uZmlnIG9wdGlvbiBpcyBwYXNzZWRcbiAqL1xuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHJ1blRlc3RzQ2xpKGRlZmF1bHRDb25maWdQYXRocykge1xuICBhd2FpdCBydW5DbGkoZGlzcGxheUhlbHAsIGFzeW5jICh1c2VyT3B0aW9ucykgPT4ge1xuICAgIGNvbnN0IG9wdGlvbnMgPSBwcm9jZXNzT3B0aW9ucyh1c2VyT3B0aW9ucywgZGVmYXVsdENvbmZpZ1BhdGhzKTtcbiAgICBhd2FpdCBydW5UZXN0cyhvcHRpb25zKTtcbiAgfSk7XG59XG4iXSwibWFwcGluZ3MiOiI7Ozs7OztBQThCQSxJQUFBQSxNQUFBLEdBQUFDLE9BQUE7QUFDQSxJQUFBQyxJQUFBLEdBQUFELE9BQUE7QUFDQSxJQUFBRSxLQUFBLEdBQUFGLE9BQUE7QUFoQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQU1BO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDTyxlQUFlRyxXQUFXQSxDQUFDQyxrQkFBa0IsRUFBRTtFQUNwRCxNQUFNLElBQUFDLFdBQU0sRUFBQ0MsaUJBQVcsRUFBRSxNQUFPQyxXQUFXLElBQUs7SUFDL0MsTUFBTUMsT0FBTyxHQUFHLElBQUFDLG9CQUFjLEVBQUNGLFdBQVcsRUFBRUgsa0JBQWtCLENBQUM7SUFDL0QsTUFBTSxJQUFBTSxlQUFRLEVBQUNGLE9BQU8sQ0FBQztFQUN6QixDQUFDLENBQUM7QUFDSiJ9