"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Lifecycle = void 0;
var _lifecycle_phase = require("./lifecycle_phase");
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } /*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */ /*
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
// mocha's global types mean we can't import Mocha or it will override the global jest types..............

class Lifecycle {
  constructor() {
    _defineProperty(this, "beforeTests", new _lifecycle_phase.LifecyclePhase({
      singular: true
    }));
    _defineProperty(this, "beforeEachRunnable", new _lifecycle_phase.LifecyclePhase());
    _defineProperty(this, "beforeTestSuite", new _lifecycle_phase.LifecyclePhase());
    _defineProperty(this, "beforeEachTest", new _lifecycle_phase.LifecyclePhase());
    _defineProperty(this, "afterTestSuite", new _lifecycle_phase.LifecyclePhase());
    _defineProperty(this, "testFailure", new _lifecycle_phase.LifecyclePhase());
    _defineProperty(this, "testHookFailure", new _lifecycle_phase.LifecyclePhase());
    _defineProperty(this, "cleanup", new _lifecycle_phase.LifecyclePhase({
      singular: true
    }));
  }
}
exports.Lifecycle = Lifecycle;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfbGlmZWN5Y2xlX3BoYXNlIiwicmVxdWlyZSIsIl9kZWZpbmVQcm9wZXJ0eSIsIm9iaiIsImtleSIsInZhbHVlIiwiX3RvUHJvcGVydHlLZXkiLCJPYmplY3QiLCJkZWZpbmVQcm9wZXJ0eSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsImFyZyIsIl90b1ByaW1pdGl2ZSIsIlN0cmluZyIsImlucHV0IiwiaGludCIsInByaW0iLCJTeW1ib2wiLCJ0b1ByaW1pdGl2ZSIsInVuZGVmaW5lZCIsInJlcyIsImNhbGwiLCJUeXBlRXJyb3IiLCJOdW1iZXIiLCJMaWZlY3ljbGUiLCJjb25zdHJ1Y3RvciIsIkxpZmVjeWNsZVBoYXNlIiwic2luZ3VsYXIiLCJleHBvcnRzIl0sInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL2Z1bmN0aW9uYWxfdGVzdF9ydW5uZXIvbGliL2xpZmVjeWNsZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IExpZmVjeWNsZVBoYXNlIH0gZnJvbSAnLi9saWZlY3ljbGVfcGhhc2UnO1xuXG4vLyBtb2NoYSdzIGdsb2JhbCB0eXBlcyBtZWFuIHdlIGNhbid0IGltcG9ydCBNb2NoYSBvciBpdCB3aWxsIG92ZXJyaWRlIHRoZSBnbG9iYWwgamVzdCB0eXBlcy4uLi4uLi4uLi4uLi4uXG50eXBlIEl0c0FTdWl0ZSA9IGFueTtcbnR5cGUgSXRzQVRlc3QgPSBhbnk7XG50eXBlIEl0c0FSdW5uYWJsZSA9IGFueTtcblxuZXhwb3J0IGNsYXNzIExpZmVjeWNsZSB7XG4gIHB1YmxpYyByZWFkb25seSBiZWZvcmVUZXN0cyA9IG5ldyBMaWZlY3ljbGVQaGFzZTxbXT4oe1xuICAgIHNpbmd1bGFyOiB0cnVlLFxuICB9KTtcbiAgcHVibGljIHJlYWRvbmx5IGJlZm9yZUVhY2hSdW5uYWJsZSA9IG5ldyBMaWZlY3ljbGVQaGFzZTxbSXRzQVJ1bm5hYmxlXT4oKTtcbiAgcHVibGljIHJlYWRvbmx5IGJlZm9yZVRlc3RTdWl0ZSA9IG5ldyBMaWZlY3ljbGVQaGFzZTxbSXRzQVN1aXRlXT4oKTtcbiAgcHVibGljIHJlYWRvbmx5IGJlZm9yZUVhY2hUZXN0ID0gbmV3IExpZmVjeWNsZVBoYXNlPFtJdHNBVGVzdF0+KCk7XG4gIHB1YmxpYyByZWFkb25seSBhZnRlclRlc3RTdWl0ZSA9IG5ldyBMaWZlY3ljbGVQaGFzZTxbSXRzQVN1aXRlXT4oKTtcbiAgcHVibGljIHJlYWRvbmx5IHRlc3RGYWlsdXJlID0gbmV3IExpZmVjeWNsZVBoYXNlPFtFcnJvciwgSXRzQVRlc3RdPigpO1xuICBwdWJsaWMgcmVhZG9ubHkgdGVzdEhvb2tGYWlsdXJlID0gbmV3IExpZmVjeWNsZVBoYXNlPFtFcnJvciwgSXRzQVRlc3RdPigpO1xuICBwdWJsaWMgcmVhZG9ubHkgY2xlYW51cCA9IG5ldyBMaWZlY3ljbGVQaGFzZTxbXT4oe1xuICAgIHNpbmd1bGFyOiB0cnVlLFxuICB9KTtcbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBOEJBLElBQUFBLGdCQUFBLEdBQUFDLE9BQUE7QUFBbUQsU0FBQUMsZ0JBQUFDLEdBQUEsRUFBQUMsR0FBQSxFQUFBQyxLQUFBLElBQUFELEdBQUEsR0FBQUUsY0FBQSxDQUFBRixHQUFBLE9BQUFBLEdBQUEsSUFBQUQsR0FBQSxJQUFBSSxNQUFBLENBQUFDLGNBQUEsQ0FBQUwsR0FBQSxFQUFBQyxHQUFBLElBQUFDLEtBQUEsRUFBQUEsS0FBQSxFQUFBSSxVQUFBLFFBQUFDLFlBQUEsUUFBQUMsUUFBQSxvQkFBQVIsR0FBQSxDQUFBQyxHQUFBLElBQUFDLEtBQUEsV0FBQUYsR0FBQTtBQUFBLFNBQUFHLGVBQUFNLEdBQUEsUUFBQVIsR0FBQSxHQUFBUyxZQUFBLENBQUFELEdBQUEsMkJBQUFSLEdBQUEsZ0JBQUFBLEdBQUEsR0FBQVUsTUFBQSxDQUFBVixHQUFBO0FBQUEsU0FBQVMsYUFBQUUsS0FBQSxFQUFBQyxJQUFBLGVBQUFELEtBQUEsaUJBQUFBLEtBQUEsa0JBQUFBLEtBQUEsTUFBQUUsSUFBQSxHQUFBRixLQUFBLENBQUFHLE1BQUEsQ0FBQUMsV0FBQSxPQUFBRixJQUFBLEtBQUFHLFNBQUEsUUFBQUMsR0FBQSxHQUFBSixJQUFBLENBQUFLLElBQUEsQ0FBQVAsS0FBQSxFQUFBQyxJQUFBLDJCQUFBSyxHQUFBLHNCQUFBQSxHQUFBLFlBQUFFLFNBQUEsNERBQUFQLElBQUEsZ0JBQUFGLE1BQUEsR0FBQVUsTUFBQSxFQUFBVCxLQUFBLEtBOUJuRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQVRBLENBV0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBSUE7O0FBS08sTUFBTVUsU0FBUyxDQUFDO0VBQUFDLFlBQUE7SUFBQXhCLGVBQUEsc0JBQ1MsSUFBSXlCLCtCQUFjLENBQUs7TUFDbkRDLFFBQVEsRUFBRTtJQUNaLENBQUMsQ0FBQztJQUFBMUIsZUFBQSw2QkFDbUMsSUFBSXlCLCtCQUFjLENBQWlCLENBQUM7SUFBQXpCLGVBQUEsMEJBQ3ZDLElBQUl5QiwrQkFBYyxDQUFjLENBQUM7SUFBQXpCLGVBQUEseUJBQ2xDLElBQUl5QiwrQkFBYyxDQUFhLENBQUM7SUFBQXpCLGVBQUEseUJBQ2hDLElBQUl5QiwrQkFBYyxDQUFjLENBQUM7SUFBQXpCLGVBQUEsc0JBQ3BDLElBQUl5QiwrQkFBYyxDQUFvQixDQUFDO0lBQUF6QixlQUFBLDBCQUNuQyxJQUFJeUIsK0JBQWMsQ0FBb0IsQ0FBQztJQUFBekIsZUFBQSxrQkFDL0MsSUFBSXlCLCtCQUFjLENBQUs7TUFDL0NDLFFBQVEsRUFBRTtJQUNaLENBQUMsQ0FBQztFQUFBO0FBQ0o7QUFBQ0MsT0FBQSxDQUFBSixTQUFBLEdBQUFBLFNBQUEifQ==