(window["tileMap_bundle_jsonpfunction"] = window["tileMap_bundle_jsonpfunction"] || []).push([[0],{

/***/ "./public/geohash_layer.js":
/*!*********************************!*\
  !*** ./public/geohash_layer.js ***!
  \*********************************/
/*! exports provided: GeohashLayer */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GeohashLayer", function() { return GeohashLayer; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _maps_legacy_public__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../maps_legacy/public */ "plugin/mapsLegacy/public");
/* harmony import */ var _maps_legacy_public__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_maps_legacy_public__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _markers_heatmap__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./markers/heatmap */ "./public/markers/heatmap.js");
/* harmony import */ var _markers_scaled_circles__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./markers/scaled_circles */ "./public/markers/scaled_circles.js");
/* harmony import */ var _markers_shaded_circles__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./markers/shaded_circles */ "./public/markers/shaded_circles.js");
/* harmony import */ var _markers_geohash_grid__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./markers/geohash_grid */ "./public/markers/geohash_grid.js");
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








var GeohashLayer = /*#__PURE__*/function (_OpenSearchDashboards) {
  _inherits(GeohashLayer, _OpenSearchDashboards);
  var _super = _createSuper(GeohashLayer);
  function GeohashLayer(featureCollection, featureCollectionMetaData, options, zoom, opensearchDashboardsMap, leaflet) {
    var _this;
    _classCallCheck(this, GeohashLayer);
    _this = _super.call(this);
    _this._featureCollection = featureCollection;
    _this._featureCollectionMetaData = featureCollectionMetaData;
    _this._geohashOptions = options;
    _this._zoom = zoom;
    _this._opensearchDashboardsMap = opensearchDashboardsMap;
    _this._leaflet = leaflet;
    var geojson = _this._leaflet.geoJson(_this._featureCollection);
    _this._bounds = geojson.getBounds();
    _this._createGeohashMarkers();
    _this._lastBounds = null;
    return _this;
  }
  _createClass(GeohashLayer, [{
    key: "_createGeohashMarkers",
    value: function _createGeohashMarkers() {
      var _this2 = this;
      var markerOptions = {
        isFilteredByCollar: this._geohashOptions.isFilteredByCollar,
        valueFormatter: this._geohashOptions.valueFormatter,
        tooltipFormatter: this._geohashOptions.tooltipFormatter,
        label: this._geohashOptions.label,
        colorRamp: this._geohashOptions.colorRamp
      };
      switch (this._geohashOptions.mapType) {
        case _maps_legacy_public__WEBPACK_IMPORTED_MODULE_2__["MapTypes"].ScaledCircleMarkers:
          this._geohashMarkers = new _markers_scaled_circles__WEBPACK_IMPORTED_MODULE_4__["ScaledCirclesMarkers"](this._featureCollection, this._featureCollectionMetaData, markerOptions, this._zoom, this._opensearchDashboardsMap, this._leaflet);
          break;
        case _maps_legacy_public__WEBPACK_IMPORTED_MODULE_2__["MapTypes"].ShadedCircleMarkers:
          this._geohashMarkers = new _markers_shaded_circles__WEBPACK_IMPORTED_MODULE_5__["ShadedCirclesMarkers"](this._featureCollection, this._featureCollectionMetaData, markerOptions, this._zoom, this._opensearchDashboardsMap, this._leaflet);
          break;
        case _maps_legacy_public__WEBPACK_IMPORTED_MODULE_2__["MapTypes"].ShadedGeohashGrid:
          this._geohashMarkers = new _markers_geohash_grid__WEBPACK_IMPORTED_MODULE_6__["GeohashGridMarkers"](this._featureCollection, this._featureCollectionMetaData, markerOptions, this._zoom, this._opensearchDashboardsMap, this._leaflet);
          break;
        case _maps_legacy_public__WEBPACK_IMPORTED_MODULE_2__["MapTypes"].Heatmap:
          var radius = 15;
          if (this._featureCollectionMetaData.geohashGridDimensionsAtEquator) {
            var minGridLength = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["min"])(this._featureCollectionMetaData.geohashGridDimensionsAtEquator);
            var metersPerPixel = this._opensearchDashboardsMap.getMetersPerPixel();
            radius = minGridLength / metersPerPixel / 2;
          }
          radius = radius * parseFloat(this._geohashOptions.heatmap.heatClusterSize);
          this._geohashMarkers = new _markers_heatmap__WEBPACK_IMPORTED_MODULE_3__["HeatmapMarkers"](this._featureCollection, {
            radius: radius,
            blur: radius,
            maxZoom: this._opensearchDashboardsMap.getZoomLevel(),
            minOpacity: 0.1,
            tooltipFormatter: this._geohashOptions.tooltipFormatter
          }, this._zoom, this._featureCollectionMetaData.max, this._leaflet);
          break;
        default:
          throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('tileMap.geohashLayer.mapTitle', {
            defaultMessage: '{mapType} mapType not recognized',
            values: {
              mapType: this._geohashOptions.mapType
            }
          }));
      }
      this._geohashMarkers.on('showTooltip', function (event) {
        return _this2.emit('showTooltip', event);
      });
      this._geohashMarkers.on('hideTooltip', function (event) {
        return _this2.emit('hideTooltip', event);
      });
      this._leafletLayer = this._geohashMarkers.getLeafletLayer();
    }
  }, {
    key: "appendLegendContents",
    value: function appendLegendContents(jqueryDiv) {
      return this._geohashMarkers.appendLegendContents(jqueryDiv);
    }
  }, {
    key: "movePointer",
    value: function movePointer() {
      var _this$_geohashMarkers;
      (_this$_geohashMarkers = this._geohashMarkers).movePointer.apply(_this$_geohashMarkers, arguments);
    }
  }, {
    key: "getBounds",
    value: function () {
      var _getBounds = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
        var geoHashBounds, northEast, southWest;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              if (!this._geohashOptions.fetchBounds) {
                _context.next = 8;
                break;
              }
              _context.next = 3;
              return this._geohashOptions.fetchBounds();
            case 3:
              geoHashBounds = _context.sent;
              if (!geoHashBounds) {
                _context.next = 8;
                break;
              }
              northEast = this._leaflet.latLng(geoHashBounds.top_left.lat, geoHashBounds.bottom_right.lon);
              southWest = this._leaflet.latLng(geoHashBounds.bottom_right.lat, geoHashBounds.top_left.lon);
              return _context.abrupt("return", this._leaflet.latLngBounds(southWest, northEast));
            case 8:
              return _context.abrupt("return", this._bounds);
            case 9:
            case "end":
              return _context.stop();
          }
        }, _callee, this);
      }));
      function getBounds() {
        return _getBounds.apply(this, arguments);
      }
      return getBounds;
    }()
  }, {
    key: "updateExtent",
    value: function updateExtent() {
      // Client-side filtering is only enabled when server-side filter is not used
      if (!this._geohashOptions.isFilteredByCollar) {
        var bounds = this._opensearchDashboardsMap.getLeafletBounds();
        if (!this._lastBounds || !this._lastBounds.equals(bounds)) {
          //this removal is required to trigger the bounds filter again
          this._opensearchDashboardsMap.removeLayer(this);
          this._createGeohashMarkers();
          this._opensearchDashboardsMap.addLayer(this);
        }
        this._lastBounds = bounds;
      }
    }
  }, {
    key: "isReusable",
    value: function isReusable(options) {
      if (Object(lodash__WEBPACK_IMPORTED_MODULE_0__["isEqual"])(this._geohashOptions, options)) {
        return true;
      }

      //check if any impacts leaflet styler function
      if (this._geohashOptions.colorRamp !== options.colorRamp) {
        return false;
      } else if (this._geohashOptions.mapType !== options.mapType) {
        return false;
      } else if (this._geohashOptions.mapType === 'Heatmap' && !Object(lodash__WEBPACK_IMPORTED_MODULE_0__["isEqual"])(this._geohashOptions.heatmap, options)) {
        return false;
      } else {
        return true;
      }
    }
  }]);
  return GeohashLayer;
}(_maps_legacy_public__WEBPACK_IMPORTED_MODULE_2__["OpenSearchDashboardsMapLayer"]);

/***/ }),

/***/ "./public/markers/geohash_grid.js":
/*!****************************************!*\
  !*** ./public/markers/geohash_grid.js ***!
  \****************************************/
/*! exports provided: GeohashGridMarkers */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GeohashGridMarkers", function() { return GeohashGridMarkers; });
/* harmony import */ var _scaled_circles__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./scaled_circles */ "./public/markers/scaled_circles.js");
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


var GeohashGridMarkers = /*#__PURE__*/function (_ScaledCirclesMarkers) {
  _inherits(GeohashGridMarkers, _ScaledCirclesMarkers);
  var _super = _createSuper(GeohashGridMarkers);
  function GeohashGridMarkers() {
    _classCallCheck(this, GeohashGridMarkers);
    return _super.apply(this, arguments);
  }
  _createClass(GeohashGridMarkers, [{
    key: "getMarkerFunction",
    value: function getMarkerFunction() {
      var _this = this;
      return function (feature) {
        var geohashRect = feature.properties.geohash_meta.rectangle;
        // get bounds from northEast[3] and southWest[1]
        // corners in geohash rectangle
        var corners = [[geohashRect[3][0], geohashRect[3][1]], [geohashRect[1][0], geohashRect[1][1]]];
        return _this._leaflet.rectangle(corners);
      };
    }
  }]);
  return GeohashGridMarkers;
}(_scaled_circles__WEBPACK_IMPORTED_MODULE_0__["ScaledCirclesMarkers"]);

/***/ }),

/***/ "./public/markers/heatmap.js":
/*!***********************************!*\
  !*** ./public/markers/heatmap.js ***!
  \***********************************/
/*! exports provided: HeatmapMarkers */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HeatmapMarkers", function() { return HeatmapMarkers; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var events__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! events */ "../../../node_modules/node-libs-browser/node_modules/events/events.js");
/* harmony import */ var events__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(events__WEBPACK_IMPORTED_MODULE_2__);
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





/**
 * Map overlay: canvas layer with leaflet.heat plugin
 *
 * @param map {Leaflet Object}
 * @param geoJson {geoJson Object}
 * @param params {Object}
 */
var HeatmapMarkers = /*#__PURE__*/function (_EventEmitter) {
  _inherits(HeatmapMarkers, _EventEmitter);
  var _super = _createSuper(HeatmapMarkers);
  function HeatmapMarkers(featureCollection, options, zoom, max, leaflet) {
    var _this;
    _classCallCheck(this, HeatmapMarkers);
    _this = _super.call(this);
    _this._geojsonFeatureCollection = featureCollection;
    var points = dataToHeatArray(featureCollection, max);
    _this._leafletLayer = new leaflet.HeatLayer(points, options);
    _this._tooltipFormatter = options.tooltipFormatter;
    _this._zoom = zoom;
    _this._disableTooltips = false;
    _this._getLatLng = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.memoize(function (feature) {
      return leaflet.latLng(feature.geometry.coordinates[1], feature.geometry.coordinates[0]);
    }, function (feature) {
      // turn coords into a string for the memoize cache
      return [feature.geometry.coordinates[1], feature.geometry.coordinates[0]].join(',');
    });
    _this._addTooltips();
    return _this;
  }
  _createClass(HeatmapMarkers, [{
    key: "getBounds",
    value: function getBounds() {
      return this._leafletLayer.getBounds();
    }
  }, {
    key: "getLeafletLayer",
    value: function getLeafletLayer() {
      return this._leafletLayer;
    }
  }, {
    key: "appendLegendContents",
    value: function appendLegendContents() {}
  }, {
    key: "movePointer",
    value: function movePointer(type, event) {
      if (type === 'mousemove') {
        this._debounceMoveMoveLocation(event);
      } else if (type === 'mouseout') {
        this.emit('hideTooltip');
      } else if (type === 'mousedown') {
        this._disableTooltips = true;
        this.emit('hideTooltip');
      } else if (type === 'mouseup') {
        this._disableTooltips = false;
      }
    }
  }, {
    key: "_addTooltips",
    value: function _addTooltips() {
      var _this2 = this;
      var mouseMoveLocation = function mouseMoveLocation(e) {
        if (!_this2._geojsonFeatureCollection.features.length || _this2._disableTooltips) {
          _this2.emit('hideTooltip');
          return;
        }
        var feature = _this2._nearestFeature(e.latlng);
        if (_this2._tooltipProximity(e.latlng, feature)) {
          var content = _this2._tooltipFormatter(feature);
          if (!content) {
            return;
          }
          _this2.emit('showTooltip', {
            content: content,
            position: e.latlng
          });
        } else {
          _this2.emit('hideTooltip');
        }
      };
      this._debounceMoveMoveLocation = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.debounce(mouseMoveLocation.bind(this), 15, {
        leading: true,
        trailing: false
      });
    }

    /**
     * Finds nearest feature in mapData to event latlng
     *
     * @method _nearestFeature
     * @param latLng {Leaflet latLng}
     * @return nearestPoint {Leaflet latLng}
     */
  }, {
    key: "_nearestFeature",
    value: function _nearestFeature(latLng) {
      var self = this;
      var nearest;
      if (latLng.lng < -180 || latLng.lng > 180) {
        return;
      }
      lodash__WEBPACK_IMPORTED_MODULE_0___default.a.reduce(this._geojsonFeatureCollection.features, function (distance, feature) {
        var featureLatLng = self._getLatLng(feature);
        var dist = latLng.distanceTo(featureLatLng);
        if (dist < distance) {
          nearest = feature;
          return dist;
        }
        return distance;
      }, Infinity);
      return nearest;
    }

    /**
     * display tooltip if feature is close enough to event latlng
     *
     * @method _tooltipProximity
     * @param latlng {Leaflet latLng  Object}
     * @param feature {geoJson Object}
     * @return {Boolean}
     */
  }, {
    key: "_tooltipProximity",
    value: function _tooltipProximity(latlng, feature) {
      if (!feature) return;
      var showTip = false;
      var featureLatLng = this._getLatLng(feature);

      // zoomScale takes map zoom and returns proximity value for tooltip display
      // domain (input values) is map zoom (min 1 and max 18)
      // range (output values) is distance in meters
      // used to compare proximity of event latlng to feature latlng
      var zoomScale = d3__WEBPACK_IMPORTED_MODULE_1___default.a.scale.linear().domain([1, 4, 7, 10, 13, 16, 18]).range([1000000, 300000, 100000, 15000, 2000, 150, 50]);
      var proximity = zoomScale(this._zoom);
      var distance = latlng.distanceTo(featureLatLng);

      // maxLngDif is max difference in longitudes
      // to prevent feature tooltip from appearing 360°
      // away from event latlng
      var maxLngDif = 40;
      var lngDif = Math.abs(latlng.lng - featureLatLng.lng);
      if (distance < proximity && lngDif < maxLngDif) {
        showTip = true;
      }
      d3__WEBPACK_IMPORTED_MODULE_1___default.a.scale.pow().exponent(0.2).domain([1, 18]).range([1500000, 50]);
      return showTip;
    }
  }]);
  return HeatmapMarkers;
}(events__WEBPACK_IMPORTED_MODULE_2__["EventEmitter"]);

/**
 * returns normalized data for heat map intensity
 *
 * @method dataToHeatArray
 * @param featureCollection {Array}
 * @return {Array}
 */
function dataToHeatArray(featureCollection, max) {
  return featureCollection.features.map(function (feature) {
    var lat = feature.geometry.coordinates[1];
    var lng = feature.geometry.coordinates[0];
    // show bucket value normalized to max value
    var heatIntensity = feature.properties.value / max;
    return [lat, lng, heatIntensity];
  });
}

/***/ }),

/***/ "./public/markers/scaled_circles.js":
/*!******************************************!*\
  !*** ./public/markers/scaled_circles.js ***!
  \******************************************/
/*! exports provided: ScaledCirclesMarkers */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ScaledCirclesMarkers", function() { return ScaledCirclesMarkers; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var events__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! events */ "../../../node_modules/node-libs-browser/node_modules/events/events.js");
/* harmony import */ var events__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(events__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _maps_legacy_public__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../maps_legacy/public */ "plugin/mapsLegacy/public");
/* harmony import */ var _maps_legacy_public__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_maps_legacy_public__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _charts_public__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../charts/public */ "plugin/charts/public");
/* harmony import */ var _charts_public__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_charts_public__WEBPACK_IMPORTED_MODULE_5__);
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







var ScaledCirclesMarkers = /*#__PURE__*/function (_EventEmitter) {
  _inherits(ScaledCirclesMarkers, _EventEmitter);
  var _super = _createSuper(ScaledCirclesMarkers);
  function ScaledCirclesMarkers(featureCollection, featureCollectionMetaData, options, targetZoom, opensearchDasbhoardsMap, leaflet) {
    var _this;
    _classCallCheck(this, ScaledCirclesMarkers);
    _this = _super.call(this);
    _this._featureCollection = featureCollection;
    _this._featureCollectionMetaData = featureCollectionMetaData;
    _this._zoom = targetZoom;
    _this._valueFormatter = options.valueFormatter || function (x) {
      x;
    };
    _this._tooltipFormatter = options.tooltipFormatter || function (x) {
      x;
    };
    _this._label = options.label;
    _this._colorRamp = options.colorRamp;
    _this._legendColors = null;
    _this._legendQuantizer = null;
    _this._leaflet = leaflet;
    _this._popups = [];
    var layerOptions = {
      pointToLayer: _this.getMarkerFunction(),
      style: _this.getStyleFunction(),
      onEachFeature: function onEachFeature(feature, layer) {
        _this._bindPopup(feature, layer);
      }
    };
    // Filter leafletlayer on client when results are not filtered on the server
    if (!options.isFilteredByCollar) {
      layerOptions.filter = function (feature) {
        var bucketRectBounds = feature.properties.geohash_meta.rectangle;
        return opensearchDasbhoardsMap.isInside(bucketRectBounds);
      };
    }
    _this._leafletLayer = _this._leaflet.geoJson(null, layerOptions);
    _this._leafletLayer.addData(_this._featureCollection);
    return _this;
  }
  _createClass(ScaledCirclesMarkers, [{
    key: "getLeafletLayer",
    value: function getLeafletLayer() {
      return this._leafletLayer;
    }
  }, {
    key: "getStyleFunction",
    value: function getStyleFunction() {
      var min = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.get(this._featureCollectionMetaData, 'min', 0);
      var max = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.get(this._featureCollectionMetaData, 'max', 1);
      var quantizeDomain = min !== max ? [min, max] : d3__WEBPACK_IMPORTED_MODULE_1___default.a.scale.quantize().domain();
      this._legendColors = this.getLegendColors();
      this._legendQuantizer = d3__WEBPACK_IMPORTED_MODULE_1___default.a.scale.quantize().domain(quantizeDomain).range(this._legendColors);
      return makeStyleFunction(this._legendColors, quantizeDomain);
    }
  }, {
    key: "movePointer",
    value: function movePointer() {}
  }, {
    key: "getLabel",
    value: function getLabel() {
      if (this._popups.length) {
        return this._label;
      }
      return '';
    }
  }, {
    key: "appendLegendContents",
    value: function appendLegendContents(jqueryDiv) {
      var _this2 = this;
      if (!this._legendColors || !this._legendQuantizer) {
        return;
      }
      var titleText = this.getLabel();
      var $title = jquery__WEBPACK_IMPORTED_MODULE_2___default()('<div>').addClass('visMapLegend__title').text(titleText);
      jqueryDiv.append($title);
      this._legendColors.forEach(function (color) {
        var labelText = _this2._legendQuantizer.invertExtent(color).map(_this2._valueFormatter).join(' – ');
        var label = jquery__WEBPACK_IMPORTED_MODULE_2___default()('<div>');
        var icon = jquery__WEBPACK_IMPORTED_MODULE_2___default()('<i>').css({
          background: color,
          'border-color': makeColorDarker(color)
        });
        var text = jquery__WEBPACK_IMPORTED_MODULE_2___default()('<span>').text(labelText);
        label.append(icon);
        label.append(text);
        jqueryDiv.append(label);
      });
    }

    /**
     * Binds popup and events to each feature on map
     *
     * @method bindPopup
     * @param feature {Object}
     * @param layer {Object}
     * return {undefined}
     */
  }, {
    key: "_bindPopup",
    value: function _bindPopup(feature, layer) {
      var _this3 = this;
      var popup = layer.on({
        mouseover: function mouseover(e) {
          var layer = e.target;
          // bring layer to front if not older browser
          if (!_this3._leaflet.Browser.ie && !_this3._leaflet.Browser.opera) {
            layer.bringToFront();
          }
          _this3._showTooltip(feature);
        },
        mouseout: function mouseout() {
          _this3.emit('hideTooltip');
        }
      });
      this._popups.push(popup);
    }

    /**
     * Checks if event latlng is within bounds of mapData
     * features and shows tooltip for that feature
     *
     * @method _showTooltip
     * @param feature {LeafletFeature}
     * @return undefined
     */
  }, {
    key: "_showTooltip",
    value: function _showTooltip(feature) {
      var content = this._tooltipFormatter(feature);
      if (!content) {
        return;
      }
      var latLng = this._leaflet.latLng(feature.geometry.coordinates[1], feature.geometry.coordinates[0]);
      this.emit('showTooltip', {
        content: content,
        position: latLng
      });
    }
  }, {
    key: "getMarkerFunction",
    value: function getMarkerFunction() {
      var _this4 = this;
      var scaleFactor = 0.6;
      return function (feature, latlng) {
        var value = feature.properties.value;
        var scaledRadius = _this4._radiusScale(value) * scaleFactor;
        return _this4._leaflet.circleMarker(latlng).setRadius(scaledRadius);
      };
    }

    /**
     * radiusScale returns a number for scaled circle markers
     * for relative sizing of markers
     *
     * @method _radiusScale
     * @param value {Number}
     * @return {Number}
     */
  }, {
    key: "_radiusScale",
    value: function _radiusScale(value) {
      //magic numbers
      var precisionBiasBase = 5;
      var precisionBiasNumerator = 200;
      var precision = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.max(this._featureCollection.features.map(function (feature) {
        return String(feature.properties.geohash).length;
      }));
      var pct = Math.abs(value) / Math.abs(this._featureCollectionMetaData.max);
      var zoomRadius = 0.5 * Math.pow(2, this._zoom);
      var precisionScale = precisionBiasNumerator / Math.pow(precisionBiasBase, precision);

      // square root value percentage
      return Math.pow(pct, 0.5) * zoomRadius * precisionScale;
    }
  }, {
    key: "getBounds",
    value: function getBounds() {
      return this._leafletLayer.getBounds();
    }
  }, {
    key: "getLegendColors",
    value: function getLegendColors() {
      var colorRamp = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.get(_charts_public__WEBPACK_IMPORTED_MODULE_5__["truncatedColorMaps"][this._colorRamp], 'value');
      return _maps_legacy_public__WEBPACK_IMPORTED_MODULE_4__["colorUtil"].getLegendColors(colorRamp);
    }
  }]);
  return ScaledCirclesMarkers;
}(events__WEBPACK_IMPORTED_MODULE_3__["EventEmitter"]);
function makeColorDarker(color) {
  var amount = 1.3; //magic number, carry over from earlier
  return d3__WEBPACK_IMPORTED_MODULE_1___default.a.hcl(color).darker(amount).toString();
}
function makeStyleFunction(legendColors, quantizeDomain) {
  var legendQuantizer = d3__WEBPACK_IMPORTED_MODULE_1___default.a.scale.quantize().domain(quantizeDomain).range(legendColors);
  return function (feature) {
    var value = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.get(feature, 'properties.value');
    var color = legendQuantizer(value);
    return {
      fillColor: color,
      color: makeColorDarker(color),
      weight: 1.5,
      opacity: 1,
      fillOpacity: 0.75
    };
  };
}

/***/ }),

/***/ "./public/markers/shaded_circles.js":
/*!******************************************!*\
  !*** ./public/markers/shaded_circles.js ***!
  \******************************************/
/*! exports provided: ShadedCirclesMarkers */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ShadedCirclesMarkers", function() { return ShadedCirclesMarkers; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _scaled_circles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./scaled_circles */ "./public/markers/scaled_circles.js");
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



var ShadedCirclesMarkers = /*#__PURE__*/function (_ScaledCirclesMarkers) {
  _inherits(ShadedCirclesMarkers, _ScaledCirclesMarkers);
  var _super = _createSuper(ShadedCirclesMarkers);
  function ShadedCirclesMarkers() {
    _classCallCheck(this, ShadedCirclesMarkers);
    return _super.apply(this, arguments);
  }
  _createClass(ShadedCirclesMarkers, [{
    key: "getMarkerFunction",
    value: function getMarkerFunction() {
      var _this = this;
      // multiplier to reduce size of all circles
      var scaleFactor = 0.8;
      return function (feature, latlng) {
        var radius = _this._geohashMinDistance(feature) * scaleFactor;
        return _this._leaflet.circle(latlng, radius);
      };
    }

    /**
     * _geohashMinDistance returns a min distance in meters for sizing
     * circle markers to fit within geohash grid rectangle
     *
     * @method _geohashMinDistance
     * @param feature {Object}
     * @return {Number}
     */
  }, {
    key: "_geohashMinDistance",
    value: function _geohashMinDistance(feature) {
      var centerPoint = feature.properties.geohash_meta.center;
      var geohashRect = feature.properties.geohash_meta.rectangle;

      // centerPoint is an array of [lat, lng]
      // geohashRect is the 4 corners of the geoHash rectangle
      //   an array that starts at the southwest corner and proceeds
      //   clockwise, each value being an array of [lat, lng]

      // center lat and southeast lng
      var east = this._leaflet.latLng([centerPoint[0], geohashRect[2][1]]);
      // southwest lat and center lng
      var north = this._leaflet.latLng([geohashRect[3][0], centerPoint[1]]);

      // get latLng of geohash center point
      var center = this._leaflet.latLng([centerPoint[0], centerPoint[1]]);

      // get smallest radius at center of geohash grid rectangle
      var eastRadius = Math.floor(center.distanceTo(east));
      var northRadius = Math.floor(center.distanceTo(north));
      return lodash__WEBPACK_IMPORTED_MODULE_0___default.a.min([eastRadius, northRadius]);
    }
  }]);
  return ShadedCirclesMarkers;
}(_scaled_circles__WEBPACK_IMPORTED_MODULE_1__["ScaledCirclesMarkers"]);

/***/ })

}]);
//# sourceMappingURL=tileMap.chunk.0.js.map