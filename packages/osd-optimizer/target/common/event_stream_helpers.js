"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.summarizeEventStream = void 0;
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

/**
 * Transform an event stream into a state update stream which emits
 * the events and individual states for each event.
 */
const summarizeEventStream = (event$, initialState, summarize) => {
  return new Rx.Observable(subscriber => {
    const eventBuffer = [];
    let processingEventBuffer = false;
    let eventStreamComplete = false;
    let previousState = initialState;
    const injectEvent = nextEvent => {
      eventBuffer.push(nextEvent);
      if (processingEventBuffer) {
        return;
      }
      try {
        processingEventBuffer = true;
        while (eventBuffer.length && !subscriber.closed) {
          const event = eventBuffer.shift();
          const nextState = summarize(previousState, event, injectEvent);
          if (nextState === undefined) {
            // skip this event
            continue;
          }

          // emit state update
          previousState = nextState;
          subscriber.next({
            event,
            state: nextState
          });
        }
        if (eventStreamComplete) {
          subscriber.complete();
        }
      } catch (error) {
        subscriber.error(error);
      } finally {
        processingEventBuffer = false;
      }
    };

    // send initial "update"
    subscriber.next({
      state: initialState
    });

    // inject all subsequent events to the internal eventBuffer
    subscriber.add(event$.subscribe(injectEvent, error => {
      subscriber.error(error);
    }, () => {
      eventStreamComplete = true;
      if (!processingEventBuffer && eventBuffer.length === 0) {
        subscriber.complete();
      }
    }));
  });
};
exports.summarizeEventStream = summarizeEventStream;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJSeCIsIl9pbnRlcm9wUmVxdWlyZVdpbGRjYXJkIiwicmVxdWlyZSIsIl9nZXRSZXF1aXJlV2lsZGNhcmRDYWNoZSIsImUiLCJXZWFrTWFwIiwiciIsInQiLCJfX2VzTW9kdWxlIiwiZGVmYXVsdCIsImhhcyIsImdldCIsIm4iLCJfX3Byb3RvX18iLCJhIiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydHkiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IiLCJ1IiwicHJvdG90eXBlIiwiaGFzT3duUHJvcGVydHkiLCJjYWxsIiwiaSIsInNldCIsInN1bW1hcml6ZUV2ZW50U3RyZWFtIiwiZXZlbnQkIiwiaW5pdGlhbFN0YXRlIiwic3VtbWFyaXplIiwiT2JzZXJ2YWJsZSIsInN1YnNjcmliZXIiLCJldmVudEJ1ZmZlciIsInByb2Nlc3NpbmdFdmVudEJ1ZmZlciIsImV2ZW50U3RyZWFtQ29tcGxldGUiLCJwcmV2aW91c1N0YXRlIiwiaW5qZWN0RXZlbnQiLCJuZXh0RXZlbnQiLCJwdXNoIiwibGVuZ3RoIiwiY2xvc2VkIiwiZXZlbnQiLCJzaGlmdCIsIm5leHRTdGF0ZSIsInVuZGVmaW5lZCIsIm5leHQiLCJzdGF0ZSIsImNvbXBsZXRlIiwiZXJyb3IiLCJhZGQiLCJzdWJzY3JpYmUiLCJleHBvcnRzIl0sInNvdXJjZXMiOlsiLi4vLi4vc3JjL2NvbW1vbi9ldmVudF9zdHJlYW1faGVscGVycy50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCAqIGFzIFJ4IGZyb20gJ3J4anMnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFVwZGF0ZTxFdmVudCwgU3RhdGU+IHtcbiAgZXZlbnQ/OiBFdmVudDtcbiAgc3RhdGU6IFN0YXRlO1xufVxuXG5leHBvcnQgdHlwZSBFdmVudEluamVjdG9yPEV2ZW50PiA9IChldmVudDogRXZlbnQpID0+IHZvaWQ7XG5leHBvcnQgdHlwZSBTdW1tYXJpemVyPEV2ZW50LCBTdGF0ZT4gPSAoXG4gIHByZXY6IFN0YXRlLFxuICBldmVudDogRXZlbnQsXG4gIGluamVjdEV2ZW50OiBFdmVudEluamVjdG9yPEV2ZW50PlxuKSA9PiBTdGF0ZSB8IHVuZGVmaW5lZDtcblxuLyoqXG4gKiBUcmFuc2Zvcm0gYW4gZXZlbnQgc3RyZWFtIGludG8gYSBzdGF0ZSB1cGRhdGUgc3RyZWFtIHdoaWNoIGVtaXRzXG4gKiB0aGUgZXZlbnRzIGFuZCBpbmRpdmlkdWFsIHN0YXRlcyBmb3IgZWFjaCBldmVudC5cbiAqL1xuZXhwb3J0IGNvbnN0IHN1bW1hcml6ZUV2ZW50U3RyZWFtID0gPEV2ZW50LCBTdGF0ZT4oXG4gIGV2ZW50JDogUnguT2JzZXJ2YWJsZTxFdmVudD4sXG4gIGluaXRpYWxTdGF0ZTogU3RhdGUsXG4gIHN1bW1hcml6ZTogU3VtbWFyaXplcjxFdmVudCwgU3RhdGU+XG4pID0+IHtcbiAgcmV0dXJuIG5ldyBSeC5PYnNlcnZhYmxlPFVwZGF0ZTxFdmVudCwgU3RhdGU+Pigoc3Vic2NyaWJlcikgPT4ge1xuICAgIGNvbnN0IGV2ZW50QnVmZmVyOiBFdmVudFtdID0gW107XG5cbiAgICBsZXQgcHJvY2Vzc2luZ0V2ZW50QnVmZmVyID0gZmFsc2U7XG4gICAgbGV0IGV2ZW50U3RyZWFtQ29tcGxldGUgPSBmYWxzZTtcbiAgICBsZXQgcHJldmlvdXNTdGF0ZSA9IGluaXRpYWxTdGF0ZTtcblxuICAgIGNvbnN0IGluamVjdEV2ZW50ID0gKG5leHRFdmVudDogRXZlbnQpID0+IHtcbiAgICAgIGV2ZW50QnVmZmVyLnB1c2gobmV4dEV2ZW50KTtcblxuICAgICAgaWYgKHByb2Nlc3NpbmdFdmVudEJ1ZmZlcikge1xuICAgICAgICByZXR1cm47XG4gICAgICB9XG5cbiAgICAgIHRyeSB7XG4gICAgICAgIHByb2Nlc3NpbmdFdmVudEJ1ZmZlciA9IHRydWU7XG5cbiAgICAgICAgd2hpbGUgKGV2ZW50QnVmZmVyLmxlbmd0aCAmJiAhc3Vic2NyaWJlci5jbG9zZWQpIHtcbiAgICAgICAgICBjb25zdCBldmVudCA9IGV2ZW50QnVmZmVyLnNoaWZ0KCkhO1xuICAgICAgICAgIGNvbnN0IG5leHRTdGF0ZSA9IHN1bW1hcml6ZShwcmV2aW91c1N0YXRlLCBldmVudCwgaW5qZWN0RXZlbnQpO1xuXG4gICAgICAgICAgaWYgKG5leHRTdGF0ZSA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICAgICAgICAvLyBza2lwIHRoaXMgZXZlbnRcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIC8vIGVtaXQgc3RhdGUgdXBkYXRlXG4gICAgICAgICAgcHJldmlvdXNTdGF0ZSA9IG5leHRTdGF0ZTtcbiAgICAgICAgICBzdWJzY3JpYmVyLm5leHQoe1xuICAgICAgICAgICAgZXZlbnQsXG4gICAgICAgICAgICBzdGF0ZTogbmV4dFN0YXRlLFxuICAgICAgICAgIH0pO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGV2ZW50U3RyZWFtQ29tcGxldGUpIHtcbiAgICAgICAgICBzdWJzY3JpYmVyLmNvbXBsZXRlKCk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICAgIHN1YnNjcmliZXIuZXJyb3IoZXJyb3IpO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgcHJvY2Vzc2luZ0V2ZW50QnVmZmVyID0gZmFsc2U7XG4gICAgICB9XG4gICAgfTtcblxuICAgIC8vIHNlbmQgaW5pdGlhbCBcInVwZGF0ZVwiXG4gICAgc3Vic2NyaWJlci5uZXh0KHtcbiAgICAgIHN0YXRlOiBpbml0aWFsU3RhdGUsXG4gICAgfSk7XG5cbiAgICAvLyBpbmplY3QgYWxsIHN1YnNlcXVlbnQgZXZlbnRzIHRvIHRoZSBpbnRlcm5hbCBldmVudEJ1ZmZlclxuICAgIHN1YnNjcmliZXIuYWRkKFxuICAgICAgZXZlbnQkLnN1YnNjcmliZShcbiAgICAgICAgaW5qZWN0RXZlbnQsXG4gICAgICAgIChlcnJvcikgPT4ge1xuICAgICAgICAgIHN1YnNjcmliZXIuZXJyb3IoZXJyb3IpO1xuICAgICAgICB9LFxuICAgICAgICAoKSA9PiB7XG4gICAgICAgICAgZXZlbnRTdHJlYW1Db21wbGV0ZSA9IHRydWU7XG4gICAgICAgICAgaWYgKCFwcm9jZXNzaW5nRXZlbnRCdWZmZXIgJiYgZXZlbnRCdWZmZXIubGVuZ3RoID09PSAwKSB7XG4gICAgICAgICAgICBzdWJzY3JpYmVyLmNvbXBsZXRlKCk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICApXG4gICAgKTtcbiAgfSk7XG59O1xuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7QUE4QkEsSUFBQUEsRUFBQSxHQUFBQyx1QkFBQSxDQUFBQyxPQUFBO0FBQTJCLFNBQUFDLHlCQUFBQyxDQUFBLDZCQUFBQyxPQUFBLG1CQUFBQyxDQUFBLE9BQUFELE9BQUEsSUFBQUUsQ0FBQSxPQUFBRixPQUFBLFlBQUFGLHdCQUFBLFlBQUFBLENBQUFDLENBQUEsV0FBQUEsQ0FBQSxHQUFBRyxDQUFBLEdBQUFELENBQUEsS0FBQUYsQ0FBQTtBQUFBLFNBQUFILHdCQUFBRyxDQUFBLEVBQUFFLENBQUEsU0FBQUEsQ0FBQSxJQUFBRixDQUFBLElBQUFBLENBQUEsQ0FBQUksVUFBQSxTQUFBSixDQUFBLGVBQUFBLENBQUEsdUJBQUFBLENBQUEseUJBQUFBLENBQUEsV0FBQUssT0FBQSxFQUFBTCxDQUFBLFFBQUFHLENBQUEsR0FBQUosd0JBQUEsQ0FBQUcsQ0FBQSxPQUFBQyxDQUFBLElBQUFBLENBQUEsQ0FBQUcsR0FBQSxDQUFBTixDQUFBLFVBQUFHLENBQUEsQ0FBQUksR0FBQSxDQUFBUCxDQUFBLE9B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