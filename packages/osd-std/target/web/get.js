function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it["return"] != null) it["return"](); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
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
 * Retrieve the value for the specified path
 *
 * Note that dot is _not_ allowed to specify a deeper key, it will assume that
 * the dot is part of the key itself.
 */

export function get(obj, path) {
  if (typeof path === 'string') {
    if (path.includes('.')) {
      throw new Error('Using dots in `get` with a string is not allowed, use array instead');
    }
    return obj[path];
  }
  var _iterator = _createForOfIteratorHelper(path),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var key = _step.value;
      obj = obj[key];
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return obj;
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJnZXQiLCJvYmoiLCJwYXRoIiwiaW5jbHVkZXMiLCJFcnJvciIsIl9pdGVyYXRvciIsIl9jcmVhdGVGb3JPZkl0ZXJhdG9ySGVscGVyIiwiX3N0ZXAiLCJzIiwibiIsImRvbmUiLCJrZXkiLCJ2YWx1ZSIsImVyciIsImUiLCJmIl0sInNvdXJjZXMiOlsiLi4vLi4vc3JjL2dldC50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbi8qKlxuICogUmV0cmlldmUgdGhlIHZhbHVlIGZvciB0aGUgc3BlY2lmaWVkIHBhdGhcbiAqXG4gKiBOb3RlIHRoYXQgZG90IGlzIF9ub3RfIGFsbG93ZWQgdG8gc3BlY2lmeSBhIGRlZXBlciBrZXksIGl0IHdpbGwgYXNzdW1lIHRoYXRcbiAqIHRoZSBkb3QgaXMgcGFydCBvZiB0aGUga2V5IGl0c2VsZi5cbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldDxcbiAgQ0ZHIGV4dGVuZHMgeyBbazogc3RyaW5nXTogYW55IH0sXG4gIEEgZXh0ZW5kcyBrZXlvZiBDRkcsXG4gIEIgZXh0ZW5kcyBrZXlvZiBDRkdbQV0sXG4gIEMgZXh0ZW5kcyBrZXlvZiBDRkdbQV1bQl0sXG4gIEQgZXh0ZW5kcyBrZXlvZiBDRkdbQV1bQl1bQ10sXG4gIEUgZXh0ZW5kcyBrZXlvZiBDRkdbQV1bQl1bQ11bRF1cbj4ob2JqOiBDRkcsIHBhdGg6IFtBLCBCLCBDLCBELCBFXSk6IENGR1tBXVtCXVtDXVtEXVtFXTtcbmV4cG9ydCBmdW5jdGlvbiBnZXQ8XG4gIENGRyBleHRlbmRzIHsgW2s6IHN0cmluZ106IGFueSB9LFxuICBBIGV4dGVuZHMga2V5b2YgQ0ZHLFxuICBCIGV4dGVuZHMga2V5b2YgQ0ZHW0FdLFxuICBDIGV4dGVuZHMga2V5b2YgQ0ZHW0FdW0JdLFxuICBEIGV4dGVuZHMga2V5b2YgQ0ZHW0FdW0JdW0NdXG4+KG9iajogQ0ZHLCBwYXRoOiBbQSwgQiwgQywgRF0pOiBDRkdbQV1bQl1bQ11bRF07XG5leHBvcnQgZnVuY3Rpb24gZ2V0PFxuICBDRkcgZXh0ZW5kcyB7IFtrOiBzdHJpbmddOiBhbnkgfSxcbiAgQSBleHRlbmRzIGtleW9mIENGRyxcbiAgQiBleHRlbmRzIGtleW9mIENGR1tBXSxcbiAgQyBleHRlbmRzIGtleW9mIENGR1tBXVtCXVxuPihvYmo6IENGRywgcGF0aDogW0EsIEIsIENdKTogQ0ZHW0FdW0JdW0NdO1xuZXhwb3J0IGZ1bmN0aW9uIGdldDxDRkcgZXh0ZW5kcyB7IFtrOiBzdHJpbmddOiBhbnkgfSwgQSBleHRlbmRzIGtleW9mIENGRywgQiBleHRlbmRzIGtleW9mIENGR1tBXT4oXG4gIG9iajogQ0ZHLFxuICBwYXRoOiBbQSwgQl1cbik6IENGR1tBXVtCXTtcbmV4cG9ydCBmdW5jdGlvbiBnZXQ8Q0ZHIGV4dGVuZHMgeyBbazogc3RyaW5nXTogYW55IH0sIEEgZXh0ZW5kcyBrZXlvZiBDRkc+KFxuICBvYmo6IENGRyxcbiAgcGF0aDogW0FdIHwgQVxuKTogQ0ZHW0FdO1xuZXhwb3J0IGZ1bmN0aW9uIGdldDxDRkcgZXh0ZW5kcyB7IFtrOiBzdHJpbmddOiBhbnkgfT4ob2JqOiBDRkcsIHBhdGg6IHN0cmluZ1tdIHwgc3RyaW5nKTogYW55IHtcbiAgaWYgKHR5cGVvZiBwYXRoID09PSAnc3RyaW5nJykge1xuICAgIGlmIChwYXRoLmluY2x1ZGVzKCcuJykpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcignVXNpbmcgZG90cyBpbiBgZ2V0YCB3aXRoIGEgc3RyaW5nIGlzIG5vdCBhbGxvd2VkLCB1c2UgYXJyYXkgaW5zdGVhZCcpO1xuICAgIH1cblxuICAgIHJldHVybiBvYmpbcGF0aF07XG4gIH1cblxuICBmb3IgKGNvbnN0IGtleSBvZiBwYXRoKSB7XG4gICAgb2JqID0gb2JqW2tleV07XG4gIH1cblxuICByZXR1cm4gb2JqO1xufVxuIl0sIm1hcHBpbmdzIjoiOzs7QUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQThCQSxPQUFPLFNBQVNBLEdBQUdBLENBQW1DQyxHQUFRLEVBQUVDLElBQXVCLEVBQU87RUFDNUYsSUFBSSxPQUFPQSxJQUFJLEtBQUssUUFBUSxFQUFFO0lBQzVCLElBQUlBLElBQUksQ0FBQ0MsUUFBUSxDQUFDLEdBQUcsQ0FBQyxFQUFFO01BQ3RCLE1BQU0sSUFBSUMsS0FBSyxDQUFDLHFFQUFxRSxDQUFDO0lBQ3hGO0lBRUEsT0FBT0gsR0FBRyxDQUFDQyxJQUFJLENBQUM7RUFDbEI7RUFBQyxJQUFBRyxTQUFBLEdBQUFDLDBCQUFBLENBRWlCSixJQUFJO0lBQUFLLEtBQUE7RUFBQTtJQUF0QixLQUFBRixTQUFBLENBQUFHLENBQUEsTUFBQUQsS0FBQSxHQUFBRixTQUFBLENBQUFJLENBQUEsSUFBQUMsSUFBQSxHQUF3QjtNQUFBLElBQWJDLEdBQUcsR0FBQUosS0FBQSxDQUFBSyxLQUFBO01BQ1pYLEdBQUcsR0FBR0EsR0FBRyxDQUFDVSxHQUFHLENBQUM7SUFDaEI7RUFBQyxTQUFBRSxHQUFBO0lBQUFSLFNBQUEsQ0FBQVMsQ0FBQSxDQUFBRCxHQUFBO0VBQUE7SUFBQVIsU0FBQSxDQUFBVSxDQUFBO0VBQUE7RUFFRCxPQUFPZCxHQUFHO0FBQ1oifQ==