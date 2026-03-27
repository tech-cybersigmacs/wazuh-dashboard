"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.observeContainerRunning = observeContainerRunning;
var _execa = _interopRequireDefault(require("execa"));
var Rx = _interopRequireWildcard(require("rxjs"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && Object.prototype.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }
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
 * Create an observable that errors if a docker
 * container exits before being unsubscribed
 */
function observeContainerRunning(name, containerId, log) {
  return new Rx.Observable(subscriber => {
    log.debug(`[docker:${name}] watching container for exit status [${containerId}]`);
    const exitCodeProc = (0, _execa.default)('docker', ['wait', containerId]);
    let exitCode = null;
    exitCodeProc.then(({
      stdout
    }) => {
      exitCode = Number.parseInt(stdout.trim(), 10);
      if (Number.isFinite(exitCode)) {
        subscriber.error(new Error(`container [id=${containerId}] unexpectedly exitted with code ${exitCode}`));
      } else {
        subscriber.error(new Error(`unable to parse exit code from output of "docker wait": ${stdout}`));
      }
    }).catch(error => {
      if (error !== null && error !== void 0 && error.killed) {
        // ignore errors thrown because the process was killed
        subscriber.complete();
        return;
      }
      subscriber.error(new Error(`failed to monitor process with "docker wait": ${error.message}`));
    });
    return () => {
      exitCodeProc.kill('SIGKILL');
    };
  });
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfZXhlY2EiLCJfaW50ZXJvcFJlcXVpcmVEZWZhdWx0IiwicmVxdWlyZSIsIlJ4IiwiX2ludGVyb3BSZXF1aXJlV2lsZGNhcmQiLCJfZ2V0UmVxdWlyZVdpbGRjYXJkQ2FjaGUiLCJlIiwiV2Vha01hcCIsInIiLCJ0IiwiX19lc01vZHVsZSIsImRlZmF1bHQiLCJoYXMiLCJnZXQiLCJuIiwiX19wcm90b19fIiwiYSIsIk9iamVjdCIsImRlZmluZVByb3BlcnR5IiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yIiwidSIsInByb3RvdHlwZSIsImhhc093blByb3BlcnR5IiwiY2FsbCIsImkiLCJzZXQiLCJvYmoiLCJvYnNlcnZlQ29udGFpbmVyUnVubmluZyIsIm5hbWUiLCJjb250YWluZXJJZCIsImxvZyIsIk9ic2VydmFibGUiLCJzdWJzY3JpYmVyIiwiZGVidWciLCJleGl0Q29kZVByb2MiLCJleGVjYSIsImV4aXRDb2RlIiwidGhlbiIsInN0ZG91dCIsIk51bWJlciIsInBhcnNlSW50IiwidHJpbSIsImlzRmluaXRlIiwiZXJyb3IiLCJFcnJvciIsImNhdGNoIiwia2lsbGVkIiwiY29tcGxldGUiLCJtZXNzYWdlIiwia2lsbCJdLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9mdW5jdGlvbmFsX3Rlc3RfcnVubmVyL2xpYi9kb2NrZXJfc2VydmVycy9jb250YWluZXJfcnVubmluZy50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCBleGVjYSBmcm9tICdleGVjYSc7XG5pbXBvcnQgKiBhcyBSeCBmcm9tICdyeGpzJztcbmltcG9ydCB7IFRvb2xpbmdMb2cgfSBmcm9tICdAb3NkL2Rldi11dGlscyc7XG5cbi8qKlxuICogQ3JlYXRlIGFuIG9ic2VydmFibGUgdGhhdCBlcnJvcnMgaWYgYSBkb2NrZXJcbiAqIGNvbnRhaW5lciBleGl0cyBiZWZvcmUgYmVpbmcgdW5zdWJzY3JpYmVkXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBvYnNlcnZlQ29udGFpbmVyUnVubmluZyhuYW1lOiBzdHJpbmcsIGNvbnRhaW5lcklkOiBzdHJpbmcsIGxvZzogVG9vbGluZ0xvZykge1xuICByZXR1cm4gbmV3IFJ4Lk9ic2VydmFibGUoKHN1YnNjcmliZXIpID0+IHtcbiAgICBsb2cuZGVidWcoYFtkb2NrZXI6JHtuYW1lfV0gd2F0Y2hpbmcgY29udGFpbmVyIGZvciBleGl0IHN0YXR1cyBbJHtjb250YWluZXJJZH1dYCk7XG5cbiAgICBjb25zdCBleGl0Q29kZVByb2MgPSBleGVjYSgnZG9ja2VyJywgWyd3YWl0JywgY29udGFpbmVySWRdKTtcblxuICAgIGxldCBleGl0Q29kZTogRXJyb3IgfCBudW1iZXIgfCBudWxsID0gbnVsbDtcbiAgICBleGl0Q29kZVByb2NcbiAgICAgIC50aGVuKCh7IHN0ZG91dCB9KSA9PiB7XG4gICAgICAgIGV4aXRDb2RlID0gTnVtYmVyLnBhcnNlSW50KHN0ZG91dC50cmltKCksIDEwKTtcblxuICAgICAgICBpZiAoTnVtYmVyLmlzRmluaXRlKGV4aXRDb2RlKSkge1xuICAgICAgICAgIHN1YnNjcmliZXIuZXJyb3IoXG4gICAgICAgICAgICBuZXcgRXJyb3IoYGNvbnRhaW5lciBbaWQ9JHtjb250YWluZXJJZH1dIHVuZXhwZWN0ZWRseSBleGl0dGVkIHdpdGggY29kZSAke2V4aXRDb2RlfWApXG4gICAgICAgICAgKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBzdWJzY3JpYmVyLmVycm9yKFxuICAgICAgICAgICAgbmV3IEVycm9yKGB1bmFibGUgdG8gcGFyc2UgZXhpdCBjb2RlIGZyb20gb3V0cHV0IG9mIFwiZG9ja2VyIHdhaXRcIjogJHtzdGRvdXR9YClcbiAgICAgICAgICApO1xuICAgICAgICB9XG4gICAgICB9KVxuICAgICAgLmNhdGNoKChlcnJvcikgPT4ge1xuICAgICAgICBpZiAoZXJyb3I/LmtpbGxlZCkge1xuICAgICAgICAgIC8vIGlnbm9yZSBlcnJvcnMgdGhyb3duIGJlY2F1c2UgdGhlIHByb2Nlc3Mgd2FzIGtpbGxlZFxuICAgICAgICAgIHN1YnNjcmliZXIuY29tcGxldGUoKTtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICBzdWJzY3JpYmVyLmVycm9yKFxuICAgICAgICAgIG5ldyBFcnJvcihgZmFpbGVkIHRvIG1vbml0b3IgcHJvY2VzcyB3aXRoIFwiZG9ja2VyIHdhaXRcIjogJHtlcnJvci5tZXNzYWdlfWApXG4gICAgICAgICk7XG4gICAgICB9KTtcblxuICAgIHJldHVybiAoKSA9PiB7XG4gICAgICBleGl0Q29kZVByb2Mua2lsbCgnU0lHS0lMTCcpO1xuICAgIH07XG4gIH0pO1xufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7QUE4QkEsSUFBQUEsTUFBQSxHQUFBQyxzQkFBQSxDQUFBQyxPQUFBO0FBQ0EsSUFBQUMsRUFBQSxHQUFBQyx1QkFBQSxDQUFBRixPQUFBO0FBQTJCLFNBQUFHLHlCQUFBQyxDQUFBLDZCQUFBQyxPQUFBLG1CQUFBQyxDQUFBLE9BQUFELE9BQUEsSUFBQUUsQ0FBQSxPQUFBRixPQUFBLFlBQUFGLHdCQUFBLFlBQUFBLENBQUFDLENBQUEsV0FBQUEsQ0FBQSxHQUFBRyxDQUFBLEdBQUFELENBQUEsS0FBQUYsQ0FBQTtBQUFBLFNBQUFGLHdCQUFBRSxDQUFBLEVBQUFFLENBQUEsU0FBQUEsQ0FBQSxJQUFBRixDQUFBLElBQUFBLENBQUEsQ0FBQUksVUFBQSxTQUFBSixDQUFBLGVBQUFBLENBQUEsdUJBQUFBLENBQUEseUJBQUFBLENBQUEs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