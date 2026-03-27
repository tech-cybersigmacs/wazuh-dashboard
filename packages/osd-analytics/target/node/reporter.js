"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Reporter = void 0;
var _util = require("./util");
var _metrics = require("./metrics");
var _storage = require("./storage");
var _report = require("./report");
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
class Reporter {
  constructor(config) {
    _defineProperty(this, "checkInterval", void 0);
    _defineProperty(this, "interval", void 0);
    _defineProperty(this, "lastAppId", void 0);
    // private http: ReportHTTP;
    _defineProperty(this, "reportManager", void 0);
    _defineProperty(this, "storageManager", void 0);
    _defineProperty(this, "applicationUsage", void 0);
    _defineProperty(this, "debug", void 0);
    _defineProperty(this, "retryCount", 0);
    _defineProperty(this, "maxRetries", 3);
    _defineProperty(this, "started", false);
    _defineProperty(this, "start", () => {
      if (!this.interval) {
        this.interval = setTimeout(() => {
          this.interval = undefined;
          this.sendReports();
        }, this.checkInterval);
      }
      if (this.started) {
        return;
      }
      if (window && document) {
        // Before leaving the page, make sure we store the current usage
        window.addEventListener('beforeunload', () => this.reportApplicationUsage());

        // Monitoring dashboards might be open in background and we are fine with that
        // but we don't want to report hours if the user goes to another tab and OpenSearch Dashboards is not shown
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible' && this.lastAppId) {
            this.reportApplicationUsage(this.lastAppId);
          } else if (document.visibilityState === 'hidden') {
            this.reportApplicationUsage();

            // We also want to send the report now because intervals and timeouts be stalled when too long in the "hidden" state
            this.sendReports();
          }
        });
      }
      this.started = true;
      this.applicationUsage.start();
    });
    _defineProperty(this, "reportUiStats", (appName, type, eventNames, count) => {
      const metrics = (0, _util.wrapArray)(eventNames).map(eventName => {
        this.log(`${type} Metric -> (${appName}:${eventName}):`);
        const report = (0, _metrics.createUiStatsMetric)({
          type,
          appName,
          eventName,
          count
        });
        this.log(report);
        return report;
      });
      this.saveToReport(metrics);
    });
    _defineProperty(this, "reportUserAgent", appName => {
      this.log(`Reporting user-agent.`);
      const report = (0, _metrics.trackUsageAgent)(appName);
      this.saveToReport([report]);
    });
    _defineProperty(this, "sendReports", async () => {
      if (!this.reportManager.isReportEmpty()) {
        try {
          // await this.http(this.reportManager.report);
          this.flushReport();
        } catch (err) {
          this.log(`Error Sending Metrics Report ${err}`);
          this.retryCount = this.retryCount + 1;
          const versionMismatch = this.reportManager.report.reportVersion !== _report.ReportManager.REPORT_VERSION;
          if (versionMismatch || this.retryCount > this.maxRetries) {
            this.flushReport();
          }
        }
      }
      this.start();
    });
    const {
      storage,
      debug,
      checkInterval = 90000,
      storageKey = 'analytics'
    } = config;
    // this.http = http;
    this.checkInterval = checkInterval;
    this.applicationUsage = new _metrics.ApplicationUsage();
    this.storageManager = new _storage.ReportStorageManager(storageKey, storage);
    const storedReport = this.storageManager.get();
    this.reportManager = new _report.ReportManager(storedReport);
    this.debug = !!debug;
  }
  saveToReport(newMetrics) {
    this.reportManager.assignReports(newMetrics);
    this.storageManager.store(this.reportManager.report);
  }
  flushReport() {
    this.retryCount = 0;
    this.reportManager.clearReport();
    this.storageManager.store(this.reportManager.report);
  }
  log(message) {
    if (this.debug) {
      // eslint-disable-next-line
      console.debug(message);
    }
  }
  reportApplicationUsage(appId) {
    this.log(`Reporting application changed to ${appId}`);
    this.lastAppId = appId || this.lastAppId;
    // const appChangedReport = this.applicationUsage.appChanged(appId);
    // if (appChangedReport) this.saveToReport([appChangedReport]);
  }
}
exports.Reporter = Reporter;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfdXRpbCIsInJlcXVpcmUiLCJfbWV0cmljcyIsIl9zdG9yYWdlIiwiX3JlcG9ydCIsIl9kZWZpbmVQcm9wZXJ0eSIsIm9iaiIsImtleSIsInZhbHVlIiwiX3RvUHJvcGVydHlLZXkiLCJPYmplY3QiLCJkZWZpbmVQcm9wZXJ0eSIsImVudW1lcmFibGUiLCJjb25maWd1cmFibGUiLCJ3cml0YWJsZSIsImFyZyIsIl90b1ByaW1pdGl2ZSIsIlN0cmluZyIsImlucHV0IiwiaGludCIsInByaW0iLCJTeW1ib2wiLCJ0b1ByaW1pdGl2ZSIsInVuZGVmaW5lZCIsInJlcyIsImNhbGwiLCJUeXBlRXJyb3IiLCJOdW1iZXIiLCJSZXBvcnRlciIsImNvbnN0cnVjdG9yIiwiY29uZmlnIiwiaW50ZXJ2YWwiLCJzZXRUaW1lb3V0Iiwic2VuZFJlcG9ydHMiLCJjaGVja0ludGVydmFsIiwic3RhcnRlZCIsIndpbmRvdyIsImRvY3VtZW50IiwiYWRkRXZlbnRMaXN0ZW5lciIsInJlcG9ydEFwcGxpY2F0aW9uVXNhZ2UiLCJ2aXNpYmlsaXR5U3RhdGUiLCJsYXN0QXBwSWQiLCJhcHBsaWNhdGlvblVzYWdlIiwic3RhcnQiLCJhcHBOYW1lIiwidHlwZSIsImV2ZW50TmFtZXMiLCJjb3VudCIsIm1ldHJpY3MiLCJ3cmFwQXJyYXkiLCJtYXAiLCJldmVudE5hbWUiLCJsb2ciLCJyZXBvcnQiLCJjcmVhdGVVaVN0YXRzTWV0cmljIiwic2F2ZVRvUmVwb3J0IiwidHJhY2tVc2FnZUFnZW50IiwicmVwb3J0TWFuYWdlciIsImlzUmVwb3J0RW1wdHkiLCJmbHVzaFJlcG9ydCIsImVyciIsInJldHJ5Q291bnQiLCJ2ZXJzaW9uTWlzbWF0Y2giLCJyZXBvcnRWZXJzaW9uIiwiUmVwb3J0TWFuYWdlciIsIlJFUE9SVF9WRVJTSU9OIiwibWF4UmV0cmllcyIsInN0b3JhZ2UiLCJkZWJ1ZyIsInN0b3JhZ2VLZXkiLCJBcHBsaWNhdGlvblVzYWdlIiwic3RvcmFnZU1hbmFnZXIiLCJSZXBvcnRTdG9yYWdlTWFuYWdlciIsInN0b3JlZFJlcG9ydCIsImdldCIsIm5ld01ldHJpY3MiLCJhc3NpZ25SZXBvcnRzIiwic3RvcmUiLCJjbGVhclJlcG9ydCIsIm1lc3NhZ2UiLCJjb25zb2xlIiwiYXBwSWQiLCJleHBvcnRzIl0sInNvdXJjZXMiOlsiLi4vLi4vc3JjL3JlcG9ydGVyLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuaW1wb3J0IHsgd3JhcEFycmF5IH0gZnJvbSAnLi91dGlsJztcbmltcG9ydCB7IE1ldHJpYywgY3JlYXRlVWlTdGF0c01ldHJpYywgdHJhY2tVc2FnZUFnZW50LCBVaVN0YXRzTWV0cmljVHlwZSB9IGZyb20gJy4vbWV0cmljcyc7XG5cbmltcG9ydCB7IFN0b3JhZ2UsIFJlcG9ydFN0b3JhZ2VNYW5hZ2VyIH0gZnJvbSAnLi9zdG9yYWdlJztcbmltcG9ydCB7IFJlcG9ydCwgUmVwb3J0TWFuYWdlciB9IGZyb20gJy4vcmVwb3J0JztcbmltcG9ydCB7IEFwcGxpY2F0aW9uVXNhZ2UgfSBmcm9tICcuL21ldHJpY3MnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFJlcG9ydGVyQ29uZmlnIHtcbiAgLy8gaHR0cDogUmVwb3J0SFRUUDtcbiAgc3RvcmFnZT86IFN0b3JhZ2U7XG4gIGNoZWNrSW50ZXJ2YWw/OiBudW1iZXI7XG4gIGRlYnVnPzogYm9vbGVhbjtcbiAgc3RvcmFnZUtleT86IHN0cmluZztcbn1cblxuZXhwb3J0IHR5cGUgUmVwb3J0SFRUUCA9IChyZXBvcnQ6IFJlcG9ydCkgPT4gUHJvbWlzZTx2b2lkPjtcblxuZXhwb3J0IGNsYXNzIFJlcG9ydGVyIHtcbiAgY2hlY2tJbnRlcnZhbDogbnVtYmVyO1xuICBwcml2YXRlIGludGVydmFsPzogTm9kZUpTLlRpbWVyO1xuICBwcml2YXRlIGxhc3RBcHBJZD86IHN0cmluZztcbiAgLy8gcHJpdmF0ZSBodHRwOiBSZXBvcnRIVFRQO1xuICBwcml2YXRlIHJlcG9ydE1hbmFnZXI6IFJlcG9ydE1hbmFnZXI7XG4gIHByaXZhdGUgc3RvcmFnZU1hbmFnZXI6IFJlcG9ydFN0b3JhZ2VNYW5hZ2VyO1xuICBwcml2YXRlIHJlYWRvbmx5IGFwcGxpY2F0aW9uVXNhZ2U6IEFwcGxpY2F0aW9uVXNhZ2U7XG4gIHByaXZhdGUgZGVidWc6IGJvb2xlYW47XG4gIHByaXZhdGUgcmV0cnlDb3VudCA9IDA7XG4gIHByaXZhdGUgcmVhZG9ubHkgbWF4UmV0cmllcyA9IDM7XG4gIHByaXZhdGUgc3RhcnRlZCA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKGNvbmZpZzogUmVwb3J0ZXJDb25maWcpIHtcbiAgICBjb25zdCB7IHN0b3JhZ2UsIGRlYnVnLCBjaGVja0ludGVydmFsID0gOTAwMDAsIHN0b3JhZ2VLZXkgPSAnYW5hbHl0aWNzJyB9ID0gY29uZmlnO1xuICAgIC8vIHRoaXMuaHR0cCA9IGh0dHA7XG4gICAgdGhpcy5jaGVja0ludGVydmFsID0gY2hlY2tJbnRlcnZhbDtcbiAgICB0aGlzLmFwcGxpY2F0aW9uVXNhZ2UgPSBuZXcgQXBwbGljYXRpb25Vc2FnZSgpO1xuICAgIHRoaXMuc3RvcmFnZU1hbmFnZXIgPSBuZXcgUmVwb3J0U3RvcmFnZU1hbmFnZXIoc3RvcmFnZUtleSwgc3RvcmFnZSk7XG4gICAgY29uc3Qgc3RvcmVkUmVwb3J0ID0gdGhpcy5zdG9yYWdlTWFuYWdlci5nZXQoKTtcbiAgICB0aGlzLnJlcG9ydE1hbmFnZXIgPSBuZXcgUmVwb3J0TWFuYWdlcihzdG9yZWRSZXBvcnQpO1xuICAgIHRoaXMuZGVidWcgPSAhIWRlYnVnO1xuICB9XG5cbiAgcHJpdmF0ZSBzYXZlVG9SZXBvcnQobmV3TWV0cmljczogTWV0cmljW10pIHtcbiAgICB0aGlzLnJlcG9ydE1hbmFnZXIuYXNzaWduUmVwb3J0cyhuZXdNZXRyaWNzKTtcbiAgICB0aGlzLnN0b3JhZ2VNYW5hZ2VyLnN0b3JlKHRoaXMucmVwb3J0TWFuYWdlci5yZXBvcnQpO1xuICB9XG5cbiAgcHJpdmF0ZSBmbHVzaFJlcG9ydCgpIHtcbiAgICB0aGlzLnJldHJ5Q291bnQgPSAwO1xuICAgIHRoaXMucmVwb3J0TWFuYWdlci5jbGVhclJlcG9ydCgpO1xuICAgIHRoaXMuc3RvcmFnZU1hbmFnZXIuc3RvcmUodGhpcy5yZXBvcnRNYW5hZ2VyLnJlcG9ydCk7XG4gIH1cblxuICBwdWJsaWMgc3RhcnQgPSAoKSA9PiB7XG4gICAgaWYgKCF0aGlzLmludGVydmFsKSB7XG4gICAgICB0aGlzLmludGVydmFsID0gc2V0VGltZW91dCgoKSA9PiB7XG4gICAgICAgIHRoaXMuaW50ZXJ2YWwgPSB1bmRlZmluZWQ7XG4gICAgICAgIHRoaXMuc2VuZFJlcG9ydHMoKTtcbiAgICAgIH0sIHRoaXMuY2hlY2tJbnRlcnZhbCk7XG4gICAgfVxuXG4gICAgaWYgKHRoaXMuc3RhcnRlZCkge1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIGlmICh3aW5kb3cgJiYgZG9jdW1lbnQpIHtcbiAgICAgIC8vIEJlZm9yZSBsZWF2aW5nIHRoZSBwYWdlLCBtYWtlIHN1cmUgd2Ugc3RvcmUgdGhlIGN1cnJlbnQgdXNhZ2VcbiAgICAgIHdpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdiZWZvcmV1bmxvYWQnLCAoKSA9PiB0aGlzLnJlcG9ydEFwcGxpY2F0aW9uVXNhZ2UoKSk7XG5cbiAgICAgIC8vIE1vbml0b3JpbmcgZGFzaGJvYXJkcyBtaWdodCBiZSBvcGVuIGluIGJhY2tncm91bmQgYW5kIHdlIGFyZSBmaW5lIHdpdGggdGhhdFxuICAgICAgLy8gYnV0IHdlIGRvbid0IHdhbnQgdG8gcmVwb3J0IGhvdXJzIGlmIHRoZSB1c2VyIGdvZXMgdG8gYW5vdGhlciB0YWIgYW5kIE9wZW5TZWFyY2ggRGFzaGJvYXJkcyBpcyBub3Qgc2hvd25cbiAgICAgIGRvY3VtZW50LmFkZEV2ZW50TGlzdGVuZXIoJ3Zpc2liaWxpdHljaGFuZ2UnLCAoKSA9PiB7XG4gICAgICAgIGlmIChkb2N1bWVudC52aXNpYmlsaXR5U3RhdGUgPT09ICd2aXNpYmxlJyAmJiB0aGlzLmxhc3RBcHBJZCkge1xuICAgICAgICAgIHRoaXMucmVwb3J0QXBwbGljYXRpb25Vc2FnZSh0aGlzLmxhc3RBcHBJZCk7XG4gICAgICAgIH0gZWxzZSBpZiAoZG9jdW1lbnQudmlzaWJpbGl0eVN0YXRlID09PSAnaGlkZGVuJykge1xuICAgICAgICAgIHRoaXMucmVwb3J0QXBwbGljYXRpb25Vc2FnZSgpO1xuXG4gICAgICAgICAgLy8gV2UgYWxzbyB3YW50IHRvIHNlbmQgdGhlIHJlcG9ydCBub3cgYmVjYXVzZSBpbnRlcnZhbHMgYW5kIHRpbWVvdXRzIGJlIHN0YWxsZWQgd2hlbiB0b28gbG9uZyBpbiB0aGUgXCJoaWRkZW5cIiBzdGF0ZVxuICAgICAgICAgIHRoaXMuc2VuZFJlcG9ydHMoKTtcbiAgICAgICAgfVxuICAgICAgfSk7XG4gICAgfVxuICAgIHRoaXMuc3RhcnRlZCA9IHRydWU7XG4gICAgdGhpcy5hcHBsaWNhdGlvblVzYWdlLnN0YXJ0KCk7XG4gIH07XG5cbiAgcHJpdmF0ZSBsb2cobWVzc2FnZTogYW55KSB7XG4gICAgaWYgKHRoaXMuZGVidWcpIHtcbiAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZVxuICAgICAgY29uc29sZS5kZWJ1ZyhtZXNzYWdlKTtcbiAgICB9XG4gIH1cblxuICBwdWJsaWMgcmVwb3J0VWlTdGF0cyA9IChcbiAgICBhcHBOYW1lOiBzdHJpbmcsXG4gICAgdHlwZTogVWlTdGF0c01ldHJpY1R5cGUsXG4gICAgZXZlbnROYW1lczogc3RyaW5nIHwgc3RyaW5nW10sXG4gICAgY291bnQ/OiBudW1iZXJcbiAgKSA9PiB7XG4gICAgY29uc3QgbWV0cmljcyA9IHdyYXBBcnJheShldmVudE5hbWVzKS5tYXAoKGV2ZW50TmFtZSkgPT4ge1xuICAgICAgdGhpcy5sb2coYCR7dHlwZX0gTWV0cmljIC0+ICgke2FwcE5hbWV9OiR7ZXZlbnROYW1lfSk6YCk7XG4gICAgICBjb25zdCByZXBvcnQgPSBjcmVhdGVVaVN0YXRzTWV0cmljKHsgdHlwZSwgYXBwTmFtZSwgZXZlbnROYW1lLCBjb3VudCB9KTtcbiAgICAgIHRoaXMubG9nKHJlcG9ydCk7XG4gICAgICByZXR1cm4gcmVwb3J0O1xuICAgIH0pO1xuICAgIHRoaXMuc2F2ZVRvUmVwb3J0KG1ldHJpY3MpO1xuICB9O1xuXG4gIHB1YmxpYyByZXBvcnRVc2VyQWdlbnQgPSAoYXBwTmFtZTogc3RyaW5nKSA9PiB7XG4gICAgdGhpcy5sb2coYFJlcG9ydGluZyB1c2VyLWFnZW50LmApO1xuICAgIGNvbnN0IHJlcG9ydCA9IHRyYWNrVXNhZ2VBZ2VudChhcHBOYW1lKTtcbiAgICB0aGlzLnNhdmVUb1JlcG9ydChbcmVwb3J0XSk7XG4gIH07XG5cbiAgcHVibGljIHJlcG9ydEFwcGxpY2F0aW9uVXNhZ2UoYXBwSWQ/OiBzdHJpbmcpIHtcbiAgICB0aGlzLmxvZyhgUmVwb3J0aW5nIGFwcGxpY2F0aW9uIGNoYW5nZWQgdG8gJHthcHBJZH1gKTtcbiAgICB0aGlzLmxhc3RBcHBJZCA9IGFwcElkIHx8IHRoaXMubGFzdEFwcElkO1xuICAgIC8vIGNvbnN0IGFwcENoYW5nZWRSZXBvcnQgPSB0aGlzLmFwcGxpY2F0aW9uVXNhZ2UuYXBwQ2hhbmdlZChhcHBJZCk7XG4gICAgLy8gaWYgKGFwcENoYW5nZWRSZXBvcnQpIHRoaXMuc2F2ZVRvUmVwb3J0KFthcHBDaGFuZ2VkUmVwb3J0XSk7XG4gIH1cblxuICBwdWJsaWMgc2VuZFJlcG9ydHMgPSBhc3luYyAoKSA9PiB7XG4gICAgaWYgKCF0aGlzLnJlcG9ydE1hbmFnZXIuaXNSZXBvcnRFbXB0eSgpKSB7XG4gICAgICB0cnkge1xuICAgICAgICAvLyBhd2FpdCB0aGlzLmh0dHAodGhpcy5yZXBvcnRNYW5hZ2VyLnJlcG9ydCk7XG4gICAgICAgIHRoaXMuZmx1c2hSZXBvcnQoKTtcbiAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICB0aGlzLmxvZyhgRXJyb3IgU2VuZGluZyBNZXRyaWNzIFJlcG9ydCAke2Vycn1gKTtcbiAgICAgICAgdGhpcy5yZXRyeUNvdW50ID0gdGhpcy5yZXRyeUNvdW50ICsgMTtcbiAgICAgICAgY29uc3QgdmVyc2lvbk1pc21hdGNoID1cbiAgICAgICAgICB0aGlzLnJlcG9ydE1hbmFnZXIucmVwb3J0LnJlcG9ydFZlcnNpb24gIT09IFJlcG9ydE1hbmFnZXIuUkVQT1JUX1ZFUlNJT047XG4gICAgICAgIGlmICh2ZXJzaW9uTWlzbWF0Y2ggfHwgdGhpcy5yZXRyeUNvdW50ID4gdGhpcy5tYXhSZXRyaWVzKSB7XG4gICAgICAgICAgdGhpcy5mbHVzaFJlcG9ydCgpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuICAgIHRoaXMuc3RhcnQoKTtcbiAgfTtcbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBOEJBLElBQUFBLEtBQUEsR0FBQUMsT0FBQTtBQUNBLElBQUFDLFFBQUEsR0FBQUQsT0FBQTtBQUVBLElBQUFFLFFBQUEsR0FBQUYsT0FBQTtBQUNBLElBQUFHLE9BQUEsR0FBQUgsT0FBQTtBQUFpRCxTQUFBSSxnQkFBQUMsR0FBQSxFQUFBQyxHQUFBLEVBQUFDLEtBQUEsSUFBQUQsR0FBQSxHQUFBRSxjQUFBLENBQUFGLEdBQUEsT0FBQUEsR0FBQSxJQUFBRCxHQUFBLElBQUFJLE1BQUEsQ0FBQUMsY0FBQSxDQUFBTCxHQUFBLEVBQUFDLEdBQUEsSUFBQUMsS0FBQSxFQUFBQSxLQUFBLEVBQUFJLFVBQUEsUUFBQUMsWUFBQSxRQUFBQyxRQUFBLG9CQUFBUixHQUFBLENBQUFDLEdBQUEsSUFBQUMsS0FBQSxXQUFBRixHQUFBO0FBQUEsU0FBQUcsZUFBQU0sR0FBQSxRQUFBUixHQUFBLEdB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