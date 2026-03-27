"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Watcher = void 0;
var Rx = _interopRequireWildcard(require("rxjs"));
var _operators = require("rxjs/operators");
var _watchpack = _interopRequireDefault(require("watchpack"));
var _common = require("../common");
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }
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
class Watcher {
  constructor() {
    _defineProperty(this, "watchpack", new _watchpack.default({
      aggregateTimeout: 0,
      ignored: /node_modules\/([^\/]+[\/])*(?!package.json)([^\/]+)$/
    }));
    _defineProperty(this, "change$", Rx.fromEvent(this.watchpack, 'change').pipe((0, _operators.share)()));
  }
  /**
   * Use watcher as an RxJS Resource, which is a special type of observable
   * that calls unsubscribe on the resource (the Watcher instance in this case)
   * when the observable is unsubscribed.
   */
  static using(fn) {
    return Rx.using(() => new Watcher(), resource => fn(resource));
  }
  getNextChange$(bundles, startTime) {
    return Rx.merge(
    // emit ChangesStarted as soon as we have been triggered
    this.change$.pipe((0, _operators.take)(1), (0, _operators.map)(() => ({
      type: 'changes detected'
    }))),
    // debounce and bufffer change events for 1 second to create
    // final change notification
    this.change$.pipe((0, _operators.map)(event => event[0]), (0, _common.debounceTimeBuffer)(1000), (0, _operators.map)(changes => ({
      type: 'changes',
      bundles: bundles.filter(bundle => {
        const referencedFiles = bundle.cache.getReferencedFiles();
        return changes.some(change => referencedFiles === null || referencedFiles === void 0 ? void 0 : referencedFiles.includes(change));
      })
    })), (0, _operators.take)(1)),
    // call watchpack.watch after listerners are setup
    Rx.defer(() => {
      const watchPaths = [];
      for (const bundle of bundles) {
        for (const path of bundle.cache.getReferencedFiles() || []) {
          watchPaths.push(path);
        }
      }
      this.watchpack.watch(watchPaths, [], startTime);
      return Rx.EMPTY;
    }));
  }

  /**
   * Called automatically by RxJS when Watcher instances
   * are used as resources
   */
  unsubscribe() {
    this.watchpack.close();
  }
}
exports.Watcher = Watcher;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJSeCIsIl9pbnRlcm9wUmVxdWlyZVdpbGRjYXJkIiwicmVxdWlyZSIsIl9vcGVyYXRvcnMiLCJfd2F0Y2hwYWNrIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsIl9jb21tb24iLCJvYmoiLCJfX2VzTW9kdWxlIiwiZGVmYXVsdCIsIl9nZXRSZXF1aXJlV2lsZGNhcmRDYWNoZSIsImUiLCJXZWFrTWFwIiwiciIsInQiLCJoYXMiLCJnZXQiLCJuIiwiX19wcm90b19fIiwiYSIsIk9iamVjdCIsImRlZmluZVByb3BlcnR5IiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yIiwidSIsInByb3RvdHlwZSIsImhhc093blByb3BlcnR5IiwiY2FsbCIsImkiLCJzZXQiLCJfZGVmaW5lUHJvcGVydHkiLCJrZXkiLCJ2YWx1ZSIsIl90b1Byb3BlcnR5S2V5IiwiZW51bWVyYWJsZSIsImNvbmZpZ3VyYWJsZSIsIndyaXRhYmxlIiwiYXJnIiwiX3RvUHJpbWl0aXZlIiwiU3RyaW5nIiwiaW5wdXQiLCJoaW50IiwicHJpbSIsIlN5bWJvbCIsInRvUHJpbWl0aXZlIiwidW5kZWZpbmVkIiwicmVzIiwiVHlwZUVycm9yIiwiTnVtYmVyIiwiV2F0Y2hlciIsImNvbnN0cnVjdG9yIiwiV2F0Y2hwYWNrIiwiYWdncmVnYXRlVGltZW91dCIsImlnbm9yZWQiLCJmcm9tRXZlbnQiLCJ3YXRjaHBhY2siLCJwaXBlIiwic2hhcmUiLCJ1c2luZyIsImZuIiwicmVzb3VyY2UiLCJnZXROZXh0Q2hhbmdlJCIsImJ1bmRsZXMiLCJzdGFydFRpbWUiLCJtZXJnZSIsImNoYW5nZSQiLCJ0YWtlIiwibWFwIiwidHlwZSIsImV2ZW50IiwiZGVib3VuY2VUaW1lQnVmZmVyIiwiY2hhbmdlcyIsImZpbHRlciIsImJ1bmRsZSIsInJlZmVyZW5jZWRGaWxlcyIsImNhY2hlIiwiZ2V0UmVmZXJlbmNlZEZpbGVzIiwic29tZSIsImNoYW5nZSIsImluY2x1ZGVzIiwiZGVmZXIiLCJ3YXRjaFBhdGhzIiwicGF0aCIsInB1c2giLCJ3YXRjaCIsIkVNUFRZIiwidW5zdWJzY3JpYmUiLCJjbG9zZSIsImV4cG9ydHMiXSwic291cmNlcyI6WyIuLi8uLi9zcmMvb3B0aW1pemVyL3dhdGNoZXIudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgKiBhcyBSeCBmcm9tICdyeGpzJztcbmltcG9ydCB7IHRha2UsIG1hcCwgc2hhcmUgfSBmcm9tICdyeGpzL29wZXJhdG9ycyc7XG5pbXBvcnQgV2F0Y2hwYWNrIGZyb20gJ3dhdGNocGFjayc7XG5cbmltcG9ydCB7IGRlYm91bmNlVGltZUJ1ZmZlciwgQnVuZGxlIH0gZnJvbSAnLi4vY29tbW9uJztcblxuZXhwb3J0IGludGVyZmFjZSBDaGFuZ2VzU3RhcnRlZCB7XG4gIHR5cGU6ICdjaGFuZ2VzIGRldGVjdGVkJztcbn1cblxuZXhwb3J0IGludGVyZmFjZSBDaGFuZ2VzIHtcbiAgdHlwZTogJ2NoYW5nZXMnO1xuICBidW5kbGVzOiBCdW5kbGVbXTtcbn1cblxuZXhwb3J0IHR5cGUgQ2hhbmdlRXZlbnQgPSBDaGFuZ2VzU3RhcnRlZCB8IENoYW5nZXM7XG5cbmV4cG9ydCBjbGFzcyBXYXRjaGVyIHtcbiAgLyoqXG4gICAqIFVzZSB3YXRjaGVyIGFzIGFuIFJ4SlMgUmVzb3VyY2UsIHdoaWNoIGlzIGEgc3BlY2lhbCB0eXBlIG9mIG9ic2VydmFibGVcbiAgICogdGhhdCBjYWxscyB1bnN1YnNjcmliZSBvbiB0aGUgcmVzb3VyY2UgKHRoZSBXYXRjaGVyIGluc3RhbmNlIGluIHRoaXMgY2FzZSlcbiAgICogd2hlbiB0aGUgb2JzZXJ2YWJsZSBpcyB1bnN1YnNjcmliZWQuXG4gICAqL1xuICBzdGF0aWMgdXNpbmc8VD4oZm46ICh3YXRjaGVyOiBXYXRjaGVyKSA9PiBSeC5PYnNlcnZhYmxlPFQ+KSB7XG4gICAgcmV0dXJuIFJ4LnVzaW5nKFxuICAgICAgKCkgPT4gbmV3IFdhdGNoZXIoKSxcbiAgICAgIChyZXNvdXJjZSkgPT4gZm4ocmVzb3VyY2UgYXMgV2F0Y2hlcilcbiAgICApO1xuICB9XG5cbiAgcHJpdmF0ZSByZWFkb25seSB3YXRjaHBhY2sgPSBuZXcgV2F0Y2hwYWNrKHtcbiAgICBhZ2dyZWdhdGVUaW1lb3V0OiAwLFxuICAgIGlnbm9yZWQ6IC9ub2RlX21vZHVsZXNcXC8oW15cXC9dK1tcXC9dKSooPyFwYWNrYWdlLmpzb24pKFteXFwvXSspJC8sXG4gIH0pO1xuXG4gIHByaXZhdGUgcmVhZG9ubHkgY2hhbmdlJCA9IFJ4LmZyb21FdmVudDxbc3RyaW5nXT4odGhpcy53YXRjaHBhY2ssICdjaGFuZ2UnKS5waXBlKHNoYXJlKCkpO1xuXG4gIHB1YmxpYyBnZXROZXh0Q2hhbmdlJChidW5kbGVzOiBCdW5kbGVbXSwgc3RhcnRUaW1lOiBudW1iZXIpIHtcbiAgICByZXR1cm4gUngubWVyZ2UoXG4gICAgICAvLyBlbWl0IENoYW5nZXNTdGFydGVkIGFzIHNvb24gYXMgd2UgaGF2ZSBiZWVuIHRyaWdnZXJlZFxuICAgICAgdGhpcy5jaGFuZ2UkLnBpcGUoXG4gICAgICAgIHRha2UoMSksXG4gICAgICAgIG1hcChcbiAgICAgICAgICAoKTogQ2hhbmdlc1N0YXJ0ZWQgPT4gKHtcbiAgICAgICAgICAgIHR5cGU6ICdjaGFuZ2VzIGRldGVjdGVkJyxcbiAgICAgICAgICB9KVxuICAgICAgICApXG4gICAgICApLFxuXG4gICAgICAvLyBkZWJvdW5jZSBhbmQgYnVmZmZlciBjaGFuZ2UgZXZlbnRzIGZvciAxIHNlY29uZCB0byBjcmVhdGVcbiAgICAgIC8vIGZpbmFsIGNoYW5nZSBub3RpZmljYXRpb25cbiAgICAgIHRoaXMuY2hhbmdlJC5waXBlKFxuICAgICAgICBtYXAoKGV2ZW50KSA9PiBldmVudFswXSksXG4gICAgICAgIGRlYm91bmNlVGltZUJ1ZmZlcigxMDAwKSxcbiAgICAgICAgbWFwKFxuICAgICAgICAgIChjaGFuZ2VzKTogQ2hhbmdlcyA9PiAoe1xuICAgICAgICAgICAgdHlwZTogJ2NoYW5nZXMnLFxuICAgICAgICAgICAgYnVuZGxlczogYnVuZGxlcy5maWx0ZXIoKGJ1bmRsZSkgPT4ge1xuICAgICAgICAgICAgICBjb25zdCByZWZlcmVuY2VkRmlsZXMgPSBidW5kbGUuY2FjaGUuZ2V0UmVmZXJlbmNlZEZpbGVzKCk7XG4gICAgICAgICAgICAgIHJldHVybiBjaGFuZ2VzLnNvbWUoKGNoYW5nZSkgPT4gcmVmZXJlbmNlZEZpbGVzPy5pbmNsdWRlcyhjaGFuZ2UpKTtcbiAgICAgICAgICAgIH0pLFxuICAgICAgICAgIH0pXG4gICAgICAgICksXG4gICAgICAgIHRha2UoMSlcbiAgICAgICksXG5cbiAgICAgIC8vIGNhbGwgd2F0Y2hwYWNrLndhdGNoIGFmdGVyIGxpc3Rlcm5lcnMgYXJlIHNldHVwXG4gICAgICBSeC5kZWZlcigoKSA9PiB7XG4gICAgICAgIGNvbnN0IHdhdGNoUGF0aHM6IHN0cmluZ1tdID0gW107XG5cbiAgICAgICAgZm9yIChjb25zdCBidW5kbGUgb2YgYnVuZGxlcykge1xuICAgICAgICAgIGZvciAoY29uc3QgcGF0aCBvZiBidW5kbGUuY2FjaGUuZ2V0UmVmZXJlbmNlZEZpbGVzKCkgfHwgW10pIHtcbiAgICAgICAgICAgIHdhdGNoUGF0aHMucHVzaChwYXRoKTtcbiAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICB0aGlzLndhdGNocGFjay53YXRjaCh3YXRjaFBhdGhzLCBbXSwgc3RhcnRUaW1lKTtcbiAgICAgICAgcmV0dXJuIFJ4LkVNUFRZO1xuICAgICAgfSlcbiAgICApO1xuICB9XG5cbiAgLyoqXG4gICAqIENhbGxlZCBhdXRvbWF0aWNhbGx5IGJ5IFJ4SlMgd2hlbiBXYXRjaGVyIGluc3RhbmNlc1xuICAgKiBhcmUgdXNlZCBhcyByZXNvdXJjZXNcbiAgICovXG4gIHVuc3Vic2NyaWJlKCkge1xuICAgIHRoaXMud2F0Y2hwYWNrLmNsb3NlKCk7XG4gIH1cbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBOEJBLElBQUFBLEVBQUEsR0FBQUMsdUJBQUEsQ0FBQUMsT0FBQTtBQUNBLElBQUFDLFVBQUEsR0FBQUQsT0FBQTtBQUNBLElBQUFFLFVBQUEsR0FBQUMsc0JBQUEsQ0FBQUgsT0FBQTtBQUVBLElBQUFJLE9BQUEsR0FBQUosT0FBQTtBQUF1RCxTQUFBRyx1QkFBQUUsR0FBQSxXQUFBQSxHQUFBLElBQUFBLEdBQUEsQ0FBQUMsVUFBQSxHQUFBRCxHQUFBLEtBQUFFLE9BQUEsRUFBQUYsR0FBQTtBQUFBLFNBQUFHLHlCQUFBQyxDQUFBLDZCQUFBQyxPQUFBLG1CQUFBQyxDQUFBLE9BQUFELE9BQUEsSUFBQUUsQ0FBQSxPQUFBRixPQUFBLFlBQUFGLHdCQUFBLFlBQUFBLENBQUFDLENBQUEsV0FBQUEsQ0FBQSxHQUFBRyxDQUFBLEdBQUFELENBQUEsS0FBQUYsQ0FBQTtBQUFBLFNBQUFWLHdCQUFBVSxDQUFBLEVBQUFFLENBQUEsU0FBQUEsQ0FBQSxJQUFBRixDQUFBLElBQUFBLENBQUEsQ0FBQUgsVUFBQSxTQUFBRyxDQUFBLGVBQUFBLENBQUEsdUJBQUFBLENBQUEseUJBQUFBLENBQUEsV0FBQUYsT0FBQSxFQUFBRSxDQUFBLFFBQUFHLENBQUEsR0FBQUosd0JBQUEsQ0FBQUcsQ0FBQSxPQUFBQyxDQUFBLElBQUFBLENBQUEsQ0FBQUMsR0FBQSxDQUFBSixDQUFBLFVBQUFHLENBQUEsQ0FBQUUsR0FBQSxDQUFBTCxDQUFBLE9BQUFNLENBQUEsS0FBQUMsU0FBQSxVQUFBQyxDQUFBLEdBQUFDLE1BQUEsQ0FBQUMsY0FBQSxJQUFBRCxNQUFBLENBQUFFLHdCQUFBLFdBQUFDLENBQUEsSUFBQVosQ0FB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