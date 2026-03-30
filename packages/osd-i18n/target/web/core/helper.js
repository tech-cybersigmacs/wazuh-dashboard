function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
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

export var isString = function isString(value) {
  return typeof value === 'string';
};
export var isObject = function isObject(value) {
  return _typeof(value) === 'object' && value !== null;
};
export var hasValues = function hasValues(values) {
  return Object.keys(values).length > 0;
};
export var unique = function unique() {
  var arr = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
  return _toConsumableArray(new Set(arr));
};
var merge = function merge(a, b) {
  return unique([].concat(_toConsumableArray(Object.keys(a)), _toConsumableArray(Object.keys(b)))).reduce(function (acc, key) {
    if (isObject(a[key]) && isObject(b[key]) && !Array.isArray(a[key]) && !Array.isArray(b[key])) {
      return _objectSpread(_objectSpread({}, acc), {}, _defineProperty({}, key, merge(a[key], b[key])));
    }
    return _objectSpread(_objectSpread({}, acc), {}, _defineProperty({}, key, b[key] === undefined ? a[key] : b[key]));
  }, {});
};
export var mergeAll = function mergeAll() {
  for (var _len = arguments.length, sources = new Array(_len), _key = 0; _key < _len; _key++) {
    sources[_key] = arguments[_key];
  }
  return sources.filter(isObject).reduce(function (acc, source) {
    return merge(acc, source);
  });
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJpc1N0cmluZyIsInZhbHVlIiwiaXNPYmplY3QiLCJfdHlwZW9mIiwiaGFzVmFsdWVzIiwidmFsdWVzIiwiT2JqZWN0Iiwia2V5cyIsImxlbmd0aCIsInVuaXF1ZSIsImFyciIsImFyZ3VtZW50cyIsInVuZGVmaW5lZCIsIl90b0NvbnN1bWFibGVBcnJheSIsIlNldCIsIm1lcmdlIiwiYSIsImIiLCJjb25jYXQiLCJyZWR1Y2UiLCJhY2MiLCJrZXkiLCJBcnJheSIsImlzQXJyYXkiLCJfb2JqZWN0U3ByZWFkIiwiX2RlZmluZVByb3BlcnR5IiwibWVyZ2VBbGwiLCJfbGVuIiwic291cmNlcyIsIl9rZXkiLCJmaWx0ZXIiLCJzb3VyY2UiXSwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvY29yZS9oZWxwZXIudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5leHBvcnQgY29uc3QgaXNTdHJpbmcgPSAodmFsdWU6IGFueSk6IHZhbHVlIGlzIHN0cmluZyA9PiB0eXBlb2YgdmFsdWUgPT09ICdzdHJpbmcnO1xuXG5leHBvcnQgY29uc3QgaXNPYmplY3QgPSAodmFsdWU6IGFueSk6IHZhbHVlIGlzIG9iamVjdCA9PlxuICB0eXBlb2YgdmFsdWUgPT09ICdvYmplY3QnICYmIHZhbHVlICE9PSBudWxsO1xuXG5leHBvcnQgY29uc3QgaGFzVmFsdWVzID0gKHZhbHVlczogYW55KSA9PiBPYmplY3Qua2V5cyh2YWx1ZXMpLmxlbmd0aCA+IDA7XG5cbmV4cG9ydCBjb25zdCB1bmlxdWUgPSA8VD4oYXJyOiBUW10gPSBbXSk6IFRbXSA9PiBbLi4ubmV3IFNldChhcnIpXTtcblxuY29uc3QgbWVyZ2UgPSAoYTogYW55LCBiOiBhbnkpOiB7IFtrOiBzdHJpbmddOiBhbnkgfSA9PlxuICB1bmlxdWUoWy4uLk9iamVjdC5rZXlzKGEpLCAuLi5PYmplY3Qua2V5cyhiKV0pLnJlZHVjZSgoYWNjLCBrZXkpID0+IHtcbiAgICBpZiAoaXNPYmplY3QoYVtrZXldKSAmJiBpc09iamVjdChiW2tleV0pICYmICFBcnJheS5pc0FycmF5KGFba2V5XSkgJiYgIUFycmF5LmlzQXJyYXkoYltrZXldKSkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgLi4uYWNjLFxuICAgICAgICBba2V5XTogbWVyZ2UoYVtrZXldLCBiW2tleV0pLFxuICAgICAgfTtcbiAgICB9XG5cbiAgICByZXR1cm4ge1xuICAgICAgLi4uYWNjLFxuICAgICAgW2tleV06IGJba2V5XSA9PT0gdW5kZWZpbmVkID8gYVtrZXldIDogYltrZXldLFxuICAgIH07XG4gIH0sIHt9KTtcblxuZXhwb3J0IGNvbnN0IG1lcmdlQWxsID0gKC4uLnNvdXJjZXM6IGFueVtdKSA9PlxuICBzb3VyY2VzLmZpbHRlcihpc09iamVjdCkucmVkdWNlKChhY2MsIHNvdXJjZSkgPT4gbWVyZ2UoYWNjLCBzb3VyY2UpKTtcbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLE9BQU8sSUFBTUEsUUFBUSxHQUFHLFNBQVhBLFFBQVFBLENBQUlDLEtBQVU7RUFBQSxPQUFzQixPQUFPQSxLQUFLLEtBQUssUUFBUTtBQUFBO0FBRWxGLE9BQU8sSUFBTUMsUUFBUSxHQUFHLFNBQVhBLFFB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