"use strict";

var Rx = _interopRequireWildcard(require("rxjs"));
var _operators = require("rxjs/operators");
var _rxjs_helpers = require("./rxjs_helpers");
var _event_stream_helpers = require("./event_stream_helpers");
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

it('emits each state with each event, ignoring events when summarizer returns undefined', async () => {
  const event$ = Rx.of(1, 2, 3, 4, 5);
  const initial = 0;
  const values = await (0, _rxjs_helpers.allValuesFrom)((0, _event_stream_helpers.summarizeEventStream)(event$, initial, (state, event) => {
    if (event % 2) {
      return state + event;
    }
  }));
  expect(values).toMatchInlineSnapshot(`
    Array [
      Object {
        "state": 0,
      },
      Object {
        "event": 1,
        "state": 1,
      },
      Object {
        "event": 3,
        "state": 4,
      },
      Object {
        "event": 5,
        "state": 9,
      },
    ]
  `);
});
it('interleaves injected events when source is synchronous', async () => {
  const event$ = Rx.of(1, 7);
  const initial = 0;
  const values = await (0, _rxjs_helpers.allValuesFrom)((0, _event_stream_helpers.summarizeEventStream)(event$, initial, (state, event, injectEvent) => {
    if (event < 5) {
      injectEvent(event + 2);
    }
    return state + event;
  }));
  expect(values).toMatchInlineSnapshot(`
    Array [
      Object {
        "state": 0,
      },
      Object {
        "event": 1,
        "state": 1,
      },
      Object {
        "event": 3,
        "state": 4,
      },
      Object {
        "event": 5,
        "state": 9,
      },
      Object {
        "event": 7,
        "state": 16,
      },
    ]
  `);
});
it('interleaves injected events when source is asynchronous', async () => {
  const event$ = Rx.of(1, 7, Rx.asyncScheduler);
  const initial = 0;
  const values = await (0, _rxjs_helpers.allValuesFrom)((0, _event_stream_helpers.summarizeEventStream)(event$, initial, (state, event, injectEvent) => {
    if (event < 5) {
      injectEvent(event + 2);
    }
    return state + event;
  }));
  expect(values).toMatchInlineSnapshot(`
    Array [
      Object {
        "state": 0,
      },
      Object {
        "event": 1,
        "state": 1,
      },
      Object {
        "event": 3,
        "state": 4,
      },
      Object {
        "event": 5,
        "state": 9,
      },
      Object {
        "event": 7,
        "state": 16,
      },
    ]
  `);
});
it('interleaves mulitple injected events in order', async () => {
  const event$ = Rx.of(1);
  const initial = 0;
  const values = await (0, _rxjs_helpers.allValuesFrom)((0, _event_stream_helpers.summarizeEventStream)(event$, initial, (state, event, injectEvent) => {
    if (event < 10) {
      injectEvent(10);
      injectEvent(20);
      injectEvent(30);
    }
    return state + event;
  }));
  expect(values).toMatchInlineSnapshot(`
    Array [
      Object {
        "state": 0,
      },
      Object {
        "event": 1,
        "state": 1,
      },
      Object {
        "event": 10,
        "state": 11,
      },
      Object {
        "event": 20,
        "state": 31,
      },
      Object {
        "event": 30,
        "state": 61,
      },
    ]
  `);
});
it('stops an infinite stream when unsubscribed', async () => {
  const event$ = Rx.of(1);
  const initial = 0;
  const summarize = jest.fn((prev, event, injectEvent) => {
    // always inject a follow up event, making this infinite and synchronous
    injectEvent(event + 1);
    return prev + event;
  });
  const values = await (0, _rxjs_helpers.allValuesFrom)((0, _event_stream_helpers.summarizeEventStream)(event$, initial, summarize).pipe((0, _operators.take)(11)));
  expect(values).toMatchInlineSnapshot(`
    Array [
      Object {
        "state": 0,
      },
      Object {
        "event": 1,
        "state": 1,
      },
      Object {
        "event": 2,
        "state": 3,
      },
      Object {
        "event": 3,
        "state": 6,
      },
      Object {
        "event": 4,
        "state": 10,
      },
      Object {
        "event": 5,
        "state": 15,
      },
      Object {
        "event": 6,
        "state": 21,
      },
      Object {
        "event": 7,
        "state": 28,
      },
      Object {
        "event": 8,
        "state": 36,
      },
      Object {
        "event": 9,
        "state": 45,
      },
      Object {
        "event": 10,
        "state": 55,
      },
    ]
  `);

  // ensure summarizer still only called 10 times after a timeout
  expect(summarize).toHaveBeenCalledTimes(10);
  await new Promise(resolve => setTimeout(resolve, 1000));
  expect(summarize).toHaveBeenCalledTimes(10);
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJSeCIsIl9pbnRlcm9wUmVxdWlyZVdpbGRjYXJkIiwicmVxdWlyZSIsIl9vcGVyYXRvcnMiLCJfcnhqc19oZWxwZXJzIiwiX2V2ZW50X3N0cmVhbV9oZWxwZXJzIiwiX2dldFJlcXVpcmVXaWxkY2FyZENhY2hlIiwiZSIsIldlYWtNYXAiLCJyIiwidCIsIl9fZXNNb2R1bGUiLCJkZWZhdWx0IiwiaGFzIiwiZ2V0IiwibiIsIl9fcHJvdG9fXyIsImEiLCJPYmplY3QiLCJkZWZpbmVQcm9wZXJ0eSIsImdldE93blByb3BlcnR5RGVzY3JpcHRvciIsInUiLCJwcm90b3R5cGUiLCJoYXNPd25Qcm9wZXJ0eSIsImNhbGwiLCJpIiwic2V0IiwiaXQiLCJldmVudCQiLCJvZiIsImluaXRpYWwiLCJ2YWx1ZXMiLCJhbGxWYWx1ZXNGcm9tIiwic3VtbWFyaXplRXZlbnRTdHJlYW0iLCJzdGF0ZSIsImV2ZW50IiwiZXhwZWN0IiwidG9NYXRjaElubGluZVNuYXBzaG90IiwiaW5qZWN0RXZlbnQiLCJhc3luY1NjaGVkdWxlciIsInN1bW1hcml6ZSIsImplc3QiLCJmbiIsInByZXYiLCJwaXBlIiwidGFrZSIsInRvSGF2ZUJlZW5DYWxsZWRUaW1lcyIsIlByb21pc2UiLCJyZXNvbHZlIiwic2V0VGltZW91dCJdLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9jb21tb24vZXZlbnRfc3RyZWFtX2hlbHBlcnMudGVzdC50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCAqIGFzIFJ4IGZyb20gJ3J4anMnO1xuaW1wb3J0IHsgdGFrZSB9IGZyb20gJ3J4anMvb3BlcmF0b3JzJztcbmltcG9ydCB7IGFsbFZhbHVlc0Zyb20gfSBmcm9tICcuL3J4anNfaGVscGVycyc7XG5cbmltcG9ydCB7IHN1bW1hcml6ZUV2ZW50U3RyZWFtIH0gZnJvbSAnLi9ldmVudF9zdHJlYW1faGVscGVycyc7XG5cbml0KCdlbWl0cyBlYWNoIHN0YXRlIHdpdGggZWFjaCBldmVudCwgaWdub3JpbmcgZXZlbnRzIHdoZW4gc3VtbWFyaXplciByZXR1cm5zIHVuZGVmaW5lZCcsIGFzeW5jICgpID0+IHtcbiAgY29uc3QgZXZlbnQkID0gUngub2YoMSwgMiwgMywgNCwgNSk7XG4gIGNvbnN0IGluaXRpYWwgPSAwO1xuICBjb25zdCB2YWx1ZXMgPSBhd2FpdCBhbGxWYWx1ZXNGcm9tKFxuICAgIHN1bW1hcml6ZUV2ZW50U3RyZWFtKGV2ZW50JCwgaW5pdGlhbCwgKHN0YXRlLCBldmVudCkgPT4ge1xuICAgICAgaWYgKGV2ZW50ICUgMikge1xuICAgICAgICByZXR1cm4gc3RhdGUgKyBldmVudDtcbiAgICAgIH1cbiAgICB9KVxuICApO1xuXG4gIGV4cGVjdCh2YWx1ZXMpLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgQXJyYXkgW1xuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJzdGF0ZVwiOiAwLFxuICAgICAgfSxcbiAgICAgIE9iamVjdCB7XG4gICAgICAgIFwiZXZlbnRcIjogMSxcbiAgICAgICAgXCJzdGF0ZVwiOiAxLFxuICAgICAgfSxcbiAgICAgIE9iamVjdCB7XG4gICAgICAgIFwiZXZlbnRcIjogMyxcbiAgICAgICAgXCJzdGF0ZVwiOiA0LFxuICAgICAgfSxcbiAgICAgIE9iamVjdCB7XG4gICAgICAgIFwiZXZlbnRcIjogNSxcbiAgICAgICAgXCJzdGF0ZVwiOiA5LFxuICAgICAgfSxcbiAgICBdXG4gIGApO1xufSk7XG5cbml0KCdpbnRlcmxlYXZlcyBpbmplY3RlZCBldmVudHMgd2hlbiBzb3VyY2UgaXMgc3luY2hyb25vdXMnLCBhc3luYyAoKSA9PiB7XG4gIGNvbnN0IGV2ZW50JCA9IFJ4Lm9mKDEsIDcpO1xuICBjb25zdCBpbml0aWFsID0gMDtcbiAgY29uc3QgdmFsdWVzID0gYXdhaXQgYWxsVmFsdWVzRnJvbShcbiAgICBzdW1tYXJpemVFdmVudFN0cmVhbShldmVudCQsIGluaXRpYWwsIChzdGF0ZSwgZXZlbnQsIGluamVjdEV2ZW50KSA9PiB7XG4gICAgICBpZiAoZXZlbnQgPCA1KSB7XG4gICAgICAgIGluamVjdEV2ZW50KGV2ZW50ICsgMik7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzdGF0ZSArIGV2ZW50O1xuICAgIH0pXG4gICk7XG5cbiAgZXhwZWN0KHZhbHVlcykudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICBBcnJheSBbXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcInN0YXRlXCI6IDAsXG4gICAgICB9LFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJldmVudFwiOiAxLFxuICAgICAgICBcInN0YXRlXCI6IDEsXG4gICAgICB9LFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJldmVudFwiOiAzLFxuICAgICAgICBcInN0YXRlXCI6IDQsXG4gICAgICB9LFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJldmVudFwiOiA1LFxuICAgICAgICBcInN0YXRlXCI6IDksXG4gICAgICB9LFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJldmVudFwiOiA3LFxuICAgICAgICBcInN0YXRlXCI6IDE2LFxuICAgICAgfSxcbiAgICBdXG4gIGApO1xufSk7XG5cbml0KCdpbnRlcmxlYXZlcyBpbmplY3RlZCBldmVudHMgd2hlbiBzb3VyY2UgaXMgYXN5bmNocm9ub3VzJywgYXN5bmMgKCkgPT4ge1xuICBjb25zdCBldmVudCQgPSBSeC5vZigxLCA3LCBSeC5hc3luY1NjaGVkdWxlcik7XG4gIGNvbnN0IGluaXRpYWwgPSAwO1xuICBjb25zdCB2YWx1ZXMgPSBhd2FpdCBhbGxWYWx1ZXNGcm9tKFxuICAgIHN1bW1hcml6ZUV2ZW50U3RyZWFtKGV2ZW50JCwgaW5pdGlhbCwgKHN0YXRlLCBldmVudCwgaW5qZWN0RXZlbnQpID0+IHtcbiAgICAgIGlmIChldmVudCA8IDUpIHtcbiAgICAgICAgaW5qZWN0RXZlbnQoZXZlbnQgKyAyKTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIHN0YXRlICsgZXZlbnQ7XG4gICAgfSlcbiAgKTtcblxuICBleHBlY3QodmFsdWVzKS50b01hdGNoSW5saW5lU25hcHNob3QoYFxuICAgIEFycmF5IFtcbiAgICAgIE9iamVjdCB7XG4gICAgICAgIFwic3RhdGVcIjogMCxcbiAgICAgIH0sXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImV2ZW50XCI6IDEsXG4gICAgICAgIFwic3RhdGVcIjogMSxcbiAgICAgIH0sXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImV2ZW50XCI6IDMsXG4gICAgICAgIFwic3RhdGVcIjogNCxcbiAgICAgIH0sXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImV2ZW50XCI6IDUsXG4gICAgICAgIFwic3RhdGVcIjogOSxcbiAgICAgIH0sXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImV2ZW50XCI6IDcsXG4gICAgICAgIFwic3RhdGVcIjogMTYsXG4gICAgICB9LFxuICAgIF1cbiAgYCk7XG59KTtcblxuaXQoJ2ludGVybGVhdmVzIG11bGl0cGxlIGluamVjdGVkIGV2ZW50cyBpbiBvcmRlcicsIGFzeW5jICgpID0+IHtcbiAgY29uc3QgZXZlbnQkID0gUngub2YoMSk7XG4gIGNvbnN0IGluaXRpYWwgPSAwO1xuICBjb25zdCB2YWx1ZXMgPSBhd2FpdCBhbGxWYWx1ZXNGcm9tKFxuICAgIHN1bW1hcml6ZUV2ZW50U3RyZWFtKGV2ZW50JCwgaW5pdGlhbCwgKHN0YXRlLCBldmVudCwgaW5qZWN0RXZlbnQpID0+IHtcbiAgICAgIGlmIChldmVudCA8IDEwKSB7XG4gICAgICAgIGluamVjdEV2ZW50KDEwKTtcbiAgICAgICAgaW5qZWN0RXZlbnQoMjApO1xuICAgICAgICBpbmplY3RFdmVudCgzMCk7XG4gICAgICB9XG5cbiAgICAgIHJldHVybiBzdGF0ZSArIGV2ZW50O1xuICAgIH0pXG4gICk7XG5cbiAgZXhwZWN0KHZhbHVlcykudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICBBcnJheSBbXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcInN0YXRlXCI6IDAsXG4gICAgICB9LFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJldmVudFwiOiAxLFxuICAgICAgICBcInN0YXRlXCI6IDEsXG4gICAgICB9LFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJldmVudFwiOiAxMCxcbiAgICAgICAgXCJzdGF0ZVwiOiAxMSxcbiAgICAgIH0sXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImV2ZW50XCI6IDIwLFxuICAgICAgICBcInN0YXRlXCI6IDMxLFxuICAgICAgfSxcbiAgICAgIE9iamVjdCB7XG4gICAgICAgIFwiZXZlbnRcIjogMzAsXG4gICAgICAgIFwic3RhdGVcIjogNjEsXG4gICAgICB9LFxuICAgIF1cbiAgYCk7XG59KTtcblxuaXQoJ3N0b3BzIGFuIGluZmluaXRlIHN0cmVhbSB3aGVuIHVuc3Vic2NyaWJlZCcsIGFzeW5jICgpID0+IHtcbiAgY29uc3QgZXZlbnQkID0gUngub2YoMSk7XG4gIGNvbnN0IGluaXRpYWwgPSAwO1xuICBjb25zdCBzdW1tYXJpemUgPSBqZXN0LmZuKChwcmV2LCBldmVudCwgaW5qZWN0RXZlbnQpID0+IHtcbiAgICAvLyBhbHdheXMgaW5qZWN0IGEgZm9sbG93IHVwIGV2ZW50LCBtYWtpbmcgdGhpcyBpbmZpbml0ZSBhbmQgc3luY2hyb25vdXNcbiAgICBpbmplY3RFdmVudChldmVudCArIDEpO1xuICAgIHJldHVybiBwcmV2ICsgZXZlbnQ7XG4gIH0pO1xuXG4gIGNvbnN0IHZhbHVlcyA9IGF3YWl0IGFsbFZhbHVlc0Zyb20oXG4gICAgc3VtbWFyaXplRXZlbnRTdHJlYW0oZXZlbnQkLCBpbml0aWFsLCBzdW1tYXJpemUpLnBpcGUodGFrZSgxMSkpXG4gICk7XG5cbiAgZXhwZWN0KHZhbHVlcykudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICBBcnJheSBbXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcInN0YXRlXCI6IDAsXG4gICAgICB9LFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJldmVudFwiOiAxLFxuICAgICAgICBcInN0YXRlXCI6IDEsXG4gICAgICB9LFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJldmVudFwiOiAyLFxuICAgICAgICBcInN0YXRlXCI6IDMsXG4gICAgICB9LFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJldmVudFwiOiAzLFxuICAgICAgICBcInN0YXRlXCI6IDYsXG4gICAgICB9LFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJldmVudFwiOiA0LFxuICAgICAgICBcInN0YXRlXCI6IDEwLFxuICAgICAgfSxcbiAgICAgIE9iamVjdCB7XG4gICAgICAgIFwiZXZlbnRcIjogNSxcbiAgICAgICAgXCJzdGF0ZVwiOiAxNSxcbiAgICAgIH0sXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImV2ZW50XCI6IDYsXG4gICAgICAgIFwic3RhdGVcIjogMjEsXG4gICAgICB9LFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJldmVudFwiOiA3LFxuICAgICAgICBcInN0YXRlXCI6IDI4LFxuICAgICAgfSxcbiAgICAgIE9iamVjdCB7XG4gICAgICAgIFwiZXZlbnRcIjogOCxcbiAgICAgICAgXCJzdGF0ZVwiOiAzNixcbiAgICAgIH0sXG4gICAgICBPYmplY3Qge1xuICAgICAgICBcImV2ZW50XCI6IDksXG4gICAgICAgIFwic3RhdGVcIjogNDUsXG4gICAgICB9LFxuICAgICAgT2JqZWN0IHtcbiAgICAgICAgXCJldmVudFwiOiAxMCxcbiAgICAgICAgXCJzdGF0ZVwiOiA1NSxcbiAgICAgIH0sXG4gICAgXVxuICBgKTtcblxuICAvLyBlbnN1cmUgc3VtbWFyaXplciBzdGlsbCBvbmx5IGNhbGxlZCAxMCB0aW1lcyBhZnRlciBhIHRpbWVvdXRcbiAgZXhwZWN0KHN1bW1hcml6ZSkudG9IYXZlQmVlbkNhbGxlZFRpbWVzKDEwKTtcbiAgYXdhaXQgbmV3IFByb21pc2UoKHJlc29sdmUpID0+IHNldFRpbWVvdXQocmVzb2x2ZSwgMTAwMCkpO1xuICBleHBlY3Qoc3VtbWFyaXplKS50b0hhdmVCZWVuQ2FsbGVkVGltZXMoMTApO1xufSk7XG4iXSwibWFwcGluZ3MiOiI7O0FBOEJBLElBQUFBLEVBQUEsR0FBQUMsdUJBQUEsQ0FBQUMsT0FBQTtBQUNBLElBQUFDLFVBQUEsR0FBQUQsT0FBQTtBQUNBLElBQUFFLGFBQUEsR0FBQUYsT0FBQTtBQUVBLElBQUFHLHFCQUFBLEdBQUFILE9BQUE7QUFBOEQsU0FBQUkseUJBQUFDLENBQUEsNkJBQUFDLE9BQUEsbUJBQUFDLENBQUEsT0FBQUQsT0FBQSxJQUFBRSxDQUFBLE9BQUFGLE9BQUEsWUFBQUYsd0JBQUEsWUFBQUEsQ0FBQUMsQ0FBQSxXQUFBQSxDQUFBLEdBQUFHLENBQUEsR0FBQUQsQ0FBQSxLQUFBRixDQUFBO0FBQUEsU0FBQU4sd0JBQUFNLENBQUEsRUFBQUUsQ0FBQSxTQUFBQSxDQUFBLElBQUFGLENBQUEsSUFBQUEsQ0FBQSxDQUFBSSxVQUFBLFNBQUFKLENBQUEsZUFBQUEsQ0FBQSx1QkFBQUEsQ0FBQSx5QkFBQUEsQ0FBQSxXQUFBSyxPQUFBLEVBQUFMLENBQUEsUUFBQUcsQ0FBQSxHQUFBSix3QkFBQSxDQUFBRyxDQUFBLE9BQUFDLENBQUEsSUFBQUEsQ0FBQSxDQUFBRyxHQUFBLENBQUFOLENBQUEsVUFBQUcsQ0FBQSxDQUFBSSxHQUFBLENBQUFQLENBQUEsT0FBQVEsQ0FBQSxLQUFBQyxTQUFBLFVBQUFDLENBQUEsR0FBQUMsTUFBQSxDQUFBQyxjQUFBLElBQUFELE1BQUEsQ0FBQUUsd0JBQUEsV0FBQUMsQ0FBQSxJQUFBZCxDQUFBLG9CQUFBYyxDQUFBLElBQUFILE1BQUEsQ0FBQUksU0FBQSxDQUFBQyxjQUFBLENBQUFDLElBQUEsQ0FBQWpCLENBQUEsRUFBQWMsQ0FBQSxTQUFBSSxDQUFBLEdBQUFSLENBQUEsR0FBQUMsTUFBQSxDQUFBRSx3QkFBQSxDQUFBYixDQUFBLEVBQUFjLENBQUEsVUFBQUksQ0FBQSxLQUFBQSxDQUFBLENBQUFYLEdBQUEsSUFBQVcsQ0FBQSxDQUFBQyxHQUFBLElBQUFSLE1BQUEsQ0FBQUMsY0FBQSxDQUFBSixDQUFBLEVBQUFNLENBQUEsRUFBQUksQ0FBQSxJQUFBVixDQUFBLENBQUFNLENBQUEsSUFBQWQsQ0FBQSxDQUFBYyxDQUFBLFlBQUFOLENBQUEsQ0FBQUgsT0FBQSxHQUFBTCxDQUFBLEVBQUFHLENBQUEsSUFBQUEsQ0FBQSxDQUFBZ0IsR0FBQSxDQUFBbkIsQ0FBQSxFQUFBUSxDQUFBLEdBQUFBLENBQUE7QUFsQzlEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFRQVksRUFBRSxDQUFDLHFGQUFxRixFQUFFLFlBQVk7RUFDcEcsTUFBTUMsTUFBTSxHQUFHNUIsRUFBRSxDQUFDNkIsRUFBRSxDQUFDLENBQUMsRUFBRSxDQUFDLEVBQUUsQ0FBQyxFQUFFLENBQUMsRUFBRSxDQUFDLENBQUM7RUFDbkMsTUFBTUMsT0FBTyxHQUFHLENBQUM7RUFDakIsTUFBTUMsTUFBTSxHQUFHLE1BQU0sSUFBQUMsMkJBQWEsRUFDaEMsSUFBQUMsMENBQW9CLEVBQUNMLE1BQU0sRUFBRUUsT0FBTyxFQUFFLENBQUNJLEtBQUssRUFBRUMsS0FBSyxLQUFLO0lBQ3RELElBQUlBLEtBQUssR0FBRyxDQUFDLEVBQUU7TUFDYixPQUFPRCxLQUFLLEdBQUdDLEtBQUs7SUFDdEI7RUFDRixDQUFDLENBQ0gsQ0FBQztFQUVEQyxNQUFNLENBQUNMLE1BQU0sQ0FBQyxDQUFDTSxxQkFBcUIsQ0FBRTtBQUN4QztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRyxDQUFDO0FBQ0osQ0FBQyxDQUFDO0FBRUZWLEVBQUUsQ0FBQyx3REFBd0QsRUFBRSxZQUFZO0VBQ3ZFLE1BQU1DLE1BQU0sR0FBRzVCLEVBQUUsQ0FBQzZCLEVBQUUsQ0FBQyxDQUFDLEVBQUUsQ0FBQyxDQUFDO0VBQzFCLE1BQU1DLE9BQU8sR0FBRyxDQUFDO0VBQ2pCLE1BQU1DLE1BQU0sR0FBRyxNQUFNLElBQUFDLDJCQUFhLEVBQ2hDLElBQUFDLDBDQUFvQixFQUFDTCxNQUFNLEVBQUVFLE9BQU8sRUFBRSxDQUFDSSxLQUFLLEVBQUVDLEtBQUssRUFBRUcsV0FBVyxLQUFLO0lBQ25FLElBQUlILEtBQUssR0FBRyxDQUFDLEVBQUU7TUFDYkcsV0FBVyxDQUFDSCxLQUFLLEdBQUcsQ0FBQyxDQUFDO0lBQ3hCO0lBRUEsT0FBT0QsS0FBSyxHQUFHQyxLQUFLO0VBQ3RCLENBQUMsQ0FDSCxDQUFDO0VBRURDLE1BQU0sQ0FBQ0wsTUFBTSxDQUFDLENBQUNNLHFCQUFxQixDQUFFO0FBQ3hDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUcsQ0FBQztBQUNKLENBQUMsQ0FBQztBQUVGVixFQUFFLENBQUMseURBQXlELEVBQUUsWUFBWTtFQUN4RSxNQUFNQyxNQUFNLEdBQUc1QixFQUFFLENBQUM2QixFQUFFLENBQUMsQ0FBQyxFQUFFLENBQUMsRUFBRTdCLEVBQUUsQ0FBQ3VDLGNBQWMsQ0FBQztFQUM3QyxNQUFNVCxPQUFPLEdBQUcsQ0FBQztFQUNqQixNQUFNQyxNQUFNLEdBQUcsTUFBTSxJQUFBQywyQkFBYSxFQUNoQyxJQUFBQywwQ0FBb0IsRUFBQ0wsTUFBTSxFQUFFRSxPQUFPLEVBQUUsQ0FBQ0ksS0FBSyxFQUFFQyxLQUFLLEVBQUVHLFdBQVcsS0FBSztJQUNuRSxJQUFJSCxLQUFLLEdBQUcsQ0FBQyxFQUFFO01BQ2JHLFdBQVcsQ0FBQ0gsS0FBSyxHQUFHLENBQUMsQ0FBQztJQUN4QjtJQUVBLE9BQU9ELEtBQUssR0FBR0MsS0FBSztFQUN0QixDQUFDLENBQ0gsQ0FBQztFQUVEQyxNQUFNLENBQUNMLE1BQU0sQ0FBQyxDQUFDTSxxQkFBcUIsQ0FBRTtBQUN4QztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQUFHLENBQUM7QUFDSixDQUFDLENBQUM7QUFFRlYsRUFBRSxDQUFDLCtDQUErQyxFQUFFLFlBQVk7RUFDOUQsTUFBTUMsTUFBTSxHQUFHNUIsRUFBRSxDQUFDNkIsRUFBRSxDQUFDLENBQUMsQ0FBQztFQUN2QixNQUFNQyxPQUFPLEdBQUcsQ0FBQztFQUNqQixNQUFNQyxNQUFNLEdBQUcsTUFBTSxJQUFBQywyQkFBYSxFQUNoQyxJQUFBQywwQ0FBb0IsRUFBQ0wsTUFBTSxFQUFFRSxPQUFPLEVBQUUsQ0FBQ0ksS0FBSyxFQUFFQyxLQUFLLEVBQUVHLFdBQVcsS0FBSztJQUNuRSxJQUFJSCxLQUFLLEdBQUcsRUFBRSxFQUFFO01BQ2RHLFdBQVcsQ0FBQyxFQUFFLENBQUM7TUFDZkEsV0FBVyxDQUFDLEVBQUUsQ0FBQztNQUNmQSxXQUFXLENBQUMsRUFBRSxDQUFDO0lBQ2pCO0lBRUEsT0FBT0osS0FBSyxHQUFHQyxLQUFLO0VBQ3RCLENBQUMsQ0FDSCxDQUFDO0VBRURDLE1BQU0sQ0FBQ0wsTUFBTSxDQUFDLENBQUNNLHFCQUFxQixDQUFFO0FBQ3hDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLEdBQUcsQ0FBQztBQUNKLENBQUMsQ0FBQztBQUVGVixFQUFFLENBQUMsNENBQTRDLEVBQUUsWUFBWTtFQUMzRCxNQUFNQyxNQUFNLEdBQUc1QixFQUFFLENBQUM2QixFQUFFLENBQUMsQ0FBQyxDQUFDO0VBQ3ZCLE1BQU1DLE9BQU8sR0FBRyxDQUFDO0VBQ2pCLE1BQU1VLFNBQVMsR0FBR0MsSUFBSSxDQUFDQyxFQUFFLENBQUMsQ0FBQ0MsSUFBSSxFQUFFUixLQUFLLEVBQUVHLFdBQVcsS0FBSztJQUN0RDtJQUNBQSxXQUFXLENBQUNILEtBQUssR0FBRyxDQUFDLENBQUM7SUFDdEIsT0FBT1EsSUFBSSxHQUFHUixLQUFLO0VBQ3JCLENBQUMsQ0FBQztFQUVGLE1BQU1KLE1BQU0sR0FBRyxNQUFNLElBQUFDLDJCQUFhLEVBQ2hDLElBQUFDLDBDQUFvQixFQUFDTCxNQUFNLEVBQUVFLE9BQU8sRUFBRVUsU0FBUyxDQUFDLENBQUNJLElBQUksQ0FBQyxJQUFBQyxlQUFJLEVBQUMsRUFBRSxDQUFDLENBQ2hFLENBQUM7RUFFRFQsTUFBTSxDQUFDTCxNQUFNLENBQUMsQ0FBQ00scUJBQXFCLENBQUU7QUFDeEM7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsR0FBRyxDQUFDOztFQUVGO0VBQ0FELE1BQU0sQ0FBQ0ksU0FBUyxDQUFDLENBQUNNLHFCQUFxQixDQUFDLEVBQUUsQ0FBQztFQUMzQyxNQUFNLElBQUlDLE9BQU8sQ0FBRUMsT0FBTyxJQUFLQyxVQUFVLENBQUNELE9BQU8sRUFBRSxJQUFJLENBQUMsQ0FBQztFQUN6RFosTUFBTSxDQUFDSSxTQUFTLENBQUMsQ0FBQ00scUJBQXFCLENBQUMsRUFBRSxDQUFDO0FBQzdDLENBQUMsQ0FBQyJ9