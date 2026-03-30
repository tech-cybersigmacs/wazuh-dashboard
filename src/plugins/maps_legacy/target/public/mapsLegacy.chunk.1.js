(window["mapsLegacy_bundle_jsonpfunction"] = window["mapsLegacy_bundle_jsonpfunction"] || []).push([[1],{

/***/ "./public/common/opensearch_maps_client.js":
/*!*************************************************!*\
  !*** ./public/common/opensearch_maps_client.js ***!
  \*************************************************/
/*! exports provided: OpenSearchMapsClient */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "OpenSearchMapsClient", function() { return OpenSearchMapsClient; });
/* harmony import */ var _elastic_ems_client__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/ems-client */ "../../../node_modules/@elastic/ems-client/target/web/index.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); Object.defineProperty(subClass, "prototype", { writable: false }); if (superClass) _setPrototypeOf(subClass, superClass); }
function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }
function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }
function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */


var OpenSearchMapsClient = /*#__PURE__*/function (_EMSClient) {
  _inherits(OpenSearchMapsClient, _EMSClient);
  var _super = _createSuper(OpenSearchMapsClient);
  function OpenSearchMapsClient(_ref) {
    var _this;
    var osdVersion = _ref.osdVersion,
      manifestServiceUrl = _ref.manifestServiceUrl,
      language = _ref.language,
      landingPageUrl = _ref.landingPageUrl,
      fetchFunction = _ref.fetchFunction;
    _classCallCheck(this, OpenSearchMapsClient);
    _this = _super.call(this, {
      osdVersion: osdVersion,
      manifestServiceUrl: manifestServiceUrl,
      language: language,
      landingPageUrl: landingPageUrl,
      fetchFunction: fetchFunction
    });
    _this._queryParams = {
      osd_version: osdVersion,
      opensearch_tos_agree: true
    };
    _this._manifestServiceUrl = manifestServiceUrl;
    return _this;
  }
  _createClass(OpenSearchMapsClient, [{
    key: "isEnabled",
    value: function () {
      var _isEnabled = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
        var result, resultJson;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _context.prev = 0;
              _context.next = 3;
              return this._fetchWithTimeout(this._manifestServiceUrl);
            case 3:
              result = _context.sent;
              _context.next = 9;
              break;
            case 6:
              _context.prev = 6;
              _context.t0 = _context["catch"](0);
              return _context.abrupt("return", true);
            case 9:
              if (!result.ok) {
                _context.next = 14;
                break;
              }
              _context.next = 12;
              return result.json();
            case 12:
              resultJson = _context.sent;
              return _context.abrupt("return", resultJson.enabled);
            case 14:
              return _context.abrupt("return", false);
            case 15:
            case "end":
              return _context.stop();
          }
        }, _callee, this, [[0, 6]]);
      }));
      function isEnabled() {
        return _isEnabled.apply(this, arguments);
      }
      return isEnabled;
    }()
  }]);
  return OpenSearchMapsClient;
}(_elastic_ems_client__WEBPACK_IMPORTED_MODULE_0__["EMSClient"]);

/***/ }),

/***/ "./public/lazy_load_bundle/lazy/index.ts":
/*!***********************************************!*\
  !*** ./public/lazy_load_bundle/lazy/index.ts ***!
  \***********************************************/
/*! exports provided: OpenSearchDashboardsMap, ServiceSettings, L */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _map_opensearch_dashboards_map__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../map/opensearch_dashboards_map */ "./public/map/opensearch_dashboards_map.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsMap", function() { return _map_opensearch_dashboards_map__WEBPACK_IMPORTED_MODULE_0__["OpenSearchDashboardsMap"]; });

/* harmony import */ var _map_service_settings__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../map/service_settings */ "./public/map/service_settings.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ServiceSettings", function() { return _map_service_settings__WEBPACK_IMPORTED_MODULE_1__["ServiceSettings"]; });

/* harmony import */ var _leaflet__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../leaflet */ "./public/leaflet.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "L", function() { return _leaflet__WEBPACK_IMPORTED_MODULE_2__["L"]; });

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

// @ts-expect-error

// @ts-expect-error

// @ts-expect-error


/***/ }),

/***/ "./public/leaflet.js":
/*!***************************!*\
  !*** ./public/leaflet.js ***!
  \***************************/
/*! exports provided: L */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "L", function() { return L; });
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

if (!window.hasOwnProperty('L')) {
  __webpack_require__(/*! leaflet/dist/leaflet.css */ "../../../node_modules/leaflet/dist/leaflet.css");
  window.L = __webpack_require__(/*! leaflet/dist/leaflet.js */ "../../../node_modules/leaflet/dist/leaflet.js");
  window.L.Browser.touch = false;
  window.L.Browser.pointer = false;
  __webpack_require__(/*! leaflet-vega */ "../../../node_modules/leaflet-vega/dist/bundle.js");
  __webpack_require__(/*! leaflet.heat/dist/leaflet-heat.js */ "../../../node_modules/leaflet.heat/dist/leaflet-heat.js");
  __webpack_require__(/*! leaflet-draw/dist/leaflet.draw.css */ "../../../node_modules/leaflet-draw/dist/leaflet.draw.css");
  __webpack_require__(/*! leaflet-draw/dist/leaflet.draw.js */ "../../../node_modules/leaflet-draw/dist/leaflet.draw.js");
  __webpack_require__(/*! leaflet-responsive-popup/leaflet.responsive.popup.css */ "../../../node_modules/leaflet-responsive-popup/leaflet.responsive.popup.css");
  __webpack_require__(/*! leaflet-responsive-popup/leaflet.responsive.popup.js */ "../../../node_modules/leaflet-responsive-popup/leaflet.responsive.popup.js");
}
var L = window.L;

/***/ }),

/***/ "./public/map/map_messages.js":
/*!************************************!*\
  !*** ./public/map/map_messages.js ***!
  \************************************/
/*! exports provided: createRegionDeniedWarning, removeRegionDeniedWarning, createZoomWarningMsg */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createRegionDeniedWarning", function() { return createRegionDeniedWarning; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "removeRegionDeniedWarning", function() { return removeRegionDeniedWarning; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createZoomWarningMsg", function() { return createZoomWarningMsg; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); Object.defineProperty(subClass, "prototype", { writable: false }); if (superClass) _setPrototypeOf(subClass, superClass); }
function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }
function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }
function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }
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

/* eslint-disable react/no-multi-comp */





var createRegionDeniedWarning = function () {
  /* eslint-disable react/prefer-stateless-function */
  var RegionDeniedWarningOverlay = /*#__PURE__*/function (_React$Component) {
    _inherits(RegionDeniedWarningOverlay, _React$Component);
    var _super = _createSuper(RegionDeniedWarningOverlay);
    function RegionDeniedWarningOverlay(props) {
      _classCallCheck(this, RegionDeniedWarningOverlay);
      return _super.call(this, props);
    }
    _createClass(RegionDeniedWarningOverlay, [{
      key: "render",
      value: function render() {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiEmptyPrompt"], {
          iconType: "gisApp",
          iconColor: null,
          title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h2", null, "The default Web Map Service is currently not available in your region."),
          titleSize: "xs",
          body: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", null, "You can configure OpenSearch Dashboards to use a different map server for coordinate maps by modifying the default WMS properties."))
        });
      }
    }]);
    return RegionDeniedWarningOverlay;
  }(react__WEBPACK_IMPORTED_MODULE_0___default.a.Component);
  return function () {
    var messageBlock = document.getElementById('blocker-div');
    if (!messageBlock) {
      messageBlock = document.createElement('div');
      messageBlock.id = 'blocker-div';
      messageBlock.setAttribute('class', 'visError leaflet-popup-pane');
      Array.prototype.forEach.call(document.getElementsByClassName('leaflet-container'), function (leafletDom) {
        react_dom__WEBPACK_IMPORTED_MODULE_1___default.a.render(new RegionDeniedWarningOverlay().render(), leafletDom.appendChild(messageBlock));
      });
    }
  };
}();
var removeRegionDeniedWarning = function () {
  return function () {
    var childEle = document.getElementById('blocker-div');
    if (childEle) {
      childEle.parentNode.removeChild(childEle);
    }
  };
}();
var createZoomWarningMsg = function () {
  var disableZoomMsg = false;
  var setZoomMsg = function setZoomMsg(boolDisableMsg) {
    return disableZoomMsg = boolDisableMsg;
  };
  var ZoomWarning = /*#__PURE__*/function (_React$Component2) {
    _inherits(ZoomWarning, _React$Component2);
    var _super2 = _createSuper(ZoomWarning);
    function ZoomWarning(props) {
      var _this;
      _classCallCheck(this, ZoomWarning);
      _this = _super2.call(this, props);
      _this.state = {
        disabled: false
      };
      return _this;
    }
    _createClass(ZoomWarning, [{
      key: "render",
      value: function render() {
        var _this2 = this;
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
          id: "maps_legacy.opensearchDashboardsMap.zoomWarning",
          defaultMessage: "You've reached the maximum number of zoom levels. To zoom all the way in, you can configure your own map server. Please go to { wms } for more information.",
          values: {
            wms: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiLink"], {
              target: "_blank",
              href: "https://opensearch.org/docs/latest/dashboards/maptiles/"
            }, "Custom WMS Configuration")
          }
        })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiSpacer"], {
          size: "xs"
        }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiButtonEmpty"], {
          size: "s",
          flush: "left",
          isDisabled: this.state.disabled,
          onClick: function onClick() {
            _this2.setState({
              disabled: true
            }, function () {
              return _this2.props.onChange(_this2.state.disabled);
            });
          },
          "data-test-subj": "suppressZoomWarnings"
        }, "Don't show again"));
      }
    }]);
    return ZoomWarning;
  }(react__WEBPACK_IMPORTED_MODULE_0___default.a.Component);
  var zoomToast = {
    title: 'No additional zoom levels',
    text: Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__["toMountPoint"])( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(ZoomWarning, {
      onChange: setZoomMsg
    })),
    'data-test-subj': 'maxZoomWarning'
  };
  return function (toastService, getZoomLevel, getMaxZoomLevel) {
    return function () {
      var zoomLevel = getZoomLevel();
      var maxMapZoom = getMaxZoomLevel();
      if (!disableZoomMsg && zoomLevel === maxMapZoom) {
        toastService.addDanger(zoomToast);
      }
    };
  };
}();

/***/ }),

/***/ "./public/map/opensearch_dashboards_map.js":
/*!*************************************************!*\
  !*** ./public/map/opensearch_dashboards_map.js ***!
  \*************************************************/
/*! exports provided: OpenSearchDashboardsMap */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsMap", function() { return OpenSearchDashboardsMap; });
/* harmony import */ var events__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! events */ "../../../node_modules/node-libs-browser/node_modules/events/events.js");
/* harmony import */ var events__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(events__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _map_messages__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./map_messages */ "./public/map/map_messages.js");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _zoom_to_precision__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./zoom_to_precision */ "./public/map/zoom_to_precision.ts");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _common_constants_origin__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../common/constants/origin */ "./public/common/constants/origin.ts");
/* harmony import */ var _opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../opensearch_dashboards_services */ "./public/opensearch_dashboards_services.js");
/* harmony import */ var _leaflet__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../leaflet */ "./public/leaflet.js");
/* harmony import */ var _osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @osd/ui-shared-deps/theme */ "@osd/ui-shared-deps/theme");
/* harmony import */ var _osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_9__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); Object.defineProperty(subClass, "prototype", { writable: false }); if (superClass) _setPrototypeOf(subClass, superClass); }
function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }
function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }
function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }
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











function makeFitControl(fitContainer, opensearchDashboardsMap) {
  // eslint-disable-next-line no-undef
  var FitControl = _leaflet__WEBPACK_IMPORTED_MODULE_8__["L"].Control.extend({
    options: {
      position: 'topleft'
    },
    initialize: function initialize(fitContainer, opensearchDashboardsMap) {
      this._fitContainer = fitContainer;
      this._opensearchDashboardsMap = opensearchDashboardsMap;
      this._leafletMap = null;
    },
    onAdd: function onAdd(leafletMap) {
      var _this = this;
      this._leafletMap = leafletMap;
      var fitDatBoundsLabel = _osd_i18n__WEBPACK_IMPORTED_MODULE_5__["i18n"].translate('maps_legacy.opensearchDashboardsMap.leaflet.fitDataBoundsAriaLabel', {
        defaultMessage: 'Fit Data Bounds'
      });
      jquery__WEBPACK_IMPORTED_MODULE_2___default()(this._fitContainer).html("<a class=\"mapButton fa-crop\" href=\"#\" title=\"".concat(fitDatBoundsLabel, "\" aria-label=\"").concat(fitDatBoundsLabel, "\"></a>")).on('click', function (e) {
        e.preventDefault();
        _this._opensearchDashboardsMap.fitToData();
      });
      return this._fitContainer;
    },
    onRemove: function onRemove() {
      jquery__WEBPACK_IMPORTED_MODULE_2___default()(this._fitContainer).off('click');
    }
  });
  return new FitControl(fitContainer, opensearchDashboardsMap);
}
function makeLegendControl(container, opensearchDashboardsMap, position) {
  // eslint-disable-next-line no-undef
  var LegendControl = _leaflet__WEBPACK_IMPORTED_MODULE_8__["L"].Control.extend({
    options: {
      position: 'topright'
    },
    initialize: function initialize(container, opensearchDashboardsMap, position) {
      this._legendContainer = container;
      this._opensearchDashboardsMap = opensearchDashboardsMap;
      this.options.position = position;
    },
    updateContents: function updateContents() {
      this._legendContainer.empty();
      var $div = jquery__WEBPACK_IMPORTED_MODULE_2___default()('<div>').addClass('visMapLegend');
      this._legendContainer.append($div);
      var layers = this._opensearchDashboardsMap.getLayers();
      layers.forEach(function (layer) {
        return layer.appendLegendContents($div);
      });
    },
    onAdd: function onAdd() {
      var _this2 = this;
      this._layerUpdateHandle = function () {
        return _this2.updateContents();
      };
      this._opensearchDashboardsMap.on('layers:update', this._layerUpdateHandle);
      this.updateContents();
      return this._legendContainer.get(0);
    },
    onRemove: function onRemove() {
      this._opensearchDashboardsMap.removeListener('layers:update', this._layerUpdateHandle);
      this._legendContainer.empty();
    }
  });
  return new LegendControl(container, opensearchDashboardsMap, position);
}

/**
 * Collects map functionality required for OpenSearch Dashboards.
 * Serves as simple abstraction for leaflet as well.
 */
var OpenSearchDashboardsMap = /*#__PURE__*/function (_EventEmitter) {
  _inherits(OpenSearchDashboardsMap, _EventEmitter);
  var _super = _createSuper(OpenSearchDashboardsMap);
  function OpenSearchDashboardsMap(containerNode, options) {
    var _this3;
    _classCallCheck(this, OpenSearchDashboardsMap);
    _this3 = _super.call(this);
    _defineProperty(_assertThisInitialized(_this3), "getZoomLevel", function () {
      return _this3._leafletMap.getZoom();
    });
    _defineProperty(_assertThisInitialized(_this3), "getMaxZoomLevel", function () {
      return _this3._leafletMap.getMaxZoom();
    });
    _defineProperty(_assertThisInitialized(_this3), "_addMaxZoomMessage", function (layer) {
      var zoomWarningMsg = Object(_map_messages__WEBPACK_IMPORTED_MODULE_1__["createZoomWarningMsg"])(Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_7__["getToasts"])(), _this3.getZoomLevel, _this3.getMaxZoomLevel);
      _this3._leafletMap.on('zoomend', zoomWarningMsg);
      _this3._containerNode.setAttribute('data-test-subj', 'zoomWarningEnabled');
      layer.on('remove', function () {
        _this3._leafletMap.off('zoomend', zoomWarningMsg);
        _this3._containerNode.removeAttribute('data-test-subj');
      });
    });
    _this3._containerNode = containerNode;
    _this3._leafletBaseLayer = null;
    _this3._baseLayerSettings = null;
    _this3._baseLayerIsDesaturated = true;
    _this3._leafletDrawControl = null;
    _this3._leafletFitControl = null;
    _this3._leafletLegendControl = null;
    _this3._legendPosition = 'topright';
    _this3._layers = [];
    _this3._listeners = [];
    _this3._showTooltip = false;
    var leafletOptions = {
      minZoom: options.minZoom,
      maxZoom: options.maxZoom,
      center: options.center ? options.center : [0, 0],
      zoom: options.zoom ? options.zoom : 2,
      // eslint-disable-next-line no-undef
      renderer: _leaflet__WEBPACK_IMPORTED_MODULE_8__["L"].canvas(),
      zoomAnimation: false,
      // Desaturate map tiles causes animation rendering artifacts
      zoomControl: options.zoomControl === undefined ? true : options.zoomControl
    };

    // eslint-disable-next-line no-undef
    _this3._leafletMap = _leaflet__WEBPACK_IMPORTED_MODULE_8__["L"].map(containerNode, leafletOptions);
    _this3._leafletMap.attributionControl.setPrefix('');
    if (!options.scrollWheelZoom) {
      _this3._leafletMap.scrollWheelZoom.disable();
    }
    var previousZoom = _this3._leafletMap.getZoom();
    _this3._leafletMap.on('zoomend', function () {
      if (previousZoom !== _this3._leafletMap.getZoom()) {
        previousZoom = _this3._leafletMap.getZoom();
        _this3.emit('zoomchange');
      }
    });
    _this3._leafletMap.on('zoomend', function () {
      return _this3.emit('zoomend');
    });
    _this3._leafletMap.on('dragend', function () {
      return _this3.emit('dragend');
    });
    _this3._leafletMap.on('zoomend', function () {
      return _this3._updateExtent();
    });
    _this3._leafletMap.on('dragend', function () {
      return _this3._updateExtent();
    });
    _this3._leafletMap.on('mousemove', function (e) {
      return _this3._layers.forEach(function (layer) {
        return layer.movePointer('mousemove', e);
      });
    });
    _this3._leafletMap.on('mouseout', function (e) {
      return _this3._layers.forEach(function (layer) {
        return layer.movePointer('mouseout', e);
      });
    });
    _this3._leafletMap.on('mousedown', function (e) {
      return _this3._layers.forEach(function (layer) {
        return layer.movePointer('mousedown', e);
      });
    });
    _this3._leafletMap.on('mouseup', function (e) {
      return _this3._layers.forEach(function (layer) {
        return layer.movePointer('mouseup', e);
      });
    });
    _this3._leafletMap.on('draw:created', function (event) {
      var drawType = event.layerType;
      if (drawType === 'rectangle') {
        var bounds = event.layer.getBounds();
        var southEast = bounds.getSouthEast();
        var northWest = bounds.getNorthWest();
        var southEastLng = southEast.lng;
        if (southEastLng > 180) {
          southEastLng -= 360;
        }
        var northWestLng = northWest.lng;
        if (northWestLng < -180) {
          northWestLng += 360;
        }
        var southEastLat = southEast.lat;
        var northWestLat = northWest.lat;

        //Bounds cannot be created unless they form a box with larger than 0 dimensions
        //Invalid areas are rejected by OpenSearch.
        if (southEastLat === northWestLat || southEastLng === northWestLng) {
          return;
        }
        _this3.emit('drawCreated:rectangle', {
          bounds: {
            bottom_right: {
              lat: southEastLat,
              lon: southEastLng
            },
            top_left: {
              lat: northWestLat,
              lon: northWestLng
            }
          }
        });
      } else if (drawType === 'polygon') {
        var latLongs = event.layer.getLatLngs()[0];
        _this3.emit('drawCreated:polygon', {
          points: latLongs.map(function (leafletLatLng) {
            return {
              lat: leafletLatLng.lat,
              lon: leafletLatLng.lng
            };
          })
        });
      }
    });
    _this3.resize();
    return _this3;
  }
  _createClass(OpenSearchDashboardsMap, [{
    key: "setShowTooltip",
    value: function setShowTooltip(showTooltip) {
      this._showTooltip = showTooltip;
    }
  }, {
    key: "getLayers",
    value: function getLayers() {
      return this._layers.slice();
    }
  }, {
    key: "addLayer",
    value: function addLayer(opensearchDashboardsLayer) {
      var _this4 = this;
      var onshowTooltip = function onshowTooltip(event) {
        if (!_this4._showTooltip || !event.content) {
          return;
        }
        if (!_this4._popup) {
          // eslint-disable-next-line no-undef
          _this4._popup = new _leaflet__WEBPACK_IMPORTED_MODULE_8__["L"].ResponsivePopup({
            autoPan: false
          });
          _this4._popup.setLatLng(event.position);
          _this4._popup.setContent(event.content);
          _this4._leafletMap.openPopup(_this4._popup);
        } else {
          if (!_this4._popup.getLatLng().equals(event.position)) {
            _this4._popup.setLatLng(event.position);
          }
          if (_this4._popup.getContent() !== event.content) {
            _this4._popup.setContent(event.content);
          }
        }
      };
      opensearchDashboardsLayer.on('showTooltip', onshowTooltip);
      this._listeners.push({
        name: 'showTooltip',
        handle: onshowTooltip,
        layer: opensearchDashboardsLayer
      });
      var onHideTooltip = function onHideTooltip() {
        _this4._leafletMap.closePopup();
        _this4._popup = null;
      };
      opensearchDashboardsLayer.on('hideTooltip', onHideTooltip);
      this._listeners.push({
        name: 'hideTooltip',
        handle: onHideTooltip,
        layer: opensearchDashboardsLayer
      });
      var onStyleChanged = function onStyleChanged() {
        if (_this4._leafletLegendControl) {
          _this4._leafletLegendControl.updateContents();
        }
      };
      opensearchDashboardsLayer.on('styleChanged', onStyleChanged);
      this._listeners.push({
        name: 'styleChanged',
        handle: onStyleChanged,
        layer: opensearchDashboardsLayer
      });
      this._layers.push(opensearchDashboardsLayer);
      opensearchDashboardsLayer.addToLeafletMap(this._leafletMap);
      this.emit('layers:update');
      this._addAttributions(opensearchDashboardsLayer.getAttributions());
    }
  }, {
    key: "removeLayer",
    value: function removeLayer(opensearchDashboardsLayer) {
      var _this5 = this;
      if (!opensearchDashboardsLayer) {
        return;
      }
      this._removeAttributions(opensearchDashboardsLayer.getAttributions());
      var index = this._layers.indexOf(opensearchDashboardsLayer);
      if (index >= 0) {
        this._layers.splice(index, 1);
        opensearchDashboardsLayer.removeFromLeafletMap(this._leafletMap);
      }
      this._listeners.forEach(function (listener) {
        if (listener.layer === opensearchDashboardsLayer) {
          listener.layer.removeListener(listener.name, listener.handle);
        }
      });

      //must readd all attributions, because we might have removed dupes
      this._layers.forEach(function (layer) {
        return _this5._addAttributions(layer.getAttributions());
      });
      if (this._baseLayerSettings) {
        this._addAttributions(this._baseLayerSettings.options.attribution);
      }
    }
  }, {
    key: "_addAttributions",
    value: function _addAttributions(attribution) {
      var _this6 = this;
      var attributions = getAttributionArray(attribution);
      attributions.forEach(function (attribution) {
        _this6._leafletMap.attributionControl.removeAttribution(attribution); //this ensures we do not add duplicates
        _this6._leafletMap.attributionControl.addAttribution(attribution);
      });
    }
  }, {
    key: "_removeAttributions",
    value: function _removeAttributions(attribution) {
      var _this7 = this;
      var attributions = getAttributionArray(attribution);
      attributions.forEach(function (attribution) {
        _this7._leafletMap.attributionControl.removeAttribution(attribution); //this ensures we do not add duplicates
      });
    }
  }, {
    key: "destroy",
    value: function destroy() {
      if (this._leafletFitControl) {
        this._leafletMap.removeControl(this._leafletFitControl);
      }
      if (this._leafletDrawControl) {
        this._leafletMap.removeControl(this._leafletDrawControl);
      }
      if (this._leafletLegendControl) {
        this._leafletMap.removeControl(this._leafletLegendControl);
      }
      this.setBaseLayer(null);
      var layer;
      while (this._layers.length) {
        layer = this._layers.pop();
        layer.removeFromLeafletMap(this._leafletMap);
      }
      this._leafletMap.remove();
      this._containerNode.innerHTML = '';
      this._listeners.forEach(function (listener) {
        return listener.layer.removeListener(listener.name, listener.handle);
      });
    }
  }, {
    key: "getCenter",
    value: function getCenter() {
      var center = this._leafletMap.getCenter();
      return {
        lon: center.lng,
        lat: center.lat
      };
    }
  }, {
    key: "setCenter",
    value: function setCenter(latitude, longitude) {
      // eslint-disable-next-line no-undef
      var latLong = _leaflet__WEBPACK_IMPORTED_MODULE_8__["L"].latLng(latitude, longitude);
      if (latLong.equals && !latLong.equals(this._leafletMap.getCenter())) {
        this._leafletMap.setView(latLong);
      }
    }
  }, {
    key: "setZoomLevel",
    value: function setZoomLevel(zoomLevel) {
      if (this._leafletMap.getZoom() !== zoomLevel) {
        this._leafletMap.setZoom(zoomLevel);
      }
    }
  }, {
    key: "getGeohashPrecision",
    value: function getGeohashPrecision() {
      return Object(_zoom_to_precision__WEBPACK_IMPORTED_MODULE_4__["zoomToPrecision"])(this._leafletMap.getZoom(), 12, this._leafletMap.getMaxZoom());
    }
  }, {
    key: "getLeafletBounds",
    value: function getLeafletBounds() {
      return this._leafletMap.getBounds();
    }
  }, {
    key: "getMetersPerPixel",
    value: function getMetersPerPixel() {
      var pointC = this._leafletMap.latLngToContainerPoint(this._leafletMap.getCenter()); // center (pixels)
      var pointX = [pointC.x + 1, pointC.y]; // add one pixel to x
      var pointY = [pointC.x, pointC.y + 1]; // add one pixel to y

      var latLngC = this._leafletMap.containerPointToLatLng(pointC);
      var latLngX = this._leafletMap.containerPointToLatLng(pointX);
      var latLngY = this._leafletMap.containerPointToLatLng(pointY);
      var distanceX = latLngC.distanceTo(latLngX); // calculate distance between c and x (latitude)
      var distanceY = latLngC.distanceTo(latLngY); // calculate distance between c and y (longitude)
      return Math.min(distanceX, distanceY);
    }
  }, {
    key: "_getLeafletBounds",
    value: function _getLeafletBounds(resizeOnFail) {
      var boundsRaw = this._leafletMap.getBounds();
      var bounds = this._leafletMap.wrapLatLngBounds(boundsRaw);
      if (!bounds) {
        return null;
      }
      var southEast = bounds.getSouthEast();
      var northWest = bounds.getNorthWest();
      if (southEast.lng === northWest.lng || southEast.lat === northWest.lat) {
        if (resizeOnFail) {
          this._leafletMap.invalidateSize();
          return this._getLeafletBounds(false);
        } else {
          return null;
        }
      } else {
        return bounds;
      }
    }
  }, {
    key: "getBounds",
    value: function getBounds() {
      var bounds = this._getLeafletBounds(true);
      if (!bounds) {
        return null;
      }
      var southEast = bounds.getSouthEast();
      var northWest = bounds.getNorthWest();
      var southEastLng = southEast.lng;
      var northWestLng = northWest.lng;
      var southEastLat = southEast.lat;
      var northWestLat = northWest.lat;

      // When map has not width or height, the map has no dimensions.
      // These dimensions are enforced due to CSS style rules that enforce min-width/height of 0
      // that enforcement also resolves errors with the heatmap layer plugin.

      return {
        bottom_right: {
          lat: southEastLat,
          lon: southEastLng
        },
        top_left: {
          lat: northWestLat,
          lon: northWestLng
        }
      };
    }
  }, {
    key: "setDesaturateBaseLayer",
    value: function setDesaturateBaseLayer(isDesaturated) {
      if (isDesaturated === this._baseLayerIsDesaturated) {
        return;
      }
      this._baseLayerIsDesaturated = isDesaturated;
      this._updateDesaturation();
      if (this._leafletBaseLayer) {
        this._leafletBaseLayer.redraw();
      }
    }
  }, {
    key: "addDrawControl",
    value: function addDrawControl() {
      var drawColor = _osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_9__["euiThemeVars"].euiColorInk;
      var drawOptions = {
        draw: {
          polyline: false,
          marker: false,
          circle: false,
          rectangle: {
            shapeOptions: {
              stroke: false,
              color: drawColor
            }
          },
          polygon: {
            shapeOptions: {
              color: drawColor
            }
          },
          circlemarker: false
        }
      };
      // eslint-disable-next-line no-undef
      this._leafletDrawControl = new _leaflet__WEBPACK_IMPORTED_MODULE_8__["L"].Control.Draw(drawOptions);
      this._leafletMap.addControl(this._leafletDrawControl);
    }
  }, {
    key: "addFitControl",
    value: function addFitControl() {
      if (this._leafletFitControl || !this._leafletMap) {
        return;
      }

      // eslint-disable-next-line no-undef
      var fitContainer = _leaflet__WEBPACK_IMPORTED_MODULE_8__["L"].DomUtil.create('div', 'leaflet-control leaflet-bar leaflet-control-fit');
      this._leafletFitControl = makeFitControl(fitContainer, this);
      this._leafletMap.addControl(this._leafletFitControl);
    }
  }, {
    key: "addLegendControl",
    value: function addLegendControl() {
      if (this._leafletLegendControl || !this._leafletMap) {
        return;
      }
      this._updateLegend();
    }
  }, {
    key: "setLegendPosition",
    value: function setLegendPosition(position) {
      if (this._legendPosition === position) {
        if (!this._leafletLegendControl) {
          this._updateLegend();
        }
      } else {
        this._legendPosition = position;
        this._updateLegend();
      }
    }
  }, {
    key: "_updateLegend",
    value: function _updateLegend() {
      if (this._leafletLegendControl) {
        this._leafletMap.removeControl(this._leafletLegendControl);
      }
      var $wrapper = jquery__WEBPACK_IMPORTED_MODULE_2___default()('<div>').addClass('visMapLegend__wrapper');
      this._leafletLegendControl = makeLegendControl($wrapper, this, this._legendPosition);
      this._leafletMap.addControl(this._leafletLegendControl);
    }
  }, {
    key: "resize",
    value: function resize() {
      this._leafletMap.invalidateSize();
      this._updateExtent();
    }
  }, {
    key: "setMinZoom",
    value: function setMinZoom(zoom) {
      this._leafletMap.setMinZoom(zoom);
    }
  }, {
    key: "setMaxZoom",
    value: function setMaxZoom(zoom) {
      this._leafletMap.setMaxZoom(zoom);
    }
  }, {
    key: "getLeafletBaseLayer",
    value: function getLeafletBaseLayer() {
      return this._leafletBaseLayer;
    }
  }, {
    key: "setBaseLayer",
    value: function setBaseLayer(settings) {
      var _this8 = this;
      if (Object(lodash__WEBPACK_IMPORTED_MODULE_3__["isEqual"])(settings, this._baseLayerSettings)) {
        return;
      }
      if (settings === null) {
        if (this._leafletBaseLayer && this._leafletMap) {
          this._removeAttributions(this._baseLayerSettings.options.attribution);
          this._leafletMap.removeLayer(this._leafletBaseLayer);
          this._leafletBaseLayer = null;
          this._baseLayerSettings = null;
        }
        return;
      }
      this._baseLayerSettings = settings;
      if (this._leafletBaseLayer) {
        this._leafletMap.removeLayer(this._leafletBaseLayer);
        this._leafletBaseLayer = null;
      }
      var baseLayer;
      if (settings.baseLayerType === 'wms') {
        //This is user-input that is rendered with the Leaflet attribution control. Needs to be sanitized.
        this._baseLayerSettings.options.attribution = Object(lodash__WEBPACK_IMPORTED_MODULE_3__["escape"])(settings.options.attribution);
        baseLayer = this._getWMSBaseLayer(settings.options);
      } else if (settings.baseLayerType === 'tms') {
        baseLayer = this._getTMSBaseLayer(settings.options);
      }
      if (baseLayer) {
        baseLayer.on('tileload', function () {
          return _this8._updateDesaturation();
        });
        baseLayer.on('load', function () {
          _this8.emit('baseLayer:loaded');
        });
        baseLayer.on('loading', function () {
          _this8.emit('baseLayer:loading');
        });
        baseLayer.on('tileerror', function () {
          if (settings.options.showRegionDeniedWarning) {
            Object(_map_messages__WEBPACK_IMPORTED_MODULE_1__["createRegionDeniedWarning"])();
          }
        });
        this._leafletBaseLayer = baseLayer;
        if (settings.options.showZoomMessage) {
          baseLayer.on('add', function () {
            _this8._addMaxZoomMessage(baseLayer);
          });
        }
        this._leafletBaseLayer.addTo(this._leafletMap);
        this._leafletBaseLayer.bringToBack();
        if (settings.options.minZoom > this._leafletMap.getZoom()) {
          this._leafletMap.setZoom(settings.options.minZoom);
        }
        this._addAttributions(settings.options.attribution);
        this.resize();
      }
    }
  }, {
    key: "isInside",
    value: function isInside(bucketRectBounds) {
      var mapBounds = this._leafletMap.getBounds();
      return mapBounds.intersects(bucketRectBounds);
    }
  }, {
    key: "fitToData",
    value: function () {
      var _fitToData = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
        var boundsArray, bounds;
        return _regeneratorRuntime().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              if (this._leafletMap) {
                _context3.next = 2;
                break;
              }
              return _context3.abrupt("return");
            case 2:
              _context3.next = 4;
              return Promise.all(this._layers.map( /*#__PURE__*/function () {
                var _ref = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(layer) {
                  return _regeneratorRuntime().wrap(function _callee$(_context) {
                    while (1) switch (_context.prev = _context.next) {
                      case 0:
                        _context.next = 2;
                        return layer.getBounds();
                      case 2:
                        return _context.abrupt("return", _context.sent);
                      case 3:
                      case "end":
                        return _context.stop();
                    }
                  }, _callee);
                }));
                return function (_x) {
                  return _ref.apply(this, arguments);
                };
              }()));
            case 4:
              boundsArray = _context3.sent;
              bounds = null;
              boundsArray.forEach( /*#__PURE__*/function () {
                var _ref2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(b) {
                  return _regeneratorRuntime().wrap(function _callee2$(_context2) {
                    while (1) switch (_context2.prev = _context2.next) {
                      case 0:
                        if (bounds) {
                          bounds.extend(b);
                        } else {
                          bounds = b;
                        }
                      case 1:
                      case "end":
                        return _context2.stop();
                    }
                  }, _callee2);
                }));
                return function (_x2) {
                  return _ref2.apply(this, arguments);
                };
              }());
              if (bounds && bounds.isValid()) {
                this._leafletMap.fitBounds(bounds);
              }
            case 8:
            case "end":
              return _context3.stop();
          }
        }, _callee3, this);
      }));
      function fitToData() {
        return _fitToData.apply(this, arguments);
      }
      return fitToData;
    }()
  }, {
    key: "_getTMSBaseLayer",
    value: function _getTMSBaseLayer(options) {
      // eslint-disable-next-line no-undef
      return _leaflet__WEBPACK_IMPORTED_MODULE_8__["L"].tileLayer(options.url, {
        minZoom: options.minZoom,
        maxZoom: options.maxZoom,
        subdomains: options.subdomains || []
      });
    }
  }, {
    key: "_getWMSBaseLayer",
    value: function _getWMSBaseLayer(options) {
      var wmsOptions = {
        format: options.format || '',
        layers: options.layers || '',
        minZoom: options.minZoom,
        maxZoom: options.maxZoom,
        styles: options.styles || '',
        transparent: options.transparent,
        version: options.version || '1.3.0'
      };
      return typeof options.url === 'string' && options.url.length ?
      // eslint-disable-next-line no-undef
      _leaflet__WEBPACK_IMPORTED_MODULE_8__["L"].tileLayer.wms(options.url, wmsOptions) : null;
    }
  }, {
    key: "_updateExtent",
    value: function _updateExtent() {
      this._layers.forEach(function (layer) {
        return layer.updateExtent();
      });
    }
  }, {
    key: "_updateDesaturation",
    value: function _updateDesaturation() {
      Object(_map_messages__WEBPACK_IMPORTED_MODULE_1__["removeRegionDeniedWarning"])();
      var tiles = jquery__WEBPACK_IMPORTED_MODULE_2___default()('img.leaflet-tile-loaded');
      // Don't apply client-side styling to EMS basemaps
      if (Object(lodash__WEBPACK_IMPORTED_MODULE_3__["get"])(this._baseLayerSettings, 'options.origin') === _common_constants_origin__WEBPACK_IMPORTED_MODULE_6__["ORIGIN"].EMS) {
        tiles.addClass('filters-off');
      } else {
        if (this._baseLayerIsDesaturated) {
          tiles.removeClass('filters-off');
        } else if (!this._baseLayerIsDesaturated) {
          tiles.addClass('filters-off');
        }
      }
    }
  }, {
    key: "persistUiStateForVisualization",
    value: function persistUiStateForVisualization(visualization) {
      var _this9 = this;
      function persistMapStateInUiState() {
        var uiState = visualization.getUiState();
        var centerFromUIState = uiState.get('mapCenter');
        var zoomFromUiState = parseInt(uiState.get('mapZoom'));
        if (isNaN(zoomFromUiState) || this.getZoomLevel() !== zoomFromUiState) {
          visualization.uiStateVal('mapZoom', this.getZoomLevel());
        }
        var centerFromMap = this.getCenter();
        if (!centerFromUIState || centerFromMap.lon !== centerFromUIState[1] || centerFromMap.lat !== centerFromUIState[0]) {
          visualization.uiStateVal('mapCenter', [centerFromMap.lat, centerFromMap.lon]);
        }
      }
      this._leafletMap.on('resize', function () {
        visualization.sessionState.mapBounds = _this9.getBounds();
      });
      this._leafletMap.on('load', function () {
        visualization.sessionState.mapBounds = _this9.getBounds();
      });
      this.on('dragend', persistMapStateInUiState);
      this.on('zoomend', persistMapStateInUiState);
    }
  }, {
    key: "useUiStateFromVisualization",
    value: function useUiStateFromVisualization(visualization) {
      var uiState = visualization.getUiState();
      var zoomFromUiState = parseInt(uiState.get('mapZoom'));
      var centerFromUIState = uiState.get('mapCenter');
      if (!isNaN(zoomFromUiState)) {
        this.setZoomLevel(zoomFromUiState);
      }
      if (centerFromUIState) {
        this.setCenter(centerFromUIState[0], centerFromUIState[1]);
      }
    }
  }]);
  return OpenSearchDashboardsMap;
}(events__WEBPACK_IMPORTED_MODULE_0__["EventEmitter"]);
function getAttributionArray(attribution) {
  var attributionString = attribution || '';
  var attributions = attributionString.split(/\s*\|\s*/);
  if (attributions.length === 1) {
    //temp work-around due to inconsistency in manifests of how attributions are delimited
    attributions = attributions[0].split(',');
  }
  return attributions;
}

/***/ }),

/***/ "./public/map/service_settings.js":
/*!****************************************!*\
  !*** ./public/map/service_settings.js ***!
  \****************************************/
/*! exports provided: DEFAULT_SERVICE, ServiceSettings */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DEFAULT_SERVICE", function() { return DEFAULT_SERVICE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ServiceSettings", function() { return ServiceSettings; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var markdown_it__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! markdown-it */ "../../../node_modules/markdown-it/index.js");
/* harmony import */ var markdown_it__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(markdown_it__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _elastic_ems_client__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @elastic/ems-client */ "../../../node_modules/@elastic/ems-client/target/web/index.js");
/* harmony import */ var _common_opensearch_maps_client_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../common/opensearch_maps_client.js */ "./public/common/opensearch_maps_client.js");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../opensearch_dashboards_services */ "./public/opensearch_dashboards_services.js");
/* harmony import */ var _common_constants_origin__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../common/constants/origin */ "./public/common/constants/origin.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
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








var TMS_IN_YML_ID = 'TMS in config/opensearch_dashboards.yml';

// When unable to fetch OpenSearch maps service, return default values to
// make sure wms can be set up.
var DEFAULT_SERVICE = [{
  origin: 'elastic_maps_service',
  id: 'road_map',
  minZoom: 0,
  maxZoom: 22,
  attribution: '<a rel="noreferrer noopener" href="https://www.openstreetmap.org/copyright">Map data © OpenStreetMap contributors</a>'
}];
var ServiceSettings = /*#__PURE__*/function () {
  function ServiceSettings(mapConfig, tilemapsConfig) {
    _classCallCheck(this, ServiceSettings);
    _defineProperty(this, "_backfillSettings", function (fileLayer) {
      // Older version of OpenSearch Dashboards stored EMS state in the URL-params
      // Creates object literal with required parameters as key-value pairs
      var format = fileLayer.getDefaultFormatType();
      var meta = fileLayer.getDefaultFormatMeta();
      return {
        name: fileLayer.getDisplayName(),
        origin: fileLayer.getOrigin(),
        id: fileLayer.getId(),
        created_at: fileLayer.getCreatedAt(),
        attribution: getAttributionString(fileLayer),
        fields: fileLayer.getFieldsInLanguage(),
        format: format,
        //legacy: format and meta are split up
        meta: meta //legacy, format and meta are split up
      };
    });
    this._mapConfig = mapConfig;
    this._tilemapsConfig = tilemapsConfig;
    this._hasTmsConfigured = typeof tilemapsConfig.url === 'string' && tilemapsConfig.url !== '';
    this._showZoomMessage = true;
    this._showRegionDeniedWarning = this._mapConfig.showRegionDeniedWarning;
    this._emsClient = null;
    this._opensearchMapsClient = new _common_opensearch_maps_client_js__WEBPACK_IMPORTED_MODULE_3__["OpenSearchMapsClient"]({
      language: _osd_i18n__WEBPACK_IMPORTED_MODULE_4__["i18n"].getLocale(),
      appVersion: Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_5__["getOpenSearchDashboardsVersion"])(),
      appName: 'opensearch-dashboards',
      fileApiUrl: this._mapConfig.emsFileApiUrl,
      tileApiUrl: this._mapConfig.emsTileApiUrl,
      landingPageUrl: '',
      manifestServiceUrl: this._mapConfig.opensearchManifestServiceUrl,
      // Wrap to avoid errors passing window fetch
      fetchFunction: function fetchFunction() {
        return fetch.apply(void 0, arguments);
      }
    });
    this.getTMSOptions();
  }
  _createClass(ServiceSettings, [{
    key: "getTMSOptions",
    value: function getTMSOptions() {
      var markdownIt = new markdown_it__WEBPACK_IMPORTED_MODULE_1___default.a({
        html: false,
        linkify: true
      });

      // TMS Options
      this.tmsOptionsFromConfig = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.assign({}, this._tilemapsConfig.options, {
        attribution: lodash__WEBPACK_IMPORTED_MODULE_0___default.a.escape(markdownIt.render(this._tilemapsConfig.options.attribution || '')),
        url: this._tilemapsConfig.url
      });
    }
  }, {
    key: "shouldShowRegionDeniedWarning",
    value: function shouldShowRegionDeniedWarning() {
      return this._showRegionDeniedWarning;
    }
  }, {
    key: "shouldShowZoomMessage",
    value: function shouldShowZoomMessage(_ref) {
      var origin = _ref.origin;
      return origin === _common_constants_origin__WEBPACK_IMPORTED_MODULE_6__["ORIGIN"].EMS && this._showZoomMessage;
    }
  }, {
    key: "enableZoomMessage",
    value: function enableZoomMessage() {
      this._showZoomMessage = true;
    }
  }, {
    key: "disableZoomMessage",
    value: function disableZoomMessage() {
      this._showZoomMessage = false;
    }
  }, {
    key: "__debugStubManifestCalls",
    value: function __debugStubManifestCalls(manifestRetrieval) {
      var _this = this;
      this._emsClient = this._opensearchMapsClient;
      var oldGetManifest = this._emsClient.getManifest;
      this._emsClient.getManifest = manifestRetrieval;
      return {
        removeStub: function removeStub() {
          delete _this._emsClient.getManifest;
          //not strictly necessary since this is prototype method
          if (_this._emsClient.getManifest !== oldGetManifest) {
            _this._emsClient.getManifest = oldGetManifest;
          }
        }
      };
    }
  }, {
    key: "_setMapServices",
    value: // anyone using this._emsClient should call this method before, to set the right client
    function () {
      var _setMapServices2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
        var useOpenSearchMaps;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              if (!this._emsClient) {
                _context.next = 2;
                break;
              }
              return _context.abrupt("return");
            case 2:
              _context.next = 4;
              return this._opensearchMapsClient.isEnabled();
            case 4:
              useOpenSearchMaps = _context.sent;
              if (useOpenSearchMaps) {
                // using OpenSearch Maps.
                this._emsClient = this._opensearchMapsClient;
              } else {
                // not using OpenSearch Maps, fallback to default maps.
                this._emsClient = new _elastic_ems_client__WEBPACK_IMPORTED_MODULE_2__["EMSClient"]({
                  language: _osd_i18n__WEBPACK_IMPORTED_MODULE_4__["i18n"].getLocale(),
                  appVersion: Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_5__["getOpenSearchDashboardsVersion"])(),
                  appName: 'opensearch-dashboards',
                  fileApiUrl: this._mapConfig.emsFileApiUrl,
                  tileApiUrl: this._mapConfig.emsTileApiUrl,
                  landingPageUrl: this._mapConfig.emsLandingPageUrl,
                  fetchFunction: function fetchFunction() {
                    return fetch.apply(void 0, arguments);
                  }
                });
              }
            case 6:
            case "end":
              return _context.stop();
          }
        }, _callee, this);
      }));
      function _setMapServices() {
        return _setMapServices2.apply(this, arguments);
      }
      return _setMapServices;
    }()
  }, {
    key: "getFileLayers",
    value: function () {
      var _getFileLayers = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
        var fileLayers;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              if (this._mapConfig.includeOpenSearchMapsService) {
                _context2.next = 2;
                break;
              }
              return _context2.abrupt("return", []);
            case 2:
              _context2.next = 4;
              return this._setMapServices();
            case 4:
              _context2.prev = 4;
              _context2.next = 7;
              return this._emsClient.getFileLayers();
            case 7:
              fileLayers = _context2.sent;
              return _context2.abrupt("return", fileLayers.map(this._backfillSettings));
            case 11:
              _context2.prev = 11;
              _context2.t0 = _context2["catch"](4);
              return _context2.abrupt("return", []);
            case 14:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this, [[4, 11]]);
      }));
      function getFileLayers() {
        return _getFileLayers.apply(this, arguments);
      }
      return getFileLayers;
    }()
    /**
     * Returns all the services published by EMS (if configures)
     * It also includes the service configured in tilemap (override)
     */
  }, {
    key: "getTMSServices",
    value: function () {
      var _getTMSServices = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee4() {
        var _this2 = this;
        var allServices, tmsService, servicesFromManifest, strippedServiceFromManifest;
        return _regeneratorRuntime().wrap(function _callee4$(_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              allServices = [];
              if (this._hasTmsConfigured) {
                //use tilemap.* settings from yml
                tmsService = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.cloneDeep(this.tmsOptionsFromConfig);
                tmsService.id = TMS_IN_YML_ID;
                tmsService.origin = _common_constants_origin__WEBPACK_IMPORTED_MODULE_6__["ORIGIN"].OPENSEARCH_DASHBOARDS_YML;
                allServices.push(tmsService);
              }
              _context4.next = 4;
              return this._setMapServices();
            case 4:
              if (!this._mapConfig.includeOpenSearchMapsService) {
                _context4.next = 19;
                break;
              }
              servicesFromManifest = [];
              _context4.prev = 6;
              _context4.next = 9;
              return this._emsClient.getTMSServices();
            case 9:
              servicesFromManifest = _context4.sent;
              _context4.next = 15;
              break;
            case 12:
              _context4.prev = 12;
              _context4.t0 = _context4["catch"](6);
              return _context4.abrupt("return", DEFAULT_SERVICE);
            case 15:
              _context4.next = 17;
              return Promise.all(servicesFromManifest.filter(function (tmsService) {
                return tmsService.getId() === _this2._mapConfig.emsTileLayerId.bright;
              }).map( /*#__PURE__*/function () {
                var _ref2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3(tmsService) {
                  return _regeneratorRuntime().wrap(function _callee3$(_context3) {
                    while (1) switch (_context3.prev = _context3.next) {
                      case 0:
                        _context3.t0 = tmsService.getOrigin();
                        _context3.t1 = tmsService.getId();
                        _context3.next = 4;
                        return tmsService.getMinZoom();
                      case 4:
                        _context3.t2 = _context3.sent;
                        _context3.next = 7;
                        return tmsService.getMaxZoom();
                      case 7:
                        _context3.t3 = _context3.sent;
                        _context3.t4 = getAttributionString(tmsService);
                        return _context3.abrupt("return", {
                          origin: _context3.t0,
                          id: _context3.t1,
                          minZoom: _context3.t2,
                          maxZoom: _context3.t3,
                          attribution: _context3.t4
                        });
                      case 10:
                      case "end":
                        return _context3.stop();
                    }
                  }, _callee3);
                }));
                return function (_x) {
                  return _ref2.apply(this, arguments);
                };
              }()));
            case 17:
              strippedServiceFromManifest = _context4.sent;
              allServices = allServices.concat(strippedServiceFromManifest);
            case 19:
              return _context4.abrupt("return", allServices);
            case 20:
            case "end":
              return _context4.stop();
          }
        }, _callee4, this, [[6, 12]]);
      }));
      function getTMSServices() {
        return _getTMSServices.apply(this, arguments);
      }
      return getTMSServices;
    }()
    /**
     * Set optional query-parameters for all requests
     *
     * @param additionalQueryParams
     */
  }, {
    key: "setQueryParams",
    value: function setQueryParams(additionalQueryParams) {
      // Functions more as a "set" than an "add" in ems-client
      this._emsClient.addQueryParams(additionalQueryParams);
    }
  }, {
    key: "getFileLayerFromConfig",
    value: function () {
      var _getFileLayerFromConfig = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee5(fileLayerConfig) {
        var fileLayers;
        return _regeneratorRuntime().wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              fileLayers = [];
              _context5.prev = 1;
              _context5.next = 4;
              return this._emsClient.getFileLayers();
            case 4:
              fileLayers = _context5.sent;
              return _context5.abrupt("return", fileLayers.find(function (fileLayer) {
                var hasIdByName = fileLayer.hasId(fileLayerConfig.name); //legacy
                var hasIdById = fileLayer.hasId(fileLayerConfig.id);
                return hasIdByName || hasIdById;
              }));
            case 8:
              _context5.prev = 8;
              _context5.t0 = _context5["catch"](1);
              return _context5.abrupt("return", null);
            case 11:
            case "end":
              return _context5.stop();
          }
        }, _callee5, this, [[1, 8]]);
      }));
      function getFileLayerFromConfig(_x2) {
        return _getFileLayerFromConfig.apply(this, arguments);
      }
      return getFileLayerFromConfig;
    }()
  }, {
    key: "getEMSHotLink",
    value: function () {
      var _getEMSHotLink = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee6(fileLayerConfig) {
        var layer;
        return _regeneratorRuntime().wrap(function _callee6$(_context6) {
          while (1) switch (_context6.prev = _context6.next) {
            case 0:
              _context6.next = 2;
              return this._setMapServices();
            case 2:
              _context6.next = 4;
              return this.getFileLayerFromConfig(fileLayerConfig);
            case 4:
              layer = _context6.sent;
              return _context6.abrupt("return", layer ? layer.getEMSHotLink() : null);
            case 6:
            case "end":
              return _context6.stop();
          }
        }, _callee6, this);
      }));
      function getEMSHotLink(_x3) {
        return _getEMSHotLink.apply(this, arguments);
      }
      return getEMSHotLink;
    }()
  }, {
    key: "loadFileLayerConfig",
    value: function () {
      var _loadFileLayerConfig = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee7(fileLayerConfig) {
        var fileLayer;
        return _regeneratorRuntime().wrap(function _callee7$(_context7) {
          while (1) switch (_context7.prev = _context7.next) {
            case 0:
              _context7.next = 2;
              return this.getFileLayerFromConfig(fileLayerConfig);
            case 2:
              fileLayer = _context7.sent;
              return _context7.abrupt("return", fileLayer ? this._backfillSettings(fileLayer) : null);
            case 4:
            case "end":
              return _context7.stop();
          }
        }, _callee7, this);
      }));
      function loadFileLayerConfig(_x4) {
        return _loadFileLayerConfig.apply(this, arguments);
      }
      return loadFileLayerConfig;
    }()
  }, {
    key: "_getAttributesForEMSTMSLayer",
    value: function () {
      var _getAttributesForEMSTMSLayer2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee8(isDesaturated, isDarkMode) {
        var tmsServices, emsTileLayerId, serviceId, tmsService;
        return _regeneratorRuntime().wrap(function _callee8$(_context8) {
          while (1) switch (_context8.prev = _context8.next) {
            case 0:
              _context8.next = 2;
              return this._setMapServices();
            case 2:
              tmsServices = [];
              _context8.prev = 3;
              _context8.next = 6;
              return this._emsClient.getTMSServices();
            case 6:
              tmsServices = _context8.sent;
              _context8.next = 12;
              break;
            case 9:
              _context8.prev = 9;
              _context8.t0 = _context8["catch"](3);
              return _context8.abrupt("return", DEFAULT_SERVICE);
            case 12:
              emsTileLayerId = this._mapConfig.emsTileLayerId;
              if (isDarkMode) {
                serviceId = emsTileLayerId.dark;
              } else {
                if (isDesaturated) {
                  serviceId = emsTileLayerId.desaturated;
                } else {
                  serviceId = emsTileLayerId.bright;
                }
              }
              tmsService = tmsServices.find(function (service) {
                return service.getId() === serviceId;
              });
              _context8.next = 17;
              return tmsService.getUrlTemplate();
            case 17:
              _context8.t1 = _context8.sent;
              _context8.next = 20;
              return tmsService.getMinZoom();
            case 20:
              _context8.t2 = _context8.sent;
              _context8.next = 23;
              return tmsService.getMaxZoom();
            case 23:
              _context8.t3 = _context8.sent;
              _context8.t4 = getAttributionString(tmsService);
              _context8.t5 = _common_constants_origin__WEBPACK_IMPORTED_MODULE_6__["ORIGIN"].EMS;
              return _context8.abrupt("return", {
                url: _context8.t1,
                minZoom: _context8.t2,
                maxZoom: _context8.t3,
                attribution: _context8.t4,
                origin: _context8.t5
              });
            case 27:
            case "end":
              return _context8.stop();
          }
        }, _callee8, this, [[3, 9]]);
      }));
      function _getAttributesForEMSTMSLayer(_x5, _x6) {
        return _getAttributesForEMSTMSLayer2.apply(this, arguments);
      }
      return _getAttributesForEMSTMSLayer;
    }()
  }, {
    key: "getAttributesForTMSLayer",
    value: function () {
      var _getAttributesForTMSLayer = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee9(tmsServiceConfig, isDesaturated, isDarkMode) {
        var attrs, _attrs;
        return _regeneratorRuntime().wrap(function _callee9$(_context9) {
          while (1) switch (_context9.prev = _context9.next) {
            case 0:
              if (!(tmsServiceConfig.origin === _common_constants_origin__WEBPACK_IMPORTED_MODULE_6__["ORIGIN"].EMS)) {
                _context9.next = 4;
                break;
              }
              return _context9.abrupt("return", this._getAttributesForEMSTMSLayer(isDesaturated, isDarkMode));
            case 4:
              if (!(tmsServiceConfig.origin === _common_constants_origin__WEBPACK_IMPORTED_MODULE_6__["ORIGIN"].OPENSEARCH_DASHBOARDS_YML)) {
                _context9.next = 9;
                break;
              }
              attrs = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.pick(this._tilemapsConfig, ['url', 'minzoom', 'maxzoom', 'attribution']);
              return _context9.abrupt("return", _objectSpread(_objectSpread({}, attrs), {
                origin: _common_constants_origin__WEBPACK_IMPORTED_MODULE_6__["ORIGIN"].OPENSEARCH_DASHBOARDS_YML
              }));
            case 9:
              if (!(tmsServiceConfig.id === TMS_IN_YML_ID)) {
                _context9.next = 14;
                break;
              }
              _attrs = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.pick(this._tilemapsConfig, ['url', 'minzoom', 'maxzoom', 'attribution']);
              return _context9.abrupt("return", _objectSpread(_objectSpread({}, _attrs), {
                origin: _common_constants_origin__WEBPACK_IMPORTED_MODULE_6__["ORIGIN"].OPENSEARCH_DASHBOARDS_YML
              }));
            case 14:
              return _context9.abrupt("return", this._getAttributesForEMSTMSLayer(isDesaturated, isDarkMode));
            case 15:
            case "end":
              return _context9.stop();
          }
        }, _callee9, this);
      }));
      function getAttributesForTMSLayer(_x7, _x8, _x9) {
        return _getAttributesForTMSLayer.apply(this, arguments);
      }
      return getAttributesForTMSLayer;
    }()
  }, {
    key: "_getFileUrlFromEMS",
    value: function () {
      var _getFileUrlFromEMS2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee10(fileLayerConfig) {
        var fileLayers, layer;
        return _regeneratorRuntime().wrap(function _callee10$(_context10) {
          while (1) switch (_context10.prev = _context10.next) {
            case 0:
              _context10.next = 2;
              return this._setMapServices();
            case 2:
              _context10.next = 4;
              return this._emsClient.getFileLayers();
            case 4:
              fileLayers = _context10.sent;
              layer = fileLayers.find(function (fileLayer) {
                var hasIdByName = fileLayer.hasId(fileLayerConfig.name); //legacy
                var hasIdById = fileLayer.hasId(fileLayerConfig.id);
                return hasIdByName || hasIdById;
              });
              if (!layer) {
                _context10.next = 10;
                break;
              }
              return _context10.abrupt("return", layer.getDefaultFormatUrl());
            case 10:
              throw new Error("File  ".concat(fileLayerConfig.name, " not recognized"));
            case 11:
            case "end":
              return _context10.stop();
          }
        }, _callee10, this);
      }));
      function _getFileUrlFromEMS(_x10) {
        return _getFileUrlFromEMS2.apply(this, arguments);
      }
      return _getFileUrlFromEMS;
    }()
  }, {
    key: "getUrlForRegionLayer",
    value: function () {
      var _getUrlForRegionLayer = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee11(fileLayerConfig) {
        var url;
        return _regeneratorRuntime().wrap(function _callee11$(_context11) {
          while (1) switch (_context11.prev = _context11.next) {
            case 0:
              if (fileLayerConfig.origin === _common_constants_origin__WEBPACK_IMPORTED_MODULE_6__["ORIGIN"].EMS) {
                url = this._getFileUrlFromEMS(fileLayerConfig);
              } else if (fileLayerConfig.layerId && fileLayerConfig.layerId.startsWith("".concat(_common_constants_origin__WEBPACK_IMPORTED_MODULE_6__["ORIGIN"].EMS, "."))) {
                //fallback for older saved objects
                url = this._getFileUrlFromEMS(fileLayerConfig);
              } else if (fileLayerConfig.layerId && fileLayerConfig.layerId.startsWith("".concat(_common_constants_origin__WEBPACK_IMPORTED_MODULE_6__["ORIGIN"].OPENSEARCH_DASHBOARDS_YML, "."))) {
                //fallback for older saved objects
                url = fileLayerConfig.url;
              } else {
                //generic fallback
                url = fileLayerConfig.url;
              }
              return _context11.abrupt("return", url);
            case 2:
            case "end":
              return _context11.stop();
          }
        }, _callee11, this);
      }));
      function getUrlForRegionLayer(_x11) {
        return _getUrlForRegionLayer.apply(this, arguments);
      }
      return getUrlForRegionLayer;
    }()
  }, {
    key: "getJsonForRegionLayer",
    value: function () {
      var _getJsonForRegionLayer = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee12(fileLayerConfig) {
        var url, response;
        return _regeneratorRuntime().wrap(function _callee12$(_context12) {
          while (1) switch (_context12.prev = _context12.next) {
            case 0:
              _context12.next = 2;
              return this.getUrlForRegionLayer(fileLayerConfig);
            case 2:
              url = _context12.sent;
              _context12.next = 5;
              return fetch(url);
            case 5:
              response = _context12.sent;
              _context12.next = 8;
              return response.json();
            case 8:
              return _context12.abrupt("return", _context12.sent);
            case 9:
            case "end":
              return _context12.stop();
          }
        }, _callee12, this);
      }));
      function getJsonForRegionLayer(_x12) {
        return _getJsonForRegionLayer.apply(this, arguments);
      }
      return getJsonForRegionLayer;
    }()
  }]);
  return ServiceSettings;
}();
function getAttributionString(emsService) {
  var attributions = emsService.getAttributions();
  var attributionSnippets = attributions.map(function (attribution) {
    var anchorTag = document.createElement('a');
    anchorTag.setAttribute('rel', 'noreferrer noopener');
    if (attribution.url.startsWith('http://') || attribution.url.startsWith('https://')) {
      anchorTag.setAttribute('href', attribution.url);
    }
    anchorTag.textContent = attribution.label;
    return anchorTag.outerHTML;
  });
  return attributionSnippets.join(' | '); //!!!this is the current convention used in OpenSearch Dashboards
}

/***/ }),

/***/ "./public/map/zoom_to_precision.ts":
/*!*****************************************!*\
  !*** ./public/map/zoom_to_precision.ts ***!
  \*****************************************/
/*! exports provided: zoomToPrecision */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "zoomToPrecision", function() { return zoomToPrecision; });
/* harmony import */ var _decode_geo_hash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./decode_geo_hash */ "./public/map/decode_geo_hash.ts");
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


var defaultMaxPrecision = 12;
var minGeoHashPixels = 16;
var calculateZoomToPrecisionMap = function calculateZoomToPrecisionMap(maxZoom) {
  /**
   * Map Leaflet zoom levels to geohash precision levels.
   * The size of a geohash column-width on the map should be at least `minGeohashPixels` pixels wide.
   */
  var zoomPrecisionMap = new Map();
  for (var zoom = 0; zoom <= maxZoom; zoom += 1) {
    if (typeof zoomPrecisionMap.get(zoom) === 'number') {
      continue;
    }
    var worldPixels = 256 * Math.pow(2, zoom);
    zoomPrecisionMap.set(zoom, 1);
    for (var precision = 2; precision <= defaultMaxPrecision; precision += 1) {
      var columns = Object(_decode_geo_hash__WEBPACK_IMPORTED_MODULE_0__["geohashColumns"])(precision);
      if (worldPixels / columns >= minGeoHashPixels) {
        zoomPrecisionMap.set(zoom, precision);
      } else {
        break;
      }
    }
  }
  return zoomPrecisionMap;
};
function zoomToPrecision(mapZoom, maxPrecision, maxZoom) {
  var zoomPrecisionMap = calculateZoomToPrecisionMap(typeof maxZoom === 'number' ? maxZoom : 21);
  var precision = zoomPrecisionMap.get(mapZoom);
  return precision ? Math.min(precision, maxPrecision) : maxPrecision;
}

/***/ })

}]);
//# sourceMappingURL=mapsLegacy.chunk.1.js.map