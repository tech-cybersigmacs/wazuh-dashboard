function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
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

import { wrapArray } from './util';
import { createUiStatsMetric, trackUsageAgent } from './metrics';
import { ReportStorageManager } from './storage';
import { ReportManager } from './report';
import { ApplicationUsage } from './metrics';
export class Reporter {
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
      const metrics = wrapArray(eventNames).map(eventName => {
        this.log("".concat(type, " Metric -> (").concat(appName, ":").concat(eventName, "):"));
        const report = createUiStatsMetric({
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
      this.log("Reporting user-agent.");
      const report = trackUsageAgent(appName);
      this.saveToReport([report]);
    });
    _defineProperty(this, "sendReports", async () => {
      if (!this.reportManager.isReportEmpty()) {
        try {
          // await this.http(this.reportManager.report);
          this.flushReport();
        } catch (err) {
          this.log("Error Sending Metrics Report ".concat(err));
          this.retryCount = this.retryCount + 1;
          const versionMismatch = this.reportManager.report.reportVersion !== ReportManager.REPORT_VERSION;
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
    this.applicationUsage = new ApplicationUsage();
    this.storageManager = new ReportStorageManager(storageKey, storage);
    const storedReport = this.storageManager.get();
    this.reportManager = new ReportManager(storedReport);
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
    this.log("Reporting application changed to ".concat(appId));
    this.lastAppId = appId || this.lastAppId;
    // const appChangedReport = this.applicationUsage.appChanged(appId);
    // if (appChangedReport) this.saveToReport([appChangedReport]);
  }
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJ3cmFwQXJyYXkiLCJjcmVhdGVVaVN0YXRzTWV0cmljIiwidHJhY2tVc2FnZUFnZW50IiwiUmVwb3J0U3RvcmFnZU1hbmFnZXIiLCJSZXBvcnRNYW5hZ2VyIiwiQXBwbGljYXRpb25Vc2FnZSIsIlJlcG9ydGVyIiwiY29uc3RydWN0b3IiLCJjb25maWciLCJfZGVmaW5lUHJvcGVydHkiLCJpbnRlcnZhbCIsInNldFRpbWVvdXQiLCJ1bmRlZmluZWQiLCJzZW5kUmVwb3J0cyIsImNoZWNrSW50ZXJ2YWwiLCJzdGFydGVkIiwid2luZG93IiwiZG9jdW1lbnQiLCJhZGRFdmVudExpc3RlbmVyIiwicmVwb3J0QXBwbGljYXRpb25Vc2FnZSIsInZpc2liaWxpdHlTdGF0ZSIsImxhc3RBcHBJZCIsImFwcGxpY2F0aW9uVXNhZ2UiLCJzdGFydCIsImFwcE5hbWUiLCJ0eXBlIiwiZXZlbnROYW1lcyIsImNvdW50IiwibWV0cmljcyIsIm1hcCIsImV2ZW50TmFtZSIsImxvZyIsImNvbmNhdCIsInJlcG9ydCIsInNhdmVUb1JlcG9ydCIsInJlcG9ydE1hbmFnZXIiLCJpc1JlcG9ydEVtcHR5IiwiZmx1c2hSZXBvcnQiLCJlcnIiLCJyZXRyeUNvdW50IiwidmVyc2lvbk1pc21hdGNoIiwicmVwb3J0VmVyc2lvbiIsIlJFUE9SVF9WRVJTSU9OIiwibWF4UmV0cmllcyIsInN0b3JhZ2UiLCJkZWJ1ZyIsInN0b3JhZ2VLZXkiLCJzdG9yYWdlTWFuYWdlciIsInN0b3JlZFJlcG9ydCIsImdldCIsIm5ld01ldHJpY3MiLCJhc3NpZ25SZXBvcnRzIiwic3RvcmUiLCJjbGVhclJlcG9ydCIsIm1lc3NhZ2UiLCJjb25zb2xlIiwiYXBwSWQiXSwic291cmNlcyI6WyIuLi8uLi9zcmMvcmVwb3J0ZXIudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgeyB3cmFwQXJyYXkgfSBmcm9tICcuL3V0aWwnO1xuaW1wb3J0IHsgTWV0cmljLCBjcmVhdGVVaVN0YXRzTWV0cmljLCB0cmFja1VzYWdlQWdlbnQsIFVpU3RhdHNNZXRyaWNUeXBlIH0gZnJvbSAnLi9tZXRyaWNzJztcblxuaW1wb3J0IHsgU3RvcmFnZSwgUmVwb3J0U3RvcmFnZU1hbmFnZXIgfSBmcm9tICcuL3N0b3JhZ2UnO1xuaW1wb3J0IHsgUmVwb3J0LCBSZXBvcnRNYW5hZ2VyIH0gZnJvbSAnLi9yZXBvcnQnO1xuaW1wb3J0IHsgQXBwbGljYXRpb25Vc2FnZSB9IGZyb20gJy4vbWV0cmljcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgUmVwb3J0ZXJDb25maWcge1xuICAvLyBodHRwOiBSZXBvcnRIVFRQO1xuICBzdG9yYWdlPzogU3RvcmFnZTtcbiAgY2hlY2tJbnRlcnZhbD86IG51bWJlcjtcbiAgZGVidWc/OiBib29sZWFuO1xuICBzdG9yYWdlS2V5Pzogc3RyaW5nO1xufVxuXG5leHBvcnQgdHlwZSBSZXBvcnRIVFRQID0gKHJlcG9ydDogUmVwb3J0KSA9PiBQcm9taXNlPHZvaWQ+O1xuXG5leHBvcnQgY2xhc3MgUmVwb3J0ZXIge1xuICBjaGVja0ludGVydmFsOiBudW1iZXI7XG4gIHByaXZhdGUgaW50ZXJ2YWw/OiBOb2RlSlMuVGltZXI7XG4gIHByaXZhdGUgbGFzdEFwcElkPzogc3RyaW5nO1xuICAvLyBwcml2YXRlIGh0dHA6IFJlcG9ydEhUVFA7XG4gIHByaXZhdGUgcmVwb3J0TWFuYWdlcjogUmVwb3J0TWFuYWdlcjtcbiAgcHJpdmF0ZSBzdG9yYWdlTWFuYWdlcjogUmVwb3J0U3RvcmFnZU1hbmFnZXI7XG4gIHByaXZhdGUgcmVhZG9ubHkgYXBwbGljYXRpb25Vc2FnZTogQXBwbGljYXRpb25Vc2FnZTtcbiAgcHJpdmF0ZSBkZWJ1ZzogYm9vbGVhbjtcbiAgcHJpdmF0ZSByZXRyeUNvdW50ID0gMDtcbiAgcHJpdmF0ZSByZWFkb25seSBtYXhSZXRyaWVzID0gMztcbiAgcHJpdmF0ZSBzdGFydGVkID0gZmFsc2U7XG5cbiAgY29uc3RydWN0b3IoY29uZmlnOiBSZXBvcnRlckNvbmZpZykge1xuICAgIGNvbnN0IHsgc3RvcmFnZSwgZGVidWcsIGNoZWNrSW50ZXJ2YWwgPSA5MDAwMCwgc3RvcmFnZUtleSA9ICdhbmFseXRpY3MnIH0gPSBjb25maWc7XG4gICAgLy8gdGhpcy5odHRwID0gaHR0cDtcbiAgICB0aGlzLmNoZWNrSW50ZXJ2YWwgPSBjaGVja0ludGVydmFsO1xuICAgIHRoaXMuYXBwbGljYXRpb25Vc2FnZSA9IG5ldyBBcHBsaWNhdGlvblVzYWdlKCk7XG4gICAgdGhpcy5zdG9yYWdlTWFuYWdlciA9IG5ldyBSZXBvcnRTdG9yYWdlTWFuYWdlcihzdG9yYWdlS2V5LCBzdG9yYWdlKTtcbiAgICBjb25zdCBzdG9yZWRSZXBvcnQgPSB0aGlzLnN0b3JhZ2VNYW5hZ2VyLmdldCgpO1xuICAgIHRoaXMucmVwb3J0TWFuYWdlciA9IG5ldyBSZXBvcnRNYW5hZ2VyKHN0b3JlZFJlcG9ydCk7XG4gICAgdGhpcy5kZWJ1ZyA9ICEhZGVidWc7XG4gIH1cblxuICBwcml2YXRlIHNhdmVUb1JlcG9ydChuZXdNZXRyaWNzOiBNZXRyaWNbXSkge1xuICAgIHRoaXMucmVwb3J0TWFuYWdlci5hc3NpZ25SZXBvcnRzKG5ld01ldHJpY3MpO1xuICAgIHRoaXMuc3RvcmFnZU1hbmFnZXIuc3RvcmUodGhpcy5yZXBvcnRNYW5hZ2VyLnJlcG9ydCk7XG4gIH1cblxuICBwcml2YXRlIGZsdXNoUmVwb3J0KCkge1xuICAgIHRoaXMucmV0cnlDb3VudCA9IDA7XG4gICAgdGhpcy5yZXBvcnRNYW5hZ2VyLmNsZWFyUmVwb3J0KCk7XG4gICAgdGhpcy5zdG9yYWdlTWFuYWdlci5zdG9yZSh0aGlzLnJlcG9ydE1hbmFnZXIucmVwb3J0KTtcbiAgfVxuXG4gIHB1YmxpYyBzdGFydCA9ICgpID0+IHtcbiAgICBpZiAoIXRoaXMuaW50ZXJ2YWwpIHtcbiAgICAgIHRoaXMuaW50ZXJ2YWwgPSBzZXRUaW1lb3V0KCgpID0+IHtcbiAgICAgICAgdGhpcy5pbnRlcnZhbCA9IHVuZGVmaW5lZDtcbiAgICAgICAgdGhpcy5zZW5kUmVwb3J0cygpO1xuICAgICAgfSwgdGhpcy5jaGVja0ludGVydmFsKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zdGFydGVkKSB7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKHdpbmRvdyAmJiBkb2N1bWVudCkge1xuICAgICAgLy8gQmVmb3JlIGxlYXZpbmcgdGhlIHBhZ2UsIG1ha2Ugc3VyZSB3ZSBzdG9yZSB0aGUgY3VycmVudCB1c2FnZVxuICAgICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoJ2JlZm9yZXVubG9hZCcsICgpID0+IHRoaXMucmVwb3J0QXBwbGljYXRpb25Vc2FnZSgpKTtcblxuICAgICAgLy8gTW9uaXRvcmluZyBkYXNoYm9hcmRzIG1pZ2h0IGJlIG9wZW4gaW4gYmFja2dyb3VuZCBhbmQgd2UgYXJlIGZpbmUgd2l0aCB0aGF0XG4gICAgICAvLyBidXQgd2UgZG9uJ3Qgd2FudCB0byByZXBvcnQgaG91cnMgaWYgdGhlIHVzZXIgZ29lcyB0byBhbm90aGVyIHRhYiBhbmQgT3BlblNlYXJjaCBEYXNoYm9hcmRzIGlzIG5vdCBzaG93blxuICAgICAgZG9jdW1lbnQuYWRkRXZlbnRMaXN0ZW5lcigndmlzaWJpbGl0eWNoYW5nZScsICgpID0+IHtcbiAgICAgICAgaWYgKGRvY3VtZW50LnZpc2liaWxpdHlTdGF0ZSA9PT0gJ3Zpc2libGUnICYmIHRoaXMubGFzdEFwcElkKSB7XG4gICAgICAgICAgdGhpcy5yZXBvcnRBcHBsaWNhdGlvblVzYWdlKHRoaXMubGFzdEFwcElkKTtcbiAgICAgICAgfSBlbHNlIGlmIChkb2N1bWVudC52aXNpYmlsaXR5U3RhdGUgPT09ICdoaWRkZW4nKSB7XG4gICAgICAgICAgdGhpcy5yZXBvcnRBcHBsaWNhdGlvblVzYWdlKCk7XG5cbiAgICAgICAgICAvLyBXZSBhbHNvIHdhbnQgdG8gc2VuZCB0aGUgcmVwb3J0IG5vdyBiZWNhdXNlIGludGVydmFscyBhbmQgdGltZW91dHMgYmUgc3RhbGxlZCB3aGVuIHRvbyBsb25nIGluIHRoZSBcImhpZGRlblwiIHN0YXRlXG4gICAgICAgICAgdGhpcy5zZW5kUmVwb3J0cygpO1xuICAgICAgICB9XG4gICAgICB9KTtcbiAgICB9XG4gICAgdGhpcy5zdGFydGVkID0gdHJ1ZTtcbiAgICB0aGlzLmFwcGxpY2F0aW9uVXNhZ2Uuc3RhcnQoKTtcbiAgfTtcblxuICBwcml2YXRlIGxvZyhtZXNzYWdlOiBhbnkpIHtcbiAgICBpZiAodGhpcy5kZWJ1Zykge1xuICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lXG4gICAgICBjb25zb2xlLmRlYnVnKG1lc3NhZ2UpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyByZXBvcnRVaVN0YXRzID0gKFxuICAgIGFwcE5hbWU6IHN0cmluZyxcbiAgICB0eXBlOiBVaVN0YXRzTWV0cmljVHlwZSxcbiAgICBldmVudE5hbWVzOiBzdHJpbmcgfCBzdHJpbmdbXSxcbiAgICBjb3VudD86IG51bWJlclxuICApID0+IHtcbiAgICBjb25zdCBtZXRyaWNzID0gd3JhcEFycmF5KGV2ZW50TmFtZXMpLm1hcCgoZXZlbnROYW1lKSA9PiB7XG4gICAgICB0aGlzLmxvZyhgJHt0eXBlfSBNZXRyaWMgLT4gKCR7YXBwTmFtZX06JHtldmVudE5hbWV9KTpgKTtcbiAgICAgIGNvbnN0IHJlcG9ydCA9IGNyZWF0ZVVpU3RhdHNNZXRyaWMoeyB0eXBlLCBhcHBOYW1lLCBldmVudE5hbWUsIGNvdW50IH0pO1xuICAgICAgdGhpcy5sb2cocmVwb3J0KTtcbiAgICAgIHJldHVybiByZXBvcnQ7XG4gICAgfSk7XG4gICAgdGhpcy5zYXZlVG9SZXBvcnQobWV0cmljcyk7XG4gIH07XG5cbiAgcHVibGljIHJlcG9ydFVzZXJBZ2VudCA9IChhcHBOYW1lOiBzdHJpbmcpID0+IHtcbiAgICB0aGlzLmxvZyhgUmVwb3J0aW5nIHVzZXItYWdlbnQuYCk7XG4gICAgY29uc3QgcmVwb3J0ID0gdHJhY2tVc2FnZUFnZW50KGFwcE5hbWUpO1xuICAgIHRoaXMuc2F2ZVRvUmVwb3J0KFtyZXBvcnRdKTtcbiAgfTtcblxuICBwdWJsaWMgcmVwb3J0QXBwbGljYXRpb25Vc2FnZShhcHBJZD86IHN0cmluZykge1xuICAgIHRoaXMubG9nKGBSZXBvcnRpbmcgYXBwbGljYXRpb24gY2hhbmdlZCB0byAke2FwcElkfWApO1xuICAgIHRoaXMubGFzdEFwcElkID0gYXBwSWQgfHwgdGhpcy5sYXN0QXBwSWQ7XG4gICAgLy8gY29uc3QgYXBwQ2hhbmdlZFJlcG9ydCA9IHRoaXMuYXBwbGljYXRpb25Vc2FnZS5hcHBDaGFuZ2VkKGFwcElkKTtcbiAgICAvLyBpZiAoYXBwQ2hhbmdlZFJlcG9ydCkgdGhpcy5zYXZlVG9SZXBvcnQoW2FwcENoYW5nZWRSZXBvcnRdKTtcbiAgfVxuXG4gIHB1YmxpYyBzZW5kUmVwb3J0cyA9IGFzeW5jICgpID0+IHtcbiAgICBpZiAoIXRoaXMucmVwb3J0TWFuYWdlci5pc1JlcG9ydEVtcHR5KCkpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIC8vIGF3YWl0IHRoaXMuaHR0cCh0aGlzLnJlcG9ydE1hbmFnZXIucmVwb3J0KTtcbiAgICAgICAgdGhpcy5mbHVzaFJlcG9ydCgpO1xuICAgICAgfSBjYXRjaCAoZXJyKSB7XG4gICAgICAgIHRoaXMubG9nKGBFcnJvciBTZW5kaW5nIE1ldHJpY3MgUmVwb3J0ICR7ZXJyfWApO1xuICAgICAgICB0aGlzLnJldHJ5Q291bnQgPSB0aGlzLnJldHJ5Q291bnQgKyAxO1xuICAgICAgICBjb25zdCB2ZXJzaW9uTWlzbWF0Y2ggPVxuICAgICAgICAgIHRoaXMucmVwb3J0TWFuYWdlci5yZXBvcnQucmVwb3J0VmVyc2lvbiAhPT0gUmVwb3J0TWFuYWdlci5SRVBPUlRfVkVSU0lPTjtcbiAgICAgICAgaWYgKHZlcnNpb25NaXNtYXRjaCB8fCB0aGlzLnJldHJ5Q291bnQgPiB0aGlzLm1heFJldHJpZXMpIHtcbiAgICAgICAgICB0aGlzLmZsdXNoUmVwb3J0KCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gICAgdGhpcy5zdGFydCgpO1xuICB9O1xufVxuIl0sIm1hcHBpbmdzIjoiOzs7QUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUEsU0FBU0EsU0FBUyxRQUFRLFFBQVE7QUFDbEMsU0FBaUJDLG1CQUFtQixFQUFFQyxlQUFlLFFBQTJCLFdBQVc7QUFFM0YsU0FBa0JDLG9CQUFvQixRQUFRLFdBQVc7QUFDekQsU0FBaUJDLGFBQWEsUUFBUSxVQUFVO0FBQ2hELFNBQVNDLGdCQUFnQixRQUFRLFdBQVc7QUFZNUMsT0FBTyxNQUFNQyxRQUFRLENBQUM7RUFhcEJDLFdBQVdBLENBQUNDLE1BQXNCLEVBQUU7SUFBQUMsZUFBQTtJQUFBQSxlQUFBO0lBQUFBLGVBQUE7SUFUcEM7SUFBQUEsZUFBQTtJQUFBQSxlQUFBO0lBQUFBLGVBQUE7SUFBQUEsZUFBQTtJQUFBQSxlQUFBLHFCQUtxQixDQUFDO0lBQUFBLGVBQUEscUJBQ1EsQ0FBQztJQUFBQSxlQUFBLGtCQUNiLEtBQUs7SUFBQUEsZUFBQSxnQkF3QlIsTUFBTTtNQUNuQixJQUFJLENBQUMsSUFBSSxDQUFDQyxRQUFRLEVBQUU7UUFDbEIsSUFBSSxDQUFDQSxRQUFRLEdBQUdDLFVBQVUsQ0FBQyxNQUFNO1VBQy9CLElBQUksQ0FBQ0QsUUFBUSxHQUFHRSxTQUFTO1VBQ3pCLElBQUksQ0FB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