function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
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

import moment from 'moment-timezone';
import { UnreachableCaseError, wrapArray } from './util';
import { METRIC_TYPE } from './metrics';
var REPORT_VERSION = 1;
export var ReportManager = /*#__PURE__*/function () {
  function ReportManager(report) {
    _classCallCheck(this, ReportManager);
    _defineProperty(this, "report", void 0);
    this.report = report || ReportManager.createReport();
  }
  _createClass(ReportManager, [{
    key: "clearReport",
    value: function clearReport() {
      this.report = ReportManager.createReport();
    }
  }, {
    key: "isReportEmpty",
    value: function isReportEmpty() {
      var _this$report = this.report,
        uiStatsMetrics = _this$report.uiStatsMetrics,
        userAgent = _this$report.userAgent,
        appUsage = _this$report.application_usage;
      var noUiStats = !uiStatsMetrics || Object.keys(uiStatsMetrics).length === 0;
      var noUserAgent = !userAgent || Object.keys(userAgent).length === 0;
      var noAppUsage = !appUsage || Object.keys(appUsage).length === 0;
      return noUiStats && noUserAgent && noAppUsage;
    }
  }, {
    key: "incrementStats",
    value: function incrementStats(count, stats) {
      var _ref = stats || {},
        _ref$min = _ref.min,
        min = _ref$min === void 0 ? 0 : _ref$min,
        _ref$max = _ref.max,
        max = _ref$max === void 0 ? 0 : _ref$max,
        _ref$sum = _ref.sum,
        sum = _ref$sum === void 0 ? 0 : _ref$sum;
      var newMin = Math.min(min, count);
      var newMax = Math.max(max, count);
      var newAvg = newMin + newMax / 2;
      var newSum = sum + count;
      return {
        min: newMin,
        max: newMax,
        avg: newAvg,
        sum: newSum
      };
    }
  }, {
    key: "assignReports",
    value: function assignReports(newMetrics) {
      var _this = this;
      wrapArray(newMetrics).forEach(function (newMetric) {
        return _this.assignReport(_this.report, newMetric);
      });
      return {
        report: this.report
      };
    }
  }, {
    key: "assignReport",
    value: function assignReport(report, metric) {
      var key = ReportManager.createMetricKey(metric);
      switch (metric.type) {
        case METRIC_TYPE.USER_AGENT:
          {
            var appName = metric.appName,
              type = metric.type,
              userAgent = metric.userAgent;
            if (userAgent) {
              report.userAgent = _defineProperty({}, key, {
                key: key,
                appName: appName,
                type: type,
                userAgent: metric.userAgent
              });
            }
            return;
          }
        case METRIC_TYPE.CLICK:
        case METRIC_TYPE.LOADED:
        case METRIC_TYPE.COUNT:
          {
            var _appName = metric.appName,
              _type = metric.type,
              eventName = metric.eventName,
              count = metric.count;
            report.uiStatsMetrics = report.uiStatsMetrics || {};
            var existingStats = (report.uiStatsMetrics[key] || {}).stats;
            report.uiStatsMetrics[key] = {
              key: key,
              appName: _appName,
              eventName: eventName,
              type: _type,
              stats: this.incrementStats(count, existingStats)
            };
            return;
          }
        case METRIC_TYPE.APPLICATION_USAGE:
          var numberOfClicks = metric.numberOfClicks,
            startTime = metric.startTime;
          var minutesOnScreen = moment().diff(startTime, 'minutes', true);
          report.application_usage = report.application_usage || {};
          var appExistingData = report.application_usage[key] || {
            minutesOnScreen: 0,
            numberOfClicks: 0
          };
          report.application_usage[key] = {
            minutesOnScreen: appExistingData.minutesOnScreen + minutesOnScreen,
            numberOfClicks: appExistingData.numberOfClicks + numberOfClicks
          };
          break;
        default:
          throw new UnreachableCaseError(metric);
      }
    }
  }], [{
    key: "createReport",
    value: function createReport() {
      return {
        reportVersion: REPORT_VERSION
      };
    }
  }, {
    key: "createMetricKey",
    value: function createMetricKey(metric) {
      switch (metric.type) {
        case METRIC_TYPE.USER_AGENT:
          {
            var appName = metric.appName,
              type = metric.type;
            return "".concat(appName, "-").concat(type);
          }
        case METRIC_TYPE.CLICK:
        case METRIC_TYPE.LOADED:
        case METRIC_TYPE.COUNT:
          {
            var _appName2 = metric.appName,
              eventName = metric.eventName,
              _type2 = metric.type;
            return "".concat(_appName2, "-").concat(_type2, "-").concat(eventName);
          }
        case METRIC_TYPE.APPLICATION_USAGE:
          return metric.appId;
        default:
          throw new UnreachableCaseError(metric);
      }
    }
  }]);
  return ReportManager;
}();
_defineProperty(ReportManager, "REPORT_VERSION", REPORT_VERSION);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJtb21lbnQiLCJVbnJlYWNoYWJsZUNhc2VFcnJvciIsIndyYXBBcnJheSIsIk1FVFJJQ19UWVBFIiwiUkVQT1JUX1ZFUlNJT04iLCJSZXBvcnRNYW5hZ2VyIiwicmVwb3J0IiwiX2NsYXNzQ2FsbENoZWNrIiwiX2RlZmluZVByb3BlcnR5IiwiY3JlYXRlUmVwb3J0IiwiX2NyZWF0ZUNsYXNzIiwia2V5IiwidmFsdWUiLCJjbGVhclJlcG9ydCIsImlzUmVwb3J0RW1wdHkiLCJfdGhpcyRyZXBvcnQiLCJ1aVN0YXRzTWV0cmljcyIsInVzZXJBZ2VudCIsImFwcFVzYWdlIiwiYXBwbGljYXRpb25fdXNhZ2UiLCJub1VpU3RhdHMiLCJPYmplY3QiLCJrZXlzIiwibGVuZ3RoIiwibm9Vc2VyQWdlbnQiLCJub0FwcFVzYWdlIiwiaW5jcmVtZW50U3RhdHMiLCJjb3VudCIsInN0YXRzIiwiX3JlZiIsIl9yZWYkbWluIiwibWluIiwiX3JlZiRtYXgiLCJtYXgiLCJfcmVmJHN1bSIsInN1bSIsIm5ld01pbiIsIk1hdGgiLCJuZXdNYXgiLCJuZXdBdmciLCJuZXdTdW0iLCJhdmciLCJhc3NpZ25SZXBvcnRzIiwibmV3TWV0cmljcyIsIl90aGlzIiwiZm9yRWFjaCIsIm5ld01ldHJpYyIsImFzc2lnblJlcG9ydCIsIm1ldHJpYyIsImNyZWF0ZU1ldHJpY0tleSIsInR5cGUiLCJVU0VSX0FHRU5UIiwiYXBwTmFtZSIsIkNMSUNLIiwiTE9BREVEIiwiQ09VTlQiLCJldmVudE5hbWUiLCJleGlzdGluZ1N0YXRzIiwiQVBQTElDQVRJT05fVVNBR0UiLCJudW1iZXJPZkNsaWNrcyIsInN0YXJ0VGltZSIsIm1pbnV0ZXNPblNjcmVlbiIsImRpZmYiLCJhcHBFeGlzdGluZ0RhdGEiLCJyZXBvcnRWZXJzaW9uIiwiY29uY2F0IiwiYXBwSWQiXSwic291cmNlcyI6WyIuLi8uLi9zcmMvcmVwb3J0LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuaW1wb3J0IG1vbWVudCBmcm9tICdtb21lbnQtdGltZXpvbmUnO1xuaW1wb3J0IHsgVW5yZWFjaGFibGVDYXNlRXJyb3IsIHdyYXBBcnJheSB9IGZyb20gJy4vdXRpbCc7XG5pbXBvcnQgeyBNZXRyaWMsIFN0YXRzLCBVaVN0YXRzTWV0cmljVHlwZSwgTUVUUklDX1RZUEUgfSBmcm9tICcuL21ldHJpY3MnO1xuY29uc3QgUkVQT1JUX1ZFUlNJT04gPSAxO1xuXG5leHBvcnQgaW50ZXJmYWNlIFJlcG9ydCB7XG4gIHJlcG9ydFZlcnNpb246IHR5cGVvZiBSRVBPUlRfVkVSU0lPTjtcbiAgdWlTdGF0c01ldHJpY3M/OiBSZWNvcmQ8XG4gICAgc3RyaW5nLFxuICAgIHtcbiAgICAgIGtleTogc3RyaW5nO1xuICAgICAgYXBwTmFtZTogc3RyaW5nO1xuICAgICAgZXZlbnROYW1lOiBzdHJpbmc7XG4gICAgICB0eXBlOiBVaVN0YXRzTWV0cmljVHlwZTtcbiAgICAgIHN0YXRzOiBTdGF0cztcbiAgICB9XG4gID47XG4gIHVzZXJBZ2VudD86IFJlY29yZDxcbiAgICBzdHJpbmcsXG4gICAge1xuICAgICAgdXNlckFnZW50OiBzdHJpbmc7XG4gICAgICBrZXk6IHN0cmluZztcbiAgICAgIHR5cGU6IE1FVFJJQ19UWVBFLlVTRVJfQUdFTlQ7XG4gICAgICBhcHBOYW1lOiBzdHJpbmc7XG4gICAgfVxuICA+O1xuICBhcHBsaWNhdGlvbl91c2FnZT86IFJlY29yZDxcbiAgICBzdHJpbmcsXG4gICAge1xuICAgICAgbWludXRlc09uU2NyZWVuOiBudW1iZXI7XG4gICAgICBudW1iZXJPZkNsaWNrczogbnVtYmVyO1xuICAgIH1cbiAgPjtcbn1cblxuZXhwb3J0IGNsYXNzIFJlcG9ydE1hbmFnZXIge1xuICBzdGF0aWMgUkVQT1JUX1ZFUlNJT04gPSBSRVBPUlRfVkVSU0lPTjtcbiAgcHVibGljIHJlcG9ydDogUmVwb3J0O1xuICBjb25zdHJ1Y3RvcihyZXBvcnQ/OiBSZXBvcnQpIHtcbiAgICB0aGlzLnJlcG9ydCA9IHJlcG9ydCB8fCBSZXBvcnRNYW5hZ2VyLmNyZWF0ZVJlcG9ydCgpO1xuICB9XG4gIHN0YXRpYyBjcmVhdGVSZXBvcnQoKTogUmVwb3J0IHtcbiAgICByZXR1cm4geyByZXBvcnRWZXJzaW9uOiBSRVBPUlRfVkVSU0lPTiB9O1xuICB9XG4gIHB1YmxpYyBjbGVhclJlcG9ydCgpIHtcbiAgICB0aGlzLnJlcG9ydCA9IFJlcG9ydE1hbmFnZXIuY3JlYXRlUmVwb3J0KCk7XG4gIH1cbiAgcHVibGljIGlzUmVwb3J0RW1wdHkoKTogYm9vbGVhbiB7XG4gICAgY29uc3QgeyB1aVN0YXRzTWV0cmljcywgdXNlckFnZW50LCBhcHBsaWNhdGlvbl91c2FnZTogYXBwVXNhZ2UgfSA9IHRoaXMucmVwb3J0O1xuICAgIGNvbnN0IG5vVWlTdGF0cyA9ICF1aVN0YXRzTWV0cmljcyB8fCBPYmplY3Qua2V5cyh1aVN0YXRzTWV0cmljcykubGVuZ3RoID09PSAwO1xuICAgIGNvbnN0IG5vVXNlckFnZW50ID0gIXVzZXJBZ2VudCB8fCBPYmplY3Qua2V5cyh1c2VyQWdlbnQpLmxlbmd0aCA9PT0gMDtcbiAgICBjb25zdCBub0FwcFVzYWdlID0gIWFwcFVzYWdlIHx8IE9iamVjdC5rZXlzKGFwcFVzYWdlKS5sZW5ndGggPT09IDA7XG4gICAgcmV0dXJuIG5vVWlTdGF0cyAmJiBub1VzZXJBZ2VudCAmJiBub0FwcFVzYWdlO1xuICB9XG4gIHByaXZhdGUgaW5jcmVtZW50U3RhdHMoY291bnQ6IG51bWJlciwgc3RhdHM/OiBTdGF0cyk6IFN0YXRzIHtcbiAgICBjb25zdCB7IG1pbiA9IDAsIG1heCA9IDAsIHN1bSA9IDAgfSA9IHN0YXRzIHx8IHt9O1xuICAgIGNvbnN0IG5ld01pbiA9IE1hdGgubWluKG1pbiwgY291bnQpO1xuICAgIGNvbnN0IG5ld01heCA9IE1hdGgubWF4KG1heCwgY291bnQpO1xuICAgIGNvbnN0IG5ld0F2ZyA9IG5ld01pbiArIG5ld01heCAvIDI7XG4gICAgY29uc3QgbmV3U3VtID0gc3VtICsgY291bnQ7XG5cbiAgICByZXR1cm4ge1xuICAgICAgbWluOiBuZXdNaW4sXG4gICAgICBtYXg6IG5ld01heCxcbiAgICAgIGF2ZzogbmV3QXZnLFxuICAgICAgc3VtOiBuZXdTdW0sXG4gICAgfTtcbiAgfVxuICBhc3NpZ25SZXBvcnRzKG5ld01ldHJpY3M6IE1ldHJpYyB8IE1ldHJpY1tdKSB7XG4gICAgd3JhcEFycmF5KG5ld01ldHJpY3MpLmZvckVhY2goKG5ld01ldHJpYykgPT4gdGhpcy5hc3NpZ25SZXBvcnQodGhpcy5yZXBvcnQsIG5ld01ldHJpYykpO1xuICAgIHJldHVybiB7IHJlcG9ydDogdGhpcy5yZXBvcnQgfTtcbiAgfVxuICBzdGF0aWMgY3JlYXRlTWV0cmljS2V5KG1ldHJpYzogTWV0cmljKTogc3RyaW5nIHtcbiAgICBzd2l0Y2ggKG1ldHJpYy50eXBlKSB7XG4gICAgICBjYXNlIE1FVFJJQ19UWVBFLlVTRVJfQUdFTlQ6IHtcbiAgICAgICAgY29uc3QgeyBhcHBOYW1lLCB0eXBlIH0gPSBtZXRyaWM7XG4gICAgICAgIHJldHVybiBgJHthcHBOYW1lfS0ke3R5cGV9YDtcbiAgICAgIH1cbiAgICAgIGNhc2UgTUVUUklDX1RZUEUuQ0xJQ0s6XG4gICAgICBjYXNlIE1FVFJJQ19UWVBFLkxPQURFRDpcbiAgICAgIGNhc2UgTUVUUklDX1RZUEUuQ09VTlQ6IHtcbiAgICAgICAgY29uc3QgeyBhcHBOYW1lLCBldmVudE5hbWUsIHR5cGUgfSA9IG1ldHJpYztcbiAgICAgICAgcmV0dXJuIGAke2FwcE5hbWV9LSR7dHlwZX0tJHtldmVudE5hbWV9YDtcbiAgICAgIH1cbiAgICAgIGNhc2UgTUVUUklDX1RZUEUuQVBQTElDQVRJT05fVVNBR0U6XG4gICAgICAgIHJldHVybiBtZXRyaWMuYXBwSWQ7XG4gICAgICBkZWZhdWx0OlxuICAgICAgICB0aHJvdyBuZXcgVW5yZWFjaGFibGVDYXNlRXJyb3IobWV0cmljKTtcbiAgICB9XG4gIH1cbiAgcHJpdmF0ZSBhc3NpZ25SZXBvcnQocmVwb3J0OiBSZXBvcnQsIG1ldHJpYzogTWV0cmljKSB7XG4gICAgY29uc3Qga2V5ID0gUmVwb3J0TWFuYWdlci5jcmVhdGVNZXRyaWNLZXkobWV0cmljKTtcbiAgICBzd2l0Y2ggKG1ldHJpYy50eXBlKSB7XG4gICAgICBjYXNlIE1FVFJJQ19UWVBFLlVTRVJfQUdFTlQ6IHtcbiAgICAgICAgY29uc3QgeyBhcHBOYW1lLCB0eXBlLCB1c2VyQWdlbnQgfSA9IG1ldHJpYztcbiAgICAgICAgaWYgKHVzZXJBZ2VudCkge1xuICAgICAgICAgIHJlcG9ydC51c2VyQWdlbnQgPSB7XG4gICAgICAgICAgICBba2V5XToge1xuICAgICAgICAgICAgICBrZXksXG4gICAgICAgICAgICAgIGFwcE5hbWUsXG4gICAgICAgICAgICAgIHR5cGUsXG4gICAgICAgICAgICAgIHVzZXJBZ2VudDogbWV0cmljLnVzZXJBZ2VudCxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfTtcbiAgICAgICAgfVxuXG4gICAgICAgIHJldHVybjtcbiAgICAgIH1cbiAgICAgIGNhc2UgTUVUUklDX1RZUEUuQ0xJQ0s6XG4gICAgICBjYXNlIE1FVFJJQ19UWVBFLkxPQURFRDpcbiAgICAgIGNhc2UgTUVUUklDX1RZUEUuQ09VTlQ6IHtcbiAgICAgICAgY29uc3QgeyBhcHBOYW1lLCB0eXBlLCBldmVudE5hbWUsIGNvdW50IH0gPSBtZXRyaWM7XG4gICAgICAgIHJlcG9ydC51aVN0YXRzTWV0cmljcyA9IHJlcG9ydC51aVN0YXRzTWV0cmljcyB8fCB7fTtcbiAgICAgICAgY29uc3QgZXhpc3RpbmdTdGF0cyA9IChyZXBvcnQudWlTdGF0c01ldHJpY3Nba2V5XSB8fCB7fSkuc3RhdHM7XG4gICAgICAgIHJlcG9ydC51aVN0YXRzTWV0cmljc1trZXldID0ge1xuICAgICAgICAgIGtleSxcbiAgICAgICAgICBhcHBOYW1lLFxuICAgICAgICAgIGV2ZW50TmFtZSxcbiAgICAgICAgICB0eXBlLFxuICAgICAgICAgIHN0YXRzOiB0aGlzLmluY3JlbWVudFN0YXRzKGNvdW50LCBleGlzdGluZ1N0YXRzKSxcbiAgICAgICAgfTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfVxuICAgICAgY2FzZSBNRVRSSUNfVFlQRS5BUFBMSUNBVElPTl9VU0FHRTpcbiAgICAgICAgY29uc3QgeyBudW1iZXJPZkNsaWNrcywgc3RhcnRUaW1lIH0gPSBtZXRyaWM7XG4gICAgICAgIGNvbnN0IG1pbnV0ZXNPblNjcmVlbiA9IG1vbWVudCgpLmRpZmYoc3RhcnRUaW1lLCAnbWludXRlcycsIHRydWUpO1xuXG4gICAgICAgIHJlcG9ydC5hcHBsaWNhdGlvbl91c2FnZSA9IHJlcG9ydC5hcHBsaWNhdGlvbl91c2FnZSB8fCB7fTtcbiAgICAgICAgY29uc3QgYXBwRXhpc3RpbmdEYXRhID0gcmVwb3J0LmFwcGxpY2F0aW9uX3VzYWdlW2tleV0gfHwge1xuICAgICAgICAgIG1pbnV0ZXNPblNjcmVlbjogMCxcbiAgICAgICAgICBudW1iZXJPZkNsaWNrczogMCxcbiAgICAgICAgfTtcbiAgICAgICAgcmVwb3J0LmFwcGxpY2F0aW9uX3VzYWdlW2tleV0gPSB7XG4gICAgICAgICAgbWludXRlc09uU2NyZWVuOiBhcHBFeGlzdGluZ0RhdGEubWludXRlc09uU2NyZWVuICsgbWludXRlc09uU2NyZWVuLFxuICAgICAgICAgIG51bWJlck9mQ2xpY2tzOiBhcHBFeGlzdGluZ0RhdGEubnVtYmVyT2ZDbGlja3MgKyBudW1iZXJPZkNsaWNrcyxcbiAgICAgICAgfTtcbiAgICAgICAgYnJlYWs7XG4gICAgICBkZWZhdWx0OlxuICAgICAgICB0aHJvdyBuZXcgVW5yZWFjaGFibGVDYXNlRXJyb3IobWV0cmljKTtcbiAgICB9XG4gIH1cbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxPQUFPQSxNQUFNLE1BQU0saUJBQWlCO0FBQ3BDLFNBQVNDLG9CQUFvQixFQUFFQyxTQUFTLFFBQVEsUUFBUTtBQUN4RCxTQUEyQ0MsV0FBVyxRQUFRLFdBQVc7QUFDekUsSUFBTUMsY0FBYyxHQUFHLENBQUM7QUFnQ3hCLFdBQWFDLGFBQWE7RUFHeEIsU0FBQUEsY0FBWUMsTUFBZSxFQUFFO0lBQUFDLGVBQUEsT0FBQUYsYUFBQTtJQUFBRyxlQUFBO0lBQzNCLElBQUksQ0FBQ0YsTUFBTSxHQUFHQSxNQUFNLElBQUlELGFBQWEsQ0FBQ0ksWUFBWSxDQUFDLENBQUM7RUFDdEQ7RUFBQ0MsWUFBQSxDQUFBTCxhQUFBO0lBQUFNLEdBQUE7SUFBQUMsS0FBQSxFQUlELFNBQUFDLFlBQUEsRUFBcUI7TUFDbkIsSUFBSSxDQUFDUCxNQUFNLEdBQUdELGFBQWEsQ0FBQ0ksWUFBWSxDQUFDLENBQUM7SUFDNUM7RUFBQztJQUFBRSxHQUFBO0lBQUFDLEtBQUEsRUFDRCxTQUFBRSxjQUFBLEVBQWdDO01BQzlCLElBQUFDLFlBQUEsR0FBbUUsSUFBSSxDQUFDVCxNQUFNO1FBQXRFVSxjQUFjLEdBQUFELFlBQUEsQ0FBZEMsY0FBYztRQUFFQyxTQUFTLEdBQUFGLFlBQUEsQ0FBVEUsU0FBUztRQUFxQkMsUUFBUSxHQUFBSCxZQUFBLENBQTNCSSxpQkFBaUI7TUFDcEQsSUFBTUMsU0FBUyxHQUFHLENBQUNKLGNBQWMsSUFBSUssTUFBTSxDQUFDQyxJQUFJLENBQUNOLGNBQWMsQ0FBQyxDQUFDTyxNQUFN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