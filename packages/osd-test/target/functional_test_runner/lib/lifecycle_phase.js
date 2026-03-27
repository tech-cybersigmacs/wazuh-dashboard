"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.LifecyclePhase = void 0;
var Rx = _interopRequireWildcard(require("rxjs"));
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && Object.prototype.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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
const shuffle = arr => arr.slice().sort(() => Math.random() > 0.5 ? 1 : -1);
class LifecyclePhase {
  constructor(options = {}) {
    this.options = options;
    _defineProperty(this, "handlers", []);
    _defineProperty(this, "triggered", false);
    _defineProperty(this, "beforeSubj", new Rx.Subject());
    _defineProperty(this, "before$", this.beforeSubj.asObservable());
    _defineProperty(this, "afterSubj", this.options.singular ? new Rx.ReplaySubject(1) : new Rx.Subject());
    _defineProperty(this, "after$", this.afterSubj.asObservable());
  }
  add(fn) {
    this.handlers.push(fn);
  }
  addSub(sub) {
    this.handlers.push(() => {
      sub.unsubscribe();
    });
  }
  async trigger(...args) {
    if (this.options.singular && this.triggered) {
      throw new Error(`singular lifecycle event can only be triggered once`);
    }
    this.triggered = true;
    this.beforeSubj.next(undefined);
    if (this.options.singular) {
      this.beforeSubj.complete();
    }

    // catch the first error but still execute all handlers
    let error;

    // shuffle the handlers to prevent relying on their order
    await Promise.all(shuffle(this.handlers).map(async fn => {
      try {
        await fn(...args);
      } catch (_error) {
        if (!error) {
          error = _error;
        }
      }
    }));
    this.afterSubj.next(undefined);
    if (this.options.singular) {
      this.afterSubj.complete();
    }
    if (error) {
      throw error;
    }
  }
}
exports.LifecyclePhase = LifecyclePhase;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJSeCIsIl9pbnRlcm9wUmVxdWlyZVdpbGRjYXJkIiwicmVxdWlyZSIsIl9nZXRSZXF1aXJlV2lsZGNhcmRDYWNoZSIsImUiLCJXZWFrTWFwIiwiciIsInQiLCJfX2VzTW9kdWxlIiwiZGVmYXVsdCIsImhhcyIsImdldCIsIm4iLCJfX3Byb3RvX18iLCJhIiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydHkiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IiLCJ1IiwicHJvdG90eXBlIiwiaGFzT3duUHJvcGVydHkiLCJjYWxsIiwiaSIsInNldCIsIl9kZWZpbmVQcm9wZXJ0eSIsIm9iaiIsImtleSIsInZhbHVlIiwiX3RvUHJvcGVydHlLZXkiLCJlbnVtZXJhYmxlIiwiY29uZmlndXJhYmxlIiwid3JpdGFibGUiLCJhcmciLCJfdG9QcmltaXRpdmUiLCJTdHJpbmciLCJpbnB1dCIsImhpbnQiLCJwcmltIiwiU3ltYm9sIiwidG9QcmltaXRpdmUiLCJ1bmRlZmluZWQiLCJyZXMiLCJUeXBlRXJyb3IiLCJOdW1iZXIiLCJzaHVmZmxlIiwiYXJyIiwic2xpY2UiLCJzb3J0IiwiTWF0aCIsInJhbmRvbSIsIkxpZmVjeWNsZVBoYXNlIiwiY29uc3RydWN0b3IiLCJvcHRpb25zIiwiU3ViamVjdCIsImJlZm9yZVN1YmoiLCJhc09ic2VydmFibGUiLCJzaW5ndWxhciIsIlJlcGxheVN1YmplY3QiLCJhZnRlclN1YmoiLCJhZGQiLCJmbiIsImhhbmRsZXJzIiwicHVzaCIsImFkZFN1YiIsInN1YiIsInVuc3Vic2NyaWJlIiwidHJpZ2dlciIsImFyZ3MiLCJ0cmlnZ2VyZWQiLCJFcnJvciIsIm5leHQiLCJjb21wbGV0ZSIsImVycm9yIiwiUHJvbWlzZSIsImFsbCIsIm1hcCIsIl9lcnJvciIsImV4cG9ydHMiXSwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvZnVuY3Rpb25hbF90ZXN0X3J1bm5lci9saWIvbGlmZWN5Y2xlX3BoYXNlLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuaW1wb3J0ICogYXMgUnggZnJvbSAncnhqcyc7XG5cbmNvbnN0IHNodWZmbGUgPSA8VD4oYXJyOiBUW10pID0+IGFyci5zbGljZSgpLnNvcnQoKCkgPT4gKE1hdGgucmFuZG9tKCkgPiAwLjUgPyAxIDogLTEpKTtcblxuZXhwb3J0IHR5cGUgR2V0QXJnc1R5cGU8VCBleHRlbmRzIExpZmVjeWNsZVBoYXNlPGFueT4+ID0gVCBleHRlbmRzIExpZmVjeWNsZVBoYXNlPGluZmVyIFg+XG4gID8gWFxuICA6IG5ldmVyO1xuXG5leHBvcnQgY2xhc3MgTGlmZWN5Y2xlUGhhc2U8QXJncyBleHRlbmRzIHJlYWRvbmx5IGFueVtdPiB7XG4gIHByaXZhdGUgcmVhZG9ubHkgaGFuZGxlcnM6IEFycmF5PCguLi5hcmdzOiBBcmdzKSA9PiBQcm9taXNlPHZvaWQ+IHwgdm9pZD4gPSBbXTtcblxuICBwdWJsaWMgdHJpZ2dlcmVkID0gZmFsc2U7XG5cbiAgcHJpdmF0ZSByZWFkb25seSBiZWZvcmVTdWJqID0gbmV3IFJ4LlN1YmplY3Q8dm9pZD4oKTtcbiAgcHVibGljIHJlYWRvbmx5IGJlZm9yZSQgPSB0aGlzLmJlZm9yZVN1YmouYXNPYnNlcnZhYmxlKCk7XG5cbiAgcHJpdmF0ZSByZWFkb25seSBhZnRlclN1YmogPSB0aGlzLm9wdGlvbnMuc2luZ3VsYXJcbiAgICA/IG5ldyBSeC5SZXBsYXlTdWJqZWN0PHZvaWQ+KDEpXG4gICAgOiBuZXcgUnguU3ViamVjdDx2b2lkPigpO1xuICBwdWJsaWMgcmVhZG9ubHkgYWZ0ZXIkID0gdGhpcy5hZnRlclN1YmouYXNPYnNlcnZhYmxlKCk7XG5cbiAgY29uc3RydWN0b3IoXG4gICAgcHJpdmF0ZSByZWFkb25seSBvcHRpb25zOiB7XG4gICAgICBzaW5ndWxhcj86IGJvb2xlYW47XG4gICAgfSA9IHt9XG4gICkge31cblxuICBwdWJsaWMgYWRkKGZuOiAoLi4uYXJnczogQXJncykgPT4gUHJvbWlzZTx2b2lkPiB8IHZvaWQpIHtcbiAgICB0aGlzLmhhbmRsZXJzLnB1c2goZm4pO1xuICB9XG5cbiAgcHVibGljIGFkZFN1YihzdWI6IFJ4LlN1YnNjcmlwdGlvbikge1xuICAgIHRoaXMuaGFuZGxlcnMucHVzaCgoKSA9PiB7XG4gICAgICBzdWIudW5zdWJzY3JpYmUoKTtcbiAgICB9KTtcbiAgfVxuXG4gIHB1YmxpYyBhc3luYyB0cmlnZ2VyKC4uLmFyZ3M6IEFyZ3MpIHtcbiAgICBpZiAodGhpcy5vcHRpb25zLnNpbmd1bGFyICYmIHRoaXMudHJpZ2dlcmVkKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoYHNpbmd1bGFyIGxpZmVjeWNsZSBldmVudCBjYW4gb25seSBiZSB0cmlnZ2VyZWQgb25jZWApO1xuICAgIH1cblxuICAgIHRoaXMudHJpZ2dlcmVkID0gdHJ1ZTtcblxuICAgIHRoaXMuYmVmb3JlU3Viai5uZXh0KHVuZGVmaW5lZCk7XG4gICAgaWYgKHRoaXMub3B0aW9ucy5zaW5ndWxhcikge1xuICAgICAgdGhpcy5iZWZvcmVTdWJqLmNvbXBsZXRlKCk7XG4gICAgfVxuXG4gICAgLy8gY2F0Y2ggdGhlIGZpcnN0IGVycm9yIGJ1dCBzdGlsbCBleGVjdXRlIGFsbCBoYW5kbGVyc1xuICAgIGxldCBlcnJvcjogRXJyb3IgfCB1bmRlZmluZWQ7XG5cbiAgICAvLyBzaHVmZmxlIHRoZSBoYW5kbGVycyB0byBwcmV2ZW50IHJlbHlpbmcgb24gdGhlaXIgb3JkZXJcbiAgICBhd2FpdCBQcm9taXNlLmFsbChcbiAgICAgIHNodWZmbGUodGhpcy5oYW5kbGVycykubWFwKGFzeW5jIChmbikgPT4ge1xuICAgICAgICB0cnkge1xuICAgICAgICAgIGF3YWl0IGZuKC4uLmFyZ3MpO1xuICAgICAgICB9IGNhdGNoIChfZXJyb3IpIHtcbiAgICAgICAgICBpZiAoIWVycm9yKSB7XG4gICAgICAgICAgICBlcnJvciA9IF9lcnJvcjtcbiAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgKTtcblxuICAgIHRoaXMuYWZ0ZXJTdWJqLm5leHQodW5kZWZpbmVkKTtcbiAgICBpZiAodGhpcy5vcHRpb25zLnNpbmd1bGFyKSB7XG4gICAgICB0aGlzLmFmdGVyU3Viai5jb21wbGV0ZSgpO1xuICAgIH1cblxuICAgIGlmIChlcnJvcikge1xuICAgICAgdGhyb3cgZXJyb3I7XG4gICAgfVxuICB9XG59XG4iXSwibWFwcGluZ3MiOiI7Ozs7OztBQThCQSxJQUFBQSxFQUFBLEdBQUFDLHVCQUFBLENBQUFDLE9BQUE7QUFBMkIsU0FBQUMseUJBQUFDLENBQUEsNkJBQUFDLE9BQUEsbUJBQUFDLENBQUEsT0FBQUQsT0FBQSxJQUFBRSxDQUFBLE9BQUFGLE9BQUEsWUFBQUYsd0JBQUEsWUFBQUEsQ0FBQUMsQ0FBQSxXQUFBQSxDQUFBLEdBQUFHLENBQUEsR0FBQUQsQ0FBQSxLQUFBRixDQUFBO0FBQUEsU0FBQUgsd0JBQUFHLENBQUEsRUFBQUUsQ0FBQSxTQUFBQSxDQUFBLElBQUFGLENBQUEsSUFBQUEsQ0FBQSxDQUFBSSxVQUFBLFNBQUFKLENBQUEsZUFBQUEsQ0FBQSx1QkFBQUEsQ0FBQSx5QkFBQUEsQ0FBQSxXQUFBSyxPQUFBLEVBQUFMLENBQUEsUUFBQUcsQ0FBQSxHQUFBSix3QkFBQSxDQUFBRyxDQUFBLE9BQUFDLENBQUEsSUFBQUEsQ0FBQSxDQUFBRyxHQUFBLENBQUFOLENBQUEsVUFBQUcsQ0FBQSxDQUFBSSxHQUFBLENBQUFQLENBQUEsT0FBQVEsQ0FBQSxLQUFBQyxTQUFBLFVBQUFDLENBQUEsR0FBQUMsTUFBQSxDQUFBQyxjQUFBLElBQUFELE1BQUEsQ0FBQUUsd0JBQUEsV0FBQUMsQ0FBQSxJQUFBZCxDQUFBLG9CQUFBYyxDQUFBLElBQUFILE1BQUEsQ0FBQUksU0FBQSxDQUFBQyxjQUFBLENBQUFDLElBQUEsQ0FBQWpCLENBQUEsRUFBQWMsQ0FBQSxTQUFBSSxDQUFBLEdBQUFSLENBQUEsR0FBQUMsTUFBQSxDQUFBRSx3QkFBQSxDQUFBYixDQUFBLEVBQUFjLENBQUEsVUFBQUksQ0FBQSxLQUFBQSxDQUFBLENBQUFYLEdBQUEsSUFBQVcsQ0FBQSxDQUFBQyxHQUFBLElBQUFSLE1BQUEsQ0FBQUMsY0FBQSxDQUFBSixDQUFBLEVBQUFNLENBQUEsRUFBQUksQ0FBQSxJQUFBVixDQUFBLENBQUFNLENBQUEsSUFBQWQsQ0FBQSxDQUFBYyxDQUFBLFlBQUFOLENBQUEsQ0FBQUgsT0FBQSxHQUFBTCxDQUFBLEVBQUFHLENBQUEsSUFBQUEsQ0FBQSxDQUFBZ0IsR0FBQSxDQUFBbkIsQ0FBQSxFQUFBUSxDQUFBLEdBQUFBLENBQUE7QUFBQSxTQUFBWSxnQkFBQUMsR0FBQSxFQUFBQyxHQUFBLEVBQUFDLEtBQUEsSUFBQUQsR0FBQSxHQUFBRSxjQUFBLENBQUFGLEdBQUEsT0FBQUEsR0FBQSxJQUFBRCxHQUFBLElBQUFWLE1BQUEsQ0FBQUMsY0FBQSxDQUFBUyxHQUFBLEVBQUFDLEdBQUEsSUFBQUMsS0FBQSxFQUFBQSxLQUFBLEVBQUFFLFVBQUEsUUFBQUMsWUFBQSxRQUFBQyxRQUFBLG9CQUFBTixHQUFBLENBQUFDLEdBQUEsSUFBQUMsS0FBQSxXQUFBRixHQUFBO0FBQUEsU0FBQUcsZUFBQUksR0FBQSxRQUFBTixHQUFBLEdBQUFPLFlBQUEsQ0FBQUQsR0FBQSwyQkFBQU4sR0FBQSxnQkFBQUEsR0FBQSxHQUFBUSxNQUFBLENBQUFSLEdBQUE7QUFBQSxTQUFBTyxhQUFBRSxLQUFBLEVBQUFDLElBQUEsZUFBQUQsS0FBQSxpQkFBQUEsS0FBQSxrQkFBQUEsS0FBQSxNQUFBRSxJQUFBLEdBQUFGLEtBQUEsQ0FBQUcsTUFBQSxDQUFBQyxXQUFBLE9BQUFGLElBQUEsS0FBQUcsU0FBQSxRQUFBQyxHQUFBLEdBQUFKLElBQUEsQ0FBQWhCLElBQUEsQ0FBQWMsS0FBQSxFQUFBQyxJQUFBLDJCQUFBSyxHQUFBLHNCQUFBQSxHQUFBLFlBQUFDLFNBQUEsNERBQUFOLElBQUEsZ0JBQUFGLE1BQUEsR0FBQVMsTUFBQSxFQUFBUixLQUFBLEtBOUIzQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxHQVRBLENBV0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBSUEsTUFBTVMsT0FBTyxHQUFPQyxHQUFRLElBQUtBLEdBQUcsQ0FBQ0MsS0FBSyxDQUFDLENBQUMsQ0FBQ0MsSUFBSSxDQUFDLE1BQU9DLElBQUksQ0FBQ0MsTUFBTSxDQUFDLENBQUMsR0FBRyxHQUFHLEdBQUcsQ0FBQyxHQUFHLENBQUMsQ0FBRSxDQUFDO0FBTWhGLE1BQU1DLGNBQWMsQ0FBOEI7RUFhdkRDLFdBQVdBLENBQ1FDLE9BRWhCLEdBQUcsQ0FBQyxDQUFDLEVBQ047SUFBQSxLQUhpQkEsT0FFaEIsR0FGZ0JBLE9BRWhCO0lBQUE1QixlQUFBLG1CQWZ5RSxFQUFFO0lBQUFBLGVBQUEsb0JBRTNELEtBQUs7SUFBQUEsZUFBQSxxQkFFTSxJQUFJeEIsRUFBRSxDQUFDcUQsT0FBTyxDQUFPLENBQUM7SUFBQTdCLGVBQUEsa0JBQzFCLElBQUksQ0FBQzhCLFVBQVUsQ0FBQ0MsWUFBWSxDQUFDLENBQUM7SUFBQS9CLGVBQUEsb0JBRTNCLElBQUksQ0FBQzRCLE9BQU8sQ0FBQ0ksUUFBUSxHQUM5QyxJQUFJeEQsRUFBRSxDQUFDeUQsYUFBYSxDQUFPLENBQUMsQ0FBQyxHQUM3QixJQUFJekQsRUFBRSxDQUFDcUQsT0FBTyxDQUFPLENBQUM7SUFBQTdCLGVBQUEsaUJBQ0QsSUFBSSxDQUFDa0MsU0FBUyxDQUFDSCxZQUFZLENBQUMsQ0FBQztFQU1uRDtFQUVJSSxHQUFHQSxDQUFDQyxFQUEyQyxFQUFFO0lBQ3RELElBQUksQ0FBQ0MsUUFBUSxDQUFDQyxJQUFJLENBQUNGLEVBQUUsQ0FBQztFQUN4QjtFQUVPRyxNQUFNQSxDQUFDQyxHQUFvQixFQUFFO0lBQ2xDLElBQUksQ0FBQ0gsUUFBUSxDQUFDQyxJQUFJLENBQUMsTUFBTTtNQUN2QkUsR0FBRyxDQUFDQyxXQUFXLENBQUMsQ0FBQztJQUNuQixDQUFDLENBQUM7RUFDSjtFQUVBLE1BQWFDLE9BQU9BLENBQUMsR0FBR0MsSUFBVSxFQUFFO0lBQ2xDLElBQUksSUFBSSxDQUFDZixPQUFPLENBQUNJLFFBQVEsSUFBSSxJQUFJLENBQUNZLFNBQVMsRUFBRTtNQUMzQyxNQUFNLElBQUlDLEtBQUssQ0FBRSxxREFBb0QsQ0FBQztJQUN4RTtJQUVBLElBQUksQ0FBQ0QsU0FBUyxHQUFHLElBQUk7SUFFckIsSUFBSSxDQUFDZCxVQUFVLENBQUNnQixJQUFJLENBQUM5QixTQUFTLENBQUM7SUFDL0IsSUFBSSxJQUFJLENBQUNZLE9BQU8sQ0FBQ0ksUUFBUSxFQUFFO01BQ3pCLElBQUksQ0FBQ0YsVUFBVSxDQUFDaUIsUUFBUSxDQUFDLENBQUM7SUFDNUI7O0lBRUE7SUFDQSxJQUFJQyxLQUF3Qjs7SUFFNUI7SUFDQSxNQUFNQyxPQUFPLENBQUNDLEdBQUcsQ0FDZjlCLE9BQU8sQ0FBQyxJQUFJLENBQUNpQixRQUFRLENBQUMsQ0FBQ2MsR0FBRyxDQUFDLE1BQU9mLEVBQUUsSUFBSztNQUN2QyxJQUFJO1FBQ0YsTUFBTUEsRUFBRSxDQUFDLEdBQUdPLElBQUksQ0FBQztNQUNuQixDQUFDLENBQUMsT0FBT1MsTUFBTSxFQUFFO1FBQ2YsSUFBSSxDQUFDSixLQUFLLEVBQUU7VUFDVkEsS0FBSyxHQUFHSSxNQUFNO1FBQ2hCO01BQ0Y7SUFDRixDQUFDLENBQ0gsQ0FBQztJQUVELElBQUksQ0FBQ2xCLFNBQVMsQ0FBQ1ksSUFBSSxDQUFDOUIsU0FBUyxDQUFDO0lBQzlCLElBQUksSUFBSSxDQUFDWSxPQUFPLENBQUNJLFFBQVEsRUFBRTtNQUN6QixJQUFJLENBQUNFLFNBQVMsQ0FBQ2EsUUFBUSxDQUFDLENBQUM7SUFDM0I7SUFFQSxJQUFJQyxLQUFLLEVBQUU7TUFDVCxNQUFNQSxLQUFLO0lBQ2I7RUFDRjtBQUNGO0FBQUNLLE9BQUEsQ0FBQTNCLGNBQUEsR0FBQUEsY0FBQSJ9