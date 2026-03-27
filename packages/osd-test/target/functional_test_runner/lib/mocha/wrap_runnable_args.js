"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.wrapRunnableArgs = wrapRunnableArgs;
var _wrap_function = require("./wrap_function");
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
 *  Wraps a "runnable" defining function (it(), beforeEach(), etc.)
 *  so that any "runnable" arguments passed to it are wrapped and will
 *  trigger a lifecycle event if they throw an error.
 */
function wrapRunnableArgs(fn, lifecycle, handler) {
  return (0, _wrap_function.wrapFunction)(fn, {
    before(target, thisArg, argumentsList) {
      for (let i = 0; i < argumentsList.length; i++) {
        if (typeof argumentsList[i] === 'function') {
          argumentsList[i] = (0, _wrap_function.wrapAsyncFunction)(argumentsList[i], {
            async before(target, thisArg) {
              await lifecycle.beforeEachRunnable.trigger(thisArg);
            },
            async handleError(target, thisArg, argumentsList, err) {
              await handler(err, thisArg.test);
              throw err;
            }
          });
        }
      }
    }
  });
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfd3JhcF9mdW5jdGlvbiIsInJlcXVpcmUiLCJ3cmFwUnVubmFibGVBcmdzIiwiZm4iLCJsaWZlY3ljbGUiLCJoYW5kbGVyIiwid3JhcEZ1bmN0aW9uIiwiYmVmb3JlIiwidGFyZ2V0IiwidGhpc0FyZyIsImFyZ3VtZW50c0xpc3QiLCJpIiwibGVuZ3RoIiwid3JhcEFzeW5jRnVuY3Rpb24iLCJiZWZvcmVFYWNoUnVubmFibGUiLCJ0cmlnZ2VyIiwiaGFuZGxlRXJyb3IiLCJlcnIiLCJ0ZXN0Il0sInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL2Z1bmN0aW9uYWxfdGVzdF9ydW5uZXIvbGliL21vY2hhL3dyYXBfcnVubmFibGVfYXJncy5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IHdyYXBGdW5jdGlvbiwgd3JhcEFzeW5jRnVuY3Rpb24gfSBmcm9tICcuL3dyYXBfZnVuY3Rpb24nO1xuXG4vKipcbiAqICBXcmFwcyBhIFwicnVubmFibGVcIiBkZWZpbmluZyBmdW5jdGlvbiAoaXQoKSwgYmVmb3JlRWFjaCgpLCBldGMuKVxuICogIHNvIHRoYXQgYW55IFwicnVubmFibGVcIiBhcmd1bWVudHMgcGFzc2VkIHRvIGl0IGFyZSB3cmFwcGVkIGFuZCB3aWxsXG4gKiAgdHJpZ2dlciBhIGxpZmVjeWNsZSBldmVudCBpZiB0aGV5IHRocm93IGFuIGVycm9yLlxuICovXG5leHBvcnQgZnVuY3Rpb24gd3JhcFJ1bm5hYmxlQXJncyhmbiwgbGlmZWN5Y2xlLCBoYW5kbGVyKSB7XG4gIHJldHVybiB3cmFwRnVuY3Rpb24oZm4sIHtcbiAgICBiZWZvcmUodGFyZ2V0LCB0aGlzQXJnLCBhcmd1bWVudHNMaXN0KSB7XG4gICAgICBmb3IgKGxldCBpID0gMDsgaSA8IGFyZ3VtZW50c0xpc3QubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgaWYgKHR5cGVvZiBhcmd1bWVudHNMaXN0W2ldID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgYXJndW1lbnRzTGlzdFtpXSA9IHdyYXBBc3luY0Z1bmN0aW9uKGFyZ3VtZW50c0xpc3RbaV0sIHtcbiAgICAgICAgICAgIGFzeW5jIGJlZm9yZSh0YXJnZXQsIHRoaXNBcmcpIHtcbiAgICAgICAgICAgICAgYXdhaXQgbGlmZWN5Y2xlLmJlZm9yZUVhY2hSdW5uYWJsZS50cmlnZ2VyKHRoaXNBcmcpO1xuICAgICAgICAgICAgfSxcblxuICAgICAgICAgICAgYXN5bmMgaGFuZGxlRXJyb3IodGFyZ2V0LCB0aGlzQXJnLCBhcmd1bWVudHNMaXN0LCBlcnIpIHtcbiAgICAgICAgICAgICAgYXdhaXQgaGFuZGxlcihlcnIsIHRoaXNBcmcudGVzdCk7XG4gICAgICAgICAgICAgIHRocm93IGVycjtcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9LFxuICB9KTtcbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBOEJBLElBQUFBLGNBQUEsR0FBQUMsT0FBQTtBQTlCQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBSUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNPLFNBQVNDLGdCQUFnQkEsQ0FBQ0MsRUFBRSxFQUFFQyxTQUFTLEVBQUVDLE9BQU8sRUFBRTtFQUN2RCxPQUFPLElBQUFDLDJCQUFZLEVBQUNILEVBQUUsRUFBRTtJQUN0QkksTUFBTUEsQ0FBQ0MsTUFBTSxFQUFFQyxPQUFPLEVBQUVDLGFBQWEsRUFBRTtNQUNyQyxLQUFLLElBQUlDLENBQUMsR0FBRyxDQUFDLEVBQUVBLENBQUMsR0FBR0QsYUFBYSxDQUFDRSxNQUFNLEVBQUVELENBQUMsRUFBRSxFQUFFO1FBQzdDLElBQUksT0FBT0QsYUFBYSxDQUFDQyxDQUFDLENBQUMsS0FBSyxVQUFVLEVBQUU7VUFDMUNELGFBQWEsQ0FBQ0MsQ0FBQyxDQUFDLEdBQUcsSUFBQUUsZ0NBQWlCLEVBQUNILGFBQWEsQ0FBQ0MsQ0FBQyxDQUFDLEVBQUU7WUFDckQsTUFBTUosTUFBTUEsQ0FBQ0MsTUFBTSxFQUFFQyxPQUFPLEVBQUU7Y0FDNUIsTUFBTUwsU0FBUyxDQUFDVSxrQkFBa0IsQ0FBQ0MsT0FBTyxDQUFDTixPQUFPLENBQUM7WUFDckQsQ0FBQztZQUVELE1BQU1PLFdBQVdBLENBQUNSLE1BQU0sRUFBRUMsT0FBTyxFQUFFQyxhQUFhLEVBQUVPLEdBQUcsRUFBRTtjQUNyRCxNQUFNWixPQUFPLENBQUNZLEdBQUcsRUFBRVIsT0FBTyxDQUFDUyxJQUFJLENBQUM7Y0FDaEMsTUFBTUQsR0FBRztZQUNYO1VBQ0YsQ0FBQyxDQUFDO1FBQ0o7TUFDRjtJQUNGO0VBQ0YsQ0FBQyxDQUFDO0FBQ0oifQ==