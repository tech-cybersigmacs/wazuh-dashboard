"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.writeEpilogue = writeEpilogue;
var colors = _interopRequireWildcard(require("./colors"));
var _ms = require("./ms");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && Object.prototype.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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

function writeEpilogue(log, stats, failuresDetail) {
  // header
  log.write('');

  // passes
  log.write(`${colors.pass('%d passing')} (%s)`, stats.passes || 0, (0, _ms.ms)(stats.duration));

  // pending
  if (stats.pending) {
    log.write(colors.pending('%d pending'), stats.pending);
  }

  // failures
  if (stats.failures) {
    log.write('%d failing', stats.failures);
    log.write('');
    failuresDetail.forEach(({
      title,
      error
    }, i) => {
      log.write('%d) %s', i + 1, title);
      log.write('');
      log.write('%s', error);
    });
  }

  // footer
  log.write('');
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJjb2xvcnMiLCJfaW50ZXJvcFJlcXVpcmVXaWxkY2FyZCIsInJlcXVpcmUiLCJfbXMiLCJfZ2V0UmVxdWlyZVdpbGRjYXJkQ2FjaGUiLCJlIiwiV2Vha01hcCIsInIiLCJ0IiwiX19lc01vZHVsZSIsImRlZmF1bHQiLCJoYXMiLCJnZXQiLCJuIiwiX19wcm90b19fIiwiYSIsIk9iamVjdCIsImRlZmluZVByb3BlcnR5IiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yIiwidSIsInByb3RvdHlwZSIsImhhc093blByb3BlcnR5IiwiY2FsbCIsImkiLCJzZXQiLCJ3cml0ZUVwaWxvZ3VlIiwibG9nIiwic3RhdHMiLCJmYWlsdXJlc0RldGFpbCIsIndyaXRlIiwicGFzcyIsInBhc3NlcyIsIm1zIiwiZHVyYXRpb24iLCJwZW5kaW5nIiwiZmFpbHVyZXMiLCJmb3JFYWNoIiwidGl0bGUiLCJlcnJvciJdLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3NyYy9mdW5jdGlvbmFsX3Rlc3RfcnVubmVyL2xpYi9tb2NoYS9yZXBvcnRlci93cml0ZV9lcGlsb2d1ZS5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCAqIGFzIGNvbG9ycyBmcm9tICcuL2NvbG9ycyc7XG5pbXBvcnQgeyBtcyB9IGZyb20gJy4vbXMnO1xuXG5leHBvcnQgZnVuY3Rpb24gd3JpdGVFcGlsb2d1ZShsb2csIHN0YXRzLCBmYWlsdXJlc0RldGFpbCkge1xuICAvLyBoZWFkZXJcbiAgbG9nLndyaXRlKCcnKTtcblxuICAvLyBwYXNzZXNcbiAgbG9nLndyaXRlKGAke2NvbG9ycy5wYXNzKCclZCBwYXNzaW5nJyl9ICglcylgLCBzdGF0cy5wYXNzZXMgfHwgMCwgbXMoc3RhdHMuZHVyYXRpb24pKTtcblxuICAvLyBwZW5kaW5nXG4gIGlmIChzdGF0cy5wZW5kaW5nKSB7XG4gICAgbG9nLndyaXRlKGNvbG9ycy5wZW5kaW5nKCclZCBwZW5kaW5nJyksIHN0YXRzLnBlbmRpbmcpO1xuICB9XG5cbiAgLy8gZmFpbHVyZXNcbiAgaWYgKHN0YXRzLmZhaWx1cmVzKSB7XG4gICAgbG9nLndyaXRlKCclZCBmYWlsaW5nJywgc3RhdHMuZmFpbHVyZXMpO1xuICAgIGxvZy53cml0ZSgnJyk7XG4gICAgZmFpbHVyZXNEZXRhaWwuZm9yRWFjaCgoeyB0aXRsZSwgZXJyb3IgfSwgaSkgPT4ge1xuICAgICAgbG9nLndyaXRlKCclZCkgJXMnLCBpICsgMSwgdGl0bGUpO1xuICAgICAgbG9nLndyaXRlKCcnKTtcbiAgICAgIGxvZy53cml0ZSgnJXMnLCBlcnJvcik7XG4gICAgfSk7XG4gIH1cblxuICAvLyBmb290ZXJcbiAgbG9nLndyaXRlKCcnKTtcbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBOEJBLElBQUFBLE1BQUEsR0FBQUMsdUJBQUEsQ0FBQUMsT0FBQTtBQUNBLElBQUFDLEdBQUEsR0FBQUQsT0FBQTtBQUEwQixTQUFBRSx5QkFBQUMsQ0FBQSw2QkFBQUMsT0FBQSxtQkFBQUMsQ0FBQSxPQUFBRCxPQUFBLElBQUFFLENBQUEsT0FBQUYsT0FBQSxZQUFBRix3QkFBQSxZQUFBQSxDQUFBQyxDQUFBLFdBQUFBLENBQUEsR0FBQUcsQ0FBQSxHQUFBRCxDQUFBLEtBQUFGLENBQUE7QUFBQSxTQUFBSix3QkFBQUksQ0FBQSxFQUFBRSxDQUFBLFNBQUFBLENBQUEsSUFBQUYsQ0FBQSxJQUFBQSxDQUFBLENBQUFJLFVBQUEsU0FBQUosQ0FBQSxlQUFBQSxDQUFBLHVCQUFBQSxDQUFBLHlCQUFBQSxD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