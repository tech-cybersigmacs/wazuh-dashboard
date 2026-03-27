"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.MochaReporterProvider = MochaReporterProvider;
var _util = require("util");
var _mochaNext = _interopRequireDefault(require("mocha-next"));
var _devUtils = require("@osd/dev-utils");
var _moment = _interopRequireDefault(require("moment"));
var _dev = require("../../../../../../../src/dev");
var colors = _interopRequireWildcard(require("./colors"));
var symbols = _interopRequireWildcard(require("./symbols"));
var _ms = require("./ms");
var _write_epilogue = require("./write_epilogue");
var _log_cache = require("../../../../../../../src/dev/mocha/log_cache");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && Object.prototype.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }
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
function MochaReporterProvider({
  getService
}) {
  const log = getService('log');
  const config = getService('config');
  const failureMetadata = getService('failureMetadata');
  let originalLogWriters;
  let reporterCaptureStartTime;
  const failuresOverTime = [];
  return class MochaReporter extends _mochaNext.default.reporters.Base {
    constructor(runner, options) {
      super(runner, options);
      _defineProperty(this, "onStart", () => {
        if (config.get('mochaReporter.captureLogOutput')) {
          log.warning('debug logs are being captured, only error logs will be written to the console');
          reporterCaptureStartTime = (0, _moment.default)();
          originalLogWriters = log.getWriters();
          log.setWriters([new _devUtils.ToolingLogTextWriter({
            level: 'error',
            writeTo: process.stdout
          }), new _devUtils.ToolingLogTextWriter({
            level: 'debug',
            writeTo: {
              write: line => {
                // if the current runnable is a beforeEach hook then
                // `runner.suite` is set to the suite that defined the
                // hook, rather than the suite executing, so instead we
                // grab the suite from the test, but that's only available
                // when we are doing something test specific, so for global
                // hooks we fallback to `runner.suite`
                const currentSuite = this.runner.test ? this.runner.test.parent : this.runner.suite;

                // We are computing the difference between the time when this
                // reporter has started and the time when each line are being
                // logged in order to be able to label the test results log lines
                // with this relative time information
                const diffTimeSinceStart = (0, _moment.default)().diff(reporterCaptureStartTime);
                const readableDiffTimeSinceStart = `[${(0, _moment.default)(diffTimeSinceStart).format('HH:mm:ss')}] `;
                (0, _log_cache.recordLog)(currentSuite, `${readableDiffTimeSinceStart} ${line}`);
              }
            }
          })]);
        }
        log.write('');
      });
      _defineProperty(this, "onHookStart", hook => {
        log.write(`-> ${colors.suite(hook.title)}`);
        log.indent(2);
      });
      _defineProperty(this, "onHookEnd", () => {
        log.indent(-2);
      });
      _defineProperty(this, "onSuiteStart", suite => {
        if (!suite.root) {
          log.write('-: ' + colors.suite(suite.title));
        }
        log.indent(2);
      });
      _defineProperty(this, "onSuiteEnd", () => {
        if (log.indent(-2) === 0) {
          log.write('');
        }
      });
      _defineProperty(this, "onTestStart", test => {
        log.write(`-> ${test.title}`);
        log.indent(2);
      });
      _defineProperty(this, "onTestEnd", test => {
        (0, _log_cache.snapshotLogsForRunnable)(test);
        log.indent(-2);
      });
      _defineProperty(this, "onPending", test => {
        log.write('-> ' + colors.pending(test.title));
        log.indent(2);
      });
      _defineProperty(this, "onPass", test => {
        const time = colors.speed(test.speed, ` (${(0, _ms.ms)(test.duration)})`);
        const pass = colors.pass(`${symbols.ok} pass`);
        log.write(`- ${pass} ${time} "${test.fullTitle()}"`);
      });
      _defineProperty(this, "onFail", runnable => {
        // NOTE: this is super gross
        //
        //  - I started by trying to extract the Base.list() logic from mocha
        //    but it's a lot more complicated than this is horrible.
        //  - In order to fix the numbering and indentation we monkey-patch
        //    Mocha.reporters.Base.consoleLog and parse the logged output.
        //
        let output = '';
        const realLog = _mochaNext.default.reporters.Base.consoleLog;
        _mochaNext.default.reporters.Base.consoleLog = (...args) => output += `${(0, _util.format)(...args)}\n`;
        try {
          _mochaNext.default.reporters.Base.list([runnable]);
        } finally {
          _mochaNext.default.reporters.Base.consoleLog = realLog;
        }
        const outputLines = output.split('\n');
        const errorMarkerStart = outputLines.reduce((index, line, i) => {
          if (index >= 0) {
            return index;
          }
          return /Error:/.test(line) ? i : index;
        }, -1);
        const errorMessage = outputLines
        // drop the first ${errorMarkerStart} lines, (empty + test title)
        .slice(errorMarkerStart)
        // move leading colors behind leading spaces
        .map(line => line.replace(/^((?:\[.+m)+)(\s+)/, '$2$1')).map(line => ` ${line}`).join('\n');
        log.write(`- ${colors.fail(`${symbols.err} fail: ${runnable.fullTitle()}`)}` + '\n' + errorMessage);

        // Prefer to reuse the nice Mocha nested title format for final summary
        const nestedTitleFormat = outputLines.slice(1, errorMarkerStart).join('\n')
        // make sure to remove the list number
        .replace(/\d+\)/, '');
        failuresOverTime.push({
          title: nestedTitleFormat,
          error: errorMessage
        });

        // failed hooks trigger the `onFail(runnable)` callback, so we snapshot the logs for
        // them here. Tests will re-capture the snapshot in `onTestEnd()`
        (0, _log_cache.snapshotLogsForRunnable)(runnable);
      });
      _defineProperty(this, "onEnd", () => {
        if (originalLogWriters) {
          log.setWriters(originalLogWriters);
        }
        (0, _write_epilogue.writeEpilogue)(log, this.stats, failuresOverTime);
      });
      runner.on('start', this.onStart);
      runner.on('hook', this.onHookStart);
      runner.on('hook end', this.onHookEnd);
      runner.on('test', this.onTestStart);
      runner.on('suite', this.onSuiteStart);
      runner.on('pending', this.onPending);
      runner.on('pass', this.onPass);
      runner.on('fail', this.onFail);
      runner.on('test end', this.onTestEnd);
      runner.on('suite end', this.onSuiteEnd);
      runner.on('end', this.onEnd);
      if (config.get('junit.enabled') && config.get('junit.reportName')) {
        (0, _dev.setupJUnitReportGeneration)(runner, {
          reportName: config.get('junit.reportName'),
          getTestMetadata: t => failureMetadata.get(t)
        });
      }
    }
  };
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfdXRpbCIsInJlcXVpcmUiLCJfbW9jaGFOZXh0IiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsIl9kZXZVdGlscyIsIl9tb21lbnQiLCJfZGV2IiwiY29sb3JzIiwiX2ludGVyb3BSZXF1aXJlV2lsZGNhcmQiLCJzeW1ib2xzIiwiX21zIiwiX3dyaXRlX2VwaWxvZ3VlIiwiX2xvZ19jYWNoZSIsIl9nZXRSZXF1aXJlV2lsZGNhcmRDYWNoZSIsImUiLCJXZWFrTWFwIiwiciIsInQiLCJfX2VzTW9kdWxlIiwiZGVmYXVsdCIsImhhcyIsImdldCIsIm4iLCJfX3Byb3RvX18iLCJhIiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydHkiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IiLCJ1IiwicHJvdG90eXBlIiwiaGFzT3duUHJvcGVydHkiLCJjYWxsIiwiaSIsInNldCIsIm9iaiIsIl9kZWZpbmVQcm9wZXJ0eSIsImtleSIsInZhbHVlIiwiX3RvUHJvcGVydHlLZXkiLCJlbnVtZXJhYmxlIiwiY29uZmlndXJhYmxlIiwid3JpdGFibGUiLCJhcmciLCJfdG9QcmltaXRpdmUiLCJTdHJpbmciLCJpbnB1dCIsImhpbnQiLCJwcmltIiwiU3ltYm9sIiwidG9QcmltaXRpdmUiLCJ1bmRlZmluZWQiLCJyZXMiLCJUeXBlRXJyb3IiLCJOdW1iZXIiLCJNb2NoYVJlcG9ydGVyUHJvdmlkZXIiLCJnZXRTZXJ2aWNlIiwibG9nIiwiY29uZmlnIiwiZmFpbHVyZU1ldGFkYXRhIiwib3JpZ2luYWxMb2dXcml0ZXJzIiwicmVwb3J0ZXJDYXB0dXJlU3RhcnRUaW1lIiwiZmFpbHVyZXNPdmVyVGltZSIsIk1vY2hhUmVwb3J0ZXIiLCJNb2NoYSIsInJlcG9ydGVycyIsIkJhc2UiLCJjb25zdHJ1Y3RvciIsInJ1bm5lciIsIm9wdGlvbnMiLCJ3YXJuaW5nIiwibW9tZW50IiwiZ2V0V3JpdGVycyIsInNldFdyaXRlcnMiLCJUb29saW5nTG9nVGV4dFdyaXRlciIsImxldmVsIiwid3JpdGVUbyIsInByb2Nlc3MiLCJzdGRvdXQiLCJ3cml0ZSIsImxpbmUiLCJjdXJyZW50U3VpdGUiLCJ0ZXN0IiwicGFyZW50Iiwic3VpdGUiLCJkaWZmVGltZVNpbmNlU3RhcnQiLCJkaWZmIiwicmVhZGFibGVEaWZmVGltZVNpbmNlU3RhcnQiLCJmb3JtYXQiLCJyZWNvcmRMb2ciLCJob29rIiwidGl0bGUiLCJpbmRlbnQiLCJyb290Iiwic25hcHNob3RMb2dzRm9yUnVubmFibGUiLCJwZW5kaW5nIiwidGltZSIsInNwZWVkIiwibXMiLCJkdXJhdGlvbiIsInBhc3MiLCJvayIsImZ1bGxUaXRsZSIsInJ1bm5hYmxlIiwib3V0cHV0IiwicmVhbExvZyIsImNvbnNvbGVMb2ciLCJhcmdzIiwibGlzdCIsIm91dHB1dExpbmVzIiwic3BsaXQiLCJlcnJvck1hcmtlclN0YXJ0IiwicmVkdWNlIiwiaW5kZXgiLCJlcnJvck1lc3NhZ2UiLCJzbGljZSIsIm1hcCIsInJlcGxhY2UiLCJqb2luIiwiZmFpbCIsImVyciIsIm5lc3RlZFRpdGxlRm9ybWF0IiwicHVzaCIsImVycm9yIiwid3JpdGVFcGlsb2d1ZSIsInN0YXRzIiwib24iLCJvblN0YXJ0Iiwib25Ib29rU3RhcnQiLCJvbkhvb2tFbmQiLCJvblRlc3RTdGFydCIsIm9uU3VpdGVTdGFydCIsIm9uUGVuZGluZyIsIm9uUGFzcyIsIm9uRmFpbCIsIm9uVGVzdEVuZCIsIm9uU3VpdGVFbmQiLCJvbkVuZCIsInNldHVwSlVuaXRSZXBvcnRHZW5lcmF0aW9uIiwicmVwb3J0TmFtZSIsImdldFRlc3RNZXRhZGF0YSJdLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3NyYy9mdW5jdGlvbmFsX3Rlc3RfcnVubmVyL2xpYi9tb2NoYS9yZXBvcnRlci9yZXBvcnRlci5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IGZvcm1hdCB9IGZyb20gJ3V0aWwnO1xuXG5pbXBvcnQgTW9jaGEgZnJvbSAnbW9jaGEtbmV4dCc7XG5pbXBvcnQgeyBUb29saW5nTG9nVGV4dFdyaXRlciB9IGZyb20gJ0Bvc2QvZGV2LXV0aWxzJztcbmltcG9ydCBtb21lbnQgZnJvbSAnbW9tZW50JztcblxuaW1wb3J0IHsgc2V0dXBKVW5pdFJlcG9ydEdlbmVyYXRpb24gfSBmcm9tICcuLi8uLi8uLi8uLi8uLi8uLi8uLi9zcmMvZGV2JztcbmltcG9ydCAqIGFzIGNvbG9ycyBmcm9tICcuL2NvbG9ycyc7XG5pbXBvcnQgKiBhcyBzeW1ib2xzIGZyb20gJy4vc3ltYm9scyc7XG5pbXBvcnQgeyBtcyB9IGZyb20gJy4vbXMnO1xuaW1wb3J0IHsgd3JpdGVFcGlsb2d1ZSB9IGZyb20gJy4vd3JpdGVfZXBpbG9ndWUnO1xuaW1wb3J0IHsgcmVjb3JkTG9nLCBzbmFwc2hvdExvZ3NGb3JSdW5uYWJsZSB9IGZyb20gJy4uLy4uLy4uLy4uLy4uLy4uLy4uL3NyYy9kZXYvbW9jaGEvbG9nX2NhY2hlJztcblxuZXhwb3J0IGZ1bmN0aW9uIE1vY2hhUmVwb3J0ZXJQcm92aWRlcih7IGdldFNlcnZpY2UgfSkge1xuICBjb25zdCBsb2cgPSBnZXRTZXJ2aWNlKCdsb2cnKTtcbiAgY29uc3QgY29uZmlnID0gZ2V0U2VydmljZSgnY29uZmlnJyk7XG4gIGNvbnN0IGZhaWx1cmVNZXRhZGF0YSA9IGdldFNlcnZpY2UoJ2ZhaWx1cmVNZXRhZGF0YScpO1xuICBsZXQgb3JpZ2luYWxMb2dXcml0ZXJzO1xuICBsZXQgcmVwb3J0ZXJDYXB0dXJlU3RhcnRUaW1lO1xuXG4gIGNvbnN0IGZhaWx1cmVzT3ZlclRpbWUgPSBbXTtcblxuICByZXR1cm4gY2xhc3MgTW9jaGFSZXBvcnRlciBleHRlbmRzIE1vY2hhLnJlcG9ydGVycy5CYXNlIHtcbiAgICBjb25zdHJ1Y3RvcihydW5uZXIsIG9wdGlvbnMpIHtcbiAgICAgIHN1cGVyKHJ1bm5lciwgb3B0aW9ucyk7XG4gICAgICBydW5uZXIub24oJ3N0YXJ0JywgdGhpcy5vblN0YXJ0KTtcbiAgICAgIHJ1bm5lci5vbignaG9vaycsIHRoaXMub25Ib29rU3RhcnQpO1xuICAgICAgcnVubmVyLm9uKCdob29rIGVuZCcsIHRoaXMub25Ib29rRW5kKTtcbiAgICAgIHJ1bm5lci5vbigndGVzdCcsIHRoaXMub25UZXN0U3RhcnQpO1xuICAgICAgcnVubmVyLm9uKCdzdWl0ZScsIHRoaXMub25TdWl0ZVN0YXJ0KTtcbiAgICAgIHJ1bm5lci5vbigncGVuZGluZycsIHRoaXMub25QZW5kaW5nKTtcbiAgICAgIHJ1bm5lci5vbigncGFzcycsIHRoaXMub25QYXNzKTtcbiAgICAgIHJ1bm5lci5vbignZmFpbCcsIHRoaXMub25GYWlsKTtcbiAgICAgIHJ1bm5lci5vbigndGVzdCBlbmQnLCB0aGlzLm9uVGVzdEVuZCk7XG4gICAgICBydW5uZXIub24oJ3N1aXRlIGVuZCcsIHRoaXMub25TdWl0ZUVuZCk7XG4gICAgICBydW5uZXIub24oJ2VuZCcsIHRoaXMub25FbmQpO1xuXG4gICAgICBpZiAoY29uZmlnLmdldCgnanVuaXQuZW5hYmxlZCcpICYmIGNvbmZpZy5nZXQoJ2p1bml0LnJlcG9ydE5hbWUnKSkge1xuICAgICAgICBzZXR1cEpVbml0UmVwb3J0R2VuZXJhdGlvbihydW5uZXIsIHtcbiAgICAgICAgICByZXBvcnROYW1lOiBjb25maWcuZ2V0KCdqdW5pdC5yZXBvcnROYW1lJyksXG4gICAgICAgICAgZ2V0VGVzdE1ldGFkYXRhOiAodCkgPT4gZmFpbHVyZU1ldGFkYXRhLmdldCh0KSxcbiAgICAgICAgfSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgb25TdGFydCA9ICgpID0+IHtcbiAgICAgIGlmIChjb25maWcuZ2V0KCdtb2NoYVJlcG9ydGVyLmNhcHR1cmVMb2dPdXRwdXQnKSkge1xuICAgICAgICBsb2cud2FybmluZyhcbiAgICAgICAgICAnZGVidWcgbG9ncyBhcmUgYmVpbmcgY2FwdHVyZWQsIG9ubHkgZXJyb3IgbG9ncyB3aWxsIGJlIHdyaXR0ZW4gdG8gdGhlIGNvbnNvbGUnXG4gICAgICAgICk7XG5cbiAgICAgICAgcmVwb3J0ZXJDYXB0dXJlU3RhcnRUaW1lID0gbW9tZW50KCk7XG4gICAgICAgIG9yaWdpbmFsTG9nV3JpdGVycyA9IGxvZy5nZXRXcml0ZXJzKCk7XG5cbiAgICAgICAgbG9nLnNldFdyaXRlcnMoW1xuICAgICAgICAgIG5ldyBUb29saW5nTG9nVGV4dFdyaXRlcih7XG4gICAgICAgICAgICBsZXZlbDogJ2Vycm9yJyxcbiAgICAgICAgICAgIHdyaXRlVG86IHByb2Nlc3Muc3Rkb3V0LFxuICAgICAgICAgIH0pLFxuICAgICAgICAgIG5ldyBUb29saW5nTG9nVGV4dFdyaXRlcih7XG4gICAgICAgICAgICBsZXZlbDogJ2RlYnVnJyxcbiAgICAgICAgICAgIHdyaXRlVG86IHtcbiAgICAgICAgICAgICAgd3JpdGU6IChsaW5lKSA9PiB7XG4gICAgICAgICAgICAgICAgLy8gaWYgdGhlIGN1cnJlbnQgcnVubmFibGUgaXMgYSBiZWZvcmVFYWNoIGhvb2sgdGhlblxuICAgICAgICAgICAgICAgIC8vIGBydW5uZXIuc3VpdGVgIGlzIHNldCB0byB0aGUgc3VpdGUgdGhhdCBkZWZpbmVkIHRoZVxuICAgICAgICAgICAgICAgIC8vIGhvb2ssIHJhdGhlciB0aGFuIHRoZSBzdWl0ZSBleGVjdXRpbmcsIHNvIGluc3RlYWQgd2VcbiAgICAgICAgICAgICAgICAvLyBncmFiIHRoZSBzdWl0ZSBmcm9tIHRoZSB0ZXN0LCBidXQgdGhhdCdzIG9ubHkgYXZhaWxhYmxlXG4gICAgICAgICAgICAgICAgLy8gd2hlbiB3ZSBhcmUgZG9pbmcgc29tZXRoaW5nIHRlc3Qgc3BlY2lmaWMsIHNvIGZvciBnbG9iYWxcbiAgICAgICAgICAgICAgICAvLyBob29rcyB3ZSBmYWxsYmFjayB0byBgcnVubmVyLnN1aXRlYFxuICAgICAgICAgICAgICAgIGNvbnN0IGN1cnJlbnRTdWl0ZSA9IHRoaXMucnVubmVyLnRlc3QgPyB0aGlzLnJ1bm5lci50ZXN0LnBhcmVudCA6IHRoaXMucnVubmVyLnN1aXRlO1xuXG4gICAgICAgICAgICAgICAgLy8gV2UgYXJlIGNvbXB1dGluZyB0aGUgZGlmZmVyZW5jZSBiZXR3ZWVuIHRoZSB0aW1lIHdoZW4gdGhpc1xuICAgICAgICAgICAgICAgIC8vIHJlcG9ydGVyIGhhcyBzdGFydGVkIGFuZCB0aGUgdGltZSB3aGVuIGVhY2ggbGluZSBhcmUgYmVpbmdcbiAgICAgICAgICAgICAgICAvLyBsb2dnZWQgaW4gb3JkZXIgdG8gYmUgYWJsZSB0byBsYWJlbCB0aGUgdGVzdCByZXN1bHRzIGxvZyBsaW5lc1xuICAgICAgICAgICAgICAgIC8vIHdpdGggdGhpcyByZWxhdGl2ZSB0aW1lIGluZm9ybWF0aW9uXG4gICAgICAgICAgICAgICAgY29uc3QgZGlmZlRpbWVTaW5jZVN0YXJ0ID0gbW9tZW50KCkuZGlmZihyZXBvcnRlckNhcHR1cmVTdGFydFRpbWUpO1xuICAgICAgICAgICAgICAgIGNvbnN0IHJlYWRhYmxlRGlmZlRpbWVTaW5jZVN0YXJ0ID0gYFske21vbWVudChkaWZmVGltZVNpbmNlU3RhcnQpLmZvcm1hdChcbiAgICAgICAgICAgICAgICAgICdISDptbTpzcydcbiAgICAgICAgICAgICAgICApfV0gYDtcblxuICAgICAgICAgICAgICAgIHJlY29yZExvZyhjdXJyZW50U3VpdGUsIGAke3JlYWRhYmxlRGlmZlRpbWVTaW5jZVN0YXJ0fSAke2xpbmV9YCk7XG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0pLFxuICAgICAgICBdKTtcbiAgICAgIH1cblxuICAgICAgbG9nLndyaXRlKCcnKTtcbiAgICB9O1xuXG4gICAgb25Ib29rU3RhcnQgPSAoaG9vaykgPT4ge1xuICAgICAgbG9nLndyaXRlKGAtPiAke2NvbG9ycy5zdWl0ZShob29rLnRpdGxlKX1gKTtcbiAgICAgIGxvZy5pbmRlbnQoMik7XG4gICAgfTtcblxuICAgIG9uSG9va0VuZCA9ICgpID0+IHtcbiAgICAgIGxvZy5pbmRlbnQoLTIpO1xuICAgIH07XG5cbiAgICBvblN1aXRlU3RhcnQgPSAoc3VpdGUpID0+IHtcbiAgICAgIGlmICghc3VpdGUucm9vdCkge1xuICAgICAgICBsb2cud3JpdGUoJy06ICcgKyBjb2xvcnMuc3VpdGUoc3VpdGUudGl0bGUpKTtcbiAgICAgIH1cblxuICAgICAgbG9nLmluZGVudCgyKTtcbiAgICB9O1xuXG4gICAgb25TdWl0ZUVuZCA9ICgpID0+IHtcbiAgICAgIGlmIChsb2cuaW5kZW50KC0yKSA9PT0gMCkge1xuICAgICAgICBsb2cud3JpdGUoJycpO1xuICAgICAgfVxuICAgIH07XG5cbiAgICBvblRlc3RTdGFydCA9ICh0ZXN0KSA9PiB7XG4gICAgICBsb2cud3JpdGUoYC0+ICR7dGVzdC50aXRsZX1gKTtcbiAgICAgIGxvZy5pbmRlbnQoMik7XG4gICAgfTtcblxuICAgIG9uVGVzdEVuZCA9ICh0ZXN0KSA9PiB7XG4gICAgICBzbmFwc2hvdExvZ3NGb3JSdW5uYWJsZSh0ZXN0KTtcbiAgICAgIGxvZy5pbmRlbnQoLTIpO1xuICAgIH07XG5cbiAgICBvblBlbmRpbmcgPSAodGVzdCkgPT4ge1xuICAgICAgbG9nLndyaXRlKCctPiAnICsgY29sb3JzLnBlbmRpbmcodGVzdC50aXRsZSkpO1xuICAgICAgbG9nLmluZGVudCgyKTtcbiAgICB9O1xuXG4gICAgb25QYXNzID0gKHRlc3QpID0+IHtcbiAgICAgIGNvbnN0IHRpbWUgPSBjb2xvcnMuc3BlZWQodGVzdC5zcGVlZCwgYCAoJHttcyh0ZXN0LmR1cmF0aW9uKX0pYCk7XG4gICAgICBjb25zdCBwYXNzID0gY29sb3JzLnBhc3MoYCR7c3ltYm9scy5va30gcGFzc2ApO1xuICAgICAgbG9nLndyaXRlKGAtICR7cGFzc30gJHt0aW1lfSBcIiR7dGVzdC5mdWxsVGl0bGUoKX1cImApO1xuICAgIH07XG5cbiAgICBvbkZhaWwgPSAocnVubmFibGUpID0+IHtcbiAgICAgIC8vIE5PVEU6IHRoaXMgaXMgc3VwZXIgZ3Jvc3NcbiAgICAgIC8vXG4gICAgICAvLyAgLSBJIHN0YXJ0ZWQgYnkgdHJ5aW5nIHRvIGV4dHJhY3QgdGhlIEJhc2UubGlzdCgpIGxvZ2ljIGZyb20gbW9jaGFcbiAgICAgIC8vICAgIGJ1dCBpdCdzIGEgbG90IG1vcmUgY29tcGxpY2F0ZWQgdGhhbiB0aGlzIGlzIGhvcnJpYmxlLlxuICAgICAgLy8gIC0gSW4gb3JkZXIgdG8gZml4IHRoZSBudW1iZXJpbmcgYW5kIGluZGVudGF0aW9uIHdlIG1vbmtleS1wYXRjaFxuICAgICAgLy8gICAgTW9jaGEucmVwb3J0ZXJzLkJhc2UuY29uc29sZUxvZyBhbmQgcGFyc2UgdGhlIGxvZ2dlZCBvdXRwdXQuXG4gICAgICAvL1xuICAgICAgbGV0IG91dHB1dCA9ICcnO1xuICAgICAgY29uc3QgcmVhbExvZyA9IE1vY2hhLnJlcG9ydGVycy5CYXNlLmNvbnNvbGVMb2c7XG4gICAgICBNb2NoYS5yZXBvcnRlcnMuQmFzZS5jb25zb2xlTG9nID0gKC4uLmFyZ3MpID0+IChvdXRwdXQgKz0gYCR7Zm9ybWF0KC4uLmFyZ3MpfVxcbmApO1xuICAgICAgdHJ5IHtcbiAgICAgICAgTW9jaGEucmVwb3J0ZXJzLkJhc2UubGlzdChbcnVubmFibGVdKTtcbiAgICAgIH0gZmluYWxseSB7XG4gICAgICAgIE1vY2hhLnJlcG9ydGVycy5CYXNlLmNvbnNvbGVMb2cgPSByZWFsTG9nO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBvdXRwdXRMaW5lcyA9IG91dHB1dC5zcGxpdCgnXFxuJyk7XG5cbiAgICAgIGNvbnN0IGVycm9yTWFya2VyU3RhcnQgPSBvdXRwdXRMaW5lcy5yZWR1Y2UoKGluZGV4LCBsaW5lLCBpKSA9PiB7XG4gICAgICAgIGlmIChpbmRleCA+PSAwKSB7XG4gICAgICAgICAgcmV0dXJuIGluZGV4O1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiAvRXJyb3I6Ly50ZXN0KGxpbmUpID8gaSA6IGluZGV4O1xuICAgICAgfSwgLTEpO1xuXG4gICAgICBjb25zdCBlcnJvck1lc3NhZ2UgPSBvdXRwdXRMaW5lc1xuICAgICAgICAvLyBkcm9wIHRoZSBmaXJzdCAke2Vycm9yTWFya2VyU3RhcnR9IGxpbmVzLCAoZW1wdHkgKyB0ZXN0IHRpdGxlKVxuICAgICAgICAuc2xpY2UoZXJyb3JNYXJrZXJTdGFydClcbiAgICAgICAgLy8gbW92ZSBsZWFkaW5nIGNvbG9ycyBiZWhpbmQgbGVhZGluZyBzcGFjZXNcbiAgICAgICAgLm1hcCgobGluZSkgPT4gbGluZS5yZXBsYWNlKC9eKCg/Olx1MDAxYlxcWy4rbSkrKShcXHMrKS8sICckMiQxJykpXG4gICAgICAgIC5tYXAoKGxpbmUpID0+IGAgJHtsaW5lfWApXG4gICAgICAgIC5qb2luKCdcXG4nKTtcblxuICAgICAgbG9nLndyaXRlKFxuICAgICAgICBgLSAke2NvbG9ycy5mYWlsKGAke3N5bWJvbHMuZXJyfSBmYWlsOiAke3J1bm5hYmxlLmZ1bGxUaXRsZSgpfWApfWAgKyAnXFxuJyArIGVycm9yTWVzc2FnZVxuICAgICAgKTtcblxuICAgICAgLy8gUHJlZmVyIHRvIHJldXNlIHRoZSBuaWNlIE1vY2hhIG5lc3RlZCB0aXRsZSBmb3JtYXQgZm9yIGZpbmFsIHN1bW1hcnlcbiAgICAgIGNvbnN0IG5lc3RlZFRpdGxlRm9ybWF0ID0gb3V0cHV0TGluZXNcbiAgICAgICAgLnNsaWNlKDEsIGVycm9yTWFya2VyU3RhcnQpXG4gICAgICAgIC5qb2luKCdcXG4nKVxuICAgICAgICAvLyBtYWtlIHN1cmUgdG8gcmVtb3ZlIHRoZSBsaXN0IG51bWJlclxuICAgICAgICAucmVwbGFjZSgvXFxkK1xcKS8sICcnKTtcblxuICAgICAgZmFpbHVyZXNPdmVyVGltZS5wdXNoKHtcbiAgICAgICAgdGl0bGU6IG5lc3RlZFRpdGxlRm9ybWF0LFxuICAgICAgICBlcnJvcjogZXJyb3JNZXNzYWdlLFxuICAgICAgfSk7XG5cbiAgICAgIC8vIGZhaWxlZCBob29rcyB0cmlnZ2VyIHRoZSBgb25GYWlsKHJ1bm5hYmxlKWAgY2FsbGJhY2ssIHNvIHdlIHNuYXBzaG90IHRoZSBsb2dzIGZvclxuICAgICAgLy8gdGhlbSBoZXJlLiBUZXN0cyB3aWxsIHJlLWNhcHR1cmUgdGhlIHNuYXBzaG90IGluIGBvblRlc3RFbmQoKWBcbiAgICAgIHNuYXBzaG90TG9nc0ZvclJ1bm5hYmxlKHJ1bm5hYmxlKTtcbiAgICB9O1xuXG4gICAgb25FbmQgPSAoKSA9PiB7XG4gICAgICBpZiAob3JpZ2luYWxMb2dXcml0ZXJzKSB7XG4gICAgICAgIGxvZy5zZXRXcml0ZXJzKG9yaWdpbmFsTG9nV3JpdGVycyk7XG4gICAgICB9XG5cbiAgICAgIHdyaXRlRXBpbG9ndWUobG9nLCB0aGlzLnN0YXRzLCBmYWlsdXJlc092ZXJUaW1lKTtcbiAgICB9O1xuICB9O1xufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7QUE4QkEsSUFBQUEsS0FBQSxHQUFBQyxPQUFBO0FBRUEsSUFBQUMsVUFBQSxHQUFBQyxzQkFBQSxDQUFBRixPQUFBO0FBQ0EsSUFBQUcsU0FBQSxHQUFBSCxPQUFBO0FBQ0EsSUFBQUksT0FBQSxHQUFBRixzQkFBQSxDQUFBRixPQUFBO0FBRUEsSUFBQUssSUFBQSxHQUFBTCxPQUFBO0FBQ0EsSUFBQU0sTUFBQSxHQUFBQyx1QkFBQSxDQUFBUCxPQUFBO0FBQ0EsSUFBQVEsT0FBQSxHQUFBRCx1QkFBQSxDQUFBUCxPQUFBO0FBQ0EsSUFBQVMsR0FBQSxHQUFBVCxPQUFBO0FBQ0EsSUFBQVUsZUFBQSxHQUFBVixPQUFBO0FBQ0EsSUFBQVcsVUFBQSxHQUFBWCxPQUFBO0FBQWtHLFNBQUFZLHlCQUFBQyxDQUFBLDZCQUFBQyxPQUFBLG1CQUFBQyxDQUFBLE9BQUFELE9BQUEsSUFBQUUsQ0FBQSxPQUFBRixPQUFBLFlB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