(window["data_bundle_jsonpfunction"] = window["data_bundle_jsonpfunction"] || []).push([[0],{

/***/ "./public/ui/query_string_input/fetch_index_patterns.ts":
/*!**************************************************************!*\
  !*** ./public/ui/query_string_input/fetch_index_patterns.ts ***!
  \**************************************************************/
/*! exports provided: fetchIndexPatterns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fetchIndexPatterns", function() { return fetchIndexPatterns; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../.. */ "./public/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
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



function fetchIndexPatterns(_x, _x2, _x3) {
  return _fetchIndexPatterns.apply(this, arguments);
}
function _fetchIndexPatterns() {
  _fetchIndexPatterns = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(savedObjectsClient, indexPatternStrings, uiSettings) {
    var searchString, indexPatternsFromSavedObjects, exactMatches, defaultIndex, allMatches;
    return _regeneratorRuntime().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          if (!(!indexPatternStrings || Object(lodash__WEBPACK_IMPORTED_MODULE_0__["isEmpty"])(indexPatternStrings))) {
            _context.next = 2;
            break;
          }
          return _context.abrupt("return", []);
        case 2:
          searchString = indexPatternStrings.map(function (string) {
            return "\"".concat(string, "\"");
          }).join(' | ');
          _context.next = 5;
          return savedObjectsClient.find({
            type: 'index-pattern',
            fields: ['title', 'fields'],
            search: searchString,
            searchFields: ['title']
          });
        case 5:
          indexPatternsFromSavedObjects = _context.sent;
          exactMatches = indexPatternsFromSavedObjects.savedObjects.filter(function (savedObject) {
            return indexPatternStrings.includes(savedObject.attributes.title);
          });
          defaultIndex = uiSettings.get('defaultIndex');
          if (!(exactMatches.length === indexPatternStrings.length)) {
            _context.next = 12;
            break;
          }
          _context.t0 = exactMatches;
          _context.next = 19;
          break;
        case 12:
          _context.t1 = [];
          _context.t2 = _toConsumableArray(exactMatches);
          _context.next = 16;
          return savedObjectsClient.get('index-pattern', defaultIndex);
        case 16:
          _context.t3 = _context.sent;
          _context.t4 = [_context.t3];
          _context.t0 = _context.t1.concat.call(_context.t1, _context.t2, _context.t4);
        case 19:
          allMatches = _context.t0;
          return _context.abrupt("return", allMatches.map(___WEBPACK_IMPORTED_MODULE_1__["indexPatterns"].getFromSavedObject));
        case 21:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return _fetchIndexPatterns.apply(this, arguments);
}

/***/ }),

/***/ "./public/ui/query_string_input/language_switcher.tsx":
/*!************************************************************!*\
  !*** ./public/ui/query_string_input/language_switcher.tsx ***!
  \************************************************************/
/*! exports provided: QueryLanguageSwitcher */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "QueryLanguageSwitcher", function() { return QueryLanguageSwitcher; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_3__);
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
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





function QueryLanguageSwitcher(props) {
  var _useOpenSearchDashboa;
  var osdDQLDocs = (_useOpenSearchDashboa = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_3__["useOpenSearchDashboards"])().services.docLinks) === null || _useOpenSearchDashboa === void 0 ? void 0 : _useOpenSearchDashboa.links.opensearchDashboards.dql.base;
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_2__["useState"])(false),
    _useState2 = _slicedToArray(_useState, 2),
    isPopoverOpen = _useState2[0],
    setIsPopoverOpen = _useState2[1];
  var luceneLabel = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
    id: "data.query.queryBar.luceneLanguageName",
    defaultMessage: "Lucene"
  });
  var dqlLabel = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
    id: "data.query.queryBar.dqlLanguageName",
    defaultMessage: "DQL"
  });
  var dqlFullName = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
    id: "data.query.queryBar.dqlFullLanguageName",
    defaultMessage: "OpenSearch Dashboards Query Language"
  });
  var button = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiButtonEmpty"], {
    size: "xs",
    onClick: function onClick() {
      return setIsPopoverOpen(!isPopoverOpen);
    },
    className: "euiFormControlLayout__append dqlQueryBar__languageSwitcherButton",
    "data-test-subj": 'switchQueryLanguageButton'
  }, props.language === 'lucene' ? luceneLabel : dqlLabel);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiPopover"], {
    id: "queryLanguageSwitcherPopover",
    anchorClassName: "euiFormControlLayout__append",
    ownFocus: true,
    anchorPosition: props.anchorPosition || 'downRight',
    button: button,
    isOpen: isPopoverOpen,
    closePopover: function closePopover() {
      return setIsPopoverOpen(false);
    },
    repositionOnScroll: true
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiPopoverTitle"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
    id: "data.query.queryBar.syntaxOptionsTitle",
    defaultMessage: "Syntax options"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", {
    style: {
      width: '350px'
    }
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiText"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
    id: "data.query.queryBar.syntaxOptionsDescription",
    defaultMessage: "The {docsLink} (DQL) offers a simplified query syntax and support for scripted fields. If you turn off DQL, OpenSearch Dashboards uses Lucene.",
    values: {
      docsLink: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiLink"], {
        href: osdDQLDocs,
        target: "_blank"
      }, dqlFullName)
    }
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiSpacer"], {
    size: "m"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiForm"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFormRow"], {
    label: dqlFullName
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiSwitch"], {
    id: "queryEnhancementOptIn",
    name: "popswitch",
    label: props.language === 'kuery' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
      id: "data.query.queryBar.dqlOnLabel",
      defaultMessage: "On"
    }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
      id: "data.query.queryBar.dqlOffLabel",
      defaultMessage: "Off"
    }),
    checked: props.language === 'kuery',
    onChange: function onChange() {
      var newLanguage = props.language === 'lucene' ? 'kuery' : 'lucene';
      props.onSelectLanguage(newLanguage);
    },
    "data-test-subj": "languageToggle"
  })))));
}

/***/ }),

/***/ "./public/ui/query_string_input/query_string_input.tsx":
/*!*************************************************************!*\
  !*** ./public/ui/query_string_input/query_string_input.tsx ***!
  \*************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return QueryStringInputUI; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _autocomplete__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../autocomplete */ "./public/autocomplete/index.ts");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _fetch_index_patterns__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./fetch_index_patterns */ "./public/ui/query_string_input/fetch_index_patterns.ts");
/* harmony import */ var _language_switcher__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./language_switcher */ "./public/ui/query_string_input/language_switcher.tsx");
/* harmony import */ var _query__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../query */ "./public/query/index.tsx");
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! .. */ "./public/ui/index.ts");
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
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













var KEY_CODES = {
  LEFT: 37,
  UP: 38,
  RIGHT: 39,
  DOWN: 40,
  ENTER: 13,
  ESC: 27,
  TAB: 9,
  HOME: 36,
  END: 35
};

// Needed for React.lazy
// eslint-disable-next-line import/no-default-export
var QueryStringInputUI = /*#__PURE__*/function (_Component) {
  _inherits(QueryStringInputUI, _Component);
  var _super = _createSuper(QueryStringInputUI);
  function QueryStringInputUI() {
    var _this;
    _classCallCheck(this, QueryStringInputUI);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call.apply(_super, [this].concat(args));
    _defineProperty(_assertThisInitialized(_this), "state", {
      isSuggestionsVisible: false,
      index: null,
      suggestions: [],
      suggestionLimit: 50,
      selectionStart: null,
      selectionEnd: null,
      indexPatterns: [],
      queryBarRect: undefined
    });
    _defineProperty(_assertThisInitialized(_this), "inputRef", null);
    _defineProperty(_assertThisInitialized(_this), "persistedLog", void 0);
    _defineProperty(_assertThisInitialized(_this), "abortController", void 0);
    _defineProperty(_assertThisInitialized(_this), "services", _this.props.opensearchDashboards.services);
    _defineProperty(_assertThisInitialized(_this), "componentIsUnmounting", false);
    _defineProperty(_assertThisInitialized(_this), "queryBarInputDivRefInstance", /*#__PURE__*/Object(react__WEBPACK_IMPORTED_MODULE_0__["createRef"])());
    _defineProperty(_assertThisInitialized(_this), "getQueryString", function () {
      return Object(_query__WEBPACK_IMPORTED_MODULE_10__["toUser"])(_this.props.query.query);
    });
    _defineProperty(_assertThisInitialized(_this), "fetchIndexPatterns", /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
      var stringPatterns, objectPatterns, objectPatternsFromStrings;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            stringPatterns = _this.props.indexPatterns.filter(function (indexPattern) {
              return typeof indexPattern === 'string';
            });
            objectPatterns = _this.props.indexPatterns.filter(function (indexPattern) {
              return typeof indexPattern !== 'string';
            });
            _context.next = 4;
            return Object(_fetch_index_patterns__WEBPACK_IMPORTED_MODULE_8__["fetchIndexPatterns"])(_this.services.savedObjects.client, stringPatterns, _this.services.uiSettings);
          case 4:
            objectPatternsFromStrings = _context.sent;
            _this.setState({
              indexPatterns: [].concat(_toConsumableArray(objectPatterns), _toConsumableArray(objectPatternsFromStrings))
            });
          case 6:
          case "end":
            return _context.stop();
        }
      }, _callee);
    })));
    _defineProperty(_assertThisInitialized(_this), "getSuggestions", /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
      var language, queryString, recentSearchSuggestions, hasQuerySuggestions, indexPatterns, _this$inputRef, selectionStart, selectionEnd, suggestions;
      return _regeneratorRuntime().wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            if (_this.inputRef) {
              _context2.next = 2;
              break;
            }
            return _context2.abrupt("return");
          case 2:
            language = _this.props.query.language;
            queryString = _this.getQueryString();
            recentSearchSuggestions = _this.getRecentSearchSuggestions(queryString);
            hasQuerySuggestions = _this.services.data.autocomplete.hasQuerySuggestions(language);
            if (!(!hasQuerySuggestions || !Array.isArray(_this.state.indexPatterns) || Object(lodash__WEBPACK_IMPORTED_MODULE_5__["compact"])(_this.state.indexPatterns).length === 0)) {
              _context2.next = 8;
              break;
            }
            return _context2.abrupt("return", recentSearchSuggestions);
          case 8:
            indexPatterns = _this.state.indexPatterns;
            _this$inputRef = _this.inputRef, selectionStart = _this$inputRef.selectionStart, selectionEnd = _this$inputRef.selectionEnd;
            if (!(selectionStart === null || selectionEnd === null)) {
              _context2.next = 12;
              break;
            }
            return _context2.abrupt("return");
          case 12:
            _context2.prev = 12;
            if (_this.abortController) _this.abortController.abort();
            _this.abortController = new AbortController();
            _context2.next = 17;
            return _this.services.data.autocomplete.getQuerySuggestions({
              language: language,
              indexPatterns: indexPatterns,
              query: queryString,
              selectionStart: selectionStart,
              selectionEnd: selectionEnd,
              signal: _this.abortController.signal
            });
          case 17:
            _context2.t0 = _context2.sent;
            if (_context2.t0) {
              _context2.next = 20;
              break;
            }
            _context2.t0 = [];
          case 20:
            suggestions = _context2.t0;
            return _context2.abrupt("return", [].concat(_toConsumableArray(suggestions), _toConsumableArray(recentSearchSuggestions)));
          case 24:
            _context2.prev = 24;
            _context2.t1 = _context2["catch"](12);
            if (!(_context2.t1.message === 'The user aborted a request.')) {
              _context2.next = 28;
              break;
            }
            return _context2.abrupt("return");
          case 28:
            throw _context2.t1;
          case 29:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[12, 24]]);
    })));
    _defineProperty(_assertThisInitialized(_this), "getRecentSearchSuggestions", function (query) {
      if (!_this.persistedLog) {
        return [];
      }
      var recentSearches = _this.persistedLog.get();
      var matchingRecentSearches = recentSearches.filter(function (recentQuery) {
        var recentQueryString = _typeof(recentQuery) === 'object' ? Object(_query__WEBPACK_IMPORTED_MODULE_10__["toUser"])(recentQuery) : recentQuery;
        return recentQueryString.includes(query);
      });
      return matchingRecentSearches.map(function (recentSearch) {
        var text = Object(_query__WEBPACK_IMPORTED_MODULE_10__["toUser"])(recentSearch);
        var start = 0;
        var end = query.length;
        return {
          type: _autocomplete__WEBPACK_IMPORTED_MODULE_6__["QuerySuggestionTypes"].RecentSearch,
          text: text,
          start: start,
          end: end
        };
      });
    });
    _defineProperty(_assertThisInitialized(_this), "updateSuggestions", Object(lodash__WEBPACK_IMPORTED_MODULE_5__["debounce"])( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
      var suggestions;
      return _regeneratorRuntime().wrap(function _callee3$(_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            _context3.next = 2;
            return _this.getSuggestions();
          case 2:
            _context3.t0 = _context3.sent;
            if (_context3.t0) {
              _context3.next = 5;
              break;
            }
            _context3.t0 = [];
          case 5:
            suggestions = _context3.t0;
            if (!_this.componentIsUnmounting) {
              _this.setState({
                suggestions: suggestions
              });
            }
          case 7:
          case "end":
            return _context3.stop();
        }
      }, _callee3);
    })), 100));
    _defineProperty(_assertThisInitialized(_this), "onSubmit", function (query) {
      if (_this.props.onSubmit) {
        if (_this.persistedLog) {
          _this.persistedLog.add(query.query);
        }
        _this.props.onSubmit({
          query: Object(_query__WEBPACK_IMPORTED_MODULE_10__["fromUser"])(query.query),
          language: query.language
        });
      }
    });
    _defineProperty(_assertThisInitialized(_this), "onChange", function (query) {
      _this.updateSuggestions();
      if (_this.props.onChange) {
        _this.props.onChange({
          query: Object(_query__WEBPACK_IMPORTED_MODULE_10__["fromUser"])(query.query),
          language: query.language
        });
      }
    });
    _defineProperty(_assertThisInitialized(_this), "onQueryStringChange", function (value) {
      _this.setState({
        isSuggestionsVisible: true,
        index: null,
        suggestionLimit: 50
      });
      _this.onChange({
        query: value,
        language: _this.props.query.language
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onInputChange", function (event) {
      _this.onQueryStringChange(event.target.value);
      if (event.target.value === '') {
        _this.handleRemoveHeight();
      } else {
        _this.handleAutoHeight();
      }
    });
    _defineProperty(_assertThisInitialized(_this), "onClickInput", function (event) {
      if (event.target instanceof HTMLTextAreaElement) {
        _this.onQueryStringChange(event.target.value);
      }
    });
    _defineProperty(_assertThisInitialized(_this), "onKeyUp", function (event) {
      if ([KEY_CODES.LEFT, KEY_CODES.RIGHT, KEY_CODES.HOME, KEY_CODES.END].includes(event.keyCode)) {
        _this.setState({
          isSuggestionsVisible: true
        });
        if (event.target instanceof HTMLTextAreaElement) {
          _this.onQueryStringChange(event.target.value);
        }
      }
    });
    _defineProperty(_assertThisInitialized(_this), "onKeyDown", function (event) {
      if (event.target instanceof HTMLTextAreaElement) {
        var _this$state = _this.state,
          isSuggestionsVisible = _this$state.isSuggestionsVisible,
          index = _this$state.index;
        var preventDefault = event.preventDefault.bind(event);
        var target = event.target,
          key = event.key,
          metaKey = event.metaKey;
        var value = target.value,
          selectionStart = target.selectionStart,
          selectionEnd = target.selectionEnd;
        var updateQuery = function updateQuery(query, newSelectionStart, newSelectionEnd) {
          _this.onQueryStringChange(query);
          _this.setState({
            selectionStart: newSelectionStart,
            selectionEnd: newSelectionEnd
          });
        };
        switch (event.keyCode) {
          case KEY_CODES.DOWN:
            if (isSuggestionsVisible && index !== null) {
              event.preventDefault();
              _this.incrementIndex(index);
              // Note to engineers. `isSuggestionVisible` does not mean the suggestions are visible.
              // This should likely be fixed, it's more that suggestions can be shown.
            } else if (isSuggestionsVisible && index == null || _this.getQueryString() === '') {
              event.preventDefault();
              _this.setState({
                isSuggestionsVisible: true,
                index: 0
              });
            }
            break;
          case KEY_CODES.UP:
            if (isSuggestionsVisible && index !== null) {
              event.preventDefault();
              _this.decrementIndex(index);
            }
            break;
          case KEY_CODES.ENTER:
            if (!_this.props.bubbleSubmitEvent) {
              event.preventDefault();
            }
            if (isSuggestionsVisible && index !== null && _this.state.suggestions[index]) {
              event.preventDefault();
              _this.selectSuggestion(_this.state.suggestions[index]);
            } else {
              _this.onSubmit(_this.props.query);
              _this.setState({
                isSuggestionsVisible: false
              });
            }
            break;
          case KEY_CODES.ESC:
            event.preventDefault();
            _this.setState({
              isSuggestionsVisible: false,
              index: null
            });
            break;
          case KEY_CODES.TAB:
            _this.setState({
              isSuggestionsVisible: false,
              index: null
            });
            break;
          default:
            if (selectionStart !== null && selectionEnd !== null) {
              Object(_query__WEBPACK_IMPORTED_MODULE_10__["matchPairs"])({
                value: value,
                selectionStart: selectionStart,
                selectionEnd: selectionEnd,
                key: key,
                metaKey: metaKey,
                updateQuery: updateQuery,
                preventDefault: preventDefault
              });
            }
            break;
        }
      }
    });
    _defineProperty(_assertThisInitialized(_this), "selectSuggestion", function (suggestion) {
      if (!_this.inputRef) {
        return;
      }
      var type = suggestion.type,
        text = suggestion.text,
        start = suggestion.start,
        end = suggestion.end,
        cursorIndex = suggestion.cursorIndex;
      _this.handleNestedFieldSyntaxNotification(suggestion);
      var query = _this.getQueryString();
      var _this$inputRef2 = _this.inputRef,
        selectionStart = _this$inputRef2.selectionStart,
        selectionEnd = _this$inputRef2.selectionEnd;
      if (selectionStart === null || selectionEnd === null) {
        return;
      }
      var value = query.substr(0, selectionStart) + query.substr(selectionEnd);
      var newQueryString = value.substr(0, start) + text + value.substr(end);
      _this.onQueryStringChange(newQueryString);
      _this.setState({
        selectionStart: start + (cursorIndex ? cursorIndex : text.length),
        selectionEnd: start + (cursorIndex ? cursorIndex : text.length)
      });
      if (type === _autocomplete__WEBPACK_IMPORTED_MODULE_6__["QuerySuggestionTypes"].RecentSearch) {
        _this.setState({
          isSuggestionsVisible: false,
          index: null
        });
        _this.onSubmit({
          query: newQueryString,
          language: _this.props.query.language
        });
      }
    });
    _defineProperty(_assertThisInitialized(_this), "handleNestedFieldSyntaxNotification", function (suggestion) {
      if ('field' in suggestion && suggestion.field.subType && suggestion.field.subType.nested && !_this.services.storage.get('opensearchDashboards.DQLNestedQuerySyntaxInfoOptOut')) {
        var _this$services = _this.services,
          notifications = _this$services.notifications,
          docLinks = _this$services.docLinks;
        var onDQLNestedQuerySyntaxInfoOptOut = function onDQLNestedQuerySyntaxInfoOptOut(toast) {
          if (!_this.services.storage) return;
          _this.services.storage.set('opensearchDashboards.DQLNestedQuerySyntaxInfoOptOut', true);
          notifications.toasts.remove(toast);
        };
        if (notifications && docLinks) {
          var toast = notifications.toasts.add({
            title: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.query.queryBar.DQLNestedQuerySyntaxInfoTitle', {
              defaultMessage: 'DQL nested query syntax'
            }),
            text: Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__["toMountPoint"])( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_4__["FormattedMessage"], {
              id: "data.query.queryBar.DQLNestedQuerySyntaxInfoText",
              defaultMessage: "It looks like you're querying on a nested field. You can construct DQL syntax for nested queries in different ways, depending on the results you want. Learn more in our {link}.",
              values: {
                link: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiLink"], {
                  href: docLinks.links.opensearchDashboards.dql.base,
                  target: "_blank"
                }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_4__["FormattedMessage"], {
                  id: "data.query.queryBar.DQLNestedQuerySyntaxInfoDocLinkText",
                  defaultMessage: "docs"
                }))
              }
            })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiFlexGroup"], {
              justifyContent: "flexEnd",
              gutterSize: "s"
            }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiFlexItem"], {
              grow: false
            }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiButton"], {
              size: "s",
              onClick: function onClick() {
                return onDQLNestedQuerySyntaxInfoOptOut(toast);
              }
            }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_4__["FormattedMessage"], {
              id: "data.query.queryBar.DQLNestedQuerySyntaxInfoOptOutText",
              defaultMessage: "Don't show again"
            }))))))
          });
        }
      }
    });
    _defineProperty(_assertThisInitialized(_this), "increaseLimit", function () {
      _this.setState({
        suggestionLimit: _this.state.suggestionLimit + 50
      });
    });
    _defineProperty(_assertThisInitialized(_this), "incrementIndex", function (currentIndex) {
      var nextIndex = currentIndex + 1;
      if (currentIndex === null || nextIndex >= _this.state.suggestions.length) {
        nextIndex = 0;
      }
      _this.setState({
        index: nextIndex
      });
    });
    _defineProperty(_assertThisInitialized(_this), "decrementIndex", function (currentIndex) {
      var previousIndex = currentIndex - 1;
      if (previousIndex < 0) {
        _this.setState({
          index: _this.state.suggestions.length - 1
        });
      } else {
        _this.setState({
          index: previousIndex
        });
      }
    });
    _defineProperty(_assertThisInitialized(_this), "onSelectLanguage", function (language) {
      // Send telemetry info every time the user opts in or out of kuery
      // As a result it is important this function only ever gets called in the
      // UI component's change handler.
      _this.services.http.post('/api/opensearch-dashboards/dql_opt_in_stats', {
        body: JSON.stringify({
          opt_in: language === 'kuery'
        })
      });
      _this.services.storage.set('opensearchDashboards.userQueryLanguage', language);
      var newQuery = {
        query: '',
        language: language
      };
      _this.onChange(newQuery);
      _this.onSubmit(newQuery);
    });
    _defineProperty(_assertThisInitialized(_this), "onOutsideClick", function () {
      if (_this.state.isSuggestionsVisible) {
        _this.setState({
          isSuggestionsVisible: false,
          index: null
        });
      }
      _this.handleBlurHeight();
      if (_this.props.onChangeQueryInputFocus) {
        _this.props.onChangeQueryInputFocus(false);
      }
    });
    _defineProperty(_assertThisInitialized(_this), "onInputBlur", function () {
      _this.handleBlurHeight();
      if (_this.props.onChangeQueryInputFocus) {
        _this.props.onChangeQueryInputFocus(false);
      }
      if (Object(lodash__WEBPACK_IMPORTED_MODULE_5__["isFunction"])(_this.props.onBlur)) {
        _this.props.onBlur();
      }
    });
    _defineProperty(_assertThisInitialized(_this), "onClickSuggestion", function (suggestion) {
      if (!_this.inputRef) {
        return;
      }
      _this.selectSuggestion(suggestion);
      _this.inputRef.focus();
    });
    _defineProperty(_assertThisInitialized(_this), "initPersistedLog", function () {
      var _this$services2 = _this.services,
        uiSettings = _this$services2.uiSettings,
        storage = _this$services2.storage,
        appName = _this$services2.appName;
      _this.persistedLog = _this.props.persistedLog ? _this.props.persistedLog : Object(_query__WEBPACK_IMPORTED_MODULE_10__["getQueryLog"])(uiSettings, storage, appName, _this.props.query.language);
    });
    _defineProperty(_assertThisInitialized(_this), "onMouseEnterSuggestion", function (index) {
      _this.setState({
        index: index
      });
    });
    _defineProperty(_assertThisInitialized(_this), "textareaId", Object(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["htmlIdGenerator"])()());
    _defineProperty(_assertThisInitialized(_this), "handleListUpdate", function () {
      var _this$queryBarInputDi;
      if (_this.componentIsUnmounting) return;
      return _this.setState({
        queryBarRect: (_this$queryBarInputDi = _this.queryBarInputDivRefInstance.current) === null || _this$queryBarInputDi === void 0 ? void 0 : _this$queryBarInputDi.getBoundingClientRect()
      });
    });
    _defineProperty(_assertThisInitialized(_this), "handleAutoHeight", function () {
      if (_this.inputRef !== null && document.activeElement === _this.inputRef) {
        _this.inputRef.style.setProperty('height', "".concat(_this.inputRef.scrollHeight, "px"), 'important');
      }
      _this.handleListUpdate();
    });
    _defineProperty(_assertThisInitialized(_this), "handleRemoveHeight", function () {
      if (_this.inputRef !== null) {
        _this.inputRef.style.removeProperty('height');
      }
    });
    _defineProperty(_assertThisInitialized(_this), "handleBlurHeight", function () {
      if (_this.inputRef !== null) {
        _this.handleRemoveHeight();
        _this.inputRef.scrollTop = 0;
      }
    });
    _defineProperty(_assertThisInitialized(_this), "handleOnFocus", function () {
      if (_this.props.onChangeQueryInputFocus) {
        _this.props.onChangeQueryInputFocus(true);
      }
      requestAnimationFrame(function () {
        _this.handleAutoHeight();
      });
    });
    return _this;
  }
  _createClass(QueryStringInputUI, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      var parsedQuery = Object(_query__WEBPACK_IMPORTED_MODULE_10__["fromUser"])(Object(_query__WEBPACK_IMPORTED_MODULE_10__["toUser"])(this.props.query.query));
      if (!Object(lodash__WEBPACK_IMPORTED_MODULE_5__["isEqual"])(this.props.query.query, parsedQuery)) {
        this.onChange(_objectSpread(_objectSpread({}, this.props.query), {}, {
          query: parsedQuery
        }));
      }
      this.initPersistedLog();
      this.fetchIndexPatterns().then(this.updateSuggestions);
      this.handleListUpdate();
      window.addEventListener('resize', this.handleAutoHeight);
      window.addEventListener('scroll', this.handleListUpdate, {
        passive: true,
        // for better performance as we won't call preventDefault
        capture: true // scroll events don't bubble, they must be captured instead
      });
    }
  }, {
    key: "componentDidUpdate",
    value: function componentDidUpdate(prevProps) {
      var parsedQuery = Object(_query__WEBPACK_IMPORTED_MODULE_10__["fromUser"])(Object(_query__WEBPACK_IMPORTED_MODULE_10__["toUser"])(this.props.query.query));
      if (!Object(lodash__WEBPACK_IMPORTED_MODULE_5__["isEqual"])(this.props.query.query, parsedQuery)) {
        this.onChange(_objectSpread(_objectSpread({}, this.props.query), {}, {
          query: parsedQuery
        }));
      }
      this.initPersistedLog();
      if (!Object(lodash__WEBPACK_IMPORTED_MODULE_5__["isEqual"])(prevProps.indexPatterns, this.props.indexPatterns)) {
        this.fetchIndexPatterns().then(this.updateSuggestions);
      } else if (!Object(lodash__WEBPACK_IMPORTED_MODULE_5__["isEqual"])(prevProps.query, this.props.query)) {
        this.updateSuggestions();
      }
      if (this.state.selectionStart !== null && this.state.selectionEnd !== null) {
        if (this.inputRef != null) {
          this.inputRef.setSelectionRange(this.state.selectionStart, this.state.selectionEnd);
        }
        this.setState({
          selectionStart: null,
          selectionEnd: null
        });
        if (document.activeElement !== null && document.activeElement.id === this.textareaId) {
          this.handleAutoHeight();
        } else {
          this.handleRemoveHeight();
        }
      }
    }
  }, {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      if (this.abortController) this.abortController.abort();
      if (this.updateSuggestions.cancel) this.updateSuggestions.cancel();
      this.componentIsUnmounting = true;
      window.removeEventListener('resize', this.handleAutoHeight);
      window.removeEventListener('scroll', this.handleListUpdate, {
        capture: true
      });
    }
  }, {
    key: "render",
    value: function render() {
      var _this2 = this;
      var isSuggestionsVisible = this.state.isSuggestionsVisible && {
        'aria-controls': 'osdTypeahead__items',
        'aria-owns': 'osdTypeahead__items'
      };
      var ariaCombobox = _objectSpread(_objectSpread({}, isSuggestionsVisible), {}, {
        role: 'combobox'
      });
      var className = classnames__WEBPACK_IMPORTED_MODULE_2___default()('euiFormControlLayout euiFormControlLayout--group osdQueryBar__wrap', this.props.className);
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
        className: className
      }, this.props.prepend, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiOutsideClickDetector"], {
        onOutsideClick: this.onOutsideClick
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", _extends({}, ariaCombobox, {
        style: {
          position: 'relative',
          width: '100%'
        },
        "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.query.queryBar.comboboxAriaLabel', {
          defaultMessage: 'Search and filter the {pageType} page',
          values: {
            pageType: this.services.appName
          }
        }),
        "aria-haspopup": "true",
        "aria-expanded": this.state.isSuggestionsVisible,
        "data-skip-axe": "aria-required-children"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
        role: "search",
        className: "euiFormControlLayout__childrenWrapper osdQueryBar__textareaWrap",
        ref: this.queryBarInputDivRefInstance
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiTextArea"], {
        placeholder: this.props.placeholder || _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.query.queryBar.searchInputPlaceholder', {
          defaultMessage: 'Search'
        }),
        value: this.getQueryString(),
        onKeyDown: this.onKeyDown,
        onKeyUp: this.onKeyUp,
        onChange: this.onInputChange,
        onClick: this.onClickInput,
        onBlur: this.onInputBlur,
        onFocus: this.handleOnFocus,
        className: "osdQueryBar__textarea",
        fullWidth: true,
        rows: 1,
        id: this.textareaId,
        autoFocus: this.props.onChangeQueryInputFocus ? false : !this.props.disableAutoFocus,
        inputRef: function inputRef(node) {
          if (node) {
            _this2.inputRef = node;
          }
        },
        autoComplete: "off",
        spellCheck: false,
        "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.query.queryBar.searchInputAriaLabel', {
          defaultMessage: 'Start typing to search and filter the {pageType} page',
          values: {
            pageType: this.services.appName
          }
        }),
        "aria-autocomplete": "list",
        "aria-controls": this.state.isSuggestionsVisible ? 'osdTypeahead__items' : undefined,
        "aria-activedescendant": this.state.isSuggestionsVisible && typeof this.state.index === 'number' ? "suggestion-".concat(this.state.index) : undefined,
        role: "textbox",
        "data-test-subj": this.props.dataTestSubj || 'queryInput',
        isInvalid: this.props.isInvalid
      }, this.getQueryString())), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiPortal"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(___WEBPACK_IMPORTED_MODULE_11__["SuggestionsComponent"], {
        show: this.state.isSuggestionsVisible,
        suggestions: this.state.suggestions.slice(0, this.state.suggestionLimit),
        index: this.state.index,
        onClick: this.onClickSuggestion,
        onMouseEnter: this.onMouseEnterSuggestion,
        loadMore: this.increaseLimit,
        queryBarRect: this.state.queryBarRect,
        size: this.props.size
      })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_language_switcher__WEBPACK_IMPORTED_MODULE_9__["QueryLanguageSwitcher"], {
        language: this.props.query.language,
        anchorPosition: this.props.languageSwitcherPopoverAnchorPosition,
        onSelectLanguage: this.onSelectLanguage
      }));
    }
  }]);
  return QueryStringInputUI;
}(react__WEBPACK_IMPORTED_MODULE_0__["Component"]);


/***/ })

}]);
//# sourceMappingURL=data.chunk.0.js.map