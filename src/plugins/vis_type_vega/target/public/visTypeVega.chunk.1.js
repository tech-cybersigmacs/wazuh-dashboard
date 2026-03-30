(window["visTypeVega_bundle_jsonpfunction"] = window["visTypeVega_bundle_jsonpfunction"] || []).push([[1],{

/***/ "../../../packages/osd-std/target/web/assert_never.js":
/*!**************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-std/target/web/assert_never.js ***!
  \**************************************************************************************************/
/*! exports provided: assertNever */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "assertNever", function() { return assertNever; });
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
 * Can be used in switch statements to ensure we perform exhaustive checks, see
 * https://www.typescriptlang.org/docs/handbook/advanced-types.html#exhaustiveness-checking
 *
 * @public
 */
function assertNever(x) {
  throw new Error("Unexpected object: ".concat(x));
}

/***/ }),

/***/ "../../../packages/osd-std/target/web/deep_freeze.js":
/*!*************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-std/target/web/deep_freeze.js ***!
  \*************************************************************************************************/
/*! exports provided: deepFreeze */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "deepFreeze", function() { return deepFreeze; });
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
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

/** @public */

/**
 * Apply Object.freeze to a value recursively and convert the return type to
 * Readonly variant recursively
 *
 * @public
 */
function deepFreeze(object) {
  // for any properties that reference an object, makes sure that object is
  // recursively frozen as well
  for (var _i = 0, _Object$values = Object.values(object); _i < _Object$values.length; _i++) {
    var value = _Object$values[_i];
    if (value !== null && _typeof(value) === 'object') {
      deepFreeze(value);
    }
  }
  return Object.freeze(object);
}

/***/ }),

/***/ "../../../packages/osd-std/target/web/get.js":
/*!*****************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-std/target/web/get.js ***!
  \*****************************************************************************************/
/*! exports provided: get */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "get", function() { return get; });
function _createForOfIteratorHelper(o, allowArrayLike) {
  var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"];
  if (!it) {
    if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") {
      if (it) o = it;
      var i = 0;
      var F = function F() {};
      return {
        s: F,
        n: function n() {
          if (i >= o.length) return {
            done: true
          };
          return {
            done: false,
            value: o[i++]
          };
        },
        e: function e(_e) {
          throw _e;
        },
        f: F
      };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var normalCompletion = true,
    didErr = false,
    err;
  return {
    s: function s() {
      it = it.call(o);
    },
    n: function n() {
      var step = it.next();
      normalCompletion = step.done;
      return step;
    },
    e: function e(_e2) {
      didErr = true;
      err = _e2;
    },
    f: function f() {
      try {
        if (!normalCompletion && it["return"] != null) it["return"]();
      } finally {
        if (didErr) throw err;
      }
    }
  };
}
function _unsupportedIterableToArray(o, minLen) {
  if (!o) return;
  if (typeof o === "string") return _arrayLikeToArray(o, minLen);
  var n = Object.prototype.toString.call(o).slice(8, -1);
  if (n === "Object" && o.constructor) n = o.constructor.name;
  if (n === "Map" || n === "Set") return Array.from(o);
  if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
}
function _arrayLikeToArray(arr, len) {
  if (len == null || len > arr.length) len = arr.length;
  for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
  return arr2;
}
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

function get(obj, path) {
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

/***/ }),

/***/ "../../../packages/osd-std/target/web/get_flattened_object.js":
/*!**********************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-std/target/web/get_flattened_object.js ***!
  \**********************************************************************************************************/
/*! exports provided: getFlattenedObject */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getFlattenedObject", function() { return getFlattenedObject; });
function _slicedToArray(arr, i) {
  return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest();
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray(o, minLen) {
  if (!o) return;
  if (typeof o === "string") return _arrayLikeToArray(o, minLen);
  var n = Object.prototype.toString.call(o).slice(8, -1);
  if (n === "Object" && o.constructor) n = o.constructor.name;
  if (n === "Map" || n === "Set") return Array.from(o);
  if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
}
function _arrayLikeToArray(arr, len) {
  if (len == null || len > arr.length) len = arr.length;
  for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
  return arr2;
}
function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e,
      n,
      i,
      u,
      a = [],
      f = !0,
      o = !1;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        f = !1;
      } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
    } catch (r) {
      o = !0, n = r;
    } finally {
      try {
        if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}
function _arrayWithHoles(arr) {
  if (Array.isArray(arr)) return arr;
}
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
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

function shouldReadKeys(value) {
  return _typeof(value) === 'object' && value !== null && !Array.isArray(value);
}

/**
 *  Flattens a deeply nested object to a map of dot-separated
 *  paths pointing to all primitive values **and arrays**
 *  from `rootValue`.
 *
 *  example:
 *    getFlattenedObject({ a: { b: 1, c: [2,3] } })
 *    // => { 'a.b': 1, 'a.c': [2,3] }
 *
 *  @public
 */
function getFlattenedObject(rootValue) {
  if (!shouldReadKeys(rootValue)) {
    throw new TypeError("Root value is not flatten-able, received ".concat(rootValue));
  }
  var result = {};
  (function flatten(prefix, object) {
    for (var _i = 0, _Object$entries = Object.entries(object); _i < _Object$entries.length; _i++) {
      var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
        _key = _Object$entries$_i[0],
        value = _Object$entries$_i[1];
      var path = prefix ? "".concat(prefix, ".").concat(_key) : _key;
      if (shouldReadKeys(value)) {
        flatten(path, value);
      } else {
        result[path] = value;
      }
    }
  })('', rootValue);
  return result;
}

/***/ }),

/***/ "../../../packages/osd-std/target/web/index.js":
/*!*******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-std/target/web/index.js ***!
  \*******************************************************************************************/
/*! exports provided: assertNever, deepFreeze, get, mapToObject, merge, pick, withTimeout, isRelativeUrl, modifyUrl, getUrlOrigin, unset, getFlattenedObject, validateObject, firstValueFrom, lastValueFrom, parse, stringify */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _assert_never__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./assert_never */ "../../../packages/osd-std/target/web/assert_never.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "assertNever", function() { return _assert_never__WEBPACK_IMPORTED_MODULE_0__["assertNever"]; });

/* harmony import */ var _deep_freeze__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./deep_freeze */ "../../../packages/osd-std/target/web/deep_freeze.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "deepFreeze", function() { return _deep_freeze__WEBPACK_IMPORTED_MODULE_1__["deepFreeze"]; });

/* harmony import */ var _get__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./get */ "../../../packages/osd-std/target/web/get.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "get", function() { return _get__WEBPACK_IMPORTED_MODULE_2__["get"]; });

/* harmony import */ var _map_to_object__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./map_to_object */ "../../../packages/osd-std/target/web/map_to_object.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "mapToObject", function() { return _map_to_object__WEBPACK_IMPORTED_MODULE_3__["mapToObject"]; });

/* harmony import */ var _merge__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./merge */ "../../../packages/osd-std/target/web/merge.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "merge", function() { return _merge__WEBPACK_IMPORTED_MODULE_4__["merge"]; });

/* harmony import */ var _pick__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./pick */ "../../../packages/osd-std/target/web/pick.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "pick", function() { return _pick__WEBPACK_IMPORTED_MODULE_5__["pick"]; });

/* harmony import */ var _promise__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./promise */ "../../../packages/osd-std/target/web/promise.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "withTimeout", function() { return _promise__WEBPACK_IMPORTED_MODULE_6__["withTimeout"]; });

/* harmony import */ var _url__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./url */ "../../../packages/osd-std/target/web/url.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isRelativeUrl", function() { return _url__WEBPACK_IMPORTED_MODULE_7__["isRelativeUrl"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "modifyUrl", function() { return _url__WEBPACK_IMPORTED_MODULE_7__["modifyUrl"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getUrlOrigin", function() { return _url__WEBPACK_IMPORTED_MODULE_7__["getUrlOrigin"]; });

/* harmony import */ var _unset__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./unset */ "../../../packages/osd-std/target/web/unset.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "unset", function() { return _unset__WEBPACK_IMPORTED_MODULE_8__["unset"]; });

/* harmony import */ var _get_flattened_object__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./get_flattened_object */ "../../../packages/osd-std/target/web/get_flattened_object.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getFlattenedObject", function() { return _get_flattened_object__WEBPACK_IMPORTED_MODULE_9__["getFlattenedObject"]; });

/* harmony import */ var _validate_object__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./validate_object */ "../../../packages/osd-std/target/web/validate_object.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "validateObject", function() { return _validate_object__WEBPACK_IMPORTED_MODULE_10__["validateObject"]; });

/* harmony import */ var _rxjs_7__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./rxjs_7 */ "../../../packages/osd-std/target/web/rxjs_7.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "firstValueFrom", function() { return _rxjs_7__WEBPACK_IMPORTED_MODULE_11__["firstValueFrom"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "lastValueFrom", function() { return _rxjs_7__WEBPACK_IMPORTED_MODULE_11__["lastValueFrom"]; });

/* harmony import */ var _json__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./json */ "../../../packages/osd-std/target/web/json.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "parse", function() { return _json__WEBPACK_IMPORTED_MODULE_12__["parse"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "stringify", function() { return _json__WEBPACK_IMPORTED_MODULE_12__["stringify"]; });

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















/***/ }),

/***/ "../../../packages/osd-std/target/web/json.js":
/*!******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-std/target/web/json.js ***!
  \******************************************************************************************/
/*! exports provided: stringify, parse */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "stringify", function() { return stringify; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "parse", function() { return parse; });
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

/* In JavaScript, a `Number` is a 64-bit floating-point value which can store 16 digits. However, the
 * serializer and deserializer will need to cater to numeric values generated by other languages which
 * can have up to 19 digits. Native JSON parser and stringifier, incapable of handling the extra
 * digits, corrupt the values, making them unusable.
 *
 * To work around this limitation, the deserializer converts long sequences of digits into strings and
 * marks them before applying the parser. During the parsing, string values that begin with the mark
 * are converted to `BigInt` values.
 * Similarly, during stringification, the serializer converts `BigInt` values to marked strings and
 * when done, it replaces them with plain numerals.
 *
 * `Number.MAX_SAFE_INTEGER`, 9,007,199,254,740,991, is the largest number that the native methods can
 * parse and stringify, and any numeral greater than that would need to be translated using the
 * workaround; all 17-digits or longer and only tail-end of the 16-digits need translation. It would
 * be unfair to all the 16-digit numbers if the translation applied to `\d{16,}` only to cover the
 * less than 10%. Hence, a RegExp is created to only match numerals too long to be a number.
 *
 * To make the explanation simpler, let's assume that MAX_SAFE_INTEGER is 8921 which has 4 digits.
 * Starting from the right, we take each digit onwards, `[<start>-9]`:
 *    1) 7922 - 7929: 792[2-9]\d{0}
 *    2) 7930 - 7999: 79[3-9]\d{1}
 *    9) 9 + 1 = 10 which results in a rollover; no need to do anything.
 *    8) 9000 - 9999: [9-9]\d{3}
 *    Finally we add anything 5 digits or longer: `\d{5,}
 *
 * Note: A better solution would use AST but considering its performance penalty, RegExp is the next
 * best thing.
 */
var maxIntAsString = String(Number.MAX_SAFE_INTEGER);
var maxIntLength = maxIntAsString.length;
// Sub-patterns for each digit
var longNumeralMatcherTokens = ["\\d{".concat(maxIntAsString.length + 1, ",}")];
for (var i = 0; i < maxIntLength; i++) {
  if (maxIntAsString[i] !== '9') {
    longNumeralMatcherTokens.push(maxIntAsString.substring(0, i) + "[".concat(parseInt(maxIntAsString[i], 10) + 1, "-9]") + "\\d{".concat(maxIntLength - i - 1, "}"));
  }
}

/* The matcher that looks for `": <numerals>, ...}` and `[..., <numeral>, ...]`
 *
 * The pattern starts by looking for `":` not immediately preceded by a `\`. That should be
 * followed by any of the numeric sub-patterns. A comma, end of an array, end of an object, or
 * the end of the input are the only acceptable elements after it.
 *
 * Note: This RegExp can result in false-positive hits on the likes of `{"key": "[ <numeral> ]"}` and
 * those are cleaned out during parsing.
 */
var longNumeralMatcher = new RegExp("((?:\\[|,|(?<!\\\\)\"\\s*:)\\s*)(-?(?:".concat(longNumeralMatcherTokens.join('|'), "))(\\s*)(?=,|}|]|$)"), 'g');

/* The characters with a highly unlikely chance of occurrence in strings, alone or in combination.
 * These will be combined in various orders and lengths, to find a specific "marker" that is not
 * present in the JSON string.
 */
var markerChars = ['෴', '߷', '֍'];

/* Generates an array of all combinations of `markerChars` with the requested length. */
var getMarkerChoices = function getMarkerChoices(length) {
  // coverage:ignore-line
  if (!length || length < 0) return [];
  var choices = [];
  var arr = markerChars;
  var arrLength = arr.length;
  var temp = Array(length);
  (function fill(pos, start) {
    if (pos === length) return choices.push(temp.join(''));
    for (var _i = start; _i < arrLength; _i++) {
      temp[pos] = arr[_i];
      fill(pos + 1, _i);
    }
  })(0, 0);
  return choices;
};

/* Experiments with different combinations of various lengths, until one is found to not be in
 * the input string.
 */
var getMarker = function getMarker(text) {
  var marker;
  var length = 0;
  do {
    length++;
    getMarkerChoices(length).some(function (markerChoice) {
      if (text.indexOf(markerChoice) === -1) {
        marker = markerChoice;
        return true;
      }
    });
  } while (!marker);
  return {
    marker: marker,
    length: length
  };
};
var parseStringWithLongNumerals = function parseStringWithLongNumerals(text, reviver) {
  var _getMarker = getMarker(text),
    marker = _getMarker.marker,
    length = _getMarker.length;
  var hadException;
  var obj;
  var markedJSON = text.replace(longNumeralMatcher, "$1\"".concat(marker, "$2\"$3"));
  var markedValueMatcher = new RegExp("^".concat(marker, "-?\\d+$"));

  /* Convert marked values to BigInt values.
   * The `startsWith` is purely for performance, to avoid running `test` if not needed.
   */
  var convertMarkedValues = function convertMarkedValues(val) {
    return typeof val === 'string' && val.startsWith(marker) && markedValueMatcher.test(val) ? BigInt(val.substring(length)) : val;
  };

  /* For better performance, instead of testing for existence of `reviver` on each value, two almost
   * identical functions are used.
   */
  var parseMarkedText = reviver ? function (markedText) {
    return JSON.parse(markedText, function (key, val) {
      return reviver.call(this, key, convertMarkedValues(val));
    });
  } : function (markedText) {
    return JSON.parse(markedText, function (key, val) {
      return convertMarkedValues(val);
    });
  };

  /* RegExp cannot replace AST and the process of marking adds quotes. So, any false-positive hit
   * will make the JSON string unparseable.
   *
   * To find those instances, we try to parse and watch for the location of any errors. If an error
   * is caused by the marking, we remove that single marking and try again.
   */
  try {
    do {
      try {
        hadException = false;
        obj = parseMarkedText(markedJSON);
      } catch (e) {
        hadException = true;
        /* There are two types of exception objects that can be raised:
         *  1) a textual message with the position that we need to parse
         *     i. Unexpected [token|string ...] at position ...
         *    ii. Expected ',' or ... after ... in JSON at position ...
         *   iii. expected ',' or ... after ... in object at line ... column ...
         *  2) a proper object with lineNumber and columnNumber which we can use
         *    Note: this might refer to the part of the code that threw the exception but
         *          we will try it anyway; the regex is specific enough to not produce
         *          false-positives.
         */
        var lineNumber = e.lineNumber,
          columnNumber = e.columnNumber;
        if (typeof (e === null || e === void 0 ? void 0 : e.message) === 'string') {
          /* Check for 1-i and 1-ii
           * Finding "..."෴1111"..." inside a string value, the extra quotes throw a syntax error
           * and the position points to " that is assumed to be the begining of a value.
           */
          var match = e.message.match(/^(?:Un)?expected .*at position (\d+)(\D|$)/i);
          if (match) {
            lineNumber = 1;
            // Add 1 to reach the marker
            columnNumber = parseInt(match[1], 10) + 1;
          } else {
            /* Check for 1-iii
             * Finding "...,"෴1111"..." inside a string value, the extra quotes throw a syntax error
             * and the column number points to the marker after the " that is assumed to be terminating the
             * value.
             * PS: There are different versions of this error across browsers and platforms.
             */
            // ToDo: Add functional tests for this path
            match = e.message.match(/expected .*line (\d+) column (\d+)(\D|$)/i);
            if (match) {
              lineNumber = parseInt(match[1], 10);
              columnNumber = parseInt(match[2], 10);
            }
          }
        }
        if (lineNumber < 1 || columnNumber < 2) {
          /* The problem is not with this replacement.
           * Note: This will never happen because the outer parse would have already thrown.
           */
          // coverage:ignore-line
          throw e;
        }

        /* We need to skip e.lineNumber - 1 number of `\n` occurrences.
         * Then, we need to go to e.columnNumber - 2 to look for `"<mark>\d+"`; we need to `-1` to
         * account for the quote but an additional `-1` is needed because columnNumber starts from 1.
         */
        var re = new RegExp("^((?:.*\\n){".concat(lineNumber - 1, "}[^\\n]{").concat(columnNumber - 2, "})\"").concat(marker, "(-?\\d+)\""));
        if (!re.test(markedJSON)) {
          /* The exception is not caused by adding the marker.
           * Note: This will never happen because the outer parse would have already thrown.
           */
          // coverage:ignore-line
          throw e;
        }

        // We have found a bad replacement; let's remove it.
        markedJSON = markedJSON.replace(re, '$1$2');
      }
    } while (hadException);
  } catch (ex) {
    // If parsing of marked `text` fails, fallback to parsing the original `text`
    obj = JSON.parse(text, reviver || undefined);
  }
  return obj;
};
var stringifyObjectWithBigInts = function stringifyObjectWithBigInts(obj, candidate, replacer, space) {
  var _getMarker2 = getMarker(candidate),
    marker = _getMarker2.marker;

  /* The matcher that looks for "<marker><numerals>"
   * Because we have made sure that `marker` was never present in the original object, we can
   * carelessly assume every "<marker><numerals>" is due to our marking.
   */
  var markedBigIntMatcher = new RegExp("\"".concat(marker, "(-?\\d+)\""), 'g');

  /* Convert BigInt values to a string and mark them.
   * Can't be bothered with Number values outside the safe range because they are already corrupted.
   *
   * For better performance, instead of testing for existence of `replacer` on each value, two almost
   * identical functions are used.
   */
  var addMarkerToBigInts = replacer ? function (key, val) {
    // replacer is called before marking because marking changes the type
    var newVal = replacer.call(this, key, val);
    return typeof newVal === 'bigint' ? "".concat(marker).concat(newVal.toString()) : newVal;
  } : function (key, val) {
    return typeof val === 'bigint' ? "".concat(marker).concat(val.toString()) : val;
  };
  return JSON.stringify(obj, addMarkerToBigInts, space)
  // Replace marked substrings with just the numerals
  .replace(markedBigIntMatcher, '$1');
};
var stringify = function stringify(obj, replacer, space) {
  var text;
  var numeralsAreNumbers = true;
  /* For better performance, instead of testing for existence of `replacer` on each value, two almost
   * identical functions are used.
   *
   * Note: Converting BigInt values to numbers, `Number()` is much faster that `parseInt()`. Since we
   * check the `type`, it is safe to just use `Number()`.
   */
  var checkForBigInts = replacer ? function (key, val) {
    if (typeof val === 'bigint') {
      numeralsAreNumbers = false;
      return replacer.call(this, key, Number(val));
    }
    return replacer.call(this, key, val);
  } : function (key, val) {
    if (typeof val === 'bigint') {
      numeralsAreNumbers = false;
      return Number(val);
    }
    return val;
  };

  /* While this is a check for possibly having BigInt values, if none were found, the results is
   * sufficient to fulfill the purpose of the function. However, if BigInt values were found, we will
   * use `stringifyObjectWithBigInts` to do this again.
   *
   * The goal was not to punish every object that doesn't have a BigInt with the more expensive
   * `stringifyObjectWithBigInts`. Those with BigInt values are also not unduly burdened because we
   * still need it in its string form to find a suitable marker.
   */
  text = JSON.stringify(obj, checkForBigInts, space);
  if (!numeralsAreNumbers) {
    text = stringifyObjectWithBigInts(obj, text, replacer, space);
  }
  return text;
};
var parse = function parse(text, reviver) {
  var obj;
  var numeralsAreNumbers = true;
  var inspectValueForLargeNumerals = function inspectValueForLargeNumerals(val) {
    if (numeralsAreNumbers && typeof val === 'number' && isFinite(val) && (val < Number.MAX_SAFE_INTEGER || val > Number.MAX_SAFE_INTEGER)) {
      numeralsAreNumbers = false;
    }

    // This function didn't have to have a return value but having it makes the rest cleaner
    return val;
  };

  /* For better performance, instead of testing for existence of `reviver` on each value, two almost
   * identical functions are used.
   */
  var checkForLargeNumerals = reviver ? function (key, val) {
    return inspectValueForLargeNumerals(reviver.call(this, key, val));
  } : function (key, val) {
    return inspectValueForLargeNumerals(val);
  };

  /* While this is a check for possibly having BigInt values, if none were found, the results is
   * sufficient to fulfill the purpose of the function. However, if BigInt values were found, we will
   * use `stringifyObjectWithBigInts` to do this again.
   *
   * The goal was not to punish every object that doesn't have a BigInt with the more expensive
   * `stringifyObjectWithBigInts`. Those with BigInt values are also not unduly burdened because we
   * still need it in its string form to find a suitable marker.
   */
  obj = JSON.parse(text, checkForLargeNumerals);
  if (!numeralsAreNumbers) {
    obj = parseStringWithLongNumerals(text, reviver);
  }
  return obj;
};

/***/ }),

/***/ "../../../packages/osd-std/target/web/map_to_object.js":
/*!***************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-std/target/web/map_to_object.js ***!
  \***************************************************************************************************/
/*! exports provided: mapToObject */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "mapToObject", function() { return mapToObject; });
function _slicedToArray(arr, i) {
  return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest();
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e,
      n,
      i,
      u,
      a = [],
      f = !0,
      o = !1;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        f = !1;
      } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
    } catch (r) {
      o = !0, n = r;
    } finally {
      try {
        if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}
function _arrayWithHoles(arr) {
  if (Array.isArray(arr)) return arr;
}
function _createForOfIteratorHelper(o, allowArrayLike) {
  var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"];
  if (!it) {
    if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") {
      if (it) o = it;
      var i = 0;
      var F = function F() {};
      return {
        s: F,
        n: function n() {
          if (i >= o.length) return {
            done: true
          };
          return {
            done: false,
            value: o[i++]
          };
        },
        e: function e(_e) {
          throw _e;
        },
        f: F
      };
    }
    throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
  }
  var normalCompletion = true,
    didErr = false,
    err;
  return {
    s: function s() {
      it = it.call(o);
    },
    n: function n() {
      var step = it.next();
      normalCompletion = step.done;
      return step;
    },
    e: function e(_e2) {
      didErr = true;
      err = _e2;
    },
    f: function f() {
      try {
        if (!normalCompletion && it["return"] != null) it["return"]();
      } finally {
        if (didErr) throw err;
      }
    }
  };
}
function _unsupportedIterableToArray(o, minLen) {
  if (!o) return;
  if (typeof o === "string") return _arrayLikeToArray(o, minLen);
  var n = Object.prototype.toString.call(o).slice(8, -1);
  if (n === "Object" && o.constructor) n = o.constructor.name;
  if (n === "Map" || n === "Set") return Array.from(o);
  if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
}
function _arrayLikeToArray(arr, len) {
  if (len == null || len > arr.length) len = arr.length;
  for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
  return arr2;
}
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

function mapToObject(map) {
  var result = Object.create(null);
  var _iterator = _createForOfIteratorHelper(map),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var _step$value = _slicedToArray(_step.value, 2),
        key = _step$value[0],
        value = _step$value[1];
      result[key] = value;
    }
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  return result;
}

/***/ }),

/***/ "../../../packages/osd-std/target/web/merge.js":
/*!*******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-std/target/web/merge.js ***!
  \*******************************************************************************************/
/*! exports provided: merge */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "merge", function() { return merge; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
function _toConsumableArray(arr) {
  return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread();
}
function _nonIterableSpread() {
  throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray(o, minLen) {
  if (!o) return;
  if (typeof o === "string") return _arrayLikeToArray(o, minLen);
  var n = Object.prototype.toString.call(o).slice(8, -1);
  if (n === "Object" && o.constructor) n = o.constructor.name;
  if (n === "Map" || n === "Set") return Array.from(o);
  if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
}
function _iterableToArray(iter) {
  if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter);
}
function _arrayWithoutHoles(arr) {
  if (Array.isArray(arr)) return _arrayLikeToArray(arr);
}
function _arrayLikeToArray(arr, len) {
  if (len == null || len > arr.length) len = arr.length;
  for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
  return arr2;
}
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
 * Deeply merges two objects, omitting undefined values, and not deeply merging Arrays.
 *
 * @remarks
 * Should behave identically to lodash.merge, however it will not merge Array values like lodash does.
 * Any properties with `undefined` values on both objects will be ommitted from the returned object.
 */

function merge(baseObj) {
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
  return Object(lodash__WEBPACK_IMPORTED_MODULE_0__["isPlainObject"])(obj);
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

/***/ }),

/***/ "../../../packages/osd-std/target/web/pick.js":
/*!******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-std/target/web/pick.js ***!
  \******************************************************************************************/
/*! exports provided: pick */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "pick", function() { return pick; });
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

function pick(obj, keys) {
  return keys.reduce(function (acc, key) {
    if (obj.hasOwnProperty(key)) {
      acc[key] = obj[key];
    }
    return acc;
  }, {});
}

/***/ }),

/***/ "../../../packages/osd-std/target/web/promise.js":
/*!*********************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-std/target/web/promise.js ***!
  \*********************************************************************************************/
/*! exports provided: withTimeout */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "withTimeout", function() { return withTimeout; });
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

function withTimeout(_ref) {
  var promise = _ref.promise,
    timeout = _ref.timeout,
    errorMessage = _ref.errorMessage;
  return Promise.race([promise, new Promise(function (resolve, reject) {
    return setTimeout(function () {
      return reject(new Error(errorMessage));
    }, timeout);
  })]);
}

/***/ }),

/***/ "../../../packages/osd-std/target/web/rxjs_7.js":
/*!********************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-std/target/web/rxjs_7.js ***!
  \********************************************************************************************/
/*! exports provided: firstValueFrom, lastValueFrom */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "firstValueFrom", function() { return firstValueFrom; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "lastValueFrom", function() { return lastValueFrom; });
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs/operators */ "rxjs/operators");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(rxjs_operators__WEBPACK_IMPORTED_MODULE_0__);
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


function firstValueFrom(source) {
  // we can't use SafeSubscriber the same way that RxJS 7 does, so instead we
  return source.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_0__["first"])()).toPromise();
}
function lastValueFrom(source) {
  return source.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_0__["last"])()).toPromise();
}

/***/ }),

/***/ "../../../packages/osd-std/target/web/unset.js":
/*!*******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-std/target/web/unset.js ***!
  \*******************************************************************************************/
/*! exports provided: unset */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "unset", function() { return unset; });
/* harmony import */ var _get__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./get */ "../../../packages/osd-std/target/web/get.js");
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
 * Unset a (potentially nested) key from given object.
 * This mutates the original object.
 *
 * @example
 * ```
 * unset(myObj, 'someRootProperty');
 * unset(myObj, 'some.nested.path');
 * ```
 */
function unset(obj, atPath) {
  var paths = atPath.split('.').map(function (s) {
    return s.trim();
  }).filter(function (v) {
    return v !== '';
  });
  if (paths.length === 0) {
    return;
  }
  if (paths.length === 1) {
    delete obj[paths[0]];
    return;
  }
  var property = paths.pop();
  var parent = Object(_get__WEBPACK_IMPORTED_MODULE_0__["get"])(obj, paths);
  if (parent !== undefined) {
    delete parent[property];
  }
}

/***/ }),

/***/ "../../../packages/osd-std/target/web/url.js":
/*!*****************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-std/target/web/url.js ***!
  \*****************************************************************************************/
/*! exports provided: modifyUrl, isRelativeUrl, getUrlOrigin */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "modifyUrl", function() { return modifyUrl; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isRelativeUrl", function() { return isRelativeUrl; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getUrlOrigin", function() { return getUrlOrigin; });
/* harmony import */ var url__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! url */ "../../../node_modules/node-libs-browser/node_modules/url/url.js");
/* harmony import */ var url__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(url__WEBPACK_IMPORTED_MODULE_0__);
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
 * We define our own typings because the current version of @types/node
 * declares properties to be optional "hostname?: string".
 * Although, parse call returns "hostname: null | string".
 *
 * @public
 */

/**
 *  Takes a URL and a function that takes the meaningful parts
 *  of the URL as a key-value object, modifies some or all of
 *  the parts, and returns the modified parts formatted again
 *  as a url.
 *
 *  Url Parts sent:
 *    - protocol
 *    - slashes (does the url have the //)
 *    - auth
 *    - hostname (just the name of the host, no port or auth information)
 *    - port
 *    - pathname (the path after the hostname, no query or hash, starts
 *        with a slash if there was a path)
 *    - query (always an object, even when no query on original url)
 *    - hash
 *
 *  Why?
 *    - The default url library in node produces several conflicting
 *      properties on the "parsed" output. Modifying any of these might
 *      lead to the modifications being ignored (depending on which
 *      property was modified)
 *    - It's not always clear whether to use path/pathname, host/hostname,
 *      so this tries to add helpful constraints
 *
 *  @param url The string url to parse.
 *  @param urlModifier A function that will modify the parsed url, or return a new one.
 *  @returns The modified and reformatted url
 *  @public
 */
function modifyUrl(url, urlModifier) {
  var parsed = Object(url__WEBPACK_IMPORTED_MODULE_0__["parse"])(url, true);

  // Copy over the most specific version of each property. By default, the parsed url includes several
  // conflicting properties (like path and pathname + search, or search and query) and keeping track
  // of which property is actually used when they are formatted is harder than necessary.
  var meaningfulParts = {
    auth: parsed.auth,
    hash: parsed.hash,
    hostname: parsed.hostname,
    pathname: parsed.pathname,
    port: parsed.port,
    protocol: parsed.protocol,
    query: parsed.query || {},
    slashes: parsed.slashes
  };

  // The urlModifier modifies the meaningfulParts object, or returns a new one.
  var modifiedParts = urlModifier(meaningfulParts) || meaningfulParts;

  // Format the modified/replaced meaningfulParts back into a url.
  return Object(url__WEBPACK_IMPORTED_MODULE_0__["format"])({
    auth: modifiedParts.auth,
    hash: modifiedParts.hash,
    hostname: modifiedParts.hostname,
    pathname: modifiedParts.pathname,
    port: modifiedParts.port,
    protocol: modifiedParts.protocol,
    query: modifiedParts.query,
    slashes: modifiedParts.slashes
  });
}

/**
 * Determine if a url is relative. Any url including a protocol, hostname, or
 * port is not considered relative. This means that absolute *paths* are considered
 * to be relative *urls*
 * @public
 */
function isRelativeUrl(candidatePath) {
  // validate that `candidatePath` is not attempting a redirect to somewhere
  // outside of this OpenSearch Dashboards install
  var all = Object(url__WEBPACK_IMPORTED_MODULE_0__["parse"])(candidatePath, false /* parseQueryString */, true /* slashesDenoteHost */);
  var protocol = all.protocol,
    hostname = all.hostname,
    port = all.port;
  // We should explicitly compare `protocol`, `port` and `hostname` to null to make sure these are not
  // detected in the URL at all. For example `hostname` can be empty string for Node URL parser, but
  // browser (because of various bwc reasons) processes URL differently (e.g. `///abc.com` - for browser
  // hostname is `abc.com`, but for Node hostname is an empty string i.e. everything between schema (`//`)
  // and the first slash that belongs to path.
  if (protocol !== null || hostname !== null || port !== null) {
    return false;
  }
  return true;
}

/**
 * Returns the origin (protocol + host + port) from given `url` if `url` is a valid absolute url, or null otherwise
 */
function getUrlOrigin(url) {
  var obj = Object(url__WEBPACK_IMPORTED_MODULE_0__["parse"])(url);
  if (!obj.protocol && !obj.hostname) {
    return null;
  }
  return "".concat(obj.protocol, "//").concat(obj.hostname).concat(obj.port ? ":".concat(obj.port) : '');
}

/***/ }),

/***/ "../../../packages/osd-std/target/web/validate_object.js":
/*!*****************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-std/target/web/validate_object.js ***!
  \*****************************************************************************************************/
/*! exports provided: validateObject */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "validateObject", function() { return validateObject; });
function _slicedToArray(arr, i) {
  return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest();
}
function _nonIterableRest() {
  throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _unsupportedIterableToArray(o, minLen) {
  if (!o) return;
  if (typeof o === "string") return _arrayLikeToArray(o, minLen);
  var n = Object.prototype.toString.call(o).slice(8, -1);
  if (n === "Object" && o.constructor) n = o.constructor.name;
  if (n === "Map" || n === "Set") return Array.from(o);
  if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen);
}
function _arrayLikeToArray(arr, len) {
  if (len == null || len > arr.length) len = arr.length;
  for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i];
  return arr2;
}
function _iterableToArrayLimit(r, l) {
  var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"];
  if (null != t) {
    var e,
      n,
      i,
      u,
      a = [],
      f = !0,
      o = !1;
    try {
      if (i = (t = t.call(r)).next, 0 === l) {
        if (Object(t) !== t) return;
        f = !1;
      } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0);
    } catch (r) {
      o = !0, n = r;
    } finally {
      try {
        if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return;
      } finally {
        if (o) throw n;
      }
    }
    return a;
  }
}
function _arrayWithHoles(arr) {
  if (Array.isArray(arr)) return arr;
}
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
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
function validateObject(obj) {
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

/***/ }),

/***/ "./public/data_model/utils.ts":
/*!************************************!*\
  !*** ./public/data_model/utils.ts ***!
  \************************************/
/*! exports provided: Utils */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Utils", function() { return Utils; });
/* harmony import */ var json_stringify_pretty_compact__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! json-stringify-pretty-compact */ "../../../node_modules/json-stringify-pretty-compact/index.js");
/* harmony import */ var json_stringify_pretty_compact__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(json_stringify_pretty_compact__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_std__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/std */ "../../../packages/osd-std/target/web/index.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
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



var Utils = /*#__PURE__*/function () {
  function Utils() {
    _classCallCheck(this, Utils);
  }
  _createClass(Utils, null, [{
    key: "formatWarningToStr",
    value:
    /**
     * If the 2nd array parameter in args exists, append it to the warning/error string value
     */
    function formatWarningToStr() {
      var value = arguments.length <= 0 ? undefined : arguments[0];
      if (arguments.length >= 2) {
        try {
          if (typeof (arguments.length <= 1 ? undefined : arguments[1]) === 'string') {
            value += "\n".concat(arguments.length <= 1 ? undefined : arguments[1]);
          } else {
            value += '\n' + json_stringify_pretty_compact__WEBPACK_IMPORTED_MODULE_0___default()(arguments.length <= 1 ? undefined : arguments[1], {
              maxLength: 70
            });
          }
        } catch (err) {
          // ignore
        }
      }
      return value;
    }
  }, {
    key: "formatErrorToStr",
    value: function formatErrorToStr() {
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      var error = args[0];
      if (!error) {
        error = 'ERR';
      } else if (error instanceof Error) {
        error = error.message;
      }
      return Utils.formatWarningToStr.apply(Utils, [error].concat(_toConsumableArray(Array.from(args).slice(1))));
    }
  }, {
    key: "handleNonStringIndex",
    value: function handleNonStringIndex(index) {
      return typeof index === 'string' ? index : undefined;
    }
  }, {
    key: "handleInvalidQuery",
    value: function handleInvalidQuery(query) {
      if (Utils.isObject(query) && !Utils.checkForFunctionProperty(query)) {
        // Validating object against prototype pollution
        Object(_osd_std__WEBPACK_IMPORTED_MODULE_1__["validateObject"])(query);
        return JSON.parse(JSON.stringify(query));
      }
      return null;
    }
  }, {
    key: "isObject",
    value: function isObject(object) {
      return !!(object && _typeof(object) === 'object' && !Array.isArray(object));
    }
  }, {
    key: "checkForFunctionProperty",
    value: function checkForFunctionProperty(object) {
      var result = false;
      Object.values(object).forEach(function (value) {
        result = typeof value === 'function' ? true : Utils.isObject(value) && Utils.checkForFunctionProperty(value);
      });
      return result;
    }
  }, {
    key: "handleInvalidDate",
    value: function handleInvalidDate(date) {
      if (typeof date === 'number') {
        return !isNaN(date) ? date : null;
      } else if (date instanceof Date || typeof date === 'string') {
        return date;
      }
      return null;
    }
  }]);
  return Utils;
}();

/***/ }),

/***/ "./public/lib/vega.js":
/*!****************************!*\
  !*** ./public/lib/vega.js ***!
  \****************************/
/*! exports provided: vega, vegaLite, vegaExpressionInterpreter */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "vegaLite", function() { return vegaLite; });
/* harmony import */ var vega_lite_next_src__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! vega-lite-next/src */ "../../../node_modules/vega-lite-next/src/index.ts");
/* harmony import */ var vega_build_es5_vega__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vega/build-es5/vega */ "../../../node_modules/vega/build-es5/vega.js");
/* harmony import */ var vega_build_es5_vega__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(vega_build_es5_vega__WEBPACK_IMPORTED_MODULE_1__);
/* harmony reexport (module object) */ __webpack_require__.d(__webpack_exports__, "vega", function() { return vega_build_es5_vega__WEBPACK_IMPORTED_MODULE_1__; });
/* harmony import */ var vega_interpreter_build_vega_interpreter_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! vega-interpreter/build/vega-interpreter.module */ "../../../node_modules/vega-interpreter/build/vega-interpreter.module.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "vegaExpressionInterpreter", function() { return vega_interpreter_build_vega_interpreter_module__WEBPACK_IMPORTED_MODULE_2__["expressionInterpreter"]; });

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

// Build vega-lite from source for es5 compatibility



var vegaLite = {
  compile: vega_lite_next_src__WEBPACK_IMPORTED_MODULE_0__["compile"],
  version: vega_lite_next_src__WEBPACK_IMPORTED_MODULE_0__["version"]
};


/***/ }),

/***/ "./public/vega_view/vega_base_view.js":
/*!********************************************!*\
  !*** ./public/vega_view/vega_base_view.js ***!
  \********************************************/
/*! exports provided: bypassExternalUrlCheck, VegaBaseView */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "bypassExternalUrlCheck", function() { return bypassExternalUrlCheck; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VegaBaseView", function() { return VegaBaseView; });
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! moment */ "moment");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _elastic_datemath__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @elastic/datemath */ "../../../node_modules/@elastic/datemath/target/index.js");
/* harmony import */ var _elastic_datemath__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_elastic_datemath__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _lib_vega__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../lib/vega */ "./public/lib/vega.js");
/* harmony import */ var _data_model_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../data_model/utils */ "./public/data_model/utils.ts");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _vega_tooltip__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./vega_tooltip */ "./public/vega_view/vega_tooltip.js");
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../data/public */ "plugin/data/public");
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(_data_public__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../services */ "./public/services.ts");
/* harmony import */ var _lib_extract_index_pattern__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../lib/extract_index_pattern */ "./public/lib/extract_index_pattern.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it["return"] != null) it["return"](); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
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












_lib_vega__WEBPACK_IMPORTED_MODULE_3__["vega"].scheme('euiPaletteColorBlind', Object(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["euiPaletteColorBlind"])());

// Vega's extension functions are global. When called,
// we forward execution to the instance-specific handler
// This functions must be declared in the VegaBaseView class
var vegaFunctions = {
  opensearchDashboardsAddFilter: 'addFilterHandler',
  opensearchDashboardsRemoveFilter: 'removeFilterHandler',
  opensearchDashboardsRemoveAllFilters: 'removeAllFiltersHandler',
  opensearchDashboardsSetTimeFilter: 'setTimeFilterHandler',
  opensearchDashboardsVisEventTriggered: 'triggerExternalActionHandler'
};
var _loop = function _loop() {
  var funcName = _Object$keys[_i];
  if (!_lib_vega__WEBPACK_IMPORTED_MODULE_3__["vega"].expressionFunction(funcName)) {
    _lib_vega__WEBPACK_IMPORTED_MODULE_3__["vega"].expressionFunction(funcName, function handlerFwd() {
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      var view = this.context.dataflow;
      view.runAfter(function () {
        var _view$_opensearchDash;
        return (_view$_opensearchDash = view._opensearchDashboardsView).vegaFunctionsHandler.apply(_view$_opensearchDash, [funcName].concat(args));
      });
    });
  }
};
for (var _i = 0, _Object$keys = Object.keys(vegaFunctions); _i < _Object$keys.length; _i++) {
  _loop();
}
var bypassToken = Symbol();
function bypassExternalUrlCheck(url) {
  // processed in the  loader.sanitize  below
  return {
    url: url,
    bypassToken: bypassToken
  };
}
var VegaBaseView = /*#__PURE__*/function () {
  function VegaBaseView(opts) {
    _classCallCheck(this, VegaBaseView);
    this._$parentEl = jquery__WEBPACK_IMPORTED_MODULE_0___default()(opts.parentEl);
    this._parser = opts.vegaParser;
    this._serviceSettings = opts.serviceSettings;
    this._filterManager = opts.filterManager;
    this._applyFilter = opts.applyFilter;
    this._triggerExternalAction = opts.externalAction;
    this._timefilter = opts.timefilter;
    this._view = null;
    this._vegaViewConfig = null;
    this._vegaViewOptions = null;
    this._$messages = null;
    this._destroyHandlers = [];
    this._initialized = false;
    this._enableExternalUrls = Object(_services__WEBPACK_IMPORTED_MODULE_9__["getEnableExternalUrls"])();
  }
  _createClass(VegaBaseView, [{
    key: "init",
    value: function () {
      var _init = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
        var _this = this;
        var _iterator, _step, warn;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              if (!this._initialized) {
                _context.next = 2;
                break;
              }
              throw new Error();
            case 2:
              // safety
              this._initialized = true;
              _context.prev = 3;
              this._$parentEl.empty().addClass("vgaVis").css('flex-direction', this._parser.containerDir);

              // bypass the onWarn warning checks - in some cases warnings may still need to be shown despite being disabled
              _iterator = _createForOfIteratorHelper(this._parser.warnings);
              try {
                for (_iterator.s(); !(_step = _iterator.n()).done;) {
                  warn = _step.value;
                  this._addMessage('warn', warn);
                }
              } catch (err) {
                _iterator.e(err);
              } finally {
                _iterator.f();
              }
              if (!this._parser.error) {
                _context.next = 10;
                break;
              }
              this._addMessage('err', this._parser.error);
              return _context.abrupt("return");
            case 10:
              this._$container = jquery__WEBPACK_IMPORTED_MODULE_0___default()('<div class="vgaVis__view">')
              // Force a height here because css is not loaded in mocha test
              .css('height', '100%').appendTo(this._$parentEl);
              this._$controls = jquery__WEBPACK_IMPORTED_MODULE_0___default()("<div class=\"vgaVis__controls vgaVis__controls--".concat(this._parser.controlsDir, "\">")).appendTo(this._$parentEl);
              this._addDestroyHandler(function () {
                if (_this._$container) {
                  _this._$container.remove();
                  _this._$container = null;
                }
                if (_this._$controls) {
                  _this._$controls.remove();
                  _this._$controls = null;
                }
                if (_this._$messages) {
                  _this._$messages.remove();
                  _this._$messages = null;
                }
                if (_this._view) {
                  _this._view.finalize();
                }
                _this._view = null;
              });
              this._vegaViewConfig = this.createViewConfig();
              this._vegaViewOptions = {
                ast: true
              };

              // The derived class should create this method
              _context.next = 17;
              return this._initViewCustomizations();
            case 17:
              _context.next = 22;
              break;
            case 19:
              _context.prev = 19;
              _context.t0 = _context["catch"](3);
              this.onError(_context.t0);
            case 22:
            case "end":
              return _context.stop();
          }
        }, _callee, this, [[3, 19]]);
      }));
      function init() {
        return _init.apply(this, arguments);
      }
      return init;
    }()
    /**
     * Find index pattern by its title, if not given, gets it from spec or a defaults one
     * @param {string} [index]
     * @returns {Promise<string>} index id
     */
  }, {
    key: "findIndex",
    value: function () {
      var _findIndex = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(index) {
        var _getData, indexPatterns, idxObj, _yield$indexPatterns$, _yield$indexPatterns$2, _yield$extractIndexPa, _yield$extractIndexPa2, defaultIdx;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              _getData = Object(_services__WEBPACK_IMPORTED_MODULE_9__["getData"])(), indexPatterns = _getData.indexPatterns;
              if (!index) {
                _context2.next = 11;
                break;
              }
              _context2.next = 4;
              return indexPatterns.find(index);
            case 4:
              _yield$indexPatterns$ = _context2.sent;
              _yield$indexPatterns$2 = _slicedToArray(_yield$indexPatterns$, 1);
              idxObj = _yield$indexPatterns$2[0];
              if (idxObj) {
                _context2.next = 9;
                break;
              }
              throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.baseView.indexNotFoundErrorMessage', {
                defaultMessage: 'Index {index} not found',
                values: {
                  index: "\"".concat(index, "\"")
                }
              }));
            case 9:
              _context2.next = 25;
              break;
            case 11:
              _context2.next = 13;
              return Object(_lib_extract_index_pattern__WEBPACK_IMPORTED_MODULE_10__["extractIndexPatternsFromSpec"])(this._parser.isVegaLite ? this._parser.vlspec : this._parser.spec);
            case 13:
              _yield$extractIndexPa = _context2.sent;
              _yield$extractIndexPa2 = _slicedToArray(_yield$extractIndexPa, 1);
              idxObj = _yield$extractIndexPa2[0];
              if (idxObj) {
                _context2.next = 25;
                break;
              }
              _context2.next = 19;
              return indexPatterns.getDefault();
            case 19:
              defaultIdx = _context2.sent;
              if (!defaultIdx) {
                _context2.next = 24;
                break;
              }
              idxObj = defaultIdx;
              _context2.next = 25;
              break;
            case 24:
              throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.baseView.unableToFindDefaultIndexErrorMessage', {
                defaultMessage: 'Unable to find default index'
              }));
            case 25:
              return _context2.abrupt("return", idxObj.id);
            case 26:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));
      function findIndex(_x) {
        return _findIndex.apply(this, arguments);
      }
      return findIndex;
    }()
  }, {
    key: "createViewConfig",
    value: function createViewConfig() {
      var _this2 = this;
      var config = {
        // eslint-disable-next-line import/namespace
        logLevel: _lib_vega__WEBPACK_IMPORTED_MODULE_3__["vega"].Warn,
        // note: eslint has a false positive here
        renderer: this._parser.renderer,
        expr: _lib_vega__WEBPACK_IMPORTED_MODULE_3__["vegaExpressionInterpreter"]
      };

      // Override URL sanitizer to prevent external data loading (if disabled)
      var loader = _lib_vega__WEBPACK_IMPORTED_MODULE_3__["vega"].loader();
      var originalSanitize = loader.sanitize.bind(loader);
      loader.sanitize = function (uri, options) {
        if (uri.bypassToken === bypassToken) {
          // If uri has a bypass token, the uri was encoded by bypassExternalUrlCheck() above.
          // because user can only supply pure JSON data structure.
          uri = uri.url;
        } else if (!_this2._enableExternalUrls) {
          throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.baseView.externalUrlsAreNotEnabledErrorMessage', {
            defaultMessage: 'External URLs are not enabled. Add   {enableExternalUrls}   to {opensearchDashboardsConfigFileName}',
            values: {
              enableExternalUrls: 'vis_type_vega.enableExternalUrls: true',
              opensearchDashboardsConfigFileName: 'opensearch_dashboards.yml'
            }
          }));
        }
        return originalSanitize(uri, options);
      };
      config.loader = loader;
      return config;
    }
  }, {
    key: "onError",
    value: function onError() {
      this._addMessage('err', _data_model_utils__WEBPACK_IMPORTED_MODULE_4__["Utils"].formatErrorToStr.apply(_data_model_utils__WEBPACK_IMPORTED_MODULE_4__["Utils"], arguments));
    }
  }, {
    key: "onWarn",
    value: function onWarn() {
      if (!this._parser || !this._parser.hideWarnings) {
        this._addMessage('warn', _data_model_utils__WEBPACK_IMPORTED_MODULE_4__["Utils"].formatWarningToStr.apply(_data_model_utils__WEBPACK_IMPORTED_MODULE_4__["Utils"], arguments));
      }
    }
  }, {
    key: "_addMessage",
    value: function _addMessage(type, text) {
      if (!this._$messages) {
        this._$messages = jquery__WEBPACK_IMPORTED_MODULE_0___default()("<ul class=\"vgaVis__messages\">").appendTo(this._$parentEl);
      }
      this._$messages.append(jquery__WEBPACK_IMPORTED_MODULE_0___default()("<li class=\"vgaVis__message vgaVis__message--".concat(type, "\">")).append(jquery__WEBPACK_IMPORTED_MODULE_0___default()("<pre class=\"vgaVis__messageCode\">").text(text)));
    }
  }, {
    key: "resize",
    value: function resize() {
      if (this._parser.useResize && this._view && this.updateVegaSize(this._view)) {
        return this._view.runAsync();
      }
    }
  }, {
    key: "updateVegaSize",
    value: function updateVegaSize(view) {
      // For some reason the object is slightly scrollable without the extra padding.
      // This might be due to https://github.com/jquery/jquery/issues/3808
      // Which is being fixed as part of jQuery 3.3.0
      var heightExtraPadding = 6;
      var width = Math.max(0, this._$container.width());
      var height = Math.max(0, this._$container.height()) - heightExtraPadding;
      if (view.width() !== width || view.height() !== height) {
        view.width(width).height(height);
        return true;
      }
      return false;
    }

    // This is only used when the PointInTimeEventsVisLayer type in vega parser's
    // visibleVisLayers is true. This VisLayer type is currently only supported
    // for time series chart types. It may be updated
    // in the future to expand to other chart type use cases.
    // Because there is no clean way to use autosize for concatenated views,
    // we manually set the value of the top view (the base vis) to fill in
    // space and leave enough space to show the bottom view (the events vis).
    // Ref: https://vega.github.io/vega-lite/docs/size.html#limitations
  }, {
    key: "addPointInTimeEventPadding",
    value: function addPointInTimeEventPadding(view) {
      // This value represents the pixel height of the event canvas. It is determined
      // based on the event mark size, such that there is sufficient but minimal space
      // needed to render the event marks.
      var eventVisHeight = 100;
      var height = Math.max(0, this._$container.height()) - eventVisHeight;
      if (view._signals.concat_0_height !== undefined) {
        view._signals.concat_0_height.value = height;
      }
    }
  }, {
    key: "setView",
    value: function setView(view) {
      if (this._view === view) return;
      if (this._view) {
        this._view.finalize();
      }
      this._view = view;
      if (view) {
        // Global vega expression handler uses it to call custom functions
        view._opensearchDashboardsView = this;
        if (this._parser.tooltips) {
          // position and padding can be specified with
          // {config:{kibana:{tooltips: {position: 'top', padding: 15 } }}}
          var tthandler = new _vega_tooltip__WEBPACK_IMPORTED_MODULE_7__["TooltipHandler"](this._$container[0], view, this._parser.tooltips);

          // Vega bug workaround - need to destroy tooltip by hand
          this._addDestroyHandler(function () {
            return tthandler.hideTooltip();
          });
        }
        return view.runAsync(); // Allows callers to await rendering
      }
    }

    /**
     * Handle
     * @param funcName
     * @param args
     * @returns {Promise<void>}
     */
  }, {
    key: "vegaFunctionsHandler",
    value: function () {
      var _vegaFunctionsHandler = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3(funcName) {
        var handlerFunc,
          _len2,
          args,
          _key2,
          _args3 = arguments;
        return _regeneratorRuntime().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              _context3.prev = 0;
              handlerFunc = vegaFunctions[funcName];
              if (!(!handlerFunc || !this[handlerFunc])) {
                _context3.next = 4;
                break;
              }
              throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.baseView.functionIsNotDefinedForGraphErrorMessage', {
                defaultMessage: '{funcName} is not defined for this graph',
                values: {
                  funcName: "".concat(funcName, "()")
                }
              }));
            case 4:
              for (_len2 = _args3.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
                args[_key2 - 1] = _args3[_key2];
              }
              _context3.next = 7;
              return this[handlerFunc].apply(this, args);
            case 7:
              _context3.next = 12;
              break;
            case 9:
              _context3.prev = 9;
              _context3.t0 = _context3["catch"](0);
              this.onError(_context3.t0);
            case 12:
            case "end":
              return _context3.stop();
          }
        }, _callee3, this, [[0, 9]]);
      }));
      function vegaFunctionsHandler(_x2) {
        return _vegaFunctionsHandler.apply(this, arguments);
      }
      return vegaFunctionsHandler;
    }()
    /**
     * @param {object} query Query DSL snippet, as used in the query DSL editor
     * @param {string} [index] as defined in OpenSearch Dashboards, or default if missing
     * @param {string} alias OpenSearch Query DSL's custom label for `opensearchDashboardsAddFilter`, as used in '+ Add Filter'
     */
  }, {
    key: "addFilterHandler",
    value: function () {
      var _addFilterHandler = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee4(query, index, alias) {
        var indexId, filter;
        return _regeneratorRuntime().wrap(function _callee4$(_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              _context4.next = 2;
              return this.findIndex(_data_model_utils__WEBPACK_IMPORTED_MODULE_4__["Utils"].handleNonStringIndex(index));
            case 2:
              indexId = _context4.sent;
              filter = _data_public__WEBPACK_IMPORTED_MODULE_8__["opensearchFilters"].buildQueryFilter(_data_model_utils__WEBPACK_IMPORTED_MODULE_4__["Utils"].handleInvalidQuery(query), indexId, alias);
              this._applyFilter({
                filters: [filter]
              });
            case 5:
            case "end":
              return _context4.stop();
          }
        }, _callee4, this);
      }));
      function addFilterHandler(_x3, _x4, _x5) {
        return _addFilterHandler.apply(this, arguments);
      }
      return addFilterHandler;
    }()
    /**
     * This method is triggered using signal expression in vega-spec via @see opensearchDashboardsVisEventTriggered
     * @param {import('vega').ScenegraphEvent} event   Event triggered by the underlying vega visualization.
     * @param {import('vega').Item} datum   Data associated with the element on which the event was triggered.
     */
  }, {
    key: "triggerExternalActionHandler",
    value: function triggerExternalActionHandler(event, datum) {
      this._triggerExternalAction({
        event: event,
        item: datum
      });
    }

    /**
     * @param {object} query Query DSL snippet, as used in the query DSL editor
     * @param {string} [index] as defined in OpenSearch Dashboards, or default if missing
     */
  }, {
    key: "removeFilterHandler",
    value: function () {
      var _removeFilterHandler = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee5(query, index) {
        var indexId, filterToRemove, currentFilters, existingFilter;
        return _regeneratorRuntime().wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              _context5.next = 2;
              return this.findIndex(_data_model_utils__WEBPACK_IMPORTED_MODULE_4__["Utils"].handleNonStringIndex(index));
            case 2:
              indexId = _context5.sent;
              filterToRemove = _data_public__WEBPACK_IMPORTED_MODULE_8__["opensearchFilters"].buildQueryFilter(_data_model_utils__WEBPACK_IMPORTED_MODULE_4__["Utils"].handleInvalidQuery(query), indexId);
              currentFilters = this._filterManager.getFilters();
              existingFilter = currentFilters.find(function (filter) {
                return _data_public__WEBPACK_IMPORTED_MODULE_8__["opensearchFilters"].compareFilters(filter, filterToRemove);
              });
              if (existingFilter) {
                _context5.next = 8;
                break;
              }
              return _context5.abrupt("return");
            case 8:
              try {
                this._filterManager.removeFilter(existingFilter);
              } catch (err) {
                this.onError(err);
              }
            case 9:
            case "end":
              return _context5.stop();
          }
        }, _callee5, this);
      }));
      function removeFilterHandler(_x6, _x7) {
        return _removeFilterHandler.apply(this, arguments);
      }
      return removeFilterHandler;
    }()
  }, {
    key: "removeAllFiltersHandler",
    value: function removeAllFiltersHandler() {
      this._filterManager.removeAll();
    }

    /**
     * Update dashboard time filter to the new values
     * @param {number|string|Date} start
     * @param {number|string|Date} end
     */
  }, {
    key: "setTimeFilterHandler",
    value: function setTimeFilterHandler(start, end) {
      var _VegaBaseView$_parseT = VegaBaseView._parseTimeRange(_data_model_utils__WEBPACK_IMPORTED_MODULE_4__["Utils"].handleInvalidDate(start), _data_model_utils__WEBPACK_IMPORTED_MODULE_4__["Utils"].handleInvalidDate(end)),
        from = _VegaBaseView$_parseT.from,
        to = _VegaBaseView$_parseT.to,
        mode = _VegaBaseView$_parseT.mode;
      this._applyFilter({
        timeFieldName: '*',
        filters: [{
          range: {
            '*': {
              mode: mode,
              gte: from,
              lte: to
            }
          }
        }]
      });
    }

    /**
     * Parse start and end values, determining the mode, and if order should be reversed
     * @private
     */
  }, {
    key: "setDebugValues",
    value:
    /**
     * Set global debug variable to simplify vega debugging in console. Show info message first time
     */
    function setDebugValues(view, spec, vlspec) {
      var _this$_parser$searchA;
      // The vega inspector can now be null when rendering line charts using vega for the overlay visualization feature.
      // This is because the inspectors get added at bootstrap to the different chart types and visualize embeddable
      // thinks the line chart is vislib line chart and uses that inspector adapter and has no way of knowing it's
      // actually a vega-lite chart and needs to use the vega inspector adapter without hacky code.
      (_this$_parser$searchA = this._parser.searchAPI.inspectorAdapters) === null || _this$_parser$searchA === void 0 || (_this$_parser$searchA = _this$_parser$searchA.vega) === null || _this$_parser$searchA === void 0 || _this$_parser$searchA.bindInspectValues({
        view: view,
        spec: vlspec || spec
      });
      if (window) {
        if (window.VEGA_DEBUG === undefined && console) {
          console.log('%cWelcome to OpenSearch Dashboards Vega Plugin!', 'font-size: 16px; font-weight: bold;');
          console.log('You can access the Vega view with VEGA_DEBUG. ' + 'Learn more at https://vega.github.io/vega/docs/api/debugging/.');
        }
        var debugObj = {};
        window.VEGA_DEBUG = debugObj;
        window.VEGA_DEBUG.VEGA_VERSION = _lib_vega__WEBPACK_IMPORTED_MODULE_3__["vega"].version;
        window.VEGA_DEBUG.VEGA_LITE_VERSION = _lib_vega__WEBPACK_IMPORTED_MODULE_3__["vegaLite"].version;
        window.VEGA_DEBUG.view = view;
        window.VEGA_DEBUG.vega_spec = spec;
        window.VEGA_DEBUG.vegalite_spec = vlspec;

        // On dispose, clean up, but don't use undefined to prevent repeated debug statements
        this._addDestroyHandler(function () {
          if (debugObj === window.VEGA_DEBUG) {
            window.VEGA_DEBUG = null;
          }
        });
      }
    }
  }, {
    key: "destroy",
    value: function destroy() {
      // properly handle multiple destroy() calls by converting this._destroyHandlers
      // into the _ongoingDestroy promise, while handlers are being disposed
      if (this._destroyHandlers) {
        // If no destroy is yet running, execute all handlers and wait for all of them to resolve.
        this._ongoingDestroy = Promise.all(this._destroyHandlers.map(function (v) {
          return v();
        }));
        this._destroyHandlers = null;
      }
      return this._ongoingDestroy;
    }
  }, {
    key: "_addDestroyHandler",
    value: function _addDestroyHandler(handler) {
      // If disposing hasn't started yet, enqueue it, otherwise dispose right away
      // This creates a minor issue - if disposing has started but not yet finished,
      // and we dispose the new handler right away, the destroy() does not wait for it.
      // This behavior is no different from the case when disposing has already completed,
      // so it shouldn't create any issues.
      if (this._destroyHandlers) {
        this._destroyHandlers.push(handler);
      } else {
        handler();
      }
    }
  }], [{
    key: "_parseTimeRange",
    value: function _parseTimeRange(start, end) {
      var absStart = moment__WEBPACK_IMPORTED_MODULE_1___default()(start);
      var absEnd = moment__WEBPACK_IMPORTED_MODULE_1___default()(end);
      var isValidAbsStart = absStart.isValid();
      var isValidAbsEnd = absEnd.isValid();
      var mode = 'absolute';
      var from;
      var to;
      var reverse;
      if (isValidAbsStart && isValidAbsEnd) {
        // Both are valid absolute dates.
        from = absStart;
        to = absEnd;
        reverse = absStart.isAfter(absEnd);
      } else {
        // Try to parse as relative dates too (absolute dates will also be accepted)
        var startDate = _elastic_datemath__WEBPACK_IMPORTED_MODULE_2___default.a.parse(start);
        var endDate = _elastic_datemath__WEBPACK_IMPORTED_MODULE_2___default.a.parse(end);
        if (!startDate || !endDate || !startDate.isValid() || !endDate.isValid()) {
          throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.baseView.timeValuesTypeErrorMessage', {
            defaultMessage: 'Error setting time filter: both time values must be either relative or absolute dates. {start}, {end}',
            values: {
              start: "start=".concat(JSON.stringify(start)),
              end: "end=".concat(JSON.stringify(end))
            }
          }));
        }
        reverse = startDate.isAfter(endDate);
        if (isValidAbsStart || isValidAbsEnd) {
          // Mixing relative and absolute - treat them as absolute
          from = startDate;
          to = endDate;
        } else {
          // Both dates are relative
          mode = 'relative';
          from = start;
          to = end;
        }
      }
      if (reverse) {
        var _ref = [to, from];
        from = _ref[0];
        to = _ref[1];
      }
      return {
        from: from,
        to: to,
        mode: mode
      };
    }
  }]);
  return VegaBaseView;
}();

/***/ }),

/***/ "./public/vega_view/vega_tooltip.js":
/*!******************************************!*\
  !*** ./public/vega_view/vega_tooltip.js ***!
  \******************************************/
/*! exports provided: TooltipHandler */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TooltipHandler", function() { return TooltipHandler; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vega_tooltip__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vega-tooltip */ "../../../node_modules/vega-tooltip/build/vega-tooltip.js");
/* harmony import */ var vega_tooltip__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(vega_tooltip__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_2__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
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





// Some of this code was adapted from https://github.com/vega/vega-tooltip

var tooltipId = 'vega-opensearch-dashboards-tooltip';

/**
 * Simulate the result of the DOM's getBoundingClientRect()
 */
function createRect(left, top, width, height) {
  return {
    left: left,
    top: top,
    width: width,
    height: height,
    x: left,
    y: top,
    right: left + width,
    bottom: top + height
  };
}

/**
 * The tooltip handler class.
 */
var TooltipHandler = /*#__PURE__*/function () {
  function TooltipHandler(container, view, opts) {
    _classCallCheck(this, TooltipHandler);
    this.container = container;
    this.position = opts.position;
    this.padding = opts.padding;
    this.centerOnMark = opts.centerOnMark;
    view.tooltip(this.handler.bind(this));
  }

  /**
   * The handler function.
   */
  _createClass(TooltipHandler, [{
    key: "handler",
    value: function handler(view, event, item, value) {
      this.hideTooltip();

      // hide tooltip for null, undefined, or empty string values
      if (value == null || value === '') {
        return;
      }
      var el = document.createElement('div');
      el.setAttribute('id', tooltipId);
      ['vgaVis__tooltip', 'euiToolTipPopover', 'euiToolTip', "euiToolTip--".concat(this.position)].forEach(function (className) {
        el.classList.add(className);
      });

      // Sanitized HTML is created by the tooltip library,
      // with a large number of tests, hence suppressing eslint here.
      // eslint-disable-next-line no-unsanitized/property
      el.innerHTML = Object(vega_tooltip__WEBPACK_IMPORTED_MODULE_1__["formatValue"])(value, lodash__WEBPACK_IMPORTED_MODULE_2___default.a.escape, 2);

      // add to DOM to calculate tooltip size
      document.body.appendChild(el);

      // if centerOnMark numeric value is smaller than the size of the mark, use mouse [x,y]
      var anchorBounds;
      if (item.bounds.width() > this.centerOnMark || item.bounds.height() > this.centerOnMark) {
        // I would expect clientX/Y, but that shows incorrectly
        anchorBounds = createRect(event.clientX, event.clientY, 0, 0);
      } else {
        var containerBox = this.container.getBoundingClientRect();
        anchorBounds = createRect(containerBox.left + view._origin[0] + item.bounds.x1, containerBox.top + view._origin[1] + item.bounds.y1, item.bounds.width(), item.bounds.height());
      }
      var pos = Object(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["calculatePopoverPosition"])(anchorBounds, el.getBoundingClientRect(), this.position, this.padding);
      el.setAttribute('style', "top: ".concat(pos.top, "px; left: ").concat(pos.left, "px"));
    }
  }, {
    key: "hideTooltip",
    value: function hideTooltip() {
      var el = document.getElementById(tooltipId);
      if (el) el.remove();
    }
  }]);
  return TooltipHandler;
}();

/***/ })

}]);
//# sourceMappingURL=visTypeVega.chunk.1.js.map