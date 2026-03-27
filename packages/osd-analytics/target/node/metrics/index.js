"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
Object.defineProperty(exports, "ApplicationUsage", {
  enumerable: true,
  get: function () {
    return _application_usage.ApplicationUsage;
  }
});
Object.defineProperty(exports, "ApplicationUsageCurrent", {
  enumerable: true,
  get: function () {
    return _application_usage.ApplicationUsageCurrent;
  }
});
exports.METRIC_TYPE = void 0;
Object.defineProperty(exports, "Stats", {
  enumerable: true,
  get: function () {
    return _stats.Stats;
  }
});
Object.defineProperty(exports, "UiStatsMetric", {
  enumerable: true,
  get: function () {
    return _ui_stats.UiStatsMetric;
  }
});
Object.defineProperty(exports, "UiStatsMetricType", {
  enumerable: true,
  get: function () {
    return _ui_stats.UiStatsMetricType;
  }
});
Object.defineProperty(exports, "createUiStatsMetric", {
  enumerable: true,
  get: function () {
    return _ui_stats.createUiStatsMetric;
  }
});
Object.defineProperty(exports, "trackUsageAgent", {
  enumerable: true,
  get: function () {
    return _user_agent.trackUsageAgent;
  }
});
var _ui_stats = require("./ui_stats");
var _stats = require("./stats");
var _user_agent = require("./user_agent");
var _application_usage = require("./application_usage");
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
let METRIC_TYPE = exports.METRIC_TYPE = /*#__PURE__*/function (METRIC_TYPE) {
  METRIC_TYPE["COUNT"] = "count";
  METRIC_TYPE["LOADED"] = "loaded";
  METRIC_TYPE["CLICK"] = "click";
  METRIC_TYPE["USER_AGENT"] = "user_agent";
  METRIC_TYPE["APPLICATION_USAGE"] = "application_usage";
  return METRIC_TYPE;
}({});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfdWlfc3RhdHMiLCJyZXF1aXJlIiwiX3N0YXRzIiwiX3VzZXJfYWdlbnQiLCJfYXBwbGljYXRpb25fdXNhZ2UiLCJNRVRSSUNfVFlQRSIsImV4cG9ydHMiXSwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvbWV0cmljcy9pbmRleC50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IFVpU3RhdHNNZXRyaWMgfSBmcm9tICcuL3VpX3N0YXRzJztcbmltcG9ydCB7IFVzZXJBZ2VudE1ldHJpYyB9IGZyb20gJy4vdXNlcl9hZ2VudCc7XG5pbXBvcnQgeyBBcHBsaWNhdGlvblVzYWdlQ3VycmVudCB9IGZyb20gJy4vYXBwbGljYXRpb25fdXNhZ2UnO1xuXG5leHBvcnQgeyBVaVN0YXRzTWV0cmljLCBjcmVhdGVVaVN0YXRzTWV0cmljLCBVaVN0YXRzTWV0cmljVHlwZSB9IGZyb20gJy4vdWlfc3RhdHMnO1xuZXhwb3J0IHsgU3RhdHMgfSBmcm9tICcuL3N0YXRzJztcbmV4cG9ydCB7IHRyYWNrVXNhZ2VBZ2VudCB9IGZyb20gJy4vdXNlcl9hZ2VudCc7XG5leHBvcnQgeyBBcHBsaWNhdGlvblVzYWdlLCBBcHBsaWNhdGlvblVzYWdlQ3VycmVudCB9IGZyb20gJy4vYXBwbGljYXRpb25fdXNhZ2UnO1xuXG5leHBvcnQgdHlwZSBNZXRyaWMgPSBVaVN0YXRzTWV0cmljIHwgVXNlckFnZW50TWV0cmljIHwgQXBwbGljYXRpb25Vc2FnZUN1cnJlbnQ7XG5leHBvcnQgZW51bSBNRVRSSUNfVFlQRSB7XG4gIENPVU5UID0gJ2NvdW50JyxcbiAgTE9BREVEID0gJ2xvYWRlZCcsXG4gIENMSUNLID0gJ2NsaWNrJyxcbiAgVVNFUl9BR0VOVCA9ICd1c2VyX2FnZW50JyxcbiAgQVBQTElDQVRJT05fVVNBR0UgPSAnYXBwbGljYXRpb25fdXNhZ2UnLFxufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7QUFrQ0EsSUFBQUEsU0FBQSxHQUFBQyxPQUFBO0FBQ0EsSUFBQUMsTUFBQSxHQUFBRCxPQUFBO0FBQ0EsSUFBQUUsV0FBQSxHQUFBRixPQUFBO0FBQ0EsSUFBQUcsa0JBQUEsR0FBQUgsT0FBQTtBQXJDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQWpCQSxJQTZCWUksV0FBVyxHQUFBQyxPQUFBLENBQUFELFdBQUEsMEJBQVhBLFdBQVc7RUFBWEEsV0FBVztFQUFYQSxXQUFXO0VBQVhBLFdBQVc7RUFBWEEsV0FBVztFQUFYQSxXQUFXO0VBQUEsT0FBWEEsV0FBVztBQUFBIn0=