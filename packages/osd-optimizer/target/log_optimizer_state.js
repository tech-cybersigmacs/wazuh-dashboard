"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.logOptimizerState = logOptimizerState;
var _util = require("util");
var _operators = require("rxjs/operators");
var _common = require("./common");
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

function logOptimizerState(log, config) {
  return (0, _common.pipeClosure)(update$ => {
    const bundleStates = new Map();
    const bundlesThatWereBuilt = new Set();
    let loggedInit = false;
    return update$.pipe((0, _operators.tap)(update => {
      const {
        event,
        state
      } = update;
      if ((event === null || event === void 0 ? void 0 : event.type) === 'worker stdio') {
        log.warning(`worker`, event.stream, event.line);
      }
      if ((event === null || event === void 0 ? void 0 : event.type) === 'bundle not cached') {
        log.debug(`[${event.bundle.id}] bundle not cached because [${event.reason}]${event.diff ? `, diff:\n${event.diff}` : ''}`);
      }
      if ((event === null || event === void 0 ? void 0 : event.type) === 'bundle cached') {
        log.debug(`[${event.bundle.id}] bundle cached`);
      }
      if ((event === null || event === void 0 ? void 0 : event.type) === 'worker started') {
        let moduleCount = 0;
        let workUnits = 0;
        for (const bundle of event.bundles) {
          var _bundle$cache$getModu, _bundle$cache$getWork;
          moduleCount += (_bundle$cache$getModu = bundle.cache.getModuleCount()) !== null && _bundle$cache$getModu !== void 0 ? _bundle$cache$getModu : NaN;
          workUnits += (_bundle$cache$getWork = bundle.cache.getWorkUnits()) !== null && _bundle$cache$getWork !== void 0 ? _bundle$cache$getWork : NaN;
        }
        log.info(`starting worker [${event.bundles.length} ${event.bundles.length === 1 ? 'bundle' : 'bundles'}]`);
        log.debug(`modules [${moduleCount}] work units [${workUnits}]`);
      }
      if (state.phase === 'reallocating') {
        log.debug(`changes detected...`);
        return;
      }
      if (state.phase === 'initialized') {
        if (!loggedInit) {
          loggedInit = true;
          log.info(`initialized, ${state.offlineBundles.length} bundles cached`);
          if (config.themeTags.length !== _common.ALL_THEMES.length) {
            log.warning(`only building [${config.themeTags}] themes, customize with the OSD_OPTIMIZER_THEMES environment variable`);
          }
        }
        return;
      }
      for (const {
        bundleId: id,
        type
      } of state.compilerStates) {
        const prevBundleState = bundleStates.get(id);
        if (type === prevBundleState) {
          continue;
        }
        if (type === 'running') {
          bundlesThatWereBuilt.add(id);
        }
        bundleStates.set(id, type);
        log.debug(`[${id}] state = "${type}"${type !== 'running' ? ` after ${state.durSec} sec` : ''}`);
      }
      if (state.phase === 'running' || state.phase === 'initializing') {
        return;
      }
      if (state.phase === 'issue') {
        log.error(`webpack compile errors`);
        log.indent(4);
        for (const b of state.compilerStates) {
          if (b.type === 'compiler issue') {
            log.error(`[${b.bundleId}] build`);
            log.indent(4);
            log.error(b.failure);
            log.indent(-4);
          }
        }
        log.indent(-4);
        return;
      }
      if (state.phase === 'success') {
        const buildCount = bundlesThatWereBuilt.size;
        bundlesThatWereBuilt.clear();
        if (state.offlineBundles.length && buildCount === 0) {
          log.success(`all bundles cached, success after ${state.durSec} sec`);
        } else {
          log.success(`${buildCount} bundles compiled successfully after ${state.durSec} sec` + (config.watch ? ', watching for changes' : ''));
        }
        return;
      }
      throw new Error(`unhandled optimizer message: ${(0, _util.inspect)(update)}`);
    }));
  });
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfdXRpbCIsInJlcXVpcmUiLCJfb3BlcmF0b3JzIiwiX2NvbW1vbiIsImxvZ09wdGltaXplclN0YXRlIiwibG9nIiwiY29uZmlnIiwicGlwZUNsb3N1cmUiLCJ1cGRhdGUkIiwiYnVuZGxlU3RhdGVzIiwiTWFwIiwiYnVuZGxlc1RoYXRXZXJlQnVpbHQiLCJTZXQiLCJsb2dnZWRJbml0IiwicGlwZSIsInRhcCIsInVwZGF0ZSIsImV2ZW50Iiwic3RhdGUiLCJ0eXBlIiwid2FybmluZyIsInN0cmVhbSIsImxpbmUiLCJkZWJ1ZyIsImJ1bmRsZSIsImlkIiwicmVhc29uIiwiZGlmZiIsIm1vZHVsZUNvdW50Iiwid29ya1VuaXRzIiwiYnVuZGxlcyIsIl9idW5kbGUkY2FjaGUkZ2V0TW9kdSIsIl9idW5kbGUkY2FjaGUkZ2V0V29yayIsImNhY2hlIiwiZ2V0TW9kdWxlQ291bnQiLCJOYU4iLCJnZXRXb3JrVW5pdHMiLCJpbmZvIiwibGVuZ3RoIiwicGhhc2UiLCJvZmZsaW5lQnVuZGxlcyIsInRoZW1lVGFncyIsIkFMTF9USEVNRVMiLCJidW5kbGVJZCIsImNvbXBpbGVyU3RhdGVzIiwicHJldkJ1bmRsZVN0YXRlIiwiZ2V0IiwiYWRkIiwic2V0IiwiZHVyU2VjIiwiZXJyb3IiLCJpbmRlbnQiLCJiIiwiZmFpbHVyZSIsImJ1aWxkQ291bnQiLCJzaXplIiwiY2xlYXIiLCJzdWNjZXNzIiwid2F0Y2giLCJFcnJvciIsImluc3BlY3QiXSwic291cmNlcyI6WyIuLi9zcmMvbG9nX29wdGltaXplcl9zdGF0ZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IGluc3BlY3QgfSBmcm9tICd1dGlsJztcblxuaW1wb3J0IHsgVG9vbGluZ0xvZyB9IGZyb20gJ0Bvc2QvZGV2LXV0aWxzJztcbmltcG9ydCB7IHRhcCB9IGZyb20gJ3J4anMvb3BlcmF0b3JzJztcblxuaW1wb3J0IHsgT3B0aW1pemVyQ29uZmlnIH0gZnJvbSAnLi9vcHRpbWl6ZXInO1xuaW1wb3J0IHsgT3B0aW1pemVyVXBkYXRlJCB9IGZyb20gJy4vcnVuX29wdGltaXplcic7XG5pbXBvcnQgeyBDb21waWxlck1zZywgcGlwZUNsb3N1cmUsIEFMTF9USEVNRVMgfSBmcm9tICcuL2NvbW1vbic7XG5cbmV4cG9ydCBmdW5jdGlvbiBsb2dPcHRpbWl6ZXJTdGF0ZShsb2c6IFRvb2xpbmdMb2csIGNvbmZpZzogT3B0aW1pemVyQ29uZmlnKSB7XG4gIHJldHVybiBwaXBlQ2xvc3VyZSgodXBkYXRlJDogT3B0aW1pemVyVXBkYXRlJCkgPT4ge1xuICAgIGNvbnN0IGJ1bmRsZVN0YXRlcyA9IG5ldyBNYXA8c3RyaW5nLCBDb21waWxlck1zZ1sndHlwZSddPigpO1xuICAgIGNvbnN0IGJ1bmRsZXNUaGF0V2VyZUJ1aWx0ID0gbmV3IFNldDxzdHJpbmc+KCk7XG4gICAgbGV0IGxvZ2dlZEluaXQgPSBmYWxzZTtcblxuICAgIHJldHVybiB1cGRhdGUkLnBpcGUoXG4gICAgICB0YXAoKHVwZGF0ZSkgPT4ge1xuICAgICAgICBjb25zdCB7IGV2ZW50LCBzdGF0ZSB9ID0gdXBkYXRlO1xuXG4gICAgICAgIGlmIChldmVudD8udHlwZSA9PT0gJ3dvcmtlciBzdGRpbycpIHtcbiAgICAgICAgICBsb2cud2FybmluZyhgd29ya2VyYCwgZXZlbnQuc3RyZWFtLCBldmVudC5saW5lKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChldmVudD8udHlwZSA9PT0gJ2J1bmRsZSBub3QgY2FjaGVkJykge1xuICAgICAgICAgIGxvZy5kZWJ1ZyhcbiAgICAgICAgICAgIGBbJHtldmVudC5idW5kbGUuaWR9XSBidW5kbGUgbm90IGNhY2hlZCBiZWNhdXNlIFske2V2ZW50LnJlYXNvbn1dJHtcbiAgICAgICAgICAgICAgZXZlbnQuZGlmZiA/IGAsIGRpZmY6XFxuJHtldmVudC5kaWZmfWAgOiAnJ1xuICAgICAgICAgICAgfWBcbiAgICAgICAgICApO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGV2ZW50Py50eXBlID09PSAnYnVuZGxlIGNhY2hlZCcpIHtcbiAgICAgICAgICBsb2cuZGVidWcoYFske2V2ZW50LmJ1bmRsZS5pZH1dIGJ1bmRsZSBjYWNoZWRgKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChldmVudD8udHlwZSA9PT0gJ3dvcmtlciBzdGFydGVkJykge1xuICAgICAgICAgIGxldCBtb2R1bGVDb3VudCA9IDA7XG4gICAgICAgICAgbGV0IHdvcmtVbml0cyA9IDA7XG4gICAgICAgICAgZm9yIChjb25zdCBidW5kbGUgb2YgZXZlbnQuYnVuZGxlcykge1xuICAgICAgICAgICAgbW9kdWxlQ291bnQgKz0gYnVuZGxlLmNhY2hlLmdldE1vZHVsZUNvdW50KCkgPz8gTmFOO1xuICAgICAgICAgICAgd29ya1VuaXRzICs9IGJ1bmRsZS5jYWNoZS5nZXRXb3JrVW5pdHMoKSA/PyBOYU47XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgbG9nLmluZm8oXG4gICAgICAgICAgICBgc3RhcnRpbmcgd29ya2VyIFske2V2ZW50LmJ1bmRsZXMubGVuZ3RofSAke1xuICAgICAgICAgICAgICBldmVudC5idW5kbGVzLmxlbmd0aCA9PT0gMSA/ICdidW5kbGUnIDogJ2J1bmRsZXMnXG4gICAgICAgICAgICB9XWBcbiAgICAgICAgICApO1xuICAgICAgICAgIGxvZy5kZWJ1ZyhgbW9kdWxlcyBbJHttb2R1bGVDb3VudH1dIHdvcmsgdW5pdHMgWyR7d29ya1VuaXRzfV1gKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChzdGF0ZS5waGFzZSA9PT0gJ3JlYWxsb2NhdGluZycpIHtcbiAgICAgICAgICBsb2cuZGVidWcoYGNoYW5nZXMgZGV0ZWN0ZWQuLi5gKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoc3RhdGUucGhhc2UgPT09ICdpbml0aWFsaXplZCcpIHtcbiAgICAgICAgICBpZiAoIWxvZ2dlZEluaXQpIHtcbiAgICAgICAgICAgIGxvZ2dlZEluaXQgPSB0cnVlO1xuICAgICAgICAgICAgbG9nLmluZm8oYGluaXRpYWxpemVkLCAke3N0YXRlLm9mZmxpbmVCdW5kbGVzLmxlbmd0aH0gYnVuZGxlcyBjYWNoZWRgKTtcbiAgICAgICAgICAgIGlmIChjb25maWcudGhlbWVUYWdzLmxlbmd0aCAhPT0gQUxMX1RIRU1FUy5sZW5ndGgpIHtcbiAgICAgICAgICAgICAgbG9nLndhcm5pbmcoXG4gICAgICAgICAgICAgICAgYG9ubHkgYnVpbGRpbmcgWyR7Y29uZmlnLnRoZW1lVGFnc31dIHRoZW1lcywgY3VzdG9taXplIHdpdGggdGhlIE9TRF9PUFRJTUlaRVJfVEhFTUVTIGVudmlyb25tZW50IHZhcmlhYmxlYFxuICAgICAgICAgICAgICApO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBmb3IgKGNvbnN0IHsgYnVuZGxlSWQ6IGlkLCB0eXBlIH0gb2Ygc3RhdGUuY29tcGlsZXJTdGF0ZXMpIHtcbiAgICAgICAgICBjb25zdCBwcmV2QnVuZGxlU3RhdGUgPSBidW5kbGVTdGF0ZXMuZ2V0KGlkKTtcblxuICAgICAgICAgIGlmICh0eXBlID09PSBwcmV2QnVuZGxlU3RhdGUpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIGlmICh0eXBlID09PSAncnVubmluZycpIHtcbiAgICAgICAgICAgIGJ1bmRsZXNUaGF0V2VyZUJ1aWx0LmFkZChpZCk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgYnVuZGxlU3RhdGVzLnNldChpZCwgdHlwZSk7XG4gICAgICAgICAgbG9nLmRlYnVnKFxuICAgICAgICAgICAgYFske2lkfV0gc3RhdGUgPSBcIiR7dHlwZX1cIiR7dHlwZSAhPT0gJ3J1bm5pbmcnID8gYCBhZnRlciAke3N0YXRlLmR1clNlY30gc2VjYCA6ICcnfWBcbiAgICAgICAgICApO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHN0YXRlLnBoYXNlID09PSAncnVubmluZycgfHwgc3RhdGUucGhhc2UgPT09ICdpbml0aWFsaXppbmcnKSB7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHN0YXRlLnBoYXNlID09PSAnaXNzdWUnKSB7XG4gICAgICAgICAgbG9nLmVycm9yKGB3ZWJwYWNrIGNvbXBpbGUgZXJyb3JzYCk7XG4gICAgICAgICAgbG9nLmluZGVudCg0KTtcbiAgICAgICAgICBmb3IgKGNvbnN0IGIgb2Ygc3RhdGUuY29tcGlsZXJTdGF0ZXMpIHtcbiAgICAgICAgICAgIGlmIChiLnR5cGUgPT09ICdjb21waWxlciBpc3N1ZScpIHtcbiAgICAgICAgICAgICAgbG9nLmVycm9yKGBbJHtiLmJ1bmRsZUlkfV0gYnVpbGRgKTtcbiAgICAgICAgICAgICAgbG9nLmluZGVudCg0KTtcbiAgICAgICAgICAgICAgbG9nLmVycm9yKGIuZmFpbHVyZSk7XG4gICAgICAgICAgICAgIGxvZy5pbmRlbnQoLTQpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgICBsb2cuaW5kZW50KC00KTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBpZiAoc3RhdGUucGhhc2UgPT09ICdzdWNjZXNzJykge1xuICAgICAgICAgIGNvbnN0IGJ1aWxkQ291bnQgPSBidW5kbGVzVGhhdFdlcmVCdWlsdC5zaXplO1xuICAgICAgICAgIGJ1bmRsZXNUaGF0V2VyZUJ1aWx0LmNsZWFyKCk7XG5cbiAgICAgICAgICBpZiAoc3RhdGUub2ZmbGluZUJ1bmRsZXMubGVuZ3RoICYmIGJ1aWxkQ291bnQgPT09IDApIHtcbiAgICAgICAgICAgIGxvZy5zdWNjZXNzKGBhbGwgYnVuZGxlcyBjYWNoZWQsIHN1Y2Nlc3MgYWZ0ZXIgJHtzdGF0ZS5kdXJTZWN9IHNlY2ApO1xuICAgICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICBsb2cuc3VjY2VzcyhcbiAgICAgICAgICAgICAgYCR7YnVpbGRDb3VudH0gYnVuZGxlcyBjb21waWxlZCBzdWNjZXNzZnVsbHkgYWZ0ZXIgJHtzdGF0ZS5kdXJTZWN9IHNlY2AgK1xuICAgICAgICAgICAgICAgIChjb25maWcud2F0Y2ggPyAnLCB3YXRjaGluZyBmb3IgY2hhbmdlcycgOiAnJylcbiAgICAgICAgICAgICk7XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGB1bmhhbmRsZWQgb3B0aW1pemVyIG1lc3NhZ2U6ICR7aW5zcGVjdCh1cGRhdGUpfWApO1xuICAgICAgfSlcbiAgICApO1xuICB9KTtcbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBOEJBLElBQUFBLEtBQUEsR0FBQUMsT0FBQTtBQUdBLElBQUFDLFVBQUEsR0FBQUQsT0FBQTtBQUlBLElBQUFFLE9BQUEsR0FBQUYsT0FBQTtBQXJDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBV08sU0FBU0csaUJBQWlCQSxDQUFDQyxHQUFlLEVBQUVDLE1BQXVCLEVBQUU7RUFDMUUsT0FBTyxJQUFBQyxtQkFBVyxFQUFFQyxPQUF5QixJQUFLO0lBQ2hELE1BQU1DLFlBQVksR0FBRyxJQUFJQyxHQUFHLENBQThCLENBQUM7SUFDM0QsTUFBTUMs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