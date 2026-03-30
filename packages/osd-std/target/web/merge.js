function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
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

import { isPlainObject } from 'lodash';
/**
 * Deeply merges two objects, omitting undefined values, and not deeply merging Arrays.
 *
 * @remarks
 * Should behave identically to lodash.merge, however it will not merge Array values like lodash does.
 * Any properties with `undefined` values on both objects will be ommitted from the returned object.
 */

export function merge(baseObj) {
  for (var _len = arguments.length, sources = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
    sources[_key - 1] = arguments[_key];
  }
  var firstSource = sources[0];
  if (firstSource === undefined) {
    return baseObj;
  }
  return sources.slice(1).reduce(function (merged, nextSource) {
    return mergeObjects(merged, nextSource);
  }, mergeObjects(baseObj, firstSource));
}
var isMergable = function isMergable(obj) {
  return isPlainObject(obj);
};
var mergeObjects = function mergeObjects(baseObj, overrideObj) {
  return _toConsumableArray(new Set([].concat(_toConsumableArray(Object.keys(baseObj)), _toConsumableArray(Object.keys(overrideObj))))).reduce(function (merged, key) {
    var baseVal = baseObj[key];
    var overrideVal = overrideObj[key];
    if (isMergable(baseVal) && isMergable(overrideVal)) {
      merged[key] = mergeObjects(baseVal, overrideVal);
    } else if (overrideVal !== undefined) {
      merged[key] = overrideVal;
    } else if (baseVal !== undefined) {
      merged[key] = baseVal;
    }
    return merged;
  }, {});
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJpc1BsYWluT2JqZWN0IiwibWVyZ2UiLCJiYXNlT2JqIiwiX2xlbiIsImFyZ3VtZW50cyIsImxlbmd0aCIsInNvdXJjZXMiLCJBcnJheSIsIl9rZXkiLCJmaXJzdFNvdXJjZSIsInVuZGVmaW5lZCIsInNsaWNlIiwicmVkdWNlIiwibWVyZ2VkIiwibmV4dFNvdXJjZSIsIm1lcmdlT2JqZWN0cyIsImlzTWVyZ2FibGUiLCJvYmoiLCJvdmVycmlkZU9iaiIsIl90b0NvbnN1bWFibGVBcnJheSIsIlNldCIsImNvbmNhdCIsIk9iamVjdCIsImtleXMiLCJrZXkiLCJiYXNlVmFsIiwib3ZlcnJpZGVWYWwiXSwic291cmNlcyI6WyIuLi8uLi9zcmMvbWVyZ2UudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgeyBpc1BsYWluT2JqZWN0IH0gZnJvbSAnbG9kYXNoJztcbi8qKlxuICogRGVlcGx5IG1lcmdlcyB0d28gb2JqZWN0cywgb21pdHRpbmcgdW5kZWZpbmVkIHZhbHVlcywgYW5kIG5vdCBkZWVwbHkgbWVyZ2luZyBBcnJheXMuXG4gKlxuICogQHJlbWFya3NcbiAqIFNob3VsZCBiZWhhdmUgaWRlbnRpY2FsbHkgdG8gbG9kYXNoLm1lcmdlLCBob3dldmVyIGl0IHdpbGwgbm90IG1lcmdlIEFycmF5IHZhbHVlcyBsaWtlIGxvZGFzaCBkb2VzLlxuICogQW55IHByb3BlcnRpZXMgd2l0aCBgdW5kZWZpbmVkYCB2YWx1ZXMgb24gYm90aCBvYmplY3RzIHdpbGwgYmUgb21taXR0ZWQgZnJvbSB0aGUgcmV0dXJuZWQgb2JqZWN0LlxuICovXG5leHBvcnQgZnVuY3Rpb24gbWVyZ2U8VEJhc2UgZXh0ZW5kcyBSZWNvcmQ8c3RyaW5nLCBhbnk+LCBUU291cmNlMSBleHRlbmRzIFJlY29yZDxzdHJpbmcsIGFueT4+KFxuICBiYXNlT2JqOiBUQmFzZSxcbiAgc291cmNlMTogVFNvdXJjZTFcbik6IFRCYXNlICYgVFNvdXJjZTE7XG5leHBvcnQgZnVuY3Rpb24gbWVyZ2U8XG4gIFRCYXNlIGV4dGVuZHMgUmVjb3JkPHN0cmluZywgYW55PixcbiAgVFNvdXJjZTEgZXh0ZW5kcyBSZWNvcmQ8c3RyaW5nLCBhbnk+LFxuICBUU291cmNlMiBleHRlbmRzIFJlY29yZDxzdHJpbmcsIGFueT5cbj4oYmFzZU9iajogVEJhc2UsIG92ZXJyaWRlT2JqOiBUU291cmNlMSwgb3ZlcnJpZGVPYmoyOiBUU291cmNlMik6IFRCYXNlICYgVFNvdXJjZTEgJiBUU291cmNlMjtcbmV4cG9ydCBmdW5jdGlvbiBtZXJnZTxcbiAgVEJhc2UgZXh0ZW5kcyBSZWNvcmQ8c3RyaW5nLCBhbnk+LFxuICBUU291cmNlMSBleHRlbmRzIFJlY29yZDxzdHJpbmcsIGFueT4sXG4gIFRTb3VyY2UyIGV4dGVuZHMgUmVjb3JkPHN0cmluZywgYW55PixcbiAgVFNvdXJjZTMgZXh0ZW5kcyBSZWNvcmQ8c3RyaW5nLCBhbnk+XG4+KFxuICBiYXNlT2JqOiBUQmFzZSxcbiAgb3ZlcnJpZGVPYmo6IFRTb3VyY2UxLFxuICBvdmVycmlkZU9iajI6IFRTb3VyY2UyXG4pOiBUQmFzZSAmIFRTb3VyY2UxICYgVFNvdXJjZTIgJiBUU291cmNlMztcbmV4cG9ydCBmdW5jdGlvbiBtZXJnZTxUUmV0dXJuIGV4dGVuZHMgUmVjb3JkPHN0cmluZywgYW55Pj4oXG4gIGJhc2VPYmo6IFJlY29yZDxzdHJpbmcsIGFueT4sXG4gIC4uLnNvdXJjZXM6IEFycmF5PFJlY29yZDxzdHJpbmcsIGFueT4+XG4pOiBUUmV0dXJuIHtcbiAgY29uc3QgZmlyc3RTb3VyY2UgPSBzb3VyY2VzWzBdO1xuICBpZiAoZmlyc3RTb3VyY2UgPT09IHVuZGVmaW5lZCkge1xuICAgIHJldHVybiBiYXNlT2JqIGFzIFRSZXR1cm47XG4gIH1cblxuICByZXR1cm4gc291cmNlc1xuICAgIC5zbGljZSgxKVxuICAgIC5yZWR1Y2UoXG4gICAgICAobWVyZ2VkLCBuZXh0U291cmNlKSA9PiBtZXJnZU9iamVjdHMobWVyZ2VkLCBuZXh0U291cmNlKSxcbiAgICAgIG1lcmdlT2JqZWN0cyhiYXNlT2JqLCBmaXJzdFNvdXJjZSlcbiAgICApIGFzIFRSZXR1cm47XG59XG5cbmNvbnN0IGlzTWVyZ2FibGUgPSAob2JqOiBhbnkpID0+IGlzUGxhaW5PYmplY3Qob2JqKTtcblxuY29uc3QgbWVyZ2VPYmplY3RzID0gPFQgZXh0ZW5kcyBSZWNvcmQ8c3RyaW5nLCBhbnk+LCBVIGV4dGVuZHMgUmVjb3JkPHN0cmluZywgYW55Pj4oXG4gIGJhc2VPYmo6IFQsXG4gIG92ZXJyaWRlT2JqOiBVXG4pOiBUICYgVSA9PlxuICBbLi4ubmV3IFNldChbLi4uT2JqZWN0LmtleXMoYmFzZU9iaiksIC4uLk9iamVjdC5rZXlzKG92ZXJyaWRlT2JqKV0pXS5yZWR1Y2UoKG1lcmdlZCwga2V5KSA9PiB7XG4gICAgY29uc3QgYmFzZVZhbCA9IGJhc2VPYmpba2V5XTtcbiAgICBjb25zdCBvdmVycmlkZVZhbCA9IG92ZXJyaWRlT2JqW2tleV07XG5cbiAgICBpZiAoaXNNZXJnYWJsZShiYXNlVmFsKSAmJiBpc01lcmdhYmxlKG92ZXJyaWRlVmFsKSkge1xuICAgICAgbWVyZ2VkW2tleV0gPSBtZXJnZU9iamVjdHMoYmFzZVZhbCwgb3ZlcnJpZGVWYWwpO1xuICAgIH0gZWxzZSBpZiAob3ZlcnJpZGVWYWwgIT09IHVuZGVmaW5lZCkge1xuICAgICAgbWVyZ2VkW2tleV0gPSBvdmVycmlkZVZhbDtcbiAgICB9IGVsc2UgaWYgKGJhc2VWYWwgIT09IHVuZGVmaW5lZCkge1xuICAgICAgbWVyZ2VkW2tleV0gPSBiYXNlVmFsO1xuICAgIH1cblxuICAgIHJldHVybiBtZXJnZWQ7XG4gIH0sIHt9IGFzIGFueSk7XG4iXSwibWFwcGluZ3MiOiI7Ozs7OztBQUFBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxTQUFTQSxhQUFhLFFBQVEsUUFBUTtBQUN0QztBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFvQkEsT0FBTyxTQUFTQyxLQUFLQSxDQUNuQkMsT0FBNEIsRUFFbkI7RUFBQSxTQUFBQyxJQUFBLEdBQUFDLFNBQUEsQ0FBQUMsTUFBQSxFQUROQyxPQUFPLE9BQUFDLEtBQUEsQ0FBQUosSUFBQSxPQUFBQSxJQUFBLFdBQUFLLElBQUEsTUFBQUEsSUFBQSxHQUFBTCxJQUFBLEVBQUFLLElBQUE7SUFBUEYsT0FBTyxDQUFBRSxJQUFBLFFBQUFKLFNBQUEsQ0FBQUksSUFBQTtFQUFBO0VBRVYsSUFBTUMsV0FBVyxHQUFHSCxPQUFPLENBQUMsQ0FBQyxDQUFDO0VBQzlCLElBQUlHLFdBQVcsS0FBS0MsU0FBUyxFQUFFO0lBQzdCLE9BQU9SLE9BQU87RUFDaEI7RUFFQSxPQUFPSSxPQUFPLENBQ1hLLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FDUkMsTUFBTSxDQUNMLFVBQUNDLE1BQU0sRUFBRUMsVUFBVTtJQUFBLE9BQUtDLFlBQVksQ0FBQ0YsTUFBTSxFQUFFQyxVQUFVLENBQUM7RUFBQSxHQUN4REMsWUFBWSxDQUFDYixPQUFPLEVBQUVPLFdBQVcsQ0FDbkMsQ0FBQztBQUNMO0FBRUEsSUFBTU8sVUFBVSxHQUFHLFNBQWJBLFVBQVVBLENBQUlDLEdBQVE7RUFBQSxPQUFLakIsYUFBYSxDQUFDaUIsR0FBRyxDQUFDO0FBQUE7QUFFbkQsSUFBTUYsWUFBWSxHQUFHLFNBQWZBLFlBQVlBLENBQ2hCYixPQUFVLEVBQ1ZnQixXQUFjO0VBQUEsT0FFZEMsa0JBQUEsQ0FBSSxJQUFJQyxHQUFHLElBQUFDLE1BQUEsQ0FBQUYsa0JBQUEsQ0FBS0csTUFBTSxDQUFDQyxJQUFJLENBQUNyQixPQUFPLENBQUMsR0FBQWlCLGtCQUFBLENBQUtHLE1BQU0sQ0FBQ0MsSUFBSSxDQUFDTCxXQUFXLENBQUMsRUFBQyxDQUFDLEVBQUVOLE1BQU0sQ0FBQyxVQUFDQyxNQUFNLEVBQUVXLEdBQUcsRUFBSztJQUMzRixJQUFNQyxPQUFPLEdBQUd2QixPQUFPLENBQUNzQixHQUFHLENBQUM7SUFDNUIsSUFBTUUsV0FBVyxHQUFHUixXQUFXLENBQUNNLEdBQUcsQ0FBQztJQUVwQyxJQUFJUixVQUFVLENBQUNTLE9BQU8sQ0FBQyxJQUFJVCxVQUFVLENBQUNVLFdBQVcsQ0FBQyxFQUFFO01BQ2xEYixNQUFNLENBQUNXLEdBQUcsQ0FBQyxHQUFHVCxZQUFZLENBQUNVLE9BQU8sRUFBRUMsV0FBVyxDQUFDO0lBQ2xELENBQUMsTUFBTSxJQUFJQSxXQUFXLEtBQUtoQixTQUFTLEVBQUU7TUFDcENHLE1BQU0sQ0FBQ1csR0FBRyxDQUFDLEdBQUdFLFdBQVc7SUFDM0IsQ0FBQyxNQUFNLElBQUlELE9BQU8sS0FBS2YsU0FBUyxFQUFFO01BQ2hDRyxNQUFNLENBQUNXLEdBQUcsQ0FBQyxHQUFHQyxPQUFPO0lBQ3ZCO0lBRUEsT0FBT1osTUFBTTtFQUNmLENBQUMsRUFBRSxDQUFDLENBQVEsQ0FBQztBQUFBIn0=