(window["regionMap_bundle_jsonpfunction"] = window["regionMap_bundle_jsonpfunction"] || []).push([[1],{

/***/ "./public/choropleth_layer.js":
/*!************************************!*\
  !*** ./public/choropleth_layer.js ***!
  \************************************/
/*! exports provided: ChoroplethLayer */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ChoroplethLayer", function() { return ChoroplethLayer; });
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @osd/ui-shared-deps/theme */ "@osd/ui-shared-deps/theme");
/* harmony import */ var _osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var topojson_client__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! topojson-client */ "../../../node_modules/topojson-client/dist/topojson-client.js");
/* harmony import */ var topojson_client__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(topojson_client__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./opensearch_dashboards_services */ "./public/opensearch_dashboards_services.ts");
/* harmony import */ var _maps_legacy_public__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../maps_legacy/public */ "plugin/mapsLegacy/public");
/* harmony import */ var _maps_legacy_public__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_maps_legacy_public__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _charts_public__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../charts/public */ "plugin/charts/public");
/* harmony import */ var _charts_public__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(_charts_public__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./services */ "./public/services.ts");
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../common */ "./common/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
function _get() { if (typeof Reflect !== "undefined" && Reflect.get) { _get = Reflect.get.bind(); } else { _get = function _get(target, property, receiver) { var base = _superPropBase(target, property); if (!base) return; var desc = Object.getOwnPropertyDescriptor(base, property); if (desc.get) { return desc.get.call(arguments.length < 3 ? target : receiver); } return desc.value; }; } return _get.apply(this, arguments); }
function _superPropBase(object, property) { while (!Object.prototype.hasOwnProperty.call(object, property)) { object = _getPrototypeOf(object); if (object === null) break; } return object; }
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












var EMPTY_STYLE = {
  weight: 1,
  opacity: 0.6,
  color: _osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_4__["euiThemeVars"].euiColorMediumShade,
  fillOpacity: 0
};
var ChoroplethLayer = /*#__PURE__*/function (_OpenSearchDashboards) {
  _inherits(ChoroplethLayer, _OpenSearchDashboards);
  var _super = _createSuper(ChoroplethLayer);
  function ChoroplethLayer(name, attribution, format, showAllShapes, meta, layerConfig, serviceSettings, leaflet, layerChosenByUser, http, uiSettings) {
    var _this;
    _classCallCheck(this, ChoroplethLayer);
    _this = _super.call(this);
    _this._serviceSettings = serviceSettings;
    _this._metrics = null;
    _this._joinField = null;
    _this._colorRamp = _charts_public__WEBPACK_IMPORTED_MODULE_8__["truncatedColorMaps"][Object.keys(_charts_public__WEBPACK_IMPORTED_MODULE_8__["truncatedColorMaps"])[0]].value;
    _this._lineWeight = 1;
    _this._tooltipFormatter = function () {
      return '';
    };
    _this._attribution = attribution;
    _this._boundsOfData = null;
    _this._showAllShapes = showAllShapes;
    _this._layerName = name;
    _this._layerConfig = layerConfig;
    _this._leaflet = leaflet;
    _this._layerChosenByUser = layerChosenByUser;
    _this._http = http;
    _this._visParams = null;
    _this._uiSettings = uiSettings;

    // eslint-disable-next-line no-undef
    _this._leafletLayer = _this._leaflet.geoJson(null, {
      onEachFeature: function onEachFeature(feature, layer) {
        layer.on('click', function () {
          _this.emit('select', feature.properties[_this._joinField]);
        });
        var location = null;
        layer.on({
          mouseover: function mouseover() {
            var tooltipContents = _this._tooltipFormatter(feature);
            if (!location) {
              // eslint-disable-next-line no-undef
              var leafletGeojson = _this._leaflet.geoJson(feature);
              location = leafletGeojson.getBounds().getCenter();
            }
            _this.emit('showTooltip', {
              content: tooltipContents,
              position: location
            });
          },
          mouseout: function mouseout() {
            _this.emit('hideTooltip');
          }
        });
      },
      style: _this._makeEmptyStyleFunction()
    });
    _this._loaded = false;
    _this._error = false;
    _this._isJoinValid = false;
    _this._whenDataLoaded = new Promise( /*#__PURE__*/function () {
      var _ref = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(resolve) {
        var data, featureCollection, formatType, features, errorMessage;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _context.prev = 0;
              if (!(_common__WEBPACK_IMPORTED_MODULE_10__["DEFAULT_MAP_CHOICE"] === _this._layerChosenByUser)) {
                _context.next = 7;
                break;
              }
              _context.next = 4;
              return _this._makeJsonAjaxCall();
            case 4:
              data = _context.sent;
              _context.next = 14;
              break;
            case 7:
              if (!(_common__WEBPACK_IMPORTED_MODULE_10__["CUSTOM_MAP_CHOICE"] === _this._layerChosenByUser)) {
                _context.next = 13;
                break;
              }
              _context.next = 10;
              return _this._fetchCustomLayerData();
            case 10:
              data = _context.sent;
              _context.next = 14;
              break;
            case 13:
              return _context.abrupt("return");
            case 14:
              if (typeof format === 'string') {
                formatType = format;
              } else if (format && format.type) {
                formatType = format.type;
              } else {
                formatType = 'geojson';
              }
              if (!(formatType === 'geojson')) {
                _context.next = 19;
                break;
              }
              featureCollection = data;
              _context.next = 25;
              break;
            case 19:
              if (!(formatType === 'topojson')) {
                _context.next = 24;
                break;
              }
              features = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.get(data, 'objects.' + meta.feature_collection_path);
              featureCollection = topojson_client__WEBPACK_IMPORTED_MODULE_5__["feature"](data, features); //conversion to geojson
              _context.next = 25;
              break;
            case 24:
              throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('regionMap.choroplethLayer.unrecognizedFormatErrorMessage', {
                defaultMessage: 'Unrecognized format {formatType}',
                values: {
                  formatType: formatType
                }
              }));
            case 25:
              _this._sortedFeatures = featureCollection.features.slice();
              _this._sortFeatures();
              if (showAllShapes) {
                _this._leafletLayer.addData(featureCollection);
              } else {
                //we need to delay adding the data until we have performed the join and know which features
                //should be displayed
              }
              _this._loaded = true;
              _this._setStyle();
              resolve();
              _context.next = 40;
              break;
            case 33:
              _context.prev = 33;
              _context.t0 = _context["catch"](0);
              _this._loaded = true;
              _this._error = true;
              if (_context.t0.status === 404) {
                errorMessage = _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('regionMap.choroplethLayer.downloadingVectorData404ErrorMessage', {
                  defaultMessage: "Server responding with '404' when attempting to fetch {name}. \
Make sure the file exists at that location.",
                  values: {
                    name: name
                  }
                });
              } else {
                errorMessage = _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('regionMap.choroplethLayer.downloadingVectorDataErrorMessage', {
                  defaultMessage: 'The vector map {name} is not available. Please ensure the \
CORS configuration of the server permits requests from the OpenSearch Dashboards application on this host.',
                  values: {
                    name: name
                  }
                });
              }
              Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_6__["getNotifications"])().toasts.addDanger({
                title: _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('regionMap.choroplethLayer.downloadingVectorDataErrorMessageTitle', {
                  defaultMessage: 'Error downloading vector data'
                }),
                text: errorMessage
              });
              resolve();
            case 40:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [[0, 33]]);
      }));
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }());
    return _this;
  }

  //This method is stubbed in the tests to avoid network request during unit tests.
  _createClass(ChoroplethLayer, [{
    key: "_makeJsonAjaxCall",
    value: function () {
      var _makeJsonAjaxCall2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              return _context2.abrupt("return", this._serviceSettings.getJsonForRegionLayer(this._layerConfig));
            case 1:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));
      function _makeJsonAjaxCall() {
        return _makeJsonAjaxCall2.apply(this, arguments);
      }
      return _makeJsonAjaxCall;
    }()
  }, {
    key: "_fetchCustomLayerData",
    value: function () {
      var _fetchCustomLayerData2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
        var services, indexSize, result, finalResult, featureCount;
        return _regeneratorRuntime().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              _context3.prev = 0;
              services = Object(_services__WEBPACK_IMPORTED_MODULE_9__["getServices"])(this._http);
              indexSize = this._uiSettings.get(_common__WEBPACK_IMPORTED_MODULE_10__["CUSTOM_VECTOR_MAP_MAX_SIZE_SETTING"]);
              _context3.next = 5;
              return services.getIndexData(this._layerName, indexSize);
            case 5:
              result = _context3.sent;
              finalResult = {
                type: 'FeatureCollection',
                features: []
              };
              for (featureCount = 0; featureCount < result.resp.hits.hits.length; featureCount++) {
                finalResult.features.push({
                  geometry: result.resp.hits.hits[featureCount]._source.location,
                  properties: removeKeys(result.resp.hits.hits[featureCount]._source),
                  type: 'Feature'
                });
              }
              return _context3.abrupt("return", finalResult);
            case 11:
              _context3.prev = 11;
              _context3.t0 = _context3["catch"](0);
              return _context3.abrupt("return", false);
            case 14:
            case "end":
              return _context3.stop();
          }
        }, _callee3, this, [[0, 11]]);
      }));
      function _fetchCustomLayerData() {
        return _fetchCustomLayerData2.apply(this, arguments);
      }
      return _fetchCustomLayerData;
    }()
  }, {
    key: "_invalidateJoin",
    value: function _invalidateJoin() {
      this._isJoinValid = false;
    }
  }, {
    key: "_doInnerJoin",
    value: function _doInnerJoin() {
      ChoroplethLayer._doInnerJoin(this._metrics, this._sortedFeatures, this._joinField);
      this._isJoinValid = true;
    }
  }, {
    key: "_setStyle",
    value: function _setStyle() {
      if (this._error || !this._loaded || !this._metrics || !this._joinField) {
        return;
      }
      if (!this._isJoinValid) {
        this._doInnerJoin();
        if (!this._showAllShapes) {
          var featureCollection = {
            type: 'FeatureCollection',
            features: this._sortedFeatures.filter(function (feature) {
              return feature.__osdJoinedMetric;
            })
          };
          this._leafletLayer.addData(featureCollection);
        }
      }
      var styler = this._makeChoroplethStyler();
      this._leafletLayer.setStyle(styler.leafletStyleFunction);
      if (this._metrics && this._metrics.length > 0) {
        var _getMinMax = getMinMax(this._metrics),
          min = _getMinMax.min,
          max = _getMinMax.max;
        this._legendColors = _maps_legacy_public__WEBPACK_IMPORTED_MODULE_7__["colorUtil"].getLegendColors(this._colorRamp);
        var quantizeDomain = min !== max ? [min, max] : d3__WEBPACK_IMPORTED_MODULE_2___default.a.scale.quantize().domain();
        this._legendQuantizer = d3__WEBPACK_IMPORTED_MODULE_2___default.a.scale.quantize().domain(quantizeDomain).range(this._legendColors);
      }
      this._boundsOfData = styler.getLeafletBounds();
      this.emit('styleChanged', {
        mismatches: styler.getMismatches()
      });
    }
  }, {
    key: "getUrl",
    value: function getUrl() {
      return this._layerName;
    }
  }, {
    key: "setTooltipFormatter",
    value: function setTooltipFormatter(tooltipFormatter, fieldFormatter, fieldName, metricLabel) {
      var _this2 = this;
      this._tooltipFormatter = function (geojsonFeature) {
        if (!_this2._metrics) {
          return '';
        }
        var match = _this2._metrics.find(function (bucket) {
          return compareLexicographically(bucket.term, geojsonFeature.properties[_this2._joinField]) === 0;
        });
        return tooltipFormatter(match, fieldFormatter, fieldName, metricLabel);
      };
    }
  }, {
    key: "setJoinField",
    value: function setJoinField(joinfield) {
      if (joinfield === this._joinField) {
        return;
      }
      this._joinField = joinfield;
      this._sortFeatures();
      this._setStyle();
    }
  }, {
    key: "cloneChoroplethLayerForNewData",
    value: function cloneChoroplethLayerForNewData(name, attribution, format, showAllData, meta, layerConfig, serviceSettings, leaflet, layerChosenByUser, http, uiSettings) {
      var clonedLayer = new ChoroplethLayer(name, attribution, format, showAllData, meta, layerConfig, serviceSettings, leaflet, layerChosenByUser, http, uiSettings);
      clonedLayer.setJoinField(this._joinField);
      clonedLayer.setColorRamp(this._colorRamp);
      clonedLayer.setLineWeight(this._lineWeight);
      clonedLayer.setTooltipFormatter(this._tooltipFormatter);
      if (this._metrics) {
        clonedLayer.setMetrics(this._metrics, this._valueFormatter, this._metricTitle);
      }
      return clonedLayer;
    }
  }, {
    key: "_sortFeatures",
    value: function _sortFeatures() {
      var _this3 = this;
      if (this._sortedFeatures && this._joinField) {
        this._sortedFeatures.sort(function (a, b) {
          var termA = a.properties[_this3._joinField];
          var termB = b.properties[_this3._joinField];
          return compareLexicographically(termA, termB);
        });
        this._invalidateJoin();
      }
    }
  }, {
    key: "whenDataLoaded",
    value: function whenDataLoaded() {
      return this._whenDataLoaded;
    }
  }, {
    key: "setLayerChosenByUser",
    value: function setLayerChosenByUser(layerChosenByUser) {
      this._layerChosenByUser = layerChosenByUser;
    }
  }, {
    key: "setVisParams",
    value: function setVisParams(visParams) {
      this._visParams = visParams;
    }
  }, {
    key: "setMetrics",
    value: function setMetrics(metrics, fieldFormatter, metricTitle) {
      this._metrics = metrics.slice();
      this._valueFormatter = fieldFormatter;
      this._metricTitle = metricTitle;
      this._metrics.sort(function (a, b) {
        return compareLexicographically(a.term, b.term);
      });
      this._invalidateJoin();
      this._setStyle();
    }
  }, {
    key: "setColorRamp",
    value: function setColorRamp(colorRamp) {
      if (lodash__WEBPACK_IMPORTED_MODULE_1___default.a.isEqual(colorRamp, this._colorRamp)) {
        return;
      }
      this._colorRamp = colorRamp;
      this._setStyle();
    }
  }, {
    key: "setLineWeight",
    value: function setLineWeight(lineWeight) {
      if (this._lineWeight === lineWeight) {
        return;
      }
      this._lineWeight = lineWeight;
      this._setStyle();
    }
  }, {
    key: "canReuseInstance",
    value: function canReuseInstance(name, showAllShapes) {
      return this._layerName === name && this._showAllShapes === showAllShapes;
    }
  }, {
    key: "canReuseInstanceForNewMetrics",
    value: function canReuseInstanceForNewMetrics(name, showAllShapes, newMetrics) {
      if (this._layerName !== name) {
        return false;
      }
      if (showAllShapes) {
        return this._showAllShapes === showAllShapes;
      }
      if (!this._metrics) {
        return;
      }
      var currentKeys = Object.keys(this._metrics);
      var newKeys = Object.keys(newMetrics);
      return lodash__WEBPACK_IMPORTED_MODULE_1___default.a.isEqual(currentKeys, newKeys);
    }
  }, {
    key: "getBounds",
    value: function getBounds() {
      var bounds = _get(_getPrototypeOf(ChoroplethLayer.prototype), "getBounds", this).call(this);
      return this._boundsOfData ? this._boundsOfData : bounds;
    }
  }, {
    key: "appendLegendContents",
    value: function appendLegendContents(jqueryDiv) {
      var _this4 = this;
      if (!this._legendColors || !this._legendQuantizer) {
        return;
      }
      var titleText = this._metricTitle;
      var $title = jquery__WEBPACK_IMPORTED_MODULE_0___default()('<div>').addClass('visMapLegend__title').text(titleText);
      jqueryDiv.append($title);
      this._legendColors.forEach(function (color) {
        var labelText = _this4._legendQuantizer.invertExtent(color).map(function (val) {
          return _this4._valueFormatter.convert(val);
        }).join(' – ');
        var label = jquery__WEBPACK_IMPORTED_MODULE_0___default()('<div>');
        var icon = jquery__WEBPACK_IMPORTED_MODULE_0___default()('<i>').css({
          background: color,
          'border-color': makeColorDarker(color)
        });
        var text = jquery__WEBPACK_IMPORTED_MODULE_0___default()('<span>').text(labelText);
        label.append(icon);
        label.append(text);
        jqueryDiv.append(label);
      });
    }
  }, {
    key: "_makeEmptyStyleFunction",
    value: function _makeEmptyStyleFunction() {
      var emptyStyle = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.assign({}, EMPTY_STYLE, {
        weight: this._lineWeight
      });
      return function () {
        return emptyStyle;
      };
    }
  }, {
    key: "_makeChoroplethStyler",
    value: function _makeChoroplethStyler() {
      var _this5 = this;
      var emptyStyle = this._makeEmptyStyleFunction();
      if (this._metrics.length === 0) {
        return {
          leafletStyleFunction: function leafletStyleFunction() {
            return emptyStyle();
          },
          getMismatches: function getMismatches() {
            return [];
          },
          getLeafletBounds: function getLeafletBounds() {
            return null;
          }
        };
      }
      var _getMinMax2 = getMinMax(this._metrics),
        min = _getMinMax2.min,
        max = _getMinMax2.max;

      // eslint-disable-next-line no-undef
      var boundsOfAllFeatures = new this._leaflet.LatLngBounds();
      return {
        leafletStyleFunction: function leafletStyleFunction(geojsonFeature) {
          var match = geojsonFeature.__osdJoinedMetric;
          if (!match) {
            return emptyStyle();
          }
          // eslint-disable-next-line no-undef
          var boundsOfFeature = _this5._leaflet.geoJson(geojsonFeature).getBounds();
          boundsOfAllFeatures.extend(boundsOfFeature);
          return {
            fillColor: getChoroplethColor(match.value, min, max, _this5._colorRamp),
            weight: _this5._lineWeight,
            opacity: 1,
            color: 'white',
            fillOpacity: 0.7
          };
        },
        /**
         * should not be called until getLeafletStyleFunction has been called
         * @return {Array}
         */
        getMismatches: function getMismatches() {
          var mismatches = _this5._metrics.slice();
          _this5._sortedFeatures.forEach(function (feature) {
            var index = mismatches.indexOf(feature.__osdJoinedMetric);
            if (index >= 0) {
              mismatches.splice(index, 1);
            }
          });
          return mismatches.map(function (b) {
            return b.term;
          });
        },
        getLeafletBounds: function getLeafletBounds() {
          return boundsOfAllFeatures.isValid() ? boundsOfAllFeatures : null;
        }
      };
    }
  }], [{
    key: "_doInnerJoin",
    value: function _doInnerJoin(sortedMetrics, sortedGeojsonFeatures, joinField) {
      var j = 0;
      for (var i = 0; i < sortedGeojsonFeatures.length; i++) {
        var property = sortedGeojsonFeatures[i].properties[joinField];
        sortedGeojsonFeatures[i].__osdJoinedMetric = null;
        var position = sortedMetrics.length ? compareLexicographically(property, sortedMetrics[j].term) : -1;
        if (position === -1) {
          //just need to cycle on
        } else if (position === 0) {
          sortedGeojsonFeatures[i].__osdJoinedMetric = sortedMetrics[j];
        } else if (position === 1) {
          //needs to catch up
          while (j < sortedMetrics.length) {
            var newTerm = sortedMetrics[j].term;
            var newPosition = compareLexicographically(newTerm, property);
            if (newPosition === -1) {
              //not far enough
            } else if (newPosition === 0) {
              sortedGeojsonFeatures[i].__osdJoinedMetric = sortedMetrics[j];
              break;
            } else if (newPosition === 1) {
              //too far!
              break;
            }
            if (j === sortedMetrics.length - 1) {
              //always keep a reference to the last metric
              break;
            } else {
              j++;
            }
          }
        }
      }
    }
  }]);
  return ChoroplethLayer;
}(_maps_legacy_public__WEBPACK_IMPORTED_MODULE_7__["OpenSearchDashboardsMapLayer"]);

//lexicographic compare
function compareLexicographically(termA, termB) {
  termA = typeof termA === 'string' ? termA : termA.toString();
  termB = typeof termB === 'string' ? termB : termB.toString();
  return termA.localeCompare(termB);
}
function makeColorDarker(color) {
  var amount = 1.3; //magic number, carry over from earlier
  return d3__WEBPACK_IMPORTED_MODULE_2___default.a.hcl(color).darker(amount).toString();
}
function getMinMax(data) {
  var min = data[0].value;
  var max = data[0].value;
  for (var i = 1; i < data.length; i += 1) {
    min = Math.min(data[i].value, min);
    max = Math.max(data[i].value, max);
  }
  return {
    min: min,
    max: max
  };
}
function getChoroplethColor(value, min, max, colorRamp) {
  if (min === max) {
    return _maps_legacy_public__WEBPACK_IMPORTED_MODULE_7__["colorUtil"].getColor(colorRamp, colorRamp.length - 1);
  }
  var fraction = (value - min) / (max - min);
  var index = Math.round(colorRamp.length * fraction) - 1;
  var i = Math.max(Math.min(colorRamp.length - 1, index), 0);
  return _maps_legacy_public__WEBPACK_IMPORTED_MODULE_7__["colorUtil"].getColor(colorRamp, i);
}
function removeKeys(myObj) {
  var array = ['id', 'location'];
  for (var index = 0; index < array.length; index++) {
    delete myObj[array[index]];
  }
  return myObj;
}

/***/ })

}]);
//# sourceMappingURL=regionMap.chunk.1.js.map