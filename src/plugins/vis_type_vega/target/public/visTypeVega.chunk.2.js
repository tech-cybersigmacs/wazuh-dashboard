(window["visTypeVega_bundle_jsonpfunction"] = window["visTypeVega_bundle_jsonpfunction"] || []).push([[2],{

/***/ "../../../node_modules/compare-versions/index.js":
/*!*********************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/compare-versions/index.js ***!
  \*********************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var __WEBPACK_AMD_DEFINE_FACTORY__, __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;/* global define */
(function (root, factory) {
  /* istanbul ignore next */
  if (true) {
    !(__WEBPACK_AMD_DEFINE_ARRAY__ = [], __WEBPACK_AMD_DEFINE_FACTORY__ = (factory),
				__WEBPACK_AMD_DEFINE_RESULT__ = (typeof __WEBPACK_AMD_DEFINE_FACTORY__ === 'function' ?
				(__WEBPACK_AMD_DEFINE_FACTORY__.apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__)) : __WEBPACK_AMD_DEFINE_FACTORY__),
				__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
  } else {}
}(this, function () {

  var semver = /^v?(?:\d+)(\.(?:[x*]|\d+)(\.(?:[x*]|\d+)(\.(?:[x*]|\d+))?(?:-[\da-z\-]+(?:\.[\da-z\-]+)*)?(?:\+[\da-z\-]+(?:\.[\da-z\-]+)*)?)?)?$/i;

  function indexOrEnd(str, q) {
    return str.indexOf(q) === -1 ? str.length : str.indexOf(q);
  }

  function split(v) {
    var c = v.replace(/^v/, '').replace(/\+.*$/, '');
    var patchIndex = indexOrEnd(c, '-');
    var arr = c.substring(0, patchIndex).split('.');
    arr.push(c.substring(patchIndex + 1));
    return arr;
  }

  function tryParse(v) {
    return isNaN(Number(v)) ? v : Number(v);
  }

  function validate(version) {
    if (typeof version !== 'string') {
      throw new TypeError('Invalid argument expected string');
    }
    if (!semver.test(version)) {
      throw new Error('Invalid argument not valid semver (\''+version+'\' received)');
    }
  }

  function compareVersions(v1, v2) {
    [v1, v2].forEach(validate);

    var s1 = split(v1);
    var s2 = split(v2);

    for (var i = 0; i < Math.max(s1.length - 1, s2.length - 1); i++) {
      var n1 = parseInt(s1[i] || 0, 10);
      var n2 = parseInt(s2[i] || 0, 10);

      if (n1 > n2) return 1;
      if (n2 > n1) return -1;
    }

    var sp1 = s1[s1.length - 1];
    var sp2 = s2[s2.length - 1];

    if (sp1 && sp2) {
      var p1 = sp1.split('.').map(tryParse);
      var p2 = sp2.split('.').map(tryParse);

      for (i = 0; i < Math.max(p1.length, p2.length); i++) {
        if (p1[i] === undefined || typeof p2[i] === 'string' && typeof p1[i] === 'number') return -1;
        if (p2[i] === undefined || typeof p1[i] === 'string' && typeof p2[i] === 'number') return 1;

        if (p1[i] > p2[i]) return 1;
        if (p2[i] > p1[i]) return -1;
      }
    } else if (sp1 || sp2) {
      return sp1 ? -1 : 1;
    }

    return 0;
  };

  var allowedOperators = [
    '>',
    '>=',
    '=',
    '<',
    '<='
  ];

  var operatorResMap = {
    '>': [1],
    '>=': [0, 1],
    '=': [0],
    '<=': [-1, 0],
    '<': [-1]
  };

  function validateOperator(op) {
    if (typeof op !== 'string') {
      throw new TypeError('Invalid operator type, expected string but got ' + typeof op);
    }
    if (allowedOperators.indexOf(op) === -1) {
      throw new TypeError('Invalid operator, expected one of ' + allowedOperators.join('|'));
    }
  }

  compareVersions.compare = function (v1, v2, operator) {
    // Validate operator
    validateOperator(operator);

    // since result of compareVersions can only be -1 or 0 or 1
    // a simple map can be used to replace switch
    var res = compareVersions(v1, v2);
    return operatorResMap[operator].indexOf(res) > -1;
  }

  return compareVersions;
}));


/***/ }),

/***/ "../../../node_modules/vega-schema-url-parser/dist/parser.js":
/*!*********************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/vega-schema-url-parser/dist/parser.js ***!
  \*********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports=function(e){const[n,o]=/schema\/([\w-]+)\/([\w\.\-]+)\.json$/g.exec(e).slice(1,3);return{library:n,version:o}};
//# sourceMappingURL=parser.js.map


/***/ }),

/***/ "./public/data_model/ems_file_parser.ts":
/*!**********************************************!*\
  !*** ./public/data_model/ems_file_parser.ts ***!
  \**********************************************/
/*! exports provided: EmsFileParser */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EmsFileParser", function() { return EmsFileParser; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _vega_view_vega_base_view__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../vega_view/vega_base_view */ "./public/vega_view/vega_base_view.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it["return"] != null) it["return"](); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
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


// @ts-ignore

/**
 * This class processes all Vega spec customizations,
 * converting url object parameters into query results.
 */
var EmsFileParser = /*#__PURE__*/function () {
  function EmsFileParser(serviceSettings) {
    _classCallCheck(this, EmsFileParser);
    _defineProperty(this, "_serviceSettings", void 0);
    _defineProperty(this, "_fileLayersP", void 0);
    this._serviceSettings = serviceSettings;
  }

  // noinspection JSMethodCanBeStatic
  /**
   * Update request object, expanding any context-aware keywords
   */
  _createClass(EmsFileParser, [{
    key: "parseUrl",
    value: function parseUrl(obj, url) {
      if (typeof url.name !== 'string') {
        throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visTypeVega.emsFileParser.missingNameOfFileErrorMessage', {
          defaultMessage: '{dataUrlParam} with {dataUrlParamValue} requires {nameParam} parameter (name of the file)',
          values: {
            dataUrlParam: '"data.url"',
            dataUrlParamValue: '{"%type%": "emsfile"}',
            nameParam: '"name"'
          }
        }));
      }

      // Optimization: so initiate remote request as early as we know that we will need it
      if (!this._fileLayersP) {
        this._fileLayersP = this._serviceSettings.getFileLayers();
      }
      return {
        obj: obj,
        name: url.name
      };
    }

    /**
     * Process items generated by parseUrl()
     * @param {object[]} requests each object is generated by parseUrl()
     * @returns {Promise<void>}
     */
  }, {
    key: "populateData",
    value: function () {
      var _populateData = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(requests) {
        var _this = this;
        var layers, _iterator, _step, _loop;
        return _regeneratorRuntime().wrap(function _callee$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              if (!(requests.length === 0)) {
                _context2.next = 2;
                break;
              }
              return _context2.abrupt("return");
            case 2:
              _context2.next = 4;
              return this._fileLayersP;
            case 4:
              layers = _context2.sent;
              _iterator = _createForOfIteratorHelper(requests);
              _context2.prev = 6;
              _loop = /*#__PURE__*/_regeneratorRuntime().mark(function _loop() {
                var _step$value, obj, name, foundLayer, url;
                return _regeneratorRuntime().wrap(function _loop$(_context) {
                  while (1) switch (_context.prev = _context.next) {
                    case 0:
                      _step$value = _step.value, obj = _step$value.obj, name = _step$value.name;
                      foundLayer = layers === null || layers === void 0 ? void 0 : layers.find(function (v) {
                        return v.name === name;
                      });
                      if (foundLayer) {
                        _context.next = 4;
                        break;
                      }
                      throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visTypeVega.emsFileParser.emsFileNameDoesNotExistErrorMessage', {
                        defaultMessage: '{emsfile} {emsfileName} does not exist',
                        values: {
                          emsfileName: JSON.stringify(name),
                          emsfile: 'emsfile'
                        }
                      }));
                    case 4:
                      _context.next = 6;
                      return _this._serviceSettings.getUrlForRegionLayer(foundLayer);
                    case 6:
                      url = _context.sent;
                      obj.url = Object(_vega_view_vega_base_view__WEBPACK_IMPORTED_MODULE_1__["bypassExternalUrlCheck"])(url);
                    case 8:
                    case "end":
                      return _context.stop();
                  }
                }, _loop);
              });
              _iterator.s();
            case 9:
              if ((_step = _iterator.n()).done) {
                _context2.next = 13;
                break;
              }
              return _context2.delegateYield(_loop(), "t0", 11);
            case 11:
              _context2.next = 9;
              break;
            case 13:
              _context2.next = 18;
              break;
            case 15:
              _context2.prev = 15;
              _context2.t1 = _context2["catch"](6);
              _iterator.e(_context2.t1);
            case 18:
              _context2.prev = 18;
              _iterator.f();
              return _context2.finish(18);
            case 21:
            case "end":
              return _context2.stop();
          }
        }, _callee, this, [[6, 15, 18, 21]]);
      }));
      function populateData(_x) {
        return _populateData.apply(this, arguments);
      }
      return populateData;
    }()
  }]);
  return EmsFileParser;
}();

/***/ }),

/***/ "./public/data_model/opensearch_query_parser.ts":
/*!******************************************************!*\
  !*** ./public/data_model/opensearch_query_parser.ts ***!
  \******************************************************/
/*! exports provided: OpenSearchQueryParser */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "OpenSearchQueryParser", function() { return OpenSearchQueryParser; });
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! moment */ "moment");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_2__);
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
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




var TIMEFILTER = '%timefilter%';
var AUTOINTERVAL = '%autointerval%';
var MUST_CLAUSE = '%dashboard_context-must_clause%';
var MUST_NOT_CLAUSE = '%dashboard_context-must_not_clause%';
var FILTER_CLAUSE = '%dashboard_context-filter_clause%';

// These values may appear in the  'url': { ... }  object
var LEGACY_CONTEXT = '%context_query%';
var CONTEXT = '%context%';
var TIMEFIELD = '%timefield%';
var getRequestName = function getRequestName(request, index) {
  return request.dataObject.name || _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visTypeVega.opensearchQueryParser.unnamedRequest', {
    defaultMessage: 'Unnamed request #{index}',
    values: {
      index: index
    }
  });
};

/**
 * This class parses OpenSearch requests specified in the data.url objects.
 */
var OpenSearchQueryParser = /*#__PURE__*/function () {
  function OpenSearchQueryParser(timeCache, searchAPI, filters, onWarning) {
    _classCallCheck(this, OpenSearchQueryParser);
    _defineProperty(this, "_timeCache", void 0);
    _defineProperty(this, "_searchAPI", void 0);
    _defineProperty(this, "_filters", void 0);
    _defineProperty(this, "_onWarning", void 0);
    this._timeCache = timeCache;
    this._searchAPI = searchAPI;
    this._filters = filters;
    this._onWarning = onWarning;
  }

  // noinspection JSMethodCanBeStatic
  /**
   * Update request object, expanding any context-aware keywords
   */
  _createClass(OpenSearchQueryParser, [{
    key: "parseUrl",
    value: function parseUrl(dataObject, url) {
      var body = url.body;
      var context = url[CONTEXT];
      delete url[CONTEXT];
      var timefield = url[TIMEFIELD];
      delete url[TIMEFIELD];
      var usesContext = context !== undefined || timefield !== undefined;
      if (body === undefined) {
        url.body = body = {};
      } else if (!Object(lodash__WEBPACK_IMPORTED_MODULE_2__["isPlainObject"])(body)) {
        throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visTypeVega.opensearchQueryParser.urlBodyValueTypeErrorMessage', {
          defaultMessage: '{configName} must be an object',
          values: {
            configName: 'url.body'
          }
        }));
      }

      // Migrate legacy %context_query% into context & timefield values
      var legacyContext = url[LEGACY_CONTEXT];
      delete url[LEGACY_CONTEXT];
      if (legacyContext !== undefined) {
        if (body.query !== undefined) {
          throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visTypeVega.opensearchQueryParser.dataUrlMustNotHaveLegacyAndBodyQueryValuesAtTheSameTimeErrorMessage', {
            defaultMessage: '{dataUrlParam} must not have legacy {legacyContext} and {bodyQueryConfigName} values at the same time',
            values: {
              legacyContext: "\"".concat(LEGACY_CONTEXT, "\""),
              bodyQueryConfigName: '"body.query"',
              dataUrlParam: '"data.url"'
            }
          }));
        } else if (usesContext) {
          throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visTypeVega.opensearchQueryParser.dataUrlMustNotHaveLegacyContextTogetherWithContextOrTimefieldErrorMessage', {
            defaultMessage: '{dataUrlParam} must not have {legacyContext} together with {context} or {timefield}',
            values: {
              legacyContext: "\"".concat(LEGACY_CONTEXT, "\""),
              context: "\"".concat(CONTEXT, "\""),
              timefield: "\"".concat(TIMEFIELD, "\""),
              dataUrlParam: '"data.url"'
            }
          }));
        } else if (legacyContext !== true && (typeof legacyContext !== 'string' || legacyContext.length === 0)) {
          throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visTypeVega.opensearchQueryParser.legacyContextCanBeTrueErrorMessage', {
            defaultMessage: 'Legacy {legacyContext} can either be {trueValue} (ignores time range picker), or it can be the name of the time field, e.g. {timestampParam}',
            values: {
              legacyContext: "\"".concat(LEGACY_CONTEXT, "\""),
              trueValue: 'true',
              timestampParam: '"@timestamp"'
            }
          }));
        }
        usesContext = true;
        context = true;
        var result = "\"url\": {\"".concat(CONTEXT, "\": true");
        if (typeof legacyContext === 'string') {
          timefield = legacyContext;
          result += ", \"".concat(TIMEFIELD, "\": ").concat(JSON.stringify(timefield));
        }
        result += '}';
        this._onWarning(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visTypeVega.opensearchQueryParser.legacyUrlShouldChangeToWarningMessage', {
          defaultMessage: 'Legacy {urlParam}: {legacyUrl} should change to {result}',
          values: {
            legacyUrl: "\"".concat(LEGACY_CONTEXT, "\": ").concat(JSON.stringify(legacyContext)),
            result: result,
            urlParam: '"url"'
          }
        }));
      }
      if (body.query !== undefined) {
        if (usesContext) {
          throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visTypeVega.opensearchQueryParser.urlContextAndUrlTimefieldMustNotBeUsedErrorMessage', {
            defaultMessage: '{urlContext} and {timefield} must not be used when {queryParam} is set',
            values: {
              timefield: "url.".concat(TIMEFIELD),
              urlContext: "url.".concat(CONTEXT),
              queryParam: 'url.body.query'
            }
          }));
        }
        this._injectContextVars(body.query, true);
      } else if (usesContext) {
        if (timefield) {
          // Inject range filter based on the timefilter values
          body.query = {
            range: _defineProperty({}, timefield, this._createRangeFilter(_defineProperty({}, TIMEFILTER, true)))
          };
        }
        if (context) {
          // Use dashboard context
          var newQuery = Object(lodash__WEBPACK_IMPORTED_MODULE_2__["cloneDeep"])(this._filters);
          if (timefield) {
            newQuery.bool.must.push(body.query);
          }
          body.query = newQuery;
        }
      }
      this._injectContextVars(body.aggs, false);
      return {
        dataObject: dataObject,
        url: url
      };
    }

    /**
     * Process items generated by parseUrl()
     * @param {object[]} requests each object is generated by parseUrl()
     * @returns {Promise<void>}
     */
  }, {
    key: "populateData",
    value: function () {
      var _populateData = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(requests) {
        var opensearchSearches, data$, results;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              opensearchSearches = requests.map(function (r, index) {
                return _objectSpread(_objectSpread({}, r.url), {}, {
                  name: getRequestName(r, index)
                });
              });
              _context.next = 3;
              return this._searchAPI.search(opensearchSearches);
            case 3:
              data$ = _context.sent;
              _context.next = 6;
              return data$.toPromise();
            case 6:
              results = _context.sent;
              results.forEach(function (data, index) {
                var requestObject = requests.find(function (item) {
                  return getRequestName(item, index) === data.name;
                });
                if (requestObject) {
                  requestObject.dataObject.url = requestObject.url;
                  requestObject.dataObject.values = data.rawResponse;
                }
              });
            case 8:
            case "end":
              return _context.stop();
          }
        }, _callee, this);
      }));
      function populateData(_x) {
        return _populateData.apply(this, arguments);
      }
      return populateData;
    }()
    /**
     * Modify OpenSearch request by processing magic keywords
     * @param {*} obj
     * @param {boolean} isQuery - if true, the `obj` belongs to the req's query portion
     */
  }, {
    key: "_injectContextVars",
    value: function _injectContextVars(obj, isQuery) {
      if (obj && _typeof(obj) === 'object') {
        if (Array.isArray(obj)) {
          // For arrays, replace MUST_CLAUSE and MUST_NOT_CLAUSE string elements
          for (var pos = 0; pos < obj.length;) {
            var item = obj[pos];
            if (isQuery && (item === FILTER_CLAUSE || item === MUST_CLAUSE || item === MUST_NOT_CLAUSE)) {
              var ctxTag = '';
              switch (item) {
                case FILTER_CLAUSE:
                  ctxTag = 'filter';
                  break;
                case MUST_CLAUSE:
                  ctxTag = 'must';
                  break;
                case MUST_NOT_CLAUSE:
                  ctxTag = 'must_not';
                  break;
              }
              var ctx = Object(lodash__WEBPACK_IMPORTED_MODULE_2__["cloneDeep"])(this._filters);
              if (ctx && ctx.bool && ctx.bool[ctxTag]) {
                if (Array.isArray(ctx.bool[ctxTag])) {
                  // replace one value with an array of values
                  obj.splice.apply(obj, [pos, 1].concat(_toConsumableArray(ctx.bool[ctxTag])));
                  pos += ctx.bool[ctxTag].length;
                } else {
                  obj[pos++] = ctx.bool[ctxTag];
                }
              } else {
                obj.splice(pos, 1); // remove item, keep pos at the same position
              }
            } else {
              this._injectContextVars(item, isQuery);
              pos++;
            }
          }
        } else {
          for (var _i = 0, _Object$keys = Object.keys(obj); _i < _Object$keys.length; _i++) {
            var prop = _Object$keys[_i];
            var subObj = obj[prop];
            if (!subObj || _typeof(obj) !== 'object') continue;

            // replace "interval": { "%autointerval%": true|integer } with
            // auto-generated range based on the timepicker
            if (prop === 'interval' && subObj[AUTOINTERVAL]) {
              var size = subObj[AUTOINTERVAL];
              if (size === true) {
                size = 50; // by default, try to get ~80 values
              } else if (typeof size !== 'number') {
                throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visTypeVega.opensearchQueryParser.autointervalValueTypeErrorMessage', {
                  defaultMessage: '{autointerval} must be either {trueValue} or a number',
                  values: {
                    autointerval: "\"".concat(AUTOINTERVAL, "\""),
                    trueValue: 'true'
                  }
                }));
              }
              var bounds = this._timeCache.getTimeBounds();
              obj.interval = OpenSearchQueryParser._roundInterval((bounds.max - bounds.min) / size);
              continue;
            }

            // handle %timefilter%
            switch (subObj[TIMEFILTER]) {
              case 'min':
              case 'max':
                // Replace {"%timefilter%": "min|max", ...} object with a timestamp
                obj[prop] = this._getTimeBound(subObj, subObj[TIMEFILTER]);
                continue;
              case true:
                // Replace {"%timefilter%": true, ...} object with the "range" object
                this._createRangeFilter(subObj);
                continue;
              case undefined:
                this._injectContextVars(subObj, isQuery);
                continue;
              default:
                throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visTypeVega.opensearchQueryParser.timefilterValueErrorMessage', {
                  defaultMessage: '{timefilter} property must be set to {trueValue}, {minValue}, or {maxValue}',
                  values: {
                    timefilter: "\"".concat(TIMEFILTER, "\""),
                    trueValue: 'true',
                    minValue: '"min"',
                    maxValue: '"max"'
                  }
                }));
            }
          }
        }
      }
    }

    /**
     * replaces given object that contains `%timefilter%` key with the timefilter bounds and optional shift & unit parameters
     * @param {object} obj
     * @return {object}
     */
  }, {
    key: "_createRangeFilter",
    value: function _createRangeFilter(obj) {
      obj.gte = moment__WEBPACK_IMPORTED_MODULE_0___default()(this._getTimeBound(obj, 'min')).toISOString();
      obj.lte = moment__WEBPACK_IMPORTED_MODULE_0___default()(this._getTimeBound(obj, 'max')).toISOString();
      obj.format = 'strict_date_optional_time';
      delete obj[TIMEFILTER];
      delete obj.shift;
      delete obj.unit;
      return obj;
    }

    /**
     *
     * @param {object} opts
     * @param {number} [opts.shift]
     * @param {string} [opts.unit]
     * @param {'min'|'max'} type
     * @returns {*}
     */
  }, {
    key: "_getTimeBound",
    value: function _getTimeBound(opts, type) {
      var _bounds$type;
      var bounds = this._timeCache.getTimeBounds();
      var result = ((_bounds$type = bounds[type]) === null || _bounds$type === void 0 ? void 0 : _bounds$type.valueOf()) || 0;
      if (opts.shift) {
        var shift = opts.shift;
        if (typeof shift !== 'number') {
          throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visTypeVega.opensearchQueryParser.shiftMustValueTypeErrorMessage', {
            defaultMessage: '{shiftParam} must be a numeric value',
            values: {
              shiftParam: '"shift"'
            }
          }));
        }
        var multiplier;
        switch (opts.unit || 'd') {
          case 'w':
          case 'week':
            multiplier = 1000 * 60 * 60 * 24 * 7;
            break;
          case 'd':
          case 'day':
            multiplier = 1000 * 60 * 60 * 24;
            break;
          case 'h':
          case 'hour':
            multiplier = 1000 * 60 * 60;
            break;
          case 'm':
          case 'minute':
            multiplier = 1000 * 60;
            break;
          case 's':
          case 'second':
            multiplier = 1000;
            break;
          default:
            throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visTypeVega.opensearchQueryParser.unknownUnitValueErrorMessage', {
              defaultMessage: 'Unknown {unitParamName} value. Must be one of: [{unitParamValues}]',
              values: {
                unitParamName: '"unit"',
                unitParamValues: '"week", "day", "hour", "minute", "second"'
              }
            }));
        }
        result += shift * multiplier;
      }
      return result;
    }

    /**
     * Adapted from src/legacy/core_plugins/timeline/common/lib/calculate_interval.js
     * @param interval (ms)
     * @returns {string}
     */
  }], [{
    key: "_roundInterval",
    value: function _roundInterval(interval) {
      switch (true) {
        case interval <= 500:
          // <= 0.5s
          return '100ms';
        case interval <= 5000:
          // <= 5s
          return '1s';
        case interval <= 7500:
          // <= 7.5s
          return '5s';
        case interval <= 15000:
          // <= 15s
          return '10s';
        case interval <= 45000:
          // <= 45s
          return '30s';
        case interval <= 180000:
          // <= 3m
          return '1m';
        case interval <= 450000:
          // <= 9m
          return '5m';
        case interval <= 1200000:
          // <= 20m
          return '10m';
        case interval <= 2700000:
          // <= 45m
          return '30m';
        case interval <= 7200000:
          // <= 2h
          return '1h';
        case interval <= 21600000:
          // <= 6h
          return '3h';
        case interval <= 86400000:
          // <= 24h
          return '12h';
        case interval <= 604800000:
          // <= 1w
          return '24h';
        case interval <= 1814400000:
          // <= 3w
          return '1w';
        case interval < 3628800000:
          // <  2y
          return '30d';
        default:
          return '1y';
      }
    }
  }]);
  return OpenSearchQueryParser;
}();

/***/ }),

/***/ "./public/data_model/url_parser.ts":
/*!*****************************************!*\
  !*** ./public/data_model/url_parser.ts ***!
  \*****************************************/
/*! exports provided: UrlParser */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UrlParser", function() { return UrlParser; });
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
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



/**
 * This class processes all Vega spec customizations,
 * converting url object parameters into query results.
 */
var UrlParser = /*#__PURE__*/function () {
  function UrlParser(onWarning) {
    _classCallCheck(this, UrlParser);
    _defineProperty(this, "_onWarning", void 0);
    this._onWarning = onWarning;
  }

  // noinspection JSMethodCanBeStatic
  /**
   * Update request object
   */
  _createClass(UrlParser, [{
    key: "parseUrl",
    value: function parseUrl(obj, urlObj) {
      var url = urlObj.url;
      if (!url) {
        throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visTypeVega.urlParser.dataUrlRequiresUrlParameterInFormErrorMessage', {
          defaultMessage: '{dataUrlParam} requires a {urlParam} parameter in a form "{formLink}"',
          values: {
            dataUrlParam: '"data.url"',
            urlParam: '"url"',
            formLink: 'https://example.org/path/subpath'
          }
        }));
      }
      var query = urlObj.query;
      if (!query) {
        this._onWarning(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visTypeVega.urlParser.urlShouldHaveQuerySubObjectWarningMessage', {
          defaultMessage: 'Using a {urlObject} should have a {subObjectName} sub-object',
          values: {
            urlObject: '"url": {"%type%": "url", "url": ...}',
            subObjectName: '"query"'
          }
        }));
      } else {
        url += (url.includes('?') ? '&' : '?') + jquery__WEBPACK_IMPORTED_MODULE_0___default.a.param(query);
      }
      obj.url = url;
    }

    /**
     * No-op - the url is already set during the parseUrl
     */
  }, {
    key: "populateData",
    value: function populateData() {}
  }]);
  return UrlParser;
}();

/***/ }),

/***/ "./public/data_model/vega_parser.ts":
/*!******************************************!*\
  !*** ./public/data_model/vega_parser.ts ***!
  \******************************************/
/*! exports provided: VegaParser */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VegaParser", function() { return VegaParser; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var vega_schema_url_parser__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! vega-schema-url-parser */ "../../../node_modules/vega-schema-url-parser/dist/parser.js");
/* harmony import */ var vega_schema_url_parser__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(vega_schema_url_parser__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var compare_versions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! compare-versions */ "../../../node_modules/compare-versions/index.js");
/* harmony import */ var compare_versions__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(compare_versions__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var hjson__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! hjson */ "../../../node_modules/hjson/lib/hjson.js");
/* harmony import */ var hjson__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(hjson__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @osd/ui-shared-deps/theme */ "@osd/ui-shared-deps/theme");
/* harmony import */ var _osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _lib_vega__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../lib/vega */ "./public/lib/vega.js");
/* harmony import */ var _opensearch_query_parser__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./opensearch_query_parser */ "./public/data_model/opensearch_query_parser.ts");
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./utils */ "./public/data_model/utils.ts");
/* harmony import */ var _ems_file_parser__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./ems_file_parser */ "./public/data_model/ems_file_parser.ts");
/* harmony import */ var _url_parser__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./url_parser */ "./public/data_model/url_parser.ts");
/* harmony import */ var _vis_augmenter_public__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../../vis_augmenter/public */ "plugin/visAugmenter/public");
/* harmony import */ var _vis_augmenter_public__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(_vis_augmenter_public__WEBPACK_IMPORTED_MODULE_12__);
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it["return"] != null) it["return"](); } finally { if (didErr) throw err; } } }; }
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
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








// @ts-ignore







// Set default single color to match other OpenSearch Dashboards visualizations
var defaultColor = Object(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["euiPaletteColorBlind"])()[0];
var locToDirMap = {
  left: 'row-reverse',
  right: 'row',
  top: 'column-reverse',
  bottom: 'column'
};

// If there is no "%type%" parameter, use this parser
var DEFAULT_PARSER = 'opensearch';
var VegaParser = /*#__PURE__*/function () {
  function VegaParser(spec, searchAPI, timeCache, filters, getServiceSettings) {
    _classCallCheck(this, VegaParser);
    _defineProperty(this, "spec", void 0);
    _defineProperty(this, "hideWarnings", void 0);
    _defineProperty(this, "error", void 0);
    _defineProperty(this, "warnings", void 0);
    _defineProperty(this, "_urlParsers", void 0);
    _defineProperty(this, "isVegaLite", void 0);
    _defineProperty(this, "useHover", void 0);
    _defineProperty(this, "_config", void 0);
    _defineProperty(this, "useMap", void 0);
    _defineProperty(this, "renderer", void 0);
    _defineProperty(this, "tooltips", void 0);
    _defineProperty(this, "mapConfig", void 0);
    _defineProperty(this, "vlspec", void 0);
    _defineProperty(this, "useResize", void 0);
    _defineProperty(this, "containerDir", void 0);
    _defineProperty(this, "controlsDir", void 0);
    _defineProperty(this, "searchAPI", void 0);
    _defineProperty(this, "getServiceSettings", void 0);
    _defineProperty(this, "filters", void 0);
    _defineProperty(this, "timeCache", void 0);
    _defineProperty(this, "visibleVisLayers", void 0);
    _defineProperty(this, "visAugmenterConfig", void 0);
    this.spec = spec;
    this.hideWarnings = false;
    this.visibleVisLayers = new Map();
    this.visAugmenterConfig = {};
    this.error = undefined;
    this.warnings = [];
    this.searchAPI = searchAPI;
    this.getServiceSettings = getServiceSettings;
    this.filters = filters;
    this.timeCache = timeCache;
  }
  _createClass(VegaParser, [{
    key: "parseAsync",
    value: function () {
      var _parseAsync2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _context.prev = 0;
              _context.next = 3;
              return this._parseAsync();
            case 3:
              _context.next = 8;
              break;
            case 5:
              _context.prev = 5;
              _context.t0 = _context["catch"](0);
              // if we reject current promise, it will use the standard OpenSearch Dashboards error handling
              this.error = _utils__WEBPACK_IMPORTED_MODULE_9__["Utils"].formatErrorToStr(_context.t0);
            case 8:
              return _context.abrupt("return", this);
            case 9:
            case "end":
              return _context.stop();
          }
        }, _callee, this, [[0, 5]]);
      }));
      function parseAsync() {
        return _parseAsync2.apply(this, arguments);
      }
      return parseAsync;
    }()
  }, {
    key: "_parseAsync",
    value: function () {
      var _parseAsync3 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
        var spec;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              if (!(this.isVegaLite !== undefined)) {
                _context2.next = 2;
                break;
              }
              throw new Error();
            case 2:
              if (!(typeof this.spec === 'string')) {
                _context2.next = 7;
                break;
              }
              spec = hjson__WEBPACK_IMPORTED_MODULE_3___default.a.parse(this.spec, {
                legacyRoot: false
              });
              if (spec.$schema) {
                _context2.next = 6;
                break;
              }
              throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.inputSpecDoesNotSpecifySchemaErrorMessage', {
                defaultMessage: "Your specification requires a {schemaParam} field with a valid URL for\nVega (see {vegaSchemaUrl}) or\nVega-Lite (see {vegaLiteSchemaUrl}).\nThe URL is an identifier only. OpenSearch Dashboards and your browser will never access this URL.",
                values: {
                  schemaParam: '"$schema"',
                  vegaLiteSchemaUrl: 'https://vega.github.io/vega-lite/docs/spec.html#top-level',
                  vegaSchemaUrl: 'https://vega.github.io/vega/docs/specification/#top-level-specification-properties'
                }
              }));
            case 6:
              this.spec = spec;
            case 7:
              if (lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isPlainObject(this.spec)) {
                _context2.next = 9;
                break;
              }
              throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.invalidVegaSpecErrorMessage', {
                defaultMessage: 'Invalid Vega specification'
              }));
            case 9:
              this.isVegaLite = this.parseSchema(this.spec).isVegaLite;
              this.useHover = !this.isVegaLite;
              this._config = this._parseConfig();
              this.hideWarnings = !!this._config.hideWarnings;
              this.visibleVisLayers = this._config.visibleVisLayers;
              this.visAugmenterConfig = this._config.visAugmenterConfig;
              this.useMap = this._config.type === 'map';
              this.renderer = this._config.renderer === 'svg' ? 'svg' : 'canvas';
              this.tooltips = this._parseTooltips();
              this._setDefaultColors();
              this._parseControlPlacement();
              if (this.useMap) {
                this.mapConfig = this._parseMapConfig();
                this.useResize = false;
              } else if (this.spec) {
                this._compileWithAutosize();
              }
              _context2.next = 23;
              return this._resolveDataUrls();
            case 23:
              if (this.isVegaLite) {
                this._compileVegaLite();
              }
            case 24:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));
      function _parseAsync() {
        return _parseAsync3.apply(this, arguments);
      }
      return _parseAsync;
    }()
    /**
     * Ensure that Vega and Vega-Lite will take the full width of the container unless
     * the user has explicitly disabled this setting by setting it to "none".
     * Also sets the default width to include the padding. This creates the least configuration
     * needed for most cases, with the option to do more.
     */
  }, {
    key: "_compileWithAutosize",
    value: function _compileWithAutosize() {
      var _this$visibleVisLayer;
      var defaultAutosize = {
        type: 'fit',
        contains: 'padding'
      };

      // If we are showing PointInTimeEventsVisLayers, it means we are showing a base vis + event vis.
      // Because this will be using a vconcat spec, we cannot use the default autosize settings, or set
      // top-level height/width values.
      // See limitations: https://vega.github.io/vega-lite/docs/size.html#limitations
      var showPointInTimeEvents = ((_this$visibleVisLayer = this.visibleVisLayers) === null || _this$visibleVisLayer === void 0 ? void 0 : _this$visibleVisLayer.get(_vis_augmenter_public__WEBPACK_IMPORTED_MODULE_12__["VisLayerTypes"].PointInTimeEvents)) === true;
      var autosize = this.spec.autosize;
      var useResize = true;
      if (!this.isVegaLite && autosize && _typeof(autosize) === 'object' && 'signal' in autosize) {
        // Vega supports dynamic autosize information, so we ignore it
        return;
      }
      if (!autosize && typeof autosize !== 'undefined') {
        this._onWarning(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.autoSizeDoesNotAllowFalse', {
          defaultMessage: '{autoSizeParam} is enabled, it can only be disabled by setting {autoSizeParam} to {noneParam}',
          values: {
            autoSizeParam: '"autosize"',
            noneParam: '"none"'
          }
        }));
      }
      if (typeof autosize === 'string') {
        useResize = autosize !== 'none';
        autosize = _objectSpread(_objectSpread({}, defaultAutosize), {}, {
          type: autosize
        });
      } else if (_typeof(autosize) === 'object') {
        var _autosize, _autosize2;
        autosize = _objectSpread(_objectSpread({}, defaultAutosize), autosize);
        useResize = Boolean(((_autosize = autosize) === null || _autosize === void 0 ? void 0 : _autosize.type) && ((_autosize2 = autosize) === null || _autosize2 === void 0 ? void 0 : _autosize2.type) !== 'none');
      } else if (showPointInTimeEvents) {
        autosize = undefined;
      } else {
        autosize = defaultAutosize;
      }
      if (useResize && (this.spec.width && this.spec.width !== 'container' || this.spec.height && this.spec.height !== 'container')) {
        this._onWarning(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.widthAndHeightParamsAreIgnored', {
          defaultMessage: '{widthParam} and {heightParam} params are ignored because {autoSizeParam} is enabled. Set {autoSizeParam}: {noneParam} to disable',
          values: {
            widthParam: '"width"',
            heightParam: '"height"',
            autoSizeParam: '"autosize"',
            noneParam: '"none"'
          }
        }));
      }
      if (useResize && !showPointInTimeEvents) {
        this.spec.width = 'container';
        this.spec.height = 'container';
      }
      this.spec.autosize = autosize;
      this.useResize = useResize;
    }

    /**
     * Convert VegaLite to Vega spec
     */
  }, {
    key: "_compileVegaLite",
    value: function _compileVegaLite() {
      var _this$_config,
        _this = this;
      this.vlspec = this.spec;
      var logger = _lib_vega__WEBPACK_IMPORTED_MODULE_7__["vega"].logger(_lib_vega__WEBPACK_IMPORTED_MODULE_7__["vega"].Warn); // note: eslint has a false positive here
      logger.warn = this._onWarning.bind(this);
      this.spec = _lib_vega__WEBPACK_IMPORTED_MODULE_7__["vegaLite"].compile(this.vlspec, logger).spec;

      // When using VL with the type=map and user did not provid their own projection settings,
      // remove the default projection that was generated by VegaLite compiler.
      // This way we let leaflet-vega library inject a different default projection for tile maps.
      // Also, VL injects default padding and autosize values, but neither should be set for vega-leaflet.
      if (this.useMap) {
        if (!this.spec || !this.vlspec) return;
        var hasConfig = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isPlainObject(this.vlspec.config);
        if (this.vlspec.config === undefined || hasConfig && !this.vlspec.config.projection) {
          // Assume VL generates spec.projections = an array of exactly one object named 'projection'
          if (!Array.isArray(this.spec.projections) || this.spec.projections.length !== 1 || this.spec.projections[0].name !== 'projection') {
            throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.VLCompilerShouldHaveGeneratedSingleProtectionObjectErrorMessage', {
              defaultMessage: 'Internal error: Vega-Lite compiler should have generated a single projection object'
            }));
          }
          delete this.spec.projections;
        }

        // todo: sizing cleanup might need to be rethought and consolidated
        if (!this.vlspec.width) delete this.spec.width;
        if (!this.vlspec.height) delete this.spec.height;
        if (!this.vlspec.padding && (this.vlspec.config === undefined || hasConfig && !this.vlspec.config.padding)) {
          delete this.spec.padding;
        }
        if (!this.vlspec.autosize && (this.vlspec.config === undefined || hasConfig && !this.vlspec.config.autosize)) {
          delete this.spec.autosize;
        }
      }
      if ((_this$_config = this._config) !== null && _this$_config !== void 0 && _this$_config.signals) {
        var _this$_config2;
        Object.entries((_this$_config2 = this._config) === null || _this$_config2 === void 0 ? void 0 : _this$_config2.signals).forEach(function (_ref) {
          var _ref2 = _slicedToArray(_ref, 2),
            markId = _ref2[0],
            signals = _ref2[1];
          var mark = _this.getMarkWithStyle(_this.spec.marks, markId);
          if (mark) {
            signals.forEach(function (signal) {
              var _signal$on;
              (_signal$on = signal.on) === null || _signal$on === void 0 || _signal$on.forEach(function (eventObj) {
                // We are prepending mark name here so that the signals only listens to the events on
                // the elements related to this mark
                eventObj.events = "@".concat(mark.name, ":").concat(eventObj.events);
              });
            });
            _this.spec.signals = (_this.spec.signals || []).concat(signals);
          }
        });
      }
    }

    /**
     * This method recursively looks for a mark that includes the given style.
     * Returns undefined if it doesn't find it.
     */
  }, {
    key: "getMarkWithStyle",
    value: function getMarkWithStyle(marks, style) {
      if (!marks) {
        return undefined;
      }
      if (Array.isArray(marks)) {
        var markWithStyle = marks.find(function (mark) {
          var _mark$style;
          return (_mark$style = mark.style) === null || _mark$style === void 0 ? void 0 : _mark$style.includes(style);
        });
        if (markWithStyle) {
          return markWithStyle;
        }
        for (var i = 0; i < marks.length; i++) {
          var res = this.getMarkWithStyle(marks[i].marks, style);
          if (res) {
            return res;
          }
        }
        return undefined;
      }
    }

    /**
     * Calculate container-direction CSS property for binding placement
     * @private
     */
  }, {
    key: "_parseControlPlacement",
    value: function _parseControlPlacement() {
      var _this$_config3, _this$_config4;
      this.containerDir = (_this$_config3 = this._config) !== null && _this$_config3 !== void 0 && _this$_config3.controlsLocation ? locToDirMap[this._config.controlsLocation] : undefined;
      if (this.containerDir === undefined) {
        if (this._config && this._config.controlsLocation === undefined) {
          this.containerDir = 'column';
        } else {
          throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.unrecognizedControlsLocationValueErrorMessage', {
            defaultMessage: 'Unrecognized {controlsLocationParam} value. Expecting one of [{locToDirMap}]',
            values: {
              locToDirMap: "\"".concat(Object.keys(locToDirMap).join('", "'), "\""),
              controlsLocationParam: 'controlsLocation'
            }
          }));
        }
      }
      var dir = (_this$_config4 = this._config) === null || _this$_config4 === void 0 ? void 0 : _this$_config4.controlsDirection;
      if (dir !== undefined && dir !== 'horizontal' && dir !== 'vertical') {
        throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.unrecognizedDirValueErrorMessage', {
          defaultMessage: 'Unrecognized {dirParam} value. Expecting one of [{expectedValues}]',
          values: {
            expectedValues: '"horizontal", "vertical"',
            dirParam: 'dir'
          }
        }));
      }
      this.controlsDir = dir === 'horizontal' ? 'row' : 'column';
    }

    /**
     * Parse {config: opensearchDashboards: {...}} portion of the Vega spec (or root-level _hostConfig for backward compat)
     * @returns {object} opensearchDashboards config
     * @private
     */
  }, {
    key: "_parseConfig",
    value: function _parseConfig() {
      var result = null;
      if (this.spec) {
        if (this.spec._hostConfig !== undefined) {
          result = this.spec._hostConfig;
          delete this.spec._hostConfig;
          if (!lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isPlainObject(result)) {
            throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.hostConfigValueTypeErrorMessage', {
              defaultMessage: 'If present, {configName} must be an object',
              values: {
                configName: '"_hostConfig"'
              }
            }));
          }
          this._onWarning(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.hostConfigIsDeprecatedWarningMessage', {
            defaultMessage: '{deprecatedConfigName} has been deprecated. Use {newConfigName} instead.',
            values: {
              deprecatedConfigName: '"_hostConfig"',
              newConfigName: 'config.kibana'
            }
          }));
        }
        if (lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isPlainObject(this.spec.config) && this.spec.config.kibana !== undefined) {
          result = this.spec.config.kibana;
          delete this.spec.config.kibana;
          if (!lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isPlainObject(result)) {
            throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.opensearchDashboardsConfigValueTypeErrorMessage', {
              defaultMessage: 'If present, {configName} must be an object',
              values: {
                configName: 'config.kibana'
              }
            }));
          }
          // Converting the visibleVisLayers array back to a map
          if (result.visibleVisLayers !== undefined && Array.isArray(result.visibleVisLayers)) {
            result.visibleVisLayers = new Map(result.visibleVisLayers);
          }
        }
      }
      return result || {};
    }
  }, {
    key: "_parseTooltips",
    value: function _parseTooltips() {
      var _this$_config5;
      if (this._config && this._config.tooltips === false) {
        return false;
      }
      var result = ((_this$_config5 = this._config) === null || _this$_config5 === void 0 ? void 0 : _this$_config5.tooltips) || {};
      if (result.position === undefined) {
        result.position = 'top';
      } else if (['top', 'right', 'bottom', 'left'].indexOf(result.position) === -1) {
        throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.unexpectedValueForPositionConfigurationErrorMessage', {
          defaultMessage: 'Unexpected value for the {configurationName} configuration',
          values: {
            configurationName: 'result.position'
          }
        }));
      }
      if (result.padding === undefined) {
        result.padding = 16;
      } else if (typeof result.padding !== 'number') {
        throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.paddingConfigValueTypeErrorMessage', {
          defaultMessage: '{configName} is expected to be a number',
          values: {
            configName: 'config.kibana.result.padding'
          }
        }));
      }
      if (result.centerOnMark === undefined) {
        // if mark's width & height is less than this value, center on it
        result.centerOnMark = 50;
      } else if (typeof result.centerOnMark === 'boolean') {
        result.centerOnMark = result.centerOnMark ? Number.MAX_VALUE : -1;
      } else if (typeof result.centerOnMark !== 'number') {
        throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.centerOnMarkConfigValueTypeErrorMessage', {
          defaultMessage: '{configName} is expected to be {trueValue}, {falseValue}, or a number',
          values: {
            configName: 'config.kibana.result.centerOnMark',
            trueValue: 'true',
            falseValue: 'false'
          }
        }));
      }
      return result;
    }

    /**
     * Parse map-specific configuration
     * @returns {{mapStyle: *|string, delayRepaint: boolean, latitude: number, longitude: number, zoom, minZoom, maxZoom, zoomControl: *|boolean, maxBounds: *}}
     * @private
     */
  }, {
    key: "_parseMapConfig",
    value: function _parseMapConfig() {
      var _this$_config6,
        _this2 = this,
        _this$_config7,
        _this$_config8;
      var res = {
        delayRepaint: ((_this$_config6 = this._config) === null || _this$_config6 === void 0 ? void 0 : _this$_config6.delayRepaint) === undefined ? true : this._config.delayRepaint
      };
      var validate = function validate(name, isZoom) {
        var val = _this2._config ? _this2._config[name] : undefined;
        if (val !== undefined) {
          var parsed = parseFloat(val);
          if (Number.isFinite(parsed) && (!isZoom || parsed >= 0 && parsed <= 30)) {
            res[name] = parsed;
            return;
          }
          _this2._onWarning(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.someOpenSearchDashboardsurationIsNoValidWarningMessage', {
            defaultMessage: '{configName} is not valid',
            values: {
              configName: "config.kibana.".concat(name)
            }
          }));
        }
        if (!isZoom) res[name] = 0;
      };
      validate("latitude", false);
      validate("longitude", false);
      validate("zoom", true);
      validate("minZoom", true);
      validate("maxZoom", true);

      // `false` is a valid value
      res.mapStyle = ((_this$_config7 = this._config) === null || _this$_config7 === void 0 ? void 0 : _this$_config7.mapStyle) === undefined ? "default" : this._config.mapStyle;
      if (res.mapStyle !== "default" && res.mapStyle !== false) {
        this._onWarning(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.mapStyleValueTypeWarningMessage', {
          defaultMessage: '{mapStyleConfigName} may either be {mapStyleConfigFirstAllowedValue} or {mapStyleConfigSecondAllowedValue}',
          values: {
            mapStyleConfigName: 'config.kibana.mapStyle',
            mapStyleConfigFirstAllowedValue: 'false',
            mapStyleConfigSecondAllowedValue: '"default"'
          }
        }));
        res.mapStyle = "default";
      }
      this._parseBool('zoomControl', res, true);
      this._parseBool('scrollWheelZoom', res, false);
      var maxBounds = (_this$_config8 = this._config) === null || _this$_config8 === void 0 ? void 0 : _this$_config8.maxBounds;
      if (maxBounds !== undefined) {
        if (!Array.isArray(maxBounds) || maxBounds.length !== 4 || !maxBounds.every(function (v) {
          return typeof v === 'number' && Number.isFinite(v);
        })) {
          this._onWarning(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.maxBoundsValueTypeWarningMessage', {
            defaultMessage: '{maxBoundsConfigName} must be an array with four numbers',
            values: {
              maxBoundsConfigName: 'config.kibana.maxBounds'
            }
          }));
        } else {
          res.maxBounds = maxBounds;
        }
      }
      return res;
    }
  }, {
    key: "_parseBool",
    value: function _parseBool(paramName, dstObj, dflt) {
      var val = this._config ? this._config[paramName] : undefined;
      if (val === undefined) {
        dstObj[paramName] = dflt;
      } else if (typeof val !== 'boolean') {
        this._onWarning(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.someOpenSearchDashboardsParamValueTypeWarningMessage', {
          defaultMessage: '{configName} must be a boolean value',
          values: {
            configName: "config.kibana.".concat(paramName)
          }
        }));
        dstObj[paramName] = dflt;
      } else {
        dstObj[paramName] = val;
      }
    }

    /**
     * Parse Vega schema element
     * @returns {object} isVegaLite, libVersion
     * @private
     */
  }, {
    key: "parseSchema",
    value: function parseSchema(spec) {
      var schema = vega_schema_url_parser__WEBPACK_IMPORTED_MODULE_1___default()(spec.$schema);
      var isVegaLite = schema.library === 'vega-lite';
      var libVersion = isVegaLite ? _lib_vega__WEBPACK_IMPORTED_MODULE_7__["vegaLite"].version : _lib_vega__WEBPACK_IMPORTED_MODULE_7__["vega"].version;
      if (compare_versions__WEBPACK_IMPORTED_MODULE_2___default()(schema.version, libVersion) > 0) {
        this._onWarning(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.notValidLibraryVersionForInputSpecWarningMessage', {
          defaultMessage: 'The input spec uses {schemaLibrary} {schemaVersion}, but current version of {schemaLibrary} is {libraryVersion}.',
          values: {
            schemaLibrary: schema.library,
            schemaVersion: schema.version,
            libraryVersion: libVersion
          }
        }));
      }
      return {
        isVegaLite: isVegaLite,
        libVersion: libVersion
      };
    }

    /**
     * Replace all instances of OpenSearch requests with raw values.
     * Also handle any other type of url: {type: xxx, ...}
     * @private
     */
  }, {
    key: "_resolveDataUrls",
    value: function () {
      var _resolveDataUrls2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
        var _this3 = this;
        var serviceSettings, onWarn, pending, pendingParsers;
        return _regeneratorRuntime().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              if (this._urlParsers) {
                _context3.next = 6;
                break;
              }
              _context3.next = 3;
              return this.getServiceSettings();
            case 3:
              serviceSettings = _context3.sent;
              onWarn = this._onWarning.bind(this);
              this._urlParsers = {
                opensearch: new _opensearch_query_parser__WEBPACK_IMPORTED_MODULE_8__["OpenSearchQueryParser"](this.timeCache, this.searchAPI, this.filters, onWarn),
                emsfile: new _ems_file_parser__WEBPACK_IMPORTED_MODULE_10__["EmsFileParser"](serviceSettings),
                url: new _url_parser__WEBPACK_IMPORTED_MODULE_11__["UrlParser"](onWarn)
              };
            case 6:
              pending = {};
              this.searchAPI.resetSearchStats();
              this._findObjectDataUrls(this.spec, function (obj) {
                var url = obj.url;
                delete obj.url;
                var type = url['%type%'];
                delete url['%type%'];
                if (type === undefined) {
                  type = DEFAULT_PARSER;
                }
                var parser = _this3._urlParsers[type];
                if (parser === undefined) {
                  throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.notSupportedUrlTypeErrorMessage', {
                    defaultMessage: '{urlObject} is not supported',
                    values: {
                      urlObject: 'url: {"%type%": "${type}"}'
                    }
                  }));
                }
                var pendingArr = pending[type];
                if (pendingArr === undefined) {
                  pending[type] = pendingArr = [];
                }
                pendingArr.push(parser.parseUrl(obj, url));
              });
              pendingParsers = Object.keys(pending);
              if (!(pendingParsers.length > 0)) {
                _context3.next = 13;
                break;
              }
              _context3.next = 13;
              return Promise.all(pendingParsers.map(function (type) {
                return _this3._urlParsers[type].populateData(pending[type]);
              }));
            case 13:
            case "end":
              return _context3.stop();
          }
        }, _callee3, this);
      }));
      function _resolveDataUrls() {
        return _resolveDataUrls2.apply(this, arguments);
      }
      return _resolveDataUrls;
    }()
    /**
     * Recursively find and callback every instance of the data.url as an object
     * @param {*} obj current location in the object tree
     * @param {function({object})} onFind Call this function for all url objects
     * @param {string} [key] field name of the current object
     * @private
     */
  }, {
    key: "_findObjectDataUrls",
    value: function _findObjectDataUrls(obj, onFind, key) {
      if (Array.isArray(obj)) {
        var _iterator = _createForOfIteratorHelper(obj),
          _step;
        try {
          for (_iterator.s(); !(_step = _iterator.n()).done;) {
            var elem = _step.value;
            this._findObjectDataUrls(elem, onFind, key);
          }
        } catch (err) {
          _iterator.e(err);
        } finally {
          _iterator.f();
        }
      } else if (lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isPlainObject(obj)) {
        if (key === 'data' && lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isPlainObject(obj.url)) {
          // Assume that any  "data": {"url": {...}}  is a request for data
          if (obj.values !== undefined || obj.source !== undefined) {
            throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('visTypeVega.vegaParser.dataExceedsSomeParamsUseTimesLimitErrorMessage', {
              defaultMessage: 'Data must not have more than one of {urlParam}, {valuesParam}, and {sourceParam}',
              values: {
                urlParam: '"url"',
                valuesParam: '"values"',
                sourceParam: '"source"'
              }
            }));
          }
          onFind(obj);
        } else {
          for (var _i = 0, _Object$keys = Object.keys(obj); _i < _Object$keys.length; _i++) {
            var k = _Object$keys[_i];
            this._findObjectDataUrls(obj[k], onFind, k);
          }
        }
      }
    }

    /**
     * Inject default colors into the spec.config
     * @private
     */
  }, {
    key: "_setDefaultColors",
    value: function _setDefaultColors() {
      // Default category coloring to the OpenSearch color scheme
      this._setDefaultValue(Object(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["euiPaletteColorBlind"])(), 'config', 'range', 'category');
      if (this.isVegaLite) {
        // Vega-Lite: set default color, works for fill and strike --  config: { mark:  { color: '#54B399' }}
        this._setDefaultValue(defaultColor, 'config', 'mark', 'color');
        // By default text marks should use theme-aware text color
        this._setDefaultValue(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__["euiThemeVars"].euiTextColor, 'config', 'text', 'fill');
      } else {
        var _this$spec;
        // Vega - global mark has very strange behavior, must customize each mark type individually
        // https://github.com/vega/vega/issues/1083
        // Don't set defaults if spec.config.mark.color or fill are set
        if (!((_this$spec = this.spec) !== null && _this$spec !== void 0 && _this$spec.config.mark) || this.spec.config.mark.color === undefined && this.spec.config.mark.fill === undefined) {
          this._setDefaultValue(defaultColor, 'config', 'arc', 'fill');
          this._setDefaultValue(defaultColor, 'config', 'area', 'fill');
          this._setDefaultValue(defaultColor, 'config', 'line', 'stroke');
          this._setDefaultValue(defaultColor, 'config', 'path', 'stroke');
          this._setDefaultValue(defaultColor, 'config', 'rect', 'fill');
          this._setDefaultValue(defaultColor, 'config', 'rule', 'stroke');
          this._setDefaultValue(defaultColor, 'config', 'shape', 'stroke');
          this._setDefaultValue(defaultColor, 'config', 'symbol', 'fill');
          // By default text marks should use theme-aware text color
          this._setDefaultValue(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__["euiThemeVars"].euiTextColor, 'config', 'text', 'fill');
          this._setDefaultValue(defaultColor, 'config', 'trail', 'fill');
        }
      }

      // provide right colors for light and dark themes
      this._setDefaultValue(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__["euiThemeVars"].euiColorDarkestShade, 'config', 'title', 'color');
      this._setDefaultValue(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__["euiThemeVars"].euiColorDarkShade, 'config', 'style', 'guide-label', 'fill');
      this._setDefaultValue(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__["euiThemeVars"].euiColorDarkestShade, 'config', 'style', 'guide-title', 'fill');
      this._setDefaultValue(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__["euiThemeVars"].euiColorDarkestShade, 'config', 'style', 'group-title', 'fill');
      this._setDefaultValue(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__["euiThemeVars"].euiColorDarkestShade, 'config', 'style', 'group-subtitle', 'fill');
      this._setDefaultValue(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__["euiThemeVars"].euiColorChartLines, 'config', 'axis', 'tickColor');
      this._setDefaultValue(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__["euiThemeVars"].euiColorChartLines, 'config', 'axis', 'domainColor');
      this._setDefaultValue(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__["euiThemeVars"].euiColorChartLines, 'config', 'axis', 'gridColor');
      this._setDefaultValue('transparent', 'config', 'background');
    }

    /**
     * Set default value if it doesn't exist.
     * Given an object, and an array of fields, ensure that obj.fld1.fld2. ... .fldN is set to value if it doesn't exist.
     * @param {*} value
     * @param {string} fields
     * @private
     */
  }, {
    key: "_setDefaultValue",
    value: function _setDefaultValue(value) {
      var _ref3;
      var o = this.spec;
      for (var i = 0; i < (arguments.length <= 1 ? 0 : arguments.length - 1) - 1; i++) {
        var field = i + 1 < 1 || arguments.length <= i + 1 ? undefined : arguments[i + 1];
        var subObj = o[field];
        if (subObj === undefined) {
          o[field] = {};
        } else if (!lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isPlainObject(subObj)) {
          return;
        }
        o = o[field];
      }
      var lastField = (_ref3 = (arguments.length <= 1 ? 0 : arguments.length - 1) - 1 + 1, _ref3 < 1 || arguments.length <= _ref3 ? undefined : arguments[_ref3]);
      if (o[lastField] === undefined) {
        o[lastField] = value;
      }
    }

    /**
     * Add a warning to the warnings array
     * @private
     */
  }, {
    key: "_onWarning",
    value: function _onWarning() {
      if (!this.hideWarnings) {
        for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
          args[_key] = arguments[_key];
        }
        this.warnings.push(_utils__WEBPACK_IMPORTED_MODULE_9__["Utils"].formatWarningToStr(args));
        return _utils__WEBPACK_IMPORTED_MODULE_9__["Utils"].formatWarningToStr(args);
      }
    }
  }]);
  return VegaParser;
}();

/***/ })

}]);
//# sourceMappingURL=visTypeVega.chunk.2.js.map