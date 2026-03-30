function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

// we have to do Object.prototype.hasOwnProperty because when you create an object using
// Object.create(null), and I assume other methods, you get an object without a prototype,
// so you can't use current.hasOwnProperty
var hasOwnProperty = function hasOwnProperty(obj, property) {
  return Object.prototype.hasOwnProperty.call(obj, property);
};
var isObject = function isObject(obj) {
  return _typeof(obj) === 'object' && obj !== null;
};

// we're using a stack instead of recursion so we aren't limited by the call stack
export function validateObject(obj) {
  if (!isObject(obj)) {
    return;
  }
  var stack = [{
    value: obj,
    previousKey: null
  }];
  var seen = new WeakSet([obj]);
  while (stack.length > 0) {
    var _ref = stack.pop(),
      value = _ref.value,
      previousKey = _ref.previousKey;
    if (!isObject(value)) {
      continue;
    }
    if (hasOwnProperty(value, '__proto__')) {
      throw new Error("'__proto__' is an invalid key");
    }
    if (hasOwnProperty(value, 'prototype') && previousKey === 'constructor') {
      throw new Error("'constructor.prototype' is an invalid key");
    }

    // iterating backwards through an array is reportedly more performant
    var entries = Object.entries(value);
    for (var i = entries.length - 1; i >= 0; --i) {
      var _entries$i = _slicedToArray(entries[i], 2),
        key = _entries$i[0],
        childValue = _entries$i[1];
      if (isObject(childValue)) {
        if (seen.has(childValue)) {
          throw new Error('circular reference detected');
        }
        seen.add(childValue);
      }
      stack.push({
        value: childValue,
        previousKey: key
      });
    }
  }
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJoYXNPd25Qcm9wZXJ0eSIsIm9iaiIsInByb3BlcnR5IiwiT2JqZWN0IiwicHJvdG90eXBlIiwiY2FsbCIsImlzT2JqZWN0IiwiX3R5cGVvZiIsInZhbGlkYXRlT2JqZWN0Iiwic3RhY2siLCJ2YWx1ZSIsInByZXZpb3VzS2V5Iiwic2VlbiIsIldlYWtTZXQiLCJsZW5ndGgiLCJfcmVmIiwicG9wIiwiRXJyb3IiLCJlbnRyaWVzIiwiaSIsIl9lbnRyaWVzJGkiLCJfc2xpY2VkVG9BcnJheSIsImtleSIsImNoaWxkVmFsdWUiLCJoYXMiLCJhZGQiLCJwdXNoIl0sInNvdXJjZXMiOlsiLi4vLi4vc3JjL3ZhbGlkYXRlX29iamVjdC50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICovXG5cbmludGVyZmFjZSBTdGFja0l0ZW0ge1xuICB2YWx1ZTogYW55O1xuICBwcmV2aW91c0tleTogc3RyaW5nIHwgbnVsbDtcbn1cblxuLy8gd2UgaGF2ZSB0byBkbyBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5IGJlY2F1c2Ugd2hlbiB5b3UgY3JlYXRlIGFuIG9iamVjdCB1c2luZ1xuLy8gT2JqZWN0LmNyZWF0ZShudWxsKSwgYW5kIEkgYXNzdW1lIG90aGVyIG1ldGhvZHMsIHlvdSBnZXQgYW4gb2JqZWN0IHdpdGhvdXQgYSBwcm90b3R5cGUsXG4vLyBzbyB5b3UgY2FuJ3QgdXNlIGN1cnJlbnQuaGFzT3duUHJvcGVydHlcbmNvbnN0IGhhc093blByb3BlcnR5ID0gKG9iajogYW55LCBwcm9wZXJ0eTogc3RyaW5nKSA9PlxuICBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5LmNhbGwob2JqLCBwcm9wZXJ0eSk7XG5cbmNvbnN0IGlzT2JqZWN0ID0gKG9iajogYW55KSA9PiB0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiBvYmogIT09IG51bGw7XG5cbi8vIHdlJ3JlIHVzaW5nIGEgc3RhY2sgaW5zdGVhZCBvZiByZWN1cnNpb24gc28gd2UgYXJlbid0IGxpbWl0ZWQgYnkgdGhlIGNhbGwgc3RhY2tcbmV4cG9ydCBmdW5jdGlvbiB2YWxpZGF0ZU9iamVjdChvYmo6IGFueSkge1xuICBpZiAoIWlzT2JqZWN0KG9iaikpIHtcbiAgICByZXR1cm47XG4gIH1cblxuICBjb25zdCBzdGFjazogU3RhY2tJdGVtW10gPSBbXG4gICAge1xuICAgICAgdmFsdWU6IG9iaixcbiAgICAgIHByZXZpb3VzS2V5OiBudWxsLFxuICAgIH0sXG4gIF07XG4gIGNvbnN0IHNlZW4gPSBuZXcgV2Vha1NldChbb2JqXSk7XG5cbiAgd2hpbGUgKHN0YWNrLmxlbmd0aCA+IDApIHtcbiAgICBjb25zdCB7IHZhbHVlLCBwcmV2aW91c0tleSB9ID0gc3RhY2sucG9wKCkhO1xuXG4gICAgaWYgKCFpc09iamVjdCh2YWx1ZSkpIHtcbiAgICAgIGNvbnRpbnVlO1xuICAgIH1cblxuICAgIGlmIChoYXNPd25Qcm9wZXJ0eSh2YWx1ZSwgJ19fcHJvdG9fXycpKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoYCdfX3Byb3RvX18nIGlzIGFuIGludmFsaWQga2V5YCk7XG4gICAgfVxuXG4gICAgaWYgKGhhc093blByb3BlcnR5KHZhbHVlLCAncHJvdG90eXBlJykgJiYgcHJldmlvdXNLZXkgPT09ICdjb25zdHJ1Y3RvcicpIHtcbiAgICAgIHRocm93IG5ldyBFcnJvcihgJ2NvbnN0cnVjdG9yLnByb3RvdHlwZScgaXMgYW4gaW52YWxpZCBrZXlgKTtcbiAgICB9XG5cbiAgICAvLyBpdGVyYXRpbmcgYmFja3dhcmRzIHRocm91Z2ggYW4gYXJyYXkgaXMgcmVwb3J0ZWRseSBtb3JlIHBlcmZvcm1hbnRcbiAgICBjb25zdCBlbnRyaWVzID0gT2JqZWN0LmVudHJpZXModmFsdWUpO1xuICAgIGZvciAobGV0IGkgPSBlbnRyaWVzLmxlbmd0aCAtIDE7IGkgPj0gMDsgLS1pKSB7XG4gICAgICBjb25zdCBba2V5LCBjaGlsZFZhbHVlXSA9IGVudHJpZXNbaV07XG4gICAgICBpZiAoaXNPYmplY3QoY2hpbGRWYWx1ZSkpIHtcbiAgICAgICAgaWYgKHNlZW4uaGFzKGNoaWxkVmFsdWUpKSB7XG4gICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdjaXJjdWxhciByZWZlcmVuY2UgZGV0ZWN0ZWQnKTtcbiAgICAgICAgfVxuXG4gICAgICAgIHNlZW4uYWRkKGNoaWxkVmFsdWUpO1xuICAgICAgfVxuXG4gICAgICBzdGFjay5wdXNoKHtcbiAgICAgICAgdmFsdWU6IGNoaWxkVmFsdWUsXG4gICAgICAgIHByZXZpb3VzS2V5OiBrZXksXG4gICAgICB9KTtcbiAgICB9XG4gIH1cbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7OztBQUFBO0FBQ0E7QUFDQTtBQUNBOztBQU9BO0FBQ0E7QUFDQTtBQUNBLElBQU1BLGNBQWMsR0FBRyxTQUFqQkEsY0FBY0EsQ0FBSUMsR0FBUSxFQUFFQyxRQUFnQjtFQUFBLE9BQ2hEQyxNQUFNLENBQUNDLFNBQVMsQ0FBQ0osY0FBYyxDQUFDSyxJQUFJLENBQUNKLEdBQUcsRUFBRUMsUUFBUSxDQUFDO0FBQUE7QUFFckQsSUFBTUksUUFBUSxHQUFHLFNBQVhBLFFBQVFBLENBQUlMLEdBQVE7RUFBQSxPQUFLTSxPQUFBLENBQU9OLEdBQUcsTUFBSyxRQUFRLElBQUlBLEdBQUcsS0FBSyxJQUFJO0FBQUE7O0FBRXRFO0FBQ0EsT0FBTyxTQUFTTyxjQUFjQSxDQUFDUCxHQUFRLEVBQUU7RUFDdkMsSUFBSSxDQUFDSyxRQUFRLENBQUNMLEdBQUcsQ0FBQyxFQUFFO0lBQ2xCO0VBQ0Y7RUFFQSxJQUFNUSxLQUFrQixHQUFHLENBQ3pCO0lBQ0VDLEtBQUssRUFBRVQsR0FBRztJQUNWVSxXQUFXLEVBQUU7RUFDZixDQUFDLENBQ0Y7RUFDRCxJQUFNQyxJQUFJLEdBQUcsSUFBSUMsT0FBTyxDQUFDLENBQUNaLEdBQUcsQ0FBQyxDQUFDO0VBRS9CLE9BQU9RLEtBQUssQ0FBQ0ssTUFBTSxHQUFHLENBQUMsRUFBRTtJQUN2QixJQUFBQyxJQUFBLEdBQStCTixLQUFLLENBQUNPLEdBQUcsQ0FBQyxDQUFDO01BQWxDTixLQUFLLEdBQUFLLElBQUEsQ0FBTEwsS0FBSztNQUFFQyxXQUFXLEdBQUFJLElBQUEsQ0FBWEosV0FBVztJQUUxQixJQUFJLENBQUNMLFFBQVEsQ0FBQ0ksS0FBSyxDQUFDLEVBQUU7TUFDcEI7SUFDRjtJQUVBLElBQUlWLGNBQWMsQ0FBQ1UsS0FBSyxFQUFFLFdBQVcsQ0FBQyxFQUFFO01BQ3RDLE1BQU0sSUFBSU8sS0FBSyxnQ0FBZ0MsQ0FBQztJQUNsRDtJQUVBLElBQUlqQixjQUFjLENBQUNVLEtBQUssRUFBRSxXQUFXLENBQUMsSUFBSUMsV0FBVyxLQUFLLGFBQWEsRUFBRTtNQUN2RSxNQUFNLElBQUlNLEtBQUssNENBQTRDLENBQUM7SUFDOUQ7O0lBRUE7SUFDQSxJQUFNQyxPQUFPLEdBQUdmLE1BQU0sQ0FBQ2UsT0FBTyxDQUFDUixLQUFLLENBQUM7SUFDckMsS0FBSyxJQUFJUyxDQUFDLEdBQUdELE9BQU8sQ0FBQ0osTUFBTSxHQUFHLENBQUMsRUFBRUssQ0FBQyxJQUFJLENBQUMsRUFBRSxFQUFFQSxDQUFDLEVBQUU7TUFDNUMsSUFBQUMsVUFBQSxHQUFBQyxjQUFBLENBQTBCSCxPQUFPLENBQUNDLENBQUMsQ0FBQztRQUE3QkcsR0FBRyxHQUFBRixVQUFBO1FBQUVHLFVBQVUsR0FBQUgsVUFBQTtNQUN0QixJQUFJZCxRQUFRLENBQUNpQixVQUFVLENBQUMsRUFBRTtRQUN4QixJQUFJWCxJQUFJLENBQUNZLEdBQUcsQ0FBQ0QsVUFBVSxDQUFDLEVBQUU7VUFDeEIsTUFBTSxJQUFJTixLQUFLLENBQUMsNkJBQTZCLENBQUM7UUFDaEQ7UUFFQUwsSUFBSSxDQUFDYSxHQUFHLENBQUNGLFVBQVUsQ0FBQztNQUN0QjtNQUVBZCxLQUFLLENBQUNpQixJQUFJLENBQUM7UUFDVGhCLEtBQUssRUFBRWEsVUFBVTtRQUNqQlosV0FBVyxFQUFFVztNQUNmLENBQUMsQ0FBQztJQUNKO0VBQ0Y7QUFDRiJ9