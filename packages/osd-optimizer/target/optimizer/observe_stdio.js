"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.observeStdio$ = observeStdio$;
var Rx = _interopRequireWildcard(require("rxjs"));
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

// match newline characters followed either by a non-space character or another newline
const NEWLINE = /\r?\n/;

/**
 * Observe a readable stdio stream and emit the entire lines
 * of text produced, completing once the stdio stream emits "end"
 * and erroring if it emits "error".
 */
function observeStdio$(stream) {
  return new Rx.Observable(subscriber => {
    let buffer = '';
    subscriber.add(Rx.fromEvent(stream, 'data').subscribe({
      next(chunk) {
        buffer += chunk.toString('utf8');
        while (true) {
          const match = NEWLINE.exec(buffer);
          if (!match) {
            break;
          }
          const multilineChunk = buffer.slice(0, match.index);
          buffer = buffer.slice(match.index + match[0].length);
          subscriber.next(multilineChunk);
        }
      }
    }));
    const flush = () => {
      while (buffer.length && !subscriber.closed) {
        const line = buffer;
        buffer = '';
        subscriber.next(line);
      }
    };
    subscriber.add(Rx.fromEvent(stream, 'end').subscribe(() => {
      flush();
      subscriber.complete();
    }));
    subscriber.add(Rx.fromEvent(stream, 'error').subscribe(error => {
      flush();
      subscriber.error(error);
    }));
  });
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJSeCIsIl9pbnRlcm9wUmVxdWlyZVdpbGRjYXJkIiwicmVxdWlyZSIsIl9nZXRSZXF1aXJlV2lsZGNhcmRDYWNoZSIsImUiLCJXZWFrTWFwIiwiciIsInQiLCJfX2VzTW9kdWxlIiwiZGVmYXVsdCIsImhhcyIsImdldCIsIm4iLCJfX3Byb3RvX18iLCJhIiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydHkiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IiLCJ1IiwicHJvdG90eXBlIiwiaGFzT3duUHJvcGVydHkiLCJjYWxsIiwiaSIsInNldCIsIk5FV0xJTkUiLCJvYnNlcnZlU3RkaW8kIiwic3RyZWFtIiwiT2JzZXJ2YWJsZSIsInN1YnNjcmliZXIiLCJidWZmZXIiLCJhZGQiLCJmcm9tRXZlbnQiLCJzdWJzY3JpYmUiLCJuZXh0IiwiY2h1bmsiLCJ0b1N0cmluZyIsIm1hdGNoIiwiZXhlYyIsIm11bHRpbGluZUNodW5rIiwic2xpY2UiLCJpbmRleCIsImxlbmd0aCIsImZsdXNoIiwiY2xvc2VkIiwibGluZSIsImNvbXBsZXRlIiwiZXJyb3IiXSwic291cmNlcyI6WyIuLi8uLi9zcmMvb3B0aW1pemVyL29ic2VydmVfc3RkaW8udHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgeyBSZWFkYWJsZSB9IGZyb20gJ3N0cmVhbSc7XG5pbXBvcnQgKiBhcyBSeCBmcm9tICdyeGpzJztcblxuLy8gbWF0Y2ggbmV3bGluZSBjaGFyYWN0ZXJzIGZvbGxvd2VkIGVpdGhlciBieSBhIG5vbi1zcGFjZSBjaGFyYWN0ZXIgb3IgYW5vdGhlciBuZXdsaW5lXG5jb25zdCBORVdMSU5FID0gL1xccj9cXG4vO1xuXG4vKipcbiAqIE9ic2VydmUgYSByZWFkYWJsZSBzdGRpbyBzdHJlYW0gYW5kIGVtaXQgdGhlIGVudGlyZSBsaW5lc1xuICogb2YgdGV4dCBwcm9kdWNlZCwgY29tcGxldGluZyBvbmNlIHRoZSBzdGRpbyBzdHJlYW0gZW1pdHMgXCJlbmRcIlxuICogYW5kIGVycm9yaW5nIGlmIGl0IGVtaXRzIFwiZXJyb3JcIi5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIG9ic2VydmVTdGRpbyQoc3RyZWFtOiBSZWFkYWJsZSkge1xuICByZXR1cm4gbmV3IFJ4Lk9ic2VydmFibGU8c3RyaW5nPigoc3Vic2NyaWJlcikgPT4ge1xuICAgIGxldCBidWZmZXIgPSAnJztcblxuICAgIHN1YnNjcmliZXIuYWRkKFxuICAgICAgUnguZnJvbUV2ZW50PEJ1ZmZlcj4oc3RyZWFtLCAnZGF0YScpLnN1YnNjcmliZSh7XG4gICAgICAgIG5leHQoY2h1bmspIHtcbiAgICAgICAgICBidWZmZXIgKz0gY2h1bmsudG9TdHJpbmcoJ3V0ZjgnKTtcblxuICAgICAgICAgIHdoaWxlICh0cnVlKSB7XG4gICAgICAgICAgICBjb25zdCBtYXRjaCA9IE5FV0xJTkUuZXhlYyhidWZmZXIpO1xuICAgICAgICAgICAgaWYgKCFtYXRjaCkge1xuICAgICAgICAgICAgICBicmVhaztcbiAgICAgICAgICAgIH1cblxuICAgICAgICAgICAgY29uc3QgbXVsdGlsaW5lQ2h1bmsgPSBidWZmZXIuc2xpY2UoMCwgbWF0Y2guaW5kZXgpO1xuICAgICAgICAgICAgYnVmZmVyID0gYnVmZmVyLnNsaWNlKG1hdGNoLmluZGV4ICsgbWF0Y2hbMF0ubGVuZ3RoKTtcbiAgICAgICAgICAgIHN1YnNjcmliZXIubmV4dChtdWx0aWxpbmVDaHVuayk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgfSlcbiAgICApO1xuXG4gICAgY29uc3QgZmx1c2ggPSAoKSA9PiB7XG4gICAgICB3aGlsZSAoYnVmZmVyLmxlbmd0aCAmJiAhc3Vic2NyaWJlci5jbG9zZWQpIHtcbiAgICAgICAgY29uc3QgbGluZSA9IGJ1ZmZlcjtcbiAgICAgICAgYnVmZmVyID0gJyc7XG4gICAgICAgIHN1YnNjcmliZXIubmV4dChsaW5lKTtcbiAgICAgIH1cbiAgICB9O1xuXG4gICAgc3Vic2NyaWJlci5hZGQoXG4gICAgICBSeC5mcm9tRXZlbnQ8dm9pZD4oc3RyZWFtLCAnZW5kJykuc3Vic2NyaWJlKCgpID0+IHtcbiAgICAgICAgZmx1c2goKTtcbiAgICAgICAgc3Vic2NyaWJlci5jb21wbGV0ZSgpO1xuICAgICAgfSlcbiAgICApO1xuXG4gICAgc3Vic2NyaWJlci5hZGQoXG4gICAgICBSeC5mcm9tRXZlbnQ8RXJyb3I+KHN0cmVhbSwgJ2Vycm9yJykuc3Vic2NyaWJlKChlcnJvcikgPT4ge1xuICAgICAgICBmbHVzaCgpO1xuICAgICAgICBzdWJzY3JpYmVyLmVycm9yKGVycm9yKTtcbiAgICAgIH0pXG4gICAgKTtcbiAgfSk7XG59XG4iXSwibWFwcGluZ3MiOiI7Ozs7OztBQStCQSxJQUFBQSxFQUFBLEdBQUFDLHVCQUFBLENBQUFDLE9BQUE7QUFBMkIsU0FBQUMseUJBQUFDLENBQUEsNkJBQUFDLE9BQUEsbUJBQUFDLENBQUEsT0FBQUQsT0FBQSxJQUFBRSxDQUFBLE9BQUFGLE9BQUEsWUFBQUYsd0JBQUEsWUFBQUEsQ0FBQUMsQ0FBQSxXQUFBQSxDQUFBLEdBQUFHLENBQUEsR0FBQUQsQ0FBQSxLQUFBRixDQUFBO0FBQUEsU0FBQUgsd0JBQUFHLENBQUEsRUFBQUUsQ0FBQSxTQUFBQSxDQUFBLElBQUFGLENBQUEsSUFBQUEsQ0FBQSxDQUFBSSxVQUFBLFNBQUFKLENBQUEsZUFBQUEsQ0FBQSx1QkFBQUEsQ0FBQSx5QkFBQUEsQ0FBQSxXQUFBSyxPQUFBLEVBQUFMLENBQUEsUUFBQUcsQ0FBQSxHQUFBSix3QkFBQSxDQUFBRyxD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