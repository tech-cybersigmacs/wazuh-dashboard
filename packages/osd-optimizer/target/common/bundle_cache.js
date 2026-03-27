"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.BundleCache = void 0;
var _fs = _interopRequireDefault(require("fs"));
var _path = _interopRequireDefault(require("path"));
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
const DEFAULT_STATE = {};
const DEFAULT_STATE_JSON = JSON.stringify(DEFAULT_STATE);

/**
 * Helper to read and update metadata for bundles.
 */
class BundleCache {
  constructor(path) {
    this.path = path;
    _defineProperty(this, "state", undefined);
  }
  refresh() {
    this.state = undefined;
  }
  get() {
    if (!this.state) {
      let json;
      try {
        if (this.path) {
          json = _fs.default.readFileSync(this.path, 'utf8');
        }
      } catch (error) {
        if (error.code !== 'ENOENT') {
          throw error;
        }
      }
      let partialCache;
      try {
        partialCache = JSON.parse(json || DEFAULT_STATE_JSON);
      } catch (error) {
        partialCache = {};
      }
      this.state = {
        ...DEFAULT_STATE,
        ...partialCache
      };
    }
    return this.state;
  }
  set(updated) {
    this.state = updated;
    if (this.path) {
      const directory = _path.default.dirname(this.path);
      _fs.default.mkdirSync(directory, {
        recursive: true
      });
      _fs.default.writeFileSync(this.path, JSON.stringify(this.state, null, 2));
    }
  }
  getModuleCount() {
    return this.get().moduleCount;
  }
  getReferencedFiles() {
    return this.get().files;
  }
  getBundleRefExportIds() {
    return this.get().bundleRefExportIds;
  }
  getCacheKey() {
    return this.get().cacheKey;
  }
  getWorkUnits() {
    return this.get().workUnits;
  }
  getOptimizerCacheKey() {
    return this.get().optimizerCacheKey;
  }
  clear() {
    this.state = undefined;
    if (this.path) {
      try {
        _fs.default.unlinkSync(this.path);
      } catch (error) {
        if (error.code !== 'ENOENT') {
          throw error;
        }
      }
    }
  }
}
exports.BundleCache = BundleCache;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfZnMiLCJfaW50ZXJvcFJlcXVpcmVEZWZhdWx0IiwicmVxdWlyZSIsIl9wYXRoIiwib2JqIiwiX19lc01vZHVsZSIsImRlZmF1bHQiLCJfZGVmaW5lUHJvcGVydHkiLCJrZXkiLCJ2YWx1ZSIsIl90b1Byb3BlcnR5S2V5IiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydHkiLCJlbnVtZXJhYmxlIiwiY29uZmlndXJhYmxlIiwid3JpdGFibGUiLCJhcmciLCJfdG9QcmltaXRpdmUiLCJTdHJpbmciLCJpbnB1dCIsImhpbnQiLCJwcmltIiwiU3ltYm9sIiwidG9QcmltaXRpdmUiLCJ1bmRlZmluZWQiLCJyZXMiLCJjYWxsIiwiVHlwZUVycm9yIiwiTnVtYmVyIiwiREVGQVVMVF9TVEFURSIsIkRFRkFVTFRfU1RBVEVfSlNPTiIsIkpTT04iLCJzdHJpbmdpZnkiLCJCdW5kbGVDYWNoZSIsImNvbnN0cnVjdG9yIiwicGF0aCIsInJlZnJlc2giLCJzdGF0ZSIsImdldCIsImpzb24iLCJGcyIsInJlYWRGaWxlU3luYyIsImVycm9yIiwiY29kZSIsInBhcnRpYWxDYWNoZSIsInBhcnNlIiwic2V0IiwidXBkYXRlZCIsImRpcmVjdG9yeSIsIlBhdGgiLCJkaXJuYW1lIiwibWtkaXJTeW5jIiwicmVjdXJzaXZlIiwid3JpdGVGaWxlU3luYyIsImdldE1vZHVsZUNvdW50IiwibW9kdWxlQ291bnQiLCJnZXRSZWZlcmVuY2VkRmlsZXMiLCJmaWxlcyIsImdldEJ1bmRsZVJlZkV4cG9ydElkcyIsImJ1bmRsZVJlZkV4cG9ydElkcyIsImdldENhY2hlS2V5IiwiY2FjaGVLZXkiLCJnZXRXb3JrVW5pdHMiLCJ3b3JrVW5pdHMiLCJnZXRPcHRpbWl6ZXJDYWNoZUtleSIsIm9wdGltaXplckNhY2hlS2V5IiwiY2xlYXIiLCJ1bmxpbmtTeW5jIiwiZXhwb3J0cyJdLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9jb21tb24vYnVuZGxlX2NhY2hlLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuaW1wb3J0IEZzIGZyb20gJ2ZzJztcbmltcG9ydCBQYXRoIGZyb20gJ3BhdGgnO1xuXG5leHBvcnQgaW50ZXJmYWNlIFN0YXRlIHtcbiAgb3B0aW1pemVyQ2FjaGVLZXk/OiB1bmtub3duO1xuICBjYWNoZUtleT86IHVua25vd247XG4gIG1vZHVsZUNvdW50PzogbnVtYmVyO1xuICB3b3JrVW5pdHM/OiBudW1iZXI7XG4gIGZpbGVzPzogc3RyaW5nW107XG4gIGJ1bmRsZVJlZkV4cG9ydElkcz86IHN0cmluZ1tdO1xufVxuXG5jb25zdCBERUZBVUxUX1NUQVRFOiBTdGF0ZSA9IHt9O1xuY29uc3QgREVGQVVMVF9TVEFURV9KU09OID0gSlNPTi5zdHJpbmdpZnkoREVGQVVMVF9TVEFURSk7XG5cbi8qKlxuICogSGVscGVyIHRvIHJlYWQgYW5kIHVwZGF0ZSBtZXRhZGF0YSBmb3IgYnVuZGxlcy5cbiAqL1xuZXhwb3J0IGNsYXNzIEJ1bmRsZUNhY2hlIHtcbiAgcHJpdmF0ZSBzdGF0ZTogU3RhdGUgfCB1bmRlZmluZWQgPSB1bmRlZmluZWQ7XG4gIGNvbnN0cnVjdG9yKHByaXZhdGUgcmVhZG9ubHkgcGF0aDogc3RyaW5nIHwgZmFsc2UpIHt9XG5cbiAgcmVmcmVzaCgpIHtcbiAgICB0aGlzLnN0YXRlID0gdW5kZWZpbmVkO1xuICB9XG5cbiAgZ2V0KCkge1xuICAgIGlmICghdGhpcy5zdGF0ZSkge1xuICAgICAgbGV0IGpzb247XG4gICAgICB0cnkge1xuICAgICAgICBpZiAodGhpcy5wYXRoKSB7XG4gICAgICAgICAganNvbiA9IEZzLnJlYWRGaWxlU3luYyh0aGlzLnBhdGgsICd1dGY4Jyk7XG4gICAgICAgIH1cbiAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICAgIGlmIChlcnJvci5jb2RlICE9PSAnRU5PRU5UJykge1xuICAgICAgICAgIHRocm93IGVycm9yO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIGxldCBwYXJ0aWFsQ2FjaGU6IFBhcnRpYWw8U3RhdGU+O1xuICAgICAgdHJ5IHtcbiAgICAgICAgcGFydGlhbENhY2hlID0gSlNPTi5wYXJzZShqc29uIHx8IERFRkFVTFRfU1RBVEVfSlNPTik7XG4gICAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICBwYXJ0aWFsQ2FjaGUgPSB7fTtcbiAgICAgIH1cblxuICAgICAgdGhpcy5zdGF0ZSA9IHtcbiAgICAgICAgLi4uREVGQVVMVF9TVEFURSxcbiAgICAgICAgLi4ucGFydGlhbENhY2hlLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICByZXR1cm4gdGhpcy5zdGF0ZTtcbiAgfVxuXG4gIHNldCh1cGRhdGVkOiBTdGF0ZSkge1xuICAgIHRoaXMuc3RhdGUgPSB1cGRhdGVkO1xuICAgIGlmICh0aGlzLnBhdGgpIHtcbiAgICAgIGNvbnN0IGRpcmVjdG9yeSA9IFBhdGguZGlybmFtZSh0aGlzLnBhdGgpO1xuICAgICAgRnMubWtkaXJTeW5jKGRpcmVjdG9yeSwgeyByZWN1cnNpdmU6IHRydWUgfSk7XG4gICAgICBGcy53cml0ZUZpbGVTeW5jKHRoaXMucGF0aCwgSlNPTi5zdHJpbmdpZnkodGhpcy5zdGF0ZSwgbnVsbCwgMikpO1xuICAgIH1cbiAgfVxuXG4gIHB1YmxpYyBnZXRNb2R1bGVDb3VudCgpIHtcbiAgICByZXR1cm4gdGhpcy5nZXQoKS5tb2R1bGVDb3VudDtcbiAgfVxuXG4gIHB1YmxpYyBnZXRSZWZlcmVuY2VkRmlsZXMoKSB7XG4gICAgcmV0dXJuIHRoaXMuZ2V0KCkuZmlsZXM7XG4gIH1cblxuICBwdWJsaWMgZ2V0QnVuZGxlUmVmRXhwb3J0SWRzKCkge1xuICAgIHJldHVybiB0aGlzLmdldCgpLmJ1bmRsZVJlZkV4cG9ydElkcztcbiAgfVxuXG4gIHB1YmxpYyBnZXRDYWNoZUtleSgpIHtcbiAgICByZXR1cm4gdGhpcy5nZXQoKS5jYWNoZUtleTtcbiAgfVxuXG4gIHB1YmxpYyBnZXRXb3JrVW5pdHMoKSB7XG4gICAgcmV0dXJuIHRoaXMuZ2V0KCkud29ya1VuaXRzO1xuICB9XG5cbiAgcHVibGljIGdldE9wdGltaXplckNhY2hlS2V5KCkge1xuICAgIHJldHVybiB0aGlzLmdldCgpLm9wdGltaXplckNhY2hlS2V5O1xuICB9XG5cbiAgcHVibGljIGNsZWFyKCkge1xuICAgIHRoaXMuc3RhdGUgPSB1bmRlZmluZWQ7XG5cbiAgICBpZiAodGhpcy5wYXRoKSB7XG4gICAgICB0cnkge1xuICAgICAgICBGcy51bmxpbmtTeW5jKHRoaXMucGF0aCk7XG4gICAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICBpZiAoZXJyb3IuY29kZSAhPT0gJ0VOT0VOVCcpIHtcbiAgICAgICAgICB0aHJvdyBlcnJvcjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7QUE4QkEsSUFBQUEsR0FBQSxHQUFBQyxzQkFBQSxDQUFBQyxPQUFBO0FBQ0EsSUFBQUMsS0FBQSxHQUFBRixzQkFBQSxDQUFBQyxPQUFBO0FBQXdCLFNBQUFELHVCQUFBRyxHQUFBLFdBQUFBLEdBQUEsSUFBQUEsR0FBQSxDQUFBQyxVQUFBLEdBQUFELEdBQUEsS0FBQUUsT0FBQSxFQUFBRixHQUFBO0FBQUEsU0FBQUcsZ0JBQUFILEdBQUEsRUFBQUksR0FBQSxFQUFBQyxLQUFBLElBQUFELEdBQUEsR0FBQUUsY0FBQSxDQUFBRixHQUFBLE9BQUFBLEdBQUEsSUFBQUosR0FBQSxJQUFBTyxNQUFBLENBQUFDLGNBQUEsQ0FBQVIsR0FBQSxFQUFBSSxHQUFBLElBQUFDLEtBQUEsRUFBQUEsS0FBQSxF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