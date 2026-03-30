(window["advancedSettings_bundle_jsonpfunction"] = window["advancedSettings_bundle_jsonpfunction"] || []).push([[0],{

/***/ "./public/management_app/components/field/field.tsx":
/*!**********************************************************!*\
  !*** ./public/management_app/components/field/field.tsx ***!
  \**********************************************************/
/*! exports provided: getEditableValue, Field */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getEditableValue", function() { return getEditableValue; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Field", function() { return Field; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var brace_theme_textmate__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! brace/theme/textmate */ "../../../node_modules/brace/theme/textmate.js");
/* harmony import */ var brace_theme_textmate__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(brace_theme_textmate__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var brace_mode_markdown__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! brace/mode/markdown */ "../../../node_modules/brace/mode/markdown.js");
/* harmony import */ var brace_mode_markdown__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(brace_mode_markdown__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var brace_mode_json__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! brace/mode/json */ "../../../node_modules/brace/mode/json.js");
/* harmony import */ var brace_mode_json__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(brace_mode_json__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _lib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../lib */ "./public/management_app/lib/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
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










var getEditableValue = function getEditableValue(type, value, defVal) {
  var val = value === null || value === undefined ? defVal : value;
  switch (type) {
    case 'array':
      return val.join(', ');
    case 'boolean':
      return !!val;
    case 'number':
      return Number(val);
    case 'image':
      return val;
    default:
      return val || '';
  }
};
var Field = /*#__PURE__*/function (_PureComponent) {
  _inherits(Field, _PureComponent);
  var _super = _createSuper(Field);
  function Field() {
    var _this;
    _classCallCheck(this, Field);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call.apply(_super, [this].concat(args));
    _defineProperty(_assertThisInitialized(_this), "changeImageForm", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createRef());
    _defineProperty(_assertThisInitialized(_this), "handleChange", function (unsavedChanges) {
      _this.props.handleChange(_this.props.setting.name, unsavedChanges);
    });
    _defineProperty(_assertThisInitialized(_this), "resetField", function () {
      var _this$props$setting = _this.props.setting,
        type = _this$props$setting.type,
        defVal = _this$props$setting.defVal;
      if (type === 'image') {
        _this.cancelChangeImage();
        return _this.handleChange({
          value: getEditableValue(type, defVal),
          changeImage: true
        });
      }
      return _this.handleChange({
        value: getEditableValue(type, defVal)
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onCodeEditorChange", function (value) {
      var _this$props$setting2 = _this.props.setting,
        defVal = _this$props$setting2.defVal,
        type = _this$props$setting2.type;
      var newUnsavedValue;
      var errorParams = {};
      switch (type) {
        case 'json':
          var isJsonArray = Array.isArray(JSON.parse(defVal || '{}'));
          newUnsavedValue = value.trim() || (isJsonArray ? '[]' : '{}');
          try {
            JSON.parse(newUnsavedValue);
          } catch (e) {
            errorParams = {
              error: _osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('advancedSettings.field.codeEditorSyntaxErrorMessage', {
                defaultMessage: 'Invalid JSON syntax'
              }),
              isInvalid: true
            };
          }
          break;
        default:
          newUnsavedValue = value;
      }
      _this.handleChange(_objectSpread({
        value: newUnsavedValue
      }, errorParams));
    });
    _defineProperty(_assertThisInitialized(_this), "onFieldChangeSwitch", function (e) {
      return _this.onFieldChange(e.target.checked);
    });
    _defineProperty(_assertThisInitialized(_this), "onFieldChangeEvent", function (e) {
      return _this.onFieldChange(e.target.value);
    });
    _defineProperty(_assertThisInitialized(_this), "onFieldChange", function (targetValue) {
      var _this$props$setting3 = _this.props.setting,
        type = _this$props$setting3.type,
        validation = _this$props$setting3.validation,
        value = _this$props$setting3.value,
        defVal = _this$props$setting3.defVal;
      var newUnsavedValue;
      switch (type) {
        case 'boolean':
          var unsavedChanges = _this.props.unsavedChanges;
          var currentValue = unsavedChanges ? unsavedChanges.value : getEditableValue(type, value, defVal);
          newUnsavedValue = !currentValue;
          break;
        case 'number':
          newUnsavedValue = Number(targetValue);
          break;
        default:
          newUnsavedValue = targetValue;
      }
      var errorParams = {};
      if (validation !== null && validation !== void 0 && validation.regex) {
        if (!validation.regex.test(newUnsavedValue.toString())) {
          errorParams = {
            error: validation.message,
            isInvalid: true
          };
        }
      }
      _this.handleChange(_objectSpread({
        value: newUnsavedValue
      }, errorParams));
    });
    _defineProperty(_assertThisInitialized(_this), "onImageChange", /*#__PURE__*/function () {
      var _ref = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(files) {
        var file, _ref2, maxSize, base64Image, errorParams, isInvalid;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              if (!(files == null)) {
                _context.next = 2;
                break;
              }
              return _context.abrupt("return");
            case 2:
              if (files.length) {
                _context.next = 5;
                break;
              }
              _this.setState({
                unsavedValue: null
              });
              return _context.abrupt("return");
            case 5:
              file = files[0];
              _ref2 = _this.props.setting.validation, maxSize = _ref2.maxSize;
              _context.prev = 7;
              base64Image = '';
              if (!(file instanceof File)) {
                _context.next = 13;
                break;
              }
              _context.next = 12;
              return _this.getImageAsBase64(file);
            case 12:
              base64Image = _context.sent;
            case 13:
              errorParams = {};
              isInvalid = !!(maxSize !== null && maxSize !== void 0 && maxSize.length && base64Image.length > maxSize.length);
              if (isInvalid) {
                errorParams = {
                  isInvalid: isInvalid,
                  error: _osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('advancedSettings.field.imageTooLargeErrorMessage', {
                    defaultMessage: 'Image is too large, maximum size is {maxSizeDescription}',
                    values: {
                      maxSizeDescription: maxSize.description
                    }
                  })
                };
              }
              _this.handleChange(_objectSpread({
                changeImage: true,
                value: base64Image
              }, errorParams));
              _context.next = 23;
              break;
            case 19:
              _context.prev = 19;
              _context.t0 = _context["catch"](7);
              _this.props.toasts.addDanger(_osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('advancedSettings.field.imageChangeErrorMessage', {
                defaultMessage: 'Image could not be saved'
              }));
              _this.cancelChangeImage();
            case 23:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [[7, 19]]);
      }));
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }());
    _defineProperty(_assertThisInitialized(_this), "changeImage", function () {
      _this.handleChange({
        value: null,
        changeImage: true
      });
    });
    _defineProperty(_assertThisInitialized(_this), "cancelChangeImage", function () {
      var _this$changeImageForm;
      if ((_this$changeImageForm = _this.changeImageForm.current) !== null && _this$changeImageForm !== void 0 && _this$changeImageForm.fileInput) {
        _this.changeImageForm.current.fileInput.value = '';
        _this.changeImageForm.current.handleChange();
      }
      if (_this.props.clearChange) {
        _this.props.clearChange(_this.props.setting.name);
      }
    });
    return _this;
  }
  _createClass(Field, [{
    key: "getDisplayedDefaultValue",
    value: function getDisplayedDefaultValue(type, defVal) {
      var optionLabels = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      if (defVal === undefined || defVal === null || defVal === '') {
        return 'null';
      }
      switch (type) {
        case 'array':
          return defVal.join(', ');
        case 'select':
          return optionLabels.hasOwnProperty(String(defVal)) ? optionLabels[String(defVal)] : String(defVal);
        default:
          return String(defVal);
      }
    }
  }, {
    key: "componentDidUpdate",
    value: function componentDidUpdate(prevProps) {
      var _prevProps$unsavedCha, _this$props$unsavedCh;
      if (prevProps.setting.type === 'image' && (_prevProps$unsavedCha = prevProps.unsavedChanges) !== null && _prevProps$unsavedCha !== void 0 && _prevProps$unsavedCha.value && !((_this$props$unsavedCh = this.props.unsavedChanges) !== null && _this$props$unsavedCh !== void 0 && _this$props$unsavedCh.value)) {
        this.cancelChangeImage();
      }
    }
  }, {
    key: "getImageAsBase64",
    value: function () {
      var _getImageAsBase = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(file) {
        var reader;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              reader = new FileReader();
              reader.readAsDataURL(file);
              return _context2.abrupt("return", new Promise(function (resolve, reject) {
                reader.onload = function () {
                  resolve(reader.result || undefined);
                };
                reader.onerror = function (err) {
                  reject(err);
                };
              }));
            case 3:
            case "end":
              return _context2.stop();
          }
        }, _callee2);
      }));
      function getImageAsBase64(_x2) {
        return _getImageAsBase.apply(this, arguments);
      }
      return getImageAsBase64;
    }()
  }, {
    key: "renderField",
    value: function renderField(setting, ariaDescribedBy) {
      var _this$props = this.props,
        enableSaving = _this$props.enableSaving,
        unsavedChanges = _this$props.unsavedChanges,
        loading = _this$props.loading;
      var name = setting.name,
        value = setting.value,
        type = setting.type,
        options = setting.options,
        _setting$optionLabels = setting.optionLabels,
        optionLabels = _setting$optionLabels === void 0 ? {} : _setting$optionLabels,
        isOverridden = setting.isOverridden,
        defVal = setting.defVal,
        ariaName = setting.ariaName;
      var a11yProps = ariaDescribedBy ? {
        'aria-label': ariaName,
        'aria-describedby': ariaDescribedBy
      } : {
        'aria-label': ariaName
      };
      var currentValue = unsavedChanges ? unsavedChanges.value : getEditableValue(type, value, defVal);
      switch (type) {
        case 'boolean':
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiSwitch"], _extends({
            label: !!currentValue ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_7__["FormattedMessage"], {
              id: "advancedSettings.field.onLabel",
              defaultMessage: "On"
            }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_7__["FormattedMessage"], {
              id: "advancedSettings.field.offLabel",
              defaultMessage: "Off"
            }),
            checked: !!currentValue,
            onChange: this.onFieldChangeSwitch,
            disabled: loading || isOverridden || !enableSaving,
            "data-test-subj": "advancedSetting-editField-".concat(name)
          }, a11yProps));
        case 'markdown':
        case 'json':
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
            "data-test-subj": "advancedSetting-editField-".concat(name)
          }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiCodeEditor"], _extends({}, a11yProps, {
            mode: type,
            theme: "textmate",
            value: currentValue,
            onChange: this.onCodeEditorChange,
            width: "100%",
            height: "auto",
            minLines: 6,
            maxLines: 30,
            isReadOnly: isOverridden || !enableSaving,
            setOptions: {
              showLineNumbers: false,
              tabSize: 2
            },
            editorProps: {
              $blockScrolling: Infinity
            },
            showGutter: false
          })));
        case 'image':
          var changeImage = unsavedChanges === null || unsavedChanges === void 0 ? void 0 : unsavedChanges.changeImage;
          if (!Object(_lib__WEBPACK_IMPORTED_MODULE_8__["isDefaultValue"])(setting) && !changeImage) {
            return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiImage"], _extends({}, a11yProps, {
              allowFullScreen: true,
              url: value,
              alt: name
            }));
          } else {
            return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiFilePicker"], {
              disabled: loading || isOverridden || !enableSaving,
              onChange: this.onImageChange,
              accept: ".jpg,.jpeg,.png",
              ref: this.changeImageForm,
              fullWidth: true,
              "data-test-subj": "advancedSetting-editField-".concat(name),
              "aria-label": name
            });
          }
        case 'select':
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiSelect"], _extends({}, a11yProps, {
            value: currentValue,
            options: options.map(function (option) {
              return {
                text: optionLabels.hasOwnProperty(option) ? optionLabels[option] : option,
                value: option
              };
            }),
            onChange: this.onFieldChangeEvent,
            isLoading: loading,
            disabled: loading || isOverridden || !enableSaving,
            fullWidth: true,
            "data-test-subj": "advancedSetting-editField-".concat(name)
          }));
        case 'number':
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiFieldNumber"], _extends({}, a11yProps, {
            value: currentValue,
            onChange: this.onFieldChangeEvent,
            isLoading: loading,
            disabled: loading || isOverridden || !enableSaving,
            fullWidth: true,
            "data-test-subj": "advancedSetting-editField-".concat(name)
          }));
        default:
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiFieldText"], _extends({}, a11yProps, {
            value: currentValue,
            onChange: this.onFieldChangeEvent,
            isLoading: loading,
            disabled: loading || isOverridden || !enableSaving,
            fullWidth: true,
            "data-test-subj": "advancedSetting-editField-".concat(name)
          }));
      }
    }
  }, {
    key: "renderLabel",
    value: function renderLabel(setting) {
      return setting.name;
    }
  }, {
    key: "renderHelpText",
    value: function renderHelpText(setting) {
      if (setting.isOverridden) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiText"], {
          size: "xs"
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_7__["FormattedMessage"], {
          id: "advancedSettings.field.helpText",
          defaultMessage: "This setting is overridden by the OpenSearch Dashboards server and can not be changed."
        }));
      }
      var canUpdateSetting = this.props.enableSaving;
      var defaultLink = this.renderResetToDefaultLink(setting);
      var imageLink = this.renderChangeImageLink(setting);
      if (canUpdateSetting && (defaultLink || imageLink)) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("span", null, defaultLink, imageLink);
      }
      return null;
    }
  }, {
    key: "renderTitle",
    value: function renderTitle(setting) {
      var unsavedChanges = this.props.unsavedChanges;
      var isInvalid = unsavedChanges === null || unsavedChanges === void 0 ? void 0 : unsavedChanges.isInvalid;
      var unsavedIconLabel = unsavedChanges ? isInvalid ? _osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('advancedSettings.field.invalidIconLabel', {
        defaultMessage: 'Invalid'
      }) : _osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('advancedSettings.field.unsavedIconLabel', {
        defaultMessage: 'Unsaved'
      }) : undefined;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h3", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("span", {
        className: "mgtAdvancedSettings__fieldTitle"
      }, setting.displayName || setting.name), setting.isCustom ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiIconTip"], {
        type: "asterisk",
        color: "primary",
        "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('advancedSettings.field.customSettingAriaLabel', {
          defaultMessage: 'Custom setting'
        }),
        content: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_7__["FormattedMessage"], {
          id: "advancedSettings.field.customSettingTooltip",
          defaultMessage: "Custom setting"
        })
      }) : '', unsavedChanges ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiIconTip"], {
        anchorClassName: "mgtAdvancedSettings__fieldTitleUnsavedIcon",
        type: isInvalid ? 'alert' : 'dot',
        color: isInvalid ? 'danger' : 'warning',
        "aria-label": unsavedIconLabel,
        content: unsavedIconLabel
      }) : '');
    }
  }, {
    key: "renderDescription",
    value: function renderDescription(setting) {
      var description;
      var deprecation;
      if (setting.deprecation) {
        var links = this.props.dockLinks;
        deprecation = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiToolTip"], {
          content: setting.deprecation.message
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiBadge"], {
          color: "warning",
          onClick: function onClick() {
            window.open(links.noDocumentation.management[setting.deprecation.docLinksKey], '_blank');
          },
          onClickAriaLabel: _osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('advancedSettings.field.deprecationClickAreaLabel', {
            defaultMessage: 'Click to view deprecation documentation for {settingName}.',
            values: {
              settingName: setting.name
            }
          })
        }, "Deprecated")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiSpacer"], {
          size: "s"
        }));
      }
      if ( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.isValidElement(setting.description)) {
        description = setting.description;
      } else {
        description = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
          /*
           * Justification for dangerouslySetInnerHTML:
           * Setting description may contain formatting and links to documentation.
           */
          dangerouslySetInnerHTML: {
            __html: setting.description || ''
          } // eslint-disable-line react/no-danger
        });
      }

      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, deprecation, description, this.renderDefaultValue(setting));
    }
  }, {
    key: "renderDefaultValue",
    value: function renderDefaultValue(setting) {
      var type = setting.type,
        defVal = setting.defVal,
        optionLabels = setting.optionLabels;
      if (Object(_lib__WEBPACK_IMPORTED_MODULE_8__["isDefaultValue"])(setting)) {
        return;
      }
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiSpacer"], {
        size: "s"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiText"], {
        size: "xs"
      }, type === 'json' ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_7__["FormattedMessage"], {
        id: "advancedSettings.field.defaultValueTypeJsonText",
        defaultMessage: "Default: {value}",
        values: {
          value: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiCodeBlock"], {
            language: "json",
            paddingSize: "s",
            overflowHeight: defVal.length >= 500 ? 300 : undefined
          }, this.getDisplayedDefaultValue(type, defVal))
        }
      })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_7__["FormattedMessage"], {
        id: "advancedSettings.field.defaultValueText",
        defaultMessage: "Default: {value}",
        values: {
          value: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiCode"], null, this.getDisplayedDefaultValue(type, defVal, optionLabels))
        }
      }))));
    }
  }, {
    key: "renderResetToDefaultLink",
    value: function renderResetToDefaultLink(setting) {
      var _this$props$unsavedCh2;
      var defVal = setting.defVal,
        ariaName = setting.ariaName,
        name = setting.name;
      if (defVal === ((_this$props$unsavedCh2 = this.props.unsavedChanges) === null || _this$props$unsavedCh2 === void 0 ? void 0 : _this$props$unsavedCh2.value) || Object(_lib__WEBPACK_IMPORTED_MODULE_8__["isDefaultValue"])(setting) || this.props.loading) {
        return;
      }
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("span", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiLink"], {
        "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('advancedSettings.field.resetToDefaultLinkAriaLabel', {
          defaultMessage: 'Reset {ariaName} to default',
          values: {
            ariaName: ariaName
          }
        }),
        onClick: this.resetField,
        "data-test-subj": "advancedSetting-resetField-".concat(name)
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_7__["FormattedMessage"], {
        id: "advancedSettings.field.resetToDefaultLinkText",
        defaultMessage: "Reset to default"
      })), "\xA0\xA0\xA0");
    }
  }, {
    key: "renderChangeImageLink",
    value: function renderChangeImageLink(setting) {
      var _this$props$unsavedCh3;
      var changeImage = (_this$props$unsavedCh3 = this.props.unsavedChanges) === null || _this$props$unsavedCh3 === void 0 ? void 0 : _this$props$unsavedCh3.changeImage;
      var type = setting.type,
        value = setting.value,
        ariaName = setting.ariaName,
        name = setting.name;
      if (type !== 'image' || !value || changeImage) {
        return;
      }
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("span", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiLink"], {
        "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('advancedSettings.field.changeImageLinkAriaLabel', {
          defaultMessage: 'Change {ariaName}',
          values: {
            ariaName: ariaName
          }
        }),
        onClick: this.changeImage,
        "data-test-subj": "advancedSetting-changeImage-".concat(name)
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_7__["FormattedMessage"], {
        id: "advancedSettings.field.changeImageLinkText",
        defaultMessage: "Change image"
      })));
    }
  }, {
    key: "render",
    value: function render() {
      var _this$props2 = this.props,
        setting = _this$props2.setting,
        unsavedChanges = _this$props2.unsavedChanges;
      var error = unsavedChanges === null || unsavedChanges === void 0 ? void 0 : unsavedChanges.error;
      var isInvalid = unsavedChanges === null || unsavedChanges === void 0 ? void 0 : unsavedChanges.isInvalid;
      var className = classnames__WEBPACK_IMPORTED_MODULE_1___default()('mgtAdvancedSettings__field', {
        // eslint-disable-next-line @typescript-eslint/naming-convention
        'mgtAdvancedSettings__field--unsaved': unsavedChanges,
        // eslint-disable-next-line @typescript-eslint/naming-convention
        'mgtAdvancedSettings__field--invalid': isInvalid
      });
      var groupId = "".concat(setting.name, "-group");
      var unsavedId = "".concat(setting.name, "-unsaved");
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiDescribedFormGroup"], {
        id: groupId,
        className: className,
        title: this.renderTitle(setting),
        description: this.renderDescription(setting),
        fullWidth: true
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiFormRow"], {
        isInvalid: isInvalid,
        error: error,
        label: this.renderLabel(setting),
        helpText: this.renderHelpText(setting),
        className: "mgtAdvancedSettings__fieldRow",
        hasChildLabel: setting.type !== 'boolean',
        fullWidth: true
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, this.renderField(setting, unsavedChanges ? "".concat(groupId, " ").concat(unsavedId) : undefined), unsavedChanges && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_5__["EuiScreenReaderOnly"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", {
        id: "".concat(unsavedId)
      }, unsavedChanges.error ? unsavedChanges.error : _osd_i18n__WEBPACK_IMPORTED_MODULE_6__["i18n"].translate('advancedSettings.field.settingIsUnsaved', {
        defaultMessage: 'Setting is currently not saved.'
      }))))));
    }
  }]);
  return Field;
}(react__WEBPACK_IMPORTED_MODULE_0__["PureComponent"]);

/***/ }),

/***/ "./public/management_app/components/field/index.ts":
/*!*********************************************************!*\
  !*** ./public/management_app/components/field/index.ts ***!
  \*********************************************************/
/*! exports provided: Field, getEditableValue, default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _field__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./field */ "./public/management_app/components/field/field.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Field", function() { return _field__WEBPACK_IMPORTED_MODULE_0__["Field"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getEditableValue", function() { return _field__WEBPACK_IMPORTED_MODULE_0__["getEditableValue"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "default", function() { return _field__WEBPACK_IMPORTED_MODULE_0__["Field"]; });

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



// eslint-disable-next-line import/no-default-export


/***/ }),

/***/ "./public/management_app/lib/default_category.ts":
/*!*******************************************************!*\
  !*** ./public/management_app/lib/default_category.ts ***!
  \*******************************************************/
/*! exports provided: DEFAULT_CATEGORY */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DEFAULT_CATEGORY", function() { return DEFAULT_CATEGORY; });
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

var DEFAULT_CATEGORY = 'general';

/***/ }),

/***/ "./public/management_app/lib/get_aria_name.ts":
/*!****************************************************!*\
  !*** ./public/management_app/lib/get_aria_name.ts ***!
  \****************************************************/
/*! exports provided: getAriaName */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getAriaName", function() { return getAriaName; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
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
 * @name {string} the name of the configuration object
 * @returns {string} a space delimited, lowercase string with
 *          special characters removed.
 *
 * Example: 'doc_table:highlight' -> 'doc table highlight'
 */
function getAriaName(name) {
  return Object(lodash__WEBPACK_IMPORTED_MODULE_0__["words"])(name || '').map(function (word) {
    return word.toLowerCase();
  }).join(' ');
}

/***/ }),

/***/ "./public/management_app/lib/get_category_name.ts":
/*!********************************************************!*\
  !*** ./public/management_app/lib/get_category_name.ts ***!
  \********************************************************/
/*! exports provided: getCategoryName */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getCategoryName", function() { return getCategoryName; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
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


var upperFirst = function upperFirst() {
  var str = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
  return str.replace(/^./, function (strng) {
    return strng.toUpperCase();
  });
};
var names = {
  general: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('advancedSettings.categoryNames.generalLabel', {
    defaultMessage: 'General'
  }),
  appearance: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('advancedSettings.categoryNames.appearanceLabel', {
    defaultMessage: 'Appearance'
  }),
  timeline: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('advancedSettings.categoryNames.timelineLabel', {
    defaultMessage: 'Timeline'
  }),
  notifications: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('advancedSettings.categoryNames.notificationsLabel', {
    defaultMessage: 'Notifications'
  }),
  visualizations: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('advancedSettings.categoryNames.visualizationsLabel', {
    defaultMessage: 'Visualizations'
  }),
  discover: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('advancedSettings.categoryNames.discoverLabel', {
    defaultMessage: 'Discover'
  }),
  dashboard: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('advancedSettings.categoryNames.dashboardLabel', {
    defaultMessage: 'Dashboard'
  }),
  reporting: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('advancedSettings.categoryNames.reportingLabel', {
    defaultMessage: 'Reporting'
  }),
  search: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('advancedSettings.categoryNames.searchLabel', {
    defaultMessage: 'Search'
  }),
  securitySolution: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('advancedSettings.categoryNames.securitySolutionLabel', {
    defaultMessage: 'Security Solution'
  })
};
function getCategoryName(category) {
  return category ? names[category] || upperFirst(category) : '';
}

/***/ }),

/***/ "./public/management_app/lib/get_val_type.ts":
/*!***************************************************!*\
  !*** ./public/management_app/lib/get_val_type.ts ***!
  \***************************************************/
/*! exports provided: getValType */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getValType", function() { return getValType; });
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

/**
 * @param {object} advanced setting definition object
 * @param {?} current value of the setting
 * @returns {string} the type to use for determining the display and editor
 */

function getValType(def, value) {
  if (def.type) {
    return def.type;
  }
  if (Array.isArray(value) || Array.isArray(def.value)) {
    return 'array';
  }
  var typeofVal = def.value != null ? _typeof(def.value) : _typeof(value);
  if (typeofVal === 'bigint') {
    return 'number';
  }
  if (typeofVal === 'symbol' || typeofVal === 'object' || typeofVal === 'function') {
    throw new Error("incompatible UiSettingsType: '".concat(def.name, "' type ").concat(typeofVal, " | ").concat(JSON.stringify(def)));
  }
  return typeofVal;
}

/***/ }),

/***/ "./public/management_app/lib/index.ts":
/*!********************************************!*\
  !*** ./public/management_app/lib/index.ts ***!
  \********************************************/
/*! exports provided: isDefaultValue, toEditableConfig, getCategoryName, DEFAULT_CATEGORY, getAriaName */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _is_default_value__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./is_default_value */ "./public/management_app/lib/is_default_value.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isDefaultValue", function() { return _is_default_value__WEBPACK_IMPORTED_MODULE_0__["isDefaultValue"]; });

/* harmony import */ var _to_editable_config__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./to_editable_config */ "./public/management_app/lib/to_editable_config.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "toEditableConfig", function() { return _to_editable_config__WEBPACK_IMPORTED_MODULE_1__["toEditableConfig"]; });

/* harmony import */ var _get_category_name__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./get_category_name */ "./public/management_app/lib/get_category_name.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getCategoryName", function() { return _get_category_name__WEBPACK_IMPORTED_MODULE_2__["getCategoryName"]; });

/* harmony import */ var _default_category__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./default_category */ "./public/management_app/lib/default_category.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "DEFAULT_CATEGORY", function() { return _default_category__WEBPACK_IMPORTED_MODULE_3__["DEFAULT_CATEGORY"]; });

/* harmony import */ var _get_aria_name__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./get_aria_name */ "./public/management_app/lib/get_aria_name.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getAriaName", function() { return _get_aria_name__WEBPACK_IMPORTED_MODULE_4__["getAriaName"]; });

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

/***/ "./public/management_app/lib/is_default_value.ts":
/*!*******************************************************!*\
  !*** ./public/management_app/lib/is_default_value.ts ***!
  \*******************************************************/
/*! exports provided: isDefaultValue */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isDefaultValue", function() { return isDefaultValue; });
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

function isDefaultValue(setting) {
  return setting.isCustom || setting.value === undefined || setting.value === '' || String(setting.value) === String(setting.defVal);
}

/***/ }),

/***/ "./public/management_app/lib/to_editable_config.ts":
/*!*********************************************************!*\
  !*** ./public/management_app/lib/to_editable_config.ts ***!
  \*********************************************************/
/*! exports provided: toEditableConfig */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "toEditableConfig", function() { return toEditableConfig; });
/* harmony import */ var _get_val_type__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./get_val_type */ "./public/management_app/lib/get_val_type.ts");
/* harmony import */ var _get_aria_name__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./get_aria_name */ "./public/management_app/lib/get_aria_name.ts");
/* harmony import */ var _default_category__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./default_category */ "./public/management_app/lib/default_category.ts");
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
 * @param {object} advanced setting definition object
 * @param {object} name of setting
 * @param {object} current value of setting
 * @returns {object} the editable config object
 */
function toEditableConfig(_ref) {
  var def = _ref.def,
    name = _ref.name,
    value = _ref.value,
    isCustom = _ref.isCustom,
    isOverridden = _ref.isOverridden;
  if (!def) {
    def = {};
  }
  var validationTyped = def.validation;
  var conf = {
    name: name,
    displayName: def.name || name,
    ariaName: def.name || Object(_get_aria_name__WEBPACK_IMPORTED_MODULE_1__["getAriaName"])(name),
    value: value,
    category: def.category && def.category.length ? def.category : [_default_category__WEBPACK_IMPORTED_MODULE_2__["DEFAULT_CATEGORY"]],
    isCustom: isCustom,
    isOverridden: isOverridden,
    readonly: !!def.readonly,
    defVal: def.value,
    type: Object(_get_val_type__WEBPACK_IMPORTED_MODULE_0__["getValType"])(def, value),
    description: def.description,
    deprecation: def.deprecation,
    validation: validationTyped && validationTyped.regexString ? {
      regex: new RegExp(validationTyped.regexString),
      message: validationTyped.message
    } : def.validation,
    options: def.options,
    optionLabels: def.optionLabels,
    requiresPageReload: !!def.requiresPageReload
  };
  return conf;
}

/***/ })

}]);
//# sourceMappingURL=advancedSettings.chunk.0.js.map