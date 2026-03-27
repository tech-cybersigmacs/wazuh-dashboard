(window["discover_bundle_jsonpfunction"] = window["discover_bundle_jsonpfunction"] || []).push([[4],{

/***/ "../../../node_modules/@elastic/datemath/target/index.js":
/*!***********************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/@elastic/datemath/target/index.js ***!
  \***********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;

var _moment = _interopRequireDefault(__webpack_require__(/*! moment */ "moment"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }

function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }

function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(n); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && Symbol.iterator in Object(iter)) return Array.from(iter); }

function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

var unitsMap = {
  ms: {
    weight: 1,
    type: 'fixed',
    base: 1
  },
  s: {
    weight: 2,
    type: 'fixed',
    base: 1000
  },
  m: {
    weight: 3,
    type: 'mixed',
    base: 1000 * 60
  },
  h: {
    weight: 4,
    type: 'mixed',
    base: 1000 * 60 * 60
  },
  d: {
    weight: 5,
    type: 'mixed',
    base: 1000 * 60 * 60 * 24
  },
  w: {
    weight: 6,
    type: 'calendar',
    base: NaN
  },
  M: {
    weight: 7,
    type: 'calendar',
    base: NaN
  },
  // q: { weight: 8, type: 'calendar' }, // TODO: moment duration does not support quarter
  y: {
    weight: 9,
    type: 'calendar',
    base: NaN
  }
};
var units = Object.keys(unitsMap).sort(function (a, b) {
  return unitsMap[b].weight - unitsMap[a].weight;
});

var unitsDesc = _toConsumableArray(units);

var unitsAsc = _toConsumableArray(units).reverse();

var isDate = function isDate(d) {
  return Object.prototype.toString.call(d) === '[object Date]';
};

var isValidDate = function isValidDate(d) {
  return isDate(d) && !isNaN(d.valueOf());
};
/*
 * This is a simplified version of elasticsearch's date parser.
 * If you pass in a momentjs instance as the third parameter the calculation
 * will be done using this (and its locale settings) instead of the one bundled
 * with this library.
 */


function parse(text) {
  var _ref = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
      _ref$roundUp = _ref.roundUp,
      roundUp = _ref$roundUp === void 0 ? false : _ref$roundUp,
      _ref$momentInstance = _ref.momentInstance,
      momentInstance = _ref$momentInstance === void 0 ? _moment.default : _ref$momentInstance,
      forceNow = _ref.forceNow;

  if (!text) return undefined;
  if (momentInstance.isMoment(text)) return text;
  if (isDate(text)) return momentInstance(text);

  if (forceNow !== undefined && !isValidDate(forceNow)) {
    throw new Error('forceNow must be a valid Date');
  }

  var time;
  var mathString = '';
  var index;
  var parseString;

  if (text.substring(0, 3) === 'now') {
    time = momentInstance(forceNow);
    mathString = text.substring('now'.length);
  } else {
    index = text.indexOf('||');

    if (index === -1) {
      parseString = text;
      mathString = ''; // nothing else
    } else {
      parseString = text.substring(0, index);
      mathString = text.substring(index + 2);
    } // We're going to just require ISO8601 timestamps, k?


    time = momentInstance(parseString);
  }

  if (!mathString.length) {
    return time;
  }

  return parseDateMath(mathString, time, roundUp);
}

function parseDateMath(mathString, time, roundUp) {
  var dateTime = time;
  var len = mathString.length;
  var i = 0;

  while (i < len) {
    var c = mathString.charAt(i++);
    var type = void 0;
    var num = void 0;
    var unit = void 0;

    if (c === '/') {
      type = 0;
    } else if (c === '+') {
      type = 1;
    } else if (c === '-') {
      type = 2;
    } else {
      return;
    }

    if (isNaN(mathString.charAt(i))) {
      num = 1;
    } else if (mathString.length === 2) {
      num = mathString.charAt(i);
    } else {
      var numFrom = i;

      while (!isNaN(mathString.charAt(i))) {
        i++;
        if (i >= len) return;
      }

      num = parseInt(mathString.substring(numFrom, i), 10);
    }

    if (type === 0) {
      // rounding is only allowed on whole, single, units (eg M or 1M, not 0.5M or 2M)
      if (num !== 1) {
        return;
      }
    }

    unit = mathString.charAt(i++); // append additional characters in the unit

    for (var j = i; j < len; j++) {
      var unitChar = mathString.charAt(i);

      if (/[a-z]/i.test(unitChar)) {
        unit += unitChar;
        i++;
      } else {
        break;
      }
    }

    if (units.indexOf(unit) === -1) {
      return;
    } else {
      if (type === 0) {
        if (roundUp) dateTime.endOf(unit);else dateTime.startOf(unit);
      } else if (type === 1) {
        dateTime.add(num, unit);
      } else if (type === 2) {
        dateTime.subtract(num, unit);
      }
    }
  }

  return dateTime;
}

var _default = {
  parse: parse,
  unitsMap: Object.freeze(unitsMap),
  units: Object.freeze(units),
  unitsAsc: Object.freeze(unitsAsc),
  unitsDesc: Object.freeze(unitsDesc)
};
exports.default = _default;
module.exports = exports.default;

/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field.scss?v7dark":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/comment-stripper??ref--6-oneOf-0-3!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./public/application/components/sidebar/discover_field.scss?v7dark ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSidebarItem__fieldPopoverPanel{min-width:260px;max-width:300px}.dscSidebarField__actionButton{opacity:0;transition:opacity 150ms}@media only screen and (max-width: 574px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 575px)and (max-width: 767px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 768px)and (max-width: 991px){.dscSidebarField__actionButton{opacity:1}}.dscSidebarField:hover .dscSidebarField__actionButton,.dscSidebarField:focus .dscSidebarField__actionButton,.dscSidebarField .dscSidebarField__actionButton:focus{opacity:1}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_field.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,6DAA6D,wBAAwB,CAAC,kJAAkJ,wBAAwB,CAAC,+EAA+E,uBAAuB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,mCAAmC,eAAe,CAAC,eAAe,CAAC,+BAA+B,SAAS,CAAC,wBAAwB,CAAC,0CAA0C,+BAA+B,SAAS,CAAC,CAAC,gEAAgE,+BAA+B,SAAS,CAAC,CAAC,gEAAgE,+BAA+B,SAAS,CAAC,CAAC,kKAAkK,SAAS","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSidebarItem__fieldPopoverPanel{min-width:260px;max-width:300px}.dscSidebarField__actionButton{opacity:0;transition:opacity 150ms}@media only screen and (max-width: 574px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 575px)and (max-width: 767px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 768px)and (max-width: 991px){.dscSidebarField__actionButton{opacity:1}}.dscSidebarField:hover .dscSidebarField__actionButton,.dscSidebarField:focus .dscSidebarField__actionButton,.dscSidebarField .dscSidebarField__actionButton:focus{opacity:1}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field.scss?v7light":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/comment-stripper??ref--6-oneOf-1-3!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./public/application/components/sidebar/discover_field.scss?v7light ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSidebarItem__fieldPopoverPanel{min-width:260px;max-width:300px}.dscSidebarField__actionButton{opacity:0;transition:opacity 150ms}@media only screen and (max-width: 574px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 575px)and (max-width: 767px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 768px)and (max-width: 991px){.dscSidebarField__actionButton{opacity:1}}.dscSidebarField:hover .dscSidebarField__actionButton,.dscSidebarField:focus .dscSidebarField__actionButton,.dscSidebarField .dscSidebarField__actionButton:focus{opacity:1}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_field.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,6DAA6D,wBAAwB,CAAC,kJAAkJ,wBAAwB,CAAC,+EAA+E,uBAAuB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,mCAAmC,eAAe,CAAC,eAAe,CAAC,+BAA+B,SAAS,CAAC,wBAAwB,CAAC,0CAA0C,+BAA+B,SAAS,CAAC,CAAC,gEAAgE,+BAA+B,SAAS,CAAC,CAAC,gEAAgE,+BAA+B,SAAS,CAAC,CAAC,kKAAkK,SAAS","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSidebarItem__fieldPopoverPanel{min-width:260px;max-width:300px}.dscSidebarField__actionButton{opacity:0;transition:opacity 150ms}@media only screen and (max-width: 574px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 575px)and (max-width: 767px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 768px)and (max-width: 991px){.dscSidebarField__actionButton{opacity:1}}.dscSidebarField:hover .dscSidebarField__actionButton,.dscSidebarField:focus .dscSidebarField__actionButton,.dscSidebarField .dscSidebarField__actionButton:focus{opacity:1}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field.scss?v8dark":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/comment-stripper??ref--6-oneOf-2-3!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./public/application/components/sidebar/discover_field.scss?v8dark ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSidebarItem__fieldPopoverPanel{min-width:260px;max-width:300px}.dscSidebarField__actionButton{opacity:0;transition:opacity 150ms}@media only screen and (max-width: 574px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 575px)and (max-width: 767px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 768px)and (max-width: 991px){.dscSidebarField__actionButton{opacity:1}}.dscSidebarField:hover .dscSidebarField__actionButton,.dscSidebarField:focus .dscSidebarField__actionButton,.dscSidebarField .dscSidebarField__actionButton:focus{opacity:1}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_field.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,6DAA6D,wBAAwB,CAAC,kJAAkJ,wBAAwB,CAAC,+EAA+E,uBAAuB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,mCAAmC,eAAe,CAAC,eAAe,CAAC,+BAA+B,SAAS,CAAC,wBAAwB,CAAC,0CAA0C,+BAA+B,SAAS,CAAC,CAAC,gEAAgE,+BAA+B,SAAS,CAAC,CAAC,gEAAgE,+BAA+B,SAAS,CAAC,CAAC,kKAAkK,SAAS","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSidebarItem__fieldPopoverPanel{min-width:260px;max-width:300px}.dscSidebarField__actionButton{opacity:0;transition:opacity 150ms}@media only screen and (max-width: 574px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 575px)and (max-width: 767px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 768px)and (max-width: 991px){.dscSidebarField__actionButton{opacity:1}}.dscSidebarField:hover .dscSidebarField__actionButton,.dscSidebarField:focus .dscSidebarField__actionButton,.dscSidebarField .dscSidebarField__actionButton:focus{opacity:1}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field.scss?v8light":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/comment-stripper??ref--6-oneOf-3-3!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./public/application/components/sidebar/discover_field.scss?v8light ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSidebarItem__fieldPopoverPanel{min-width:260px;max-width:300px}.dscSidebarField__actionButton{opacity:0;transition:opacity 150ms}@media only screen and (max-width: 574px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 575px)and (max-width: 767px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 768px)and (max-width: 991px){.dscSidebarField__actionButton{opacity:1}}.dscSidebarField:hover .dscSidebarField__actionButton,.dscSidebarField:focus .dscSidebarField__actionButton,.dscSidebarField .dscSidebarField__actionButton:focus{opacity:1}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_field.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,6DAA6D,wBAAwB,CAAC,kJAAkJ,wBAAwB,CAAC,+EAA+E,uBAAuB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,mCAAmC,eAAe,CAAC,eAAe,CAAC,+BAA+B,SAAS,CAAC,wBAAwB,CAAC,0CAA0C,+BAA+B,SAAS,CAAC,CAAC,gEAAgE,+BAA+B,SAAS,CAAC,CAAC,gEAAgE,+BAA+B,SAAS,CAAC,CAAC,kKAAkK,SAAS","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSidebarItem__fieldPopoverPanel{min-width:260px;max-width:300px}.dscSidebarField__actionButton{opacity:0;transition:opacity 150ms}@media only screen and (max-width: 574px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 575px)and (max-width: 767px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 768px)and (max-width: 991px){.dscSidebarField__actionButton{opacity:1}}.dscSidebarField:hover .dscSidebarField__actionButton,.dscSidebarField:focus .dscSidebarField__actionButton,.dscSidebarField .dscSidebarField__actionButton:focus{opacity:1}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field_bucket.scss?v7dark":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/comment-stripper??ref--6-oneOf-0-3!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./public/application/components/sidebar/discover_field_bucket.scss?v7dark ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscFieldDetails__barContainer{min-width:0}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_field_bucket.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,6DAA6D,wBAAwB,CAAC,kJAAkJ,wBAAwB,CAAC,+EAA+E,uBAAuB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,+BAA+B,WAAW","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscFieldDetails__barContainer{min-width:0}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field_bucket.scss?v7light":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/comment-stripper??ref--6-oneOf-1-3!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./public/application/components/sidebar/discover_field_bucket.scss?v7light ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscFieldDetails__barContainer{min-width:0}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_field_bucket.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,6DAA6D,wBAAwB,CAAC,kJAAkJ,wBAAwB,CAAC,+EAA+E,uBAAuB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,+BAA+B,WAAW","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscFieldDetails__barContainer{min-width:0}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field_bucket.scss?v8dark":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/comment-stripper??ref--6-oneOf-2-3!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./public/application/components/sidebar/discover_field_bucket.scss?v8dark ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscFieldDetails__barContainer{min-width:0}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_field_bucket.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,6DAA6D,wBAAwB,CAAC,kJAAkJ,wBAAwB,CAAC,+EAA+E,uBAAuB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,+BAA+B,WAAW","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscFieldDetails__barContainer{min-width:0}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field_bucket.scss?v8light":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/comment-stripper??ref--6-oneOf-3-3!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./public/application/components/sidebar/discover_field_bucket.scss?v8light ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscFieldDetails__barContainer{min-width:0}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_field_bucket.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,6DAA6D,wBAAwB,CAAC,kJAAkJ,wBAAwB,CAAC,+EAA+E,uBAAuB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,+BAA+B,WAAW","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscFieldDetails__barContainer{min-width:0}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_sidebar.scss?v7dark":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/comment-stripper??ref--6-oneOf-0-3!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./public/application/components/sidebar/discover_sidebar.scss?v7dark ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSideBar_fieldGroup{width:100%}.dscSideBar_fieldGroup .euiButtonEmpty__content{justify-content:flex-end}.dscSidebar__item:hover,.dscSidebar__item:focus{background-color:#25262e;padding-left:4px;margin-left:-4px}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_sidebar.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,6DAA6D,wBAAwB,CAAC,kJAAkJ,wBAAwB,CAAC,+EAA+E,uBAAuB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,uBAAuB,UAAU,CAAC,gDAAgD,wBAAwB,CAAC,gDAAgD,wBAAwB,CAAC,gBAAgB,CAAC,gBAAgB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSideBar_fieldGroup{width:100%}.dscSideBar_fieldGroup .euiButtonEmpty__content{justify-content:flex-end}.dscSidebar__item:hover,.dscSidebar__item:focus{background-color:#25262e;padding-left:4px;margin-left:-4px}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_sidebar.scss?v7light":
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/comment-stripper??ref--6-oneOf-1-3!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./public/application/components/sidebar/discover_sidebar.scss?v7light ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSideBar_fieldGroup{width:100%}.dscSideBar_fieldGroup .euiButtonEmpty__content{justify-content:flex-end}.dscSidebar__item:hover,.dscSidebar__item:focus{background-color:#f5f7fa;padding-left:4px;margin-left:-4px}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_sidebar.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,6DAA6D,wBAAwB,CAAC,kJAAkJ,wBAAwB,CAAC,+EAA+E,uBAAuB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,uBAAuB,UAAU,CAAC,gDAAgD,wBAAwB,CAAC,gDAAgD,wBAAwB,CAAC,gBAAgB,CAAC,gBAAgB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSideBar_fieldGroup{width:100%}.dscSideBar_fieldGroup .euiButtonEmpty__content{justify-content:flex-end}.dscSidebar__item:hover,.dscSidebar__item:focus{background-color:#f5f7fa;padding-left:4px;margin-left:-4px}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_sidebar.scss?v8dark":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/comment-stripper??ref--6-oneOf-2-3!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./public/application/components/sidebar/discover_sidebar.scss?v8dark ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSideBar_fieldGroup{width:100%}.dscSideBar_fieldGroup .euiButtonEmpty__content{justify-content:flex-end}.dscSidebar__item:hover,.dscSidebar__item:focus{background-color:#101b25;padding-left:4px;margin-left:-4px}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_sidebar.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,6DAA6D,wBAAwB,CAAC,kJAAkJ,wBAAwB,CAAC,+EAA+E,uBAAuB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,uBAAuB,UAAU,CAAC,gDAAgD,wBAAwB,CAAC,gDAAgD,wBAAwB,CAAC,gBAAgB,CAAC,gBAAgB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSideBar_fieldGroup{width:100%}.dscSideBar_fieldGroup .euiButtonEmpty__content{justify-content:flex-end}.dscSidebar__item:hover,.dscSidebar__item:focus{background-color:#101b25;padding-left:4px;margin-left:-4px}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_sidebar.scss?v8light":
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/comment-stripper??ref--6-oneOf-3-3!/home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./public/application/components/sidebar/discover_sidebar.scss?v8light ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSideBar_fieldGroup{width:100%}.dscSideBar_fieldGroup .euiButtonEmpty__content{justify-content:flex-end}.dscSidebar__item:hover,.dscSidebar__item:focus{background-color:#e3e5e8;padding-left:4px;margin-left:-4px}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_sidebar.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,6DAA6D,wBAAwB,CAAC,kJAAkJ,wBAAwB,CAAC,+EAA+E,uBAAuB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,uBAAuB,UAAU,CAAC,gDAAgD,wBAAwB,CAAC,gDAAgD,wBAAwB,CAAC,gBAAgB,CAAC,gBAAgB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButtonEmpty--primary,.homHeader__actions .euiButtonEmpty{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus,.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#ff9e00 !important}.euiButtonEmpty--primary .euiIcon,.homHeader__actions .euiButtonEmpty .euiIcon{fill:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSideBar_fieldGroup{width:100%}.dscSideBar_fieldGroup .euiButtonEmpty__content{justify-content:flex-end}.dscSidebar__item:hover,.dscSidebar__item:focus{background-color:#e3e5e8;padding-left:4px;margin-left:-4px}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "./public/application/components/sidebar/discover_field.scss":
/*!*******************************************************************!*\
  !*** ./public/application/components/sidebar/discover_field.scss ***!
  \*******************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {


switch (window.__osdThemeTag__) {
  case 'v7dark':
    return __webpack_require__(/*! ./discover_field.scss?v7dark */ "./public/application/components/sidebar/discover_field.scss?v7dark");

  case 'v7light':
    return __webpack_require__(/*! ./discover_field.scss?v7light */ "./public/application/components/sidebar/discover_field.scss?v7light");

  case 'v8dark':
    return __webpack_require__(/*! ./discover_field.scss?v8dark */ "./public/application/components/sidebar/discover_field.scss?v8dark");

  case 'v8light':
    return __webpack_require__(/*! ./discover_field.scss?v8light */ "./public/application/components/sidebar/discover_field.scss?v8light");
}

/***/ }),

/***/ "./public/application/components/sidebar/discover_field.scss?v7dark":
/*!**************************************************************************!*\
  !*** ./public/application/components/sidebar/discover_field.scss?v7dark ***!
  \**************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!../../../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!../../../../../../../node_modules/comment-stripper??ref--6-oneOf-0-3!../../../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./discover_field.scss?v7dark */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field.scss?v7dark");

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),

/***/ "./public/application/components/sidebar/discover_field.scss?v7light":
/*!***************************************************************************!*\
  !*** ./public/application/components/sidebar/discover_field.scss?v7light ***!
  \***************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!../../../../../../../node_modules/comment-stripper??ref--6-oneOf-1-3!../../../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./discover_field.scss?v7light */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field.scss?v7light");

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),

/***/ "./public/application/components/sidebar/discover_field.scss?v8dark":
/*!**************************************************************************!*\
  !*** ./public/application/components/sidebar/discover_field.scss?v8dark ***!
  \**************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!../../../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!../../../../../../../node_modules/comment-stripper??ref--6-oneOf-2-3!../../../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./discover_field.scss?v8dark */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field.scss?v8dark");

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),

/***/ "./public/application/components/sidebar/discover_field.scss?v8light":
/*!***************************************************************************!*\
  !*** ./public/application/components/sidebar/discover_field.scss?v8light ***!
  \***************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!../../../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!../../../../../../../node_modules/comment-stripper??ref--6-oneOf-3-3!../../../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./discover_field.scss?v8light */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field.scss?v8light");

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),

/***/ "./public/application/components/sidebar/discover_field.tsx":
/*!******************************************************************!*\
  !*** ./public/application/components/sidebar/discover_field.tsx ***!
  \******************************************************************/
/*! exports provided: DiscoverField */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DiscoverField", function() { return DiscoverField; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _discover_field_details__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./discover_field_details */ "./public/application/components/sidebar/discover_field_details.tsx");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _helpers__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../helpers */ "./public/application/helpers/index.ts");
/* harmony import */ var _lib_get_field_type_name__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./lib/get_field_type_name */ "./public/application/components/sidebar/lib/get_field_type_name.ts");
/* harmony import */ var _discover_field_scss__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./discover_field.scss */ "./public/application/components/sidebar/discover_field.scss");
/* harmony import */ var _discover_field_scss__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_discover_field_scss__WEBPACK_IMPORTED_MODULE_7__);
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









const DiscoverField = ({
  field,
  selected,
  onAddField,
  onRemoveField,
  columns,
  indexPattern,
  onAddFilter,
  getDetails,
  useShortDots
}) => {
  const addLabelAria = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.discoverField.addButtonAriaLabel', {
    defaultMessage: 'Add {field} to table',
    values: {
      field: field.name
    }
  });
  const removeLabelAria = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.discoverField.removeButtonAriaLabel', {
    defaultMessage: 'Remove {field} from table',
    values: {
      field: field.name
    }
  });
  const infoLabelAria = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.discoverField.infoButtonAriaLabel', {
    defaultMessage: 'View {field} summary',
    values: {
      field: field.name
    }
  });
  const isSourceField = field.name === '_source';
  const [infoIsOpen, setOpen] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(false);
  const toggleDisplay = f => {
    if (selected) {
      onRemoveField(f.name);
    } else {
      onAddField(f.name);
    }
  };
  function wrapOnDot(str) {
    // u200B is a non-width white-space character, which allows
    // the browser to efficiently word-wrap right after the dot
    // without us having to draw a lot of extra DOM elements, etc
    return str ? str.replace(/\./g, '.\u200B') : '';
  }
  const fieldName = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("span", {
    "data-test-subj": `field-${field.name}`,
    title: field.name,
    className: "dscSidebarField__name eui-textBreakWord"
  }, useShortDots ? wrapOnDot(Object(_helpers__WEBPACK_IMPORTED_MODULE_5__["shortenDottedString"])(field.name)) : wrapOnDot(field.displayName));
  let actionButton;
  if (!isSourceField && !selected) {
    actionButton = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiToolTip"], {
      delay: "long",
      content: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.discoverField.addFieldTooltip', {
        defaultMessage: 'Add field as column'
      })
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonIcon"], {
      iconType: "plusInCircleFilled",
      onClick: ev => {
        if (ev.type === 'click') {
          ev.currentTarget.focus();
        }
        ev.preventDefault();
        ev.stopPropagation();
        toggleDisplay(field);
      },
      "data-test-subj": `fieldToggle-${field.name}`,
      "aria-label": addLabelAria,
      className: "dscSidebarField__actionButton"
    }));
  } else if (!isSourceField && selected) {
    actionButton = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiToolTip"], {
      delay: "long",
      content: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.discoverField.removeFieldTooltip', {
        defaultMessage: 'Remove field from table'
      })
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonIcon"], {
      color: "danger",
      iconType: "cross",
      onClick: ev => {
        if (ev.type === 'click') {
          ev.currentTarget.focus();
        }
        ev.preventDefault();
        ev.stopPropagation();
        toggleDisplay(field);
      },
      "data-test-subj": `fieldToggle-${field.name}`,
      "aria-label": removeLabelAria,
      className: "dscSidebarField__actionButton"
    }));
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], {
    gutterSize: "s",
    alignItems: "center",
    responsive: false,
    className: "dscSidebarField"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_4__["FieldIcon"], {
    type: field.type,
    label: Object(_lib_get_field_type_name__WEBPACK_IMPORTED_MODULE_6__["getFieldTypeName"])(field.type),
    scripted: field.scripted
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: true
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
    size: "xs"
  }, fieldName)), !isSourceField && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiPopover"], {
    ownFocus: true,
    display: "block",
    isOpen: infoIsOpen,
    closePopover: () => setOpen(false),
    anchorPosition: "rightUp",
    button: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonIcon"], {
      iconType: "inspect",
      size: "xs",
      onClick: () => setOpen(state => !state),
      "aria-label": infoLabelAria,
      "data-test-subj": `field-${field.name}-showDetails`,
      className: "dscSidebarField__actionButton"
    }),
    panelClassName: "dscSidebarItem__fieldPopoverPanel"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiPopoverTitle"], null, ' ', _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.discoverField.fieldTopValuesLabel', {
    defaultMessage: 'Top 5 values'
  })), infoIsOpen && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_discover_field_details__WEBPACK_IMPORTED_MODULE_3__["DiscoverFieldDetails"], {
    columns: columns,
    details: getDetails(field),
    field: field,
    indexPattern: indexPattern,
    onAddFilter: onAddFilter
  }))), !isSourceField && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, actionButton));
};

/***/ }),

/***/ "./public/application/components/sidebar/discover_field_bucket.scss":
/*!**************************************************************************!*\
  !*** ./public/application/components/sidebar/discover_field_bucket.scss ***!
  \**************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {


switch (window.__osdThemeTag__) {
  case 'v7dark':
    return __webpack_require__(/*! ./discover_field_bucket.scss?v7dark */ "./public/application/components/sidebar/discover_field_bucket.scss?v7dark");

  case 'v7light':
    return __webpack_require__(/*! ./discover_field_bucket.scss?v7light */ "./public/application/components/sidebar/discover_field_bucket.scss?v7light");

  case 'v8dark':
    return __webpack_require__(/*! ./discover_field_bucket.scss?v8dark */ "./public/application/components/sidebar/discover_field_bucket.scss?v8dark");

  case 'v8light':
    return __webpack_require__(/*! ./discover_field_bucket.scss?v8light */ "./public/application/components/sidebar/discover_field_bucket.scss?v8light");
}

/***/ }),

/***/ "./public/application/components/sidebar/discover_field_bucket.scss?v7dark":
/*!*********************************************************************************!*\
  !*** ./public/application/components/sidebar/discover_field_bucket.scss?v7dark ***!
  \*********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!../../../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!../../../../../../../node_modules/comment-stripper??ref--6-oneOf-0-3!../../../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./discover_field_bucket.scss?v7dark */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field_bucket.scss?v7dark");

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),

/***/ "./public/application/components/sidebar/discover_field_bucket.scss?v7light":
/*!**********************************************************************************!*\
  !*** ./public/application/components/sidebar/discover_field_bucket.scss?v7light ***!
  \**********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!../../../../../../../node_modules/comment-stripper??ref--6-oneOf-1-3!../../../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./discover_field_bucket.scss?v7light */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field_bucket.scss?v7light");

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),

/***/ "./public/application/components/sidebar/discover_field_bucket.scss?v8dark":
/*!*********************************************************************************!*\
  !*** ./public/application/components/sidebar/discover_field_bucket.scss?v8dark ***!
  \*********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!../../../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!../../../../../../../node_modules/comment-stripper??ref--6-oneOf-2-3!../../../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./discover_field_bucket.scss?v8dark */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field_bucket.scss?v8dark");

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),

/***/ "./public/application/components/sidebar/discover_field_bucket.scss?v8light":
/*!**********************************************************************************!*\
  !*** ./public/application/components/sidebar/discover_field_bucket.scss?v8light ***!
  \**********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!../../../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!../../../../../../../node_modules/comment-stripper??ref--6-oneOf-3-3!../../../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./discover_field_bucket.scss?v8light */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field_bucket.scss?v8light");

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),

/***/ "./public/application/components/sidebar/discover_field_bucket.tsx":
/*!*************************************************************************!*\
  !*** ./public/application/components/sidebar/discover_field_bucket.tsx ***!
  \*************************************************************************/
/*! exports provided: DiscoverFieldBucket */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DiscoverFieldBucket", function() { return DiscoverFieldBucket; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _string_progress_bar__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./string_progress_bar */ "./public/application/components/sidebar/string_progress_bar.tsx");
/* harmony import */ var _discover_field_bucket_scss__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./discover_field_bucket.scss */ "./public/application/components/sidebar/discover_field_bucket.scss");
/* harmony import */ var _discover_field_bucket_scss__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_discover_field_bucket_scss__WEBPACK_IMPORTED_MODULE_4__);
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






function DiscoverFieldBucket({
  field,
  bucket,
  onAddFilter
}) {
  const emptyTxt = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.detailViews.emptyStringText', {
    defaultMessage: 'Empty string'
  });
  const addLabel = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.detailViews.filterValueButtonAriaLabel', {
    defaultMessage: 'Filter for {field}: "{value}"',
    values: {
      value: bucket.value,
      field: field.name
    }
  });
  const removeLabel = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.detailViews.filterOutValueButtonAriaLabel', {
    defaultMessage: 'Filter out {field}: "{value}"',
    values: {
      value: bucket.value,
      field: field.name
    }
  });
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], {
    justifyContent: "spaceBetween",
    responsive: false,
    gutterSize: "s"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    className: "dscFieldDetails__barContainer",
    grow: 1
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], {
    justifyContent: "spaceBetween",
    gutterSize: "xs",
    responsive: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: 1,
    className: "eui-textTruncate"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
    title: bucket.display === '' ? emptyTxt : `${bucket.display}: ${bucket.count} (${bucket.percent.toFixed(1)}%)`,
    size: "xs",
    className: "eui-textTruncate"
  }, bucket.display === '' ? emptyTxt : bucket.display)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false,
    className: "eui-textTruncate"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
    color: "secondary",
    size: "xs",
    className: "eui-textTruncate"
  }, bucket.percent.toFixed(1), "%"))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_string_progress_bar__WEBPACK_IMPORTED_MODULE_3__["StringFieldProgressBar"], {
    value: bucket.value,
    percent: bucket.percent,
    count: bucket.count
  })), field.filterable && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonIcon"], {
    iconSize: "s",
    iconType: "plusInCircle",
    onClick: () => onAddFilter(field, bucket.value, '+'),
    "aria-label": addLabel,
    "data-test-subj": `plus-${field.name}-${bucket.value}`,
    style: {
      minHeight: 'auto',
      minWidth: 'auto',
      paddingRight: 2,
      paddingLeft: 2,
      paddingTop: 0,
      paddingBottom: 0
    },
    className: 'euiButtonIcon--auto'
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonIcon"], {
    iconSize: "s",
    iconType: "minusInCircle",
    onClick: () => onAddFilter(field, bucket.value, '-'),
    "aria-label": removeLabel,
    "data-test-subj": `minus-${field.name}-${bucket.value}`,
    style: {
      minHeight: 'auto',
      minWidth: 'auto',
      paddingTop: 0,
      paddingBottom: 0,
      paddingRight: 2,
      paddingLeft: 2
    },
    className: 'euiButtonIcon--auto'
  })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
    size: "s"
  }));
}

/***/ }),

/***/ "./public/application/components/sidebar/discover_field_details.tsx":
/*!**************************************************************************!*\
  !*** ./public/application/components/sidebar/discover_field_details.tsx ***!
  \**************************************************************************/
/*! exports provided: DiscoverFieldDetails */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DiscoverFieldDetails", function() { return DiscoverFieldDetails; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _discover_field_bucket__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./discover_field_bucket */ "./public/application/components/sidebar/discover_field_bucket.tsx");
/* harmony import */ var _lib_get_warnings__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./lib/get_warnings */ "./public/application/components/sidebar/lib/get_warnings.ts");
/* harmony import */ var _lib_visualize_trigger_utils__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./lib/visualize_trigger_utils */ "./public/application/components/sidebar/lib/visualize_trigger_utils.ts");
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







function DiscoverFieldDetails({
  columns,
  details,
  field,
  indexPattern,
  onAddFilter
}) {
  const warnings = Object(_lib_get_warnings__WEBPACK_IMPORTED_MODULE_4__["getWarnings"])(field);
  const [showVisualizeLink, setShowVisualizeLink] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(false);
  const [visualizeLink, setVisualizeLink] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])('');
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(() => {
    const checkIfVisualizable = async () => {
      const visualizable = await Object(_lib_visualize_trigger_utils__WEBPACK_IMPORTED_MODULE_5__["isFieldVisualizable"])(field, indexPattern.id, columns).catch(() => false);
      setShowVisualizeLink(visualizable);
      if (visualizable) {
        const href = await Object(_lib_visualize_trigger_utils__WEBPACK_IMPORTED_MODULE_5__["getVisualizeHref"])(field, indexPattern.id, columns).catch(() => '');
        setVisualizeLink(href || '');
      }
    };
    checkIfVisualizable();
  }, [field, indexPattern.id, columns]);
  const handleVisualizeLinkClick = event => {
    // regular link click. let the uiActions code handle the navigation and show popup if needed
    event.preventDefault();
    Object(_lib_visualize_trigger_utils__WEBPACK_IMPORTED_MODULE_5__["triggerVisualizeActions"])(field, indexPattern.id, columns);
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "dscFieldDetails",
    "data-test-subj": `fieldVisualizeContainer`
  }, details.error && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
    size: "xs",
    "data-test-subj": `fieldVisualizeError`
  }, details.error), !details.error && details.buckets.length > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    style: {
      marginTop: '4px'
    },
    "data-test-subj": `fieldVisualizeBucketContainer`
  }, details.buckets.map((bucket, idx) => /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_discover_field_bucket__WEBPACK_IMPORTED_MODULE_3__["DiscoverFieldBucket"], {
    key: `bucket${idx}`,
    bucket: bucket,
    field: field,
    onAddFilter: onAddFilter
  }))), showVisualizeLink && visualizeLink && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    "data-test-subj": `fieldVisualizeLink`
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
    size: "xs"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
    onClick: e => handleVisualizeLinkClick(e),
    href: visualizeLink,
    size: "s",
    className: "dscFieldDetails__visualizeBtn",
    "data-test-subj": `fieldVisualize-${field.name}`
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
    id: "discover.fieldChooser.detailViews.visualizeLinkText",
    defaultMessage: "Visualize"
  })), warnings.length > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiIconTip"], {
    type: "alert",
    color: "warning",
    content: warnings.join(' ')
  }))), !details.error && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiPopoverFooter"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
    size: "xs",
    textAlign: "center"
  }, !indexPattern.metaFields.includes(field.name) && !field.scripted ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiLink"], {
    onClick: () => onAddFilter('_exists_', field.name, '+')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
    id: "discover.fieldChooser.detailViews.existsText",
    defaultMessage: "Exists in"
  }), ' ', details.exists) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("span", null, details.exists), ' ', "/ ", details.total, ' ', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
    id: "discover.fieldChooser.detailViews.recordsText",
    defaultMessage: "records"
  }))));
}

/***/ }),

/***/ "./public/application/components/sidebar/discover_field_search.tsx":
/*!*************************************************************************!*\
  !*** ./public/application/components/sidebar/discover_field_search.tsx ***!
  \*************************************************************************/
/*! exports provided: NUM_FILTERS, DiscoverFieldSearch */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "NUM_FILTERS", function() { return NUM_FILTERS; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DiscoverFieldSearch", function() { return DiscoverFieldSearch; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__);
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





const NUM_FILTERS = 3;
/**
 * Component is Discover's side bar to  search of available fields
 * Additionally there's a button displayed that allows the user to show/hide more filter fields
 */
function DiscoverFieldSearch({
  onChange,
  value,
  types
}) {
  const searchPlaceholder = _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.fieldChooser.searchPlaceHolder', {
    defaultMessage: 'Search field names'
  });
  const aggregatableLabel = _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.fieldChooser.filter.aggregatableLabel', {
    defaultMessage: 'Aggregatable'
  });
  const searchableLabel = _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.fieldChooser.filter.searchableLabel', {
    defaultMessage: 'Searchable'
  });
  const typeLabel = _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.fieldChooser.filter.typeLabel', {
    defaultMessage: 'Type'
  });
  const typeOptions = types ? types.map(type => {
    return {
      value: type,
      text: type
    };
  }) : [{
    value: 'any',
    text: 'any'
  }];
  const [activeFiltersCount, setActiveFiltersCount] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(0);
  const [isPopoverOpen, setPopoverOpen] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(false);
  const [values, setValues] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])({
    searchable: 'any',
    aggregatable: 'any',
    type: 'any',
    missing: true
  });
  const filterBtnAriaLabel = isPopoverOpen ? _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.fieldChooser.toggleFieldFilterButtonHideAriaLabel', {
    defaultMessage: 'Hide field filter settings'
  }) : _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.fieldChooser.toggleFieldFilterButtonShowAriaLabel', {
    defaultMessage: 'Show field filter settings'
  });
  const handleFacetButtonClicked = () => {
    setPopoverOpen(!isPopoverOpen);
  };
  const applyFilterValue = (id, filterValue) => {
    switch (filterValue) {
      case 'any':
        if (id !== 'type') {
          onChange(id, undefined);
        } else {
          onChange(id, filterValue);
        }
        break;
      case 'true':
        onChange(id, true);
        break;
      case 'false':
        onChange(id, false);
        break;
      default:
        onChange(id, filterValue);
    }
  };
  const isFilterActive = (name, filterValue) => {
    return name !== 'missing' && filterValue !== 'any';
  };
  const handleValueChange = (name, filterValue) => {
    const previousValue = values[name];
    updateFilterCount(name, previousValue, filterValue);
    const updatedValues = {
      ...values
    };
    updatedValues[name] = filterValue;
    setValues(updatedValues);
    applyFilterValue(name, filterValue);
  };
  const updateFilterCount = (name, previousValue, currentValue) => {
    const previouslyFilterActive = isFilterActive(name, previousValue);
    const filterActive = isFilterActive(name, currentValue);
    const diff = Number(filterActive) - Number(previouslyFilterActive);
    setActiveFiltersCount(activeFiltersCount + diff);
  };
  const handleMissingChange = e => {
    const missingValue = e.target.checked;
    handleValueChange('missing', missingValue);
  };
  const select = (id, selectOptions, selectValue) => {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiSelect"], {
      id: `${id}-select`,
      options: selectOptions,
      value: selectValue,
      onChange: e => handleValueChange(id, e.target.value),
      "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.fieldChooser.filter.fieldSelectorLabel', {
        defaultMessage: 'Selection of {id} filter options',
        values: {
          id
        }
      }),
      "data-test-subj": `${id}Select`,
      compressed: true
    });
  };
  const toggleButtons = id => {
    return [{
      id: `${id}-any`,
      label: 'any'
    }, {
      id: `${id}-true`,
      label: 'yes'
    }, {
      id: `${id}-false`,
      label: 'no'
    }];
  };
  const buttonGroup = (id, legend) => {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiButtonGroup"], {
      legend: legend,
      options: toggleButtons(id),
      idSelected: `${id}-${values[id]}`,
      onChange: optionId => handleValueChange(id, optionId.replace(`${id}-`, '')),
      buttonSize: "compressed",
      isFullWidth: true,
      "data-test-subj": `${id}ButtonGroup`
    });
  };
  const selectionPanel = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiPanel"], {
    hasBorder: false,
    hasShadow: false,
    paddingSize: "s"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiForm"], {
    "data-test-subj": "filterSelectionPanel"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFormRow"], {
    fullWidth: true,
    label: aggregatableLabel,
    display: "columnCompressed"
  }, buttonGroup('aggregatable', aggregatableLabel)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFormRow"], {
    fullWidth: true,
    label: searchableLabel,
    display: "columnCompressed"
  }, buttonGroup('searchable', searchableLabel)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFormRow"], {
    fullWidth: true,
    label: typeLabel,
    display: "columnCompressed"
  }, select('type', typeOptions, values.type))));
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFlexGroup"], {
    responsive: false,
    gutterSize: "xs"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFlexItem"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiOutsideClickDetector"], {
    onOutsideClick: () => {},
    isDisabled: !isPopoverOpen
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFieldSearch"], {
    "aria-label": searchPlaceholder,
    "data-test-subj": "fieldFilterSearchInput",
    fullWidth: true,
    onChange: event => onChange('name', event.currentTarget.value),
    placeholder: searchPlaceholder,
    value: value
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFilterGroup"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiPopover"], {
    id: "dataPanelTypeFilter",
    panelClassName: "euiFilterGroup__popoverPanel",
    panelPaddingSize: "none",
    anchorPosition: "downLeft",
    display: "block",
    isOpen: isPopoverOpen,
    closePopover: () => {
      setPopoverOpen(false);
    },
    button: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFilterButton"], {
      iconType: "filter",
      iconSide: "left",
      hasActiveFilters: activeFiltersCount > 0,
      "aria-label": filterBtnAriaLabel,
      "data-test-subj": "toggleFieldFilterButton",
      numFilters: activeFiltersCount // {NUM_FILTERS} https://github.com/opensearch-project/oui/issues/1219
      ,
      onClick: handleFacetButtonClicked,
      numActiveFilters: activeFiltersCount,
      isSelected: isPopoverOpen
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_3__["FormattedMessage"], {
      id: "discover.fieldChooser.fieldFilterFacetButtonLabel",
      defaultMessage: "Filter by type"
    }))
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiPopoverTitle"], null, _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.fieldChooser.filter.filterByTypeLabel', {
    defaultMessage: 'Filter by type'
  })), selectionPanel, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiPopoverFooter"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiSwitch"], {
    label: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.fieldChooser.filter.hideMissingFieldsLabel', {
      defaultMessage: 'Hide missing fields'
    }),
    checked: values.missing,
    onChange: handleMissingChange,
    "data-test-subj": "missingSwitch"
  }))))));
}

/***/ }),

/***/ "./public/application/components/sidebar/discover_sidebar.scss":
/*!*********************************************************************!*\
  !*** ./public/application/components/sidebar/discover_sidebar.scss ***!
  \*********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {


switch (window.__osdThemeTag__) {
  case 'v7dark':
    return __webpack_require__(/*! ./discover_sidebar.scss?v7dark */ "./public/application/components/sidebar/discover_sidebar.scss?v7dark");

  case 'v7light':
    return __webpack_require__(/*! ./discover_sidebar.scss?v7light */ "./public/application/components/sidebar/discover_sidebar.scss?v7light");

  case 'v8dark':
    return __webpack_require__(/*! ./discover_sidebar.scss?v8dark */ "./public/application/components/sidebar/discover_sidebar.scss?v8dark");

  case 'v8light':
    return __webpack_require__(/*! ./discover_sidebar.scss?v8light */ "./public/application/components/sidebar/discover_sidebar.scss?v8light");
}

/***/ }),

/***/ "./public/application/components/sidebar/discover_sidebar.scss?v7dark":
/*!****************************************************************************!*\
  !*** ./public/application/components/sidebar/discover_sidebar.scss?v7dark ***!
  \****************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!../../../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!../../../../../../../node_modules/comment-stripper??ref--6-oneOf-0-3!../../../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./discover_sidebar.scss?v7dark */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_sidebar.scss?v7dark");

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),

/***/ "./public/application/components/sidebar/discover_sidebar.scss?v7light":
/*!*****************************************************************************!*\
  !*** ./public/application/components/sidebar/discover_sidebar.scss?v7light ***!
  \*****************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!../../../../../../../node_modules/comment-stripper??ref--6-oneOf-1-3!../../../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./discover_sidebar.scss?v7light */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_sidebar.scss?v7light");

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),

/***/ "./public/application/components/sidebar/discover_sidebar.scss?v8dark":
/*!****************************************************************************!*\
  !*** ./public/application/components/sidebar/discover_sidebar.scss?v8dark ***!
  \****************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!../../../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!../../../../../../../node_modules/comment-stripper??ref--6-oneOf-2-3!../../../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./discover_sidebar.scss?v8dark */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_sidebar.scss?v8dark");

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),

/***/ "./public/application/components/sidebar/discover_sidebar.scss?v8light":
/*!*****************************************************************************!*\
  !*** ./public/application/components/sidebar/discover_sidebar.scss?v8light ***!
  \*****************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!../../../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!../../../../../../../node_modules/comment-stripper??ref--6-oneOf-3-3!../../../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./discover_sidebar.scss?v8light */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_sidebar.scss?v8light");

            content = content.__esModule ? content.default : content;

            if (typeof content === 'string') {
              content = [[module.i, content, '']];
            }

var options = {};

options.insert = "head";
options.singleton = false;

var update = api(content, options);



module.exports = content.locals || {};

/***/ }),

/***/ "./public/application/components/sidebar/discover_sidebar.tsx":
/*!********************************************************************!*\
  !*** ./public/application/components/sidebar/discover_sidebar.tsx ***!
  \********************************************************************/
/*! exports provided: DiscoverSidebar */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DiscoverSidebar", function() { return DiscoverSidebar; });
/* harmony import */ var _discover_sidebar_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./discover_sidebar.scss */ "./public/application/components/sidebar/discover_sidebar.scss");
/* harmony import */ var _discover_sidebar_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_discover_sidebar_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _discover_field__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./discover_field */ "./public/application/components/sidebar/discover_field.tsx");
/* harmony import */ var _discover_field_search__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./discover_field_search */ "./public/application/components/sidebar/discover_field_search.tsx");
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../common */ "./common/index.ts");
/* harmony import */ var _lib_group_fields__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./lib/group_fields */ "./public/application/components/sidebar/lib/group_fields.tsx");
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../../../data/public */ "plugin/data/public");
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(_data_public__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var _lib_get_details__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./lib/get_details */ "./public/application/components/sidebar/lib/get_details.ts");
/* harmony import */ var _lib_field_filter__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./lib/field_filter */ "./public/application/components/sidebar/lib/field_filter.ts");
/* harmony import */ var _lib_get_index_pattern_field_list__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./lib/get_index_pattern_field_list */ "./public/application/components/sidebar/lib/get_index_pattern_field_list.ts");
/* harmony import */ var _opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../opensearch_dashboards_services */ "./public/opensearch_dashboards_services.ts");
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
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















function DiscoverSidebar(props) {
  const {
    columns,
    fieldCounts,
    hits,
    onAddField,
    onReorderFields,
    selectedIndexPattern
  } = props;
  const [fields, setFields] = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])(null);
  const [fieldFilterState, setFieldFilterState] = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])(Object(_lib_field_filter__WEBPACK_IMPORTED_MODULE_11__["getDefaultFieldFilter"])());
  const services = Object(react__WEBPACK_IMPORTED_MODULE_1__["useMemo"])(() => Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_13__["getServices"])(), []);
  Object(react__WEBPACK_IMPORTED_MODULE_1__["useEffect"])(() => {
    const newFields = Object(_lib_get_index_pattern_field_list__WEBPACK_IMPORTED_MODULE_12__["getIndexPatternFieldList"])(selectedIndexPattern, fieldCounts);
    setFields(newFields);
  }, [selectedIndexPattern, fieldCounts, hits, services]);
  const onChangeFieldSearch = Object(react__WEBPACK_IMPORTED_MODULE_1__["useCallback"])((field, value) => {
    const newState = Object(_lib_field_filter__WEBPACK_IMPORTED_MODULE_11__["setFieldFilterProp"])(fieldFilterState, field, value);
    setFieldFilterState(newState);
  }, [fieldFilterState]);
  const getDetailsByField = Object(react__WEBPACK_IMPORTED_MODULE_1__["useCallback"])(ipField => Object(_lib_get_details__WEBPACK_IMPORTED_MODULE_10__["getDetails"])(ipField, hits, selectedIndexPattern), [hits, selectedIndexPattern]);
  const popularLimit = services.uiSettings.get(_common__WEBPACK_IMPORTED_MODULE_7__["FIELDS_LIMIT_SETTING"]);
  const shortDotsEnabled = services.uiSettings.get(_data_public__WEBPACK_IMPORTED_MODULE_9__["UI_SETTINGS"].SHORT_DOTS_ENABLE);
  const {
    selected: selectedFields,
    popular: popularFields,
    unpopular: unpopularFields
  } = Object(react__WEBPACK_IMPORTED_MODULE_1__["useMemo"])(() => Object(_lib_group_fields__WEBPACK_IMPORTED_MODULE_8__["groupFields"])(fields, columns, popularLimit, fieldCounts, fieldFilterState), [fields, columns, popularLimit, fieldCounts, fieldFilterState]);
  const fieldTypes = Object(react__WEBPACK_IMPORTED_MODULE_1__["useMemo"])(() => {
    const result = ['any'];
    if (Array.isArray(fields)) {
      for (const field of fields) {
        if (result.indexOf(field.type) === -1) {
          result.push(field.type);
        }
      }
    }
    return result;
  }, [fields]);
  const onDragEnd = Object(react__WEBPACK_IMPORTED_MODULE_1__["useCallback"])(({
    source,
    destination
  }) => {
    if (!source || !destination || !fields) return;

    // Rearranging fields within the selected fields list
    if (source.droppableId === 'SELECTED_FIELDS' && destination.droppableId === 'SELECTED_FIELDS') {
      onReorderFields(source.index, destination.index);
      return;
    }
    // Dropping fields into the selected fields list
    if (source.droppableId !== 'SELECTED_FIELDS' && destination.droppableId === 'SELECTED_FIELDS') {
      const fieldListMap = {
        POPULAR_FIELDS: popularFields,
        UNPOPULAR_FIELDS: unpopularFields
      };
      const fieldList = fieldListMap[source.droppableId];
      const field = fieldList[source.index];
      onAddField(field.name, destination.index);
      return;
    }
  }, [fields, onAddField, onReorderFields, popularFields, unpopularFields]);
  if (!selectedIndexPattern || !fields) {
    return null;
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_4__["I18nProvider"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiDragDropContext"], {
    onDragEnd: onDragEnd
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiSplitPanel"].Outer, {
    className: "sidebar-list eui-yScroll",
    "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.filter.indexAndFieldsSectionAriaLabel', {
      defaultMessage: 'Index and fields'
    }),
    borderRadius: "none",
    color: "transparent",
    hasBorder: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiSplitPanel"].Inner, {
    grow: false,
    paddingSize: "s"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_discover_field_search__WEBPACK_IMPORTED_MODULE_6__["DiscoverFieldSearch"], {
    onChange: onChangeFieldSearch,
    value: fieldFilterState.name,
    types: fieldTypes
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiSplitPanel"].Inner, {
    className: "eui-yScroll",
    paddingSize: "none"
  }, fields.length > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(FieldList, _extends({
    category: "selected",
    fields: selectedFields,
    getDetailsByField: getDetailsByField,
    shortDotsEnabled: shortDotsEnabled,
    title: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.filter.selectedFieldsTitle', {
      defaultMessage: 'Selected fields'
    })
  }, props)), popularFields.length > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(FieldList, _extends({
    category: "popular",
    fields: popularFields,
    getDetailsByField: getDetailsByField,
    shortDotsEnabled: shortDotsEnabled,
    title: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.filter.popularTitle', {
      defaultMessage: 'Popular fields'
    })
  }, props)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(FieldList, _extends({
    category: "unpopular",
    fields: unpopularFields,
    getDetailsByField: getDetailsByField,
    shortDotsEnabled: shortDotsEnabled,
    title: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.filter.availableFieldsTitle', {
      defaultMessage: 'Available fields'
    })
  }, props)))))));
}
const FieldList = ({
  category,
  title,
  fields,
  columns,
  selectedIndexPattern,
  onAddField,
  onRemoveField,
  onAddFilter,
  getDetailsByField,
  shortDotsEnabled
}) => {
  const [expanded, setExpanded] = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])(true);
  if (!selectedIndexPattern) return null;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiButtonEmpty"], {
    iconSide: "right",
    color: "text",
    iconType: expanded ? 'arrowDown' : 'arrowRight',
    onClick: () => setExpanded(!expanded),
    size: "xs",
    className: "dscSideBar_fieldGroup"
  }, title), expanded && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiDroppable"], {
    droppableId: `${category.toUpperCase()}_FIELDS`,
    spacing: "m",
    "data-test-subj": `fieldList-${category}`,
    cloneDraggables: category !== 'selected'
  }, fields.map((field, index) => {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiDraggable"], {
      spacing: "m",
      key: `field${field.name}`,
      draggableId: field.name,
      index: index
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiPanel"], {
      "data-attr-field": field.name,
      paddingSize: "none",
      hasBorder: false,
      hasShadow: false,
      color: "transparent",
      className: "dscSidebar__item",
      "data-test-subj": `fieldList-field`
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_discover_field__WEBPACK_IMPORTED_MODULE_5__["DiscoverField"], {
      selected: category === 'selected',
      field: field,
      columns: columns,
      indexPattern: selectedIndexPattern,
      onAddField: onAddField,
      onRemoveField: onRemoveField,
      onAddFilter: onAddFilter,
      getDetails: getDetailsByField,
      useShortDots: shortDotsEnabled
    })));
  })));
};

/***/ }),

/***/ "./public/application/components/sidebar/index.ts":
/*!********************************************************!*\
  !*** ./public/application/components/sidebar/index.ts ***!
  \********************************************************/
/*! exports provided: DiscoverSidebar */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _discover_sidebar__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./discover_sidebar */ "./public/application/components/sidebar/discover_sidebar.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "DiscoverSidebar", function() { return _discover_sidebar__WEBPACK_IMPORTED_MODULE_0__["DiscoverSidebar"]; });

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

/***/ "./public/application/components/sidebar/lib/field_calculator.ts":
/*!***********************************************************************!*\
  !*** ./public/application/components/sidebar/lib/field_calculator.ts ***!
  \***********************************************************************/
/*! exports provided: groupValues, getFieldValues, getFieldValueCounts */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "groupValues", function() { return groupValues; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getFieldValues", function() { return getFieldValues; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getFieldValueCounts", function() { return getFieldValueCounts; });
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


const NO_ANALYSIS_TYPES = ['geo_point', 'geo_shape', 'attachment'];
const getFieldValues = ({
  hits,
  field,
  indexPattern
}) => {
  const name = field.name;
  const flattenHit = indexPattern.flattenHit;
  return hits.map(hit => flattenHit(hit)[name]);
};
const getFieldValueCounts = params => {
  const {
    hits,
    field,
    indexPattern,
    count = 5,
    grouped = false
  } = params;
  const {
    type: fieldType
  } = field;
  if (NO_ANALYSIS_TYPES.includes(fieldType)) {
    return {
      error: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldChooser.fieldCalculator.analysisIsNotAvailableForGeoFieldsErrorMessage', {
        defaultMessage: 'Analysis is not available for {fieldType} fields.',
        values: {
          fieldType
        }
      })
    };
  }
  const allValues = getFieldValues({
    hits,
    field,
    indexPattern
  });
  const missing = allValues.filter(v => v === undefined || v === null).length;
  try {
    const groups = groupValues(allValues, grouped);
    const counts = Object.keys(groups).sort((a, b) => groups[b].count - groups[a].count).slice(0, count).map(key => ({
      value: groups[key].value,
      count: groups[key].count,
      percent: groups[key].count / (hits.length - missing) * 100,
      display: indexPattern.getFormatterForField(field).convert(groups[key].value)
    }));
    if (hits.length === missing) {
      return {
        error: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldChooser.fieldCalculator.fieldIsNotPresentInDocumentsErrorMessage', {
          defaultMessage: 'This field is present in your OpenSearch mapping but not in the {hitsLength} documents shown in the doc table. You may still be able to visualize or search on it.',
          values: {
            hitsLength: hits.length
          }
        })
      };
    }
    return {
      total: hits.length,
      exists: hits.length - missing,
      missing,
      buckets: counts
    };
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : String(e)
    };
  }
};
const groupValues = (allValues, grouped) => {
  const values = grouped ? allValues : allValues.flat();
  return values.filter(v => {
    if (v instanceof Object && !Array.isArray(v)) {
      throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldChooser.fieldCalculator.analysisIsNotAvailableForObjectFieldsErrorMessage', {
        defaultMessage: 'Analysis is not available for object fields.'
      }));
    }
    return v !== undefined && v !== null;
  }).reduce((groups, value) => {
    if (groups.hasOwnProperty(value)) {
      groups[value].count++;
    } else {
      groups[value] = {
        value,
        count: 1
      };
    }
    return groups;
  }, {});
};


/***/ }),

/***/ "./public/application/components/sidebar/lib/field_filter.ts":
/*!*******************************************************************!*\
  !*** ./public/application/components/sidebar/lib/field_filter.ts ***!
  \*******************************************************************/
/*! exports provided: getDefaultFieldFilter, setFieldFilterProp, isFieldFiltered */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getDefaultFieldFilter", function() { return getDefaultFieldFilter; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setFieldFilterProp", function() { return setFieldFilterProp; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isFieldFiltered", function() { return isFieldFiltered; });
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

function getDefaultFieldFilter() {
  return {
    missing: true,
    type: 'any',
    name: '',
    aggregatable: null,
    searchable: null
  };
}
function setFieldFilterProp(state, name, value) {
  const newState = {
    ...state
  };
  if (name === 'missing') {
    newState.missing = Boolean(value);
  } else if (name === 'aggregatable') {
    newState.aggregatable = typeof value !== 'boolean' ? null : value;
  } else if (name === 'searchable') {
    newState.searchable = typeof value !== 'boolean' ? null : value;
  } else if (name === 'name') {
    newState.name = String(value);
  } else if (name === 'type') {
    newState.type = String(value);
  }
  return newState;
}
function isFieldFiltered(field, filterState, fieldCounts) {
  const matchFilter = filterState.type === 'any' || field.type === filterState.type;
  const isAggregatable = filterState.aggregatable === null || field.aggregatable === filterState.aggregatable;
  const isSearchable = filterState.searchable === null || field.searchable === filterState.searchable;
  const scriptedOrMissing = !filterState.missing || field.type === '_source' || field.scripted || fieldCounts[field.name] > 0;
  const matchName = !filterState.name || field.name.indexOf(filterState.name) !== -1;
  return matchFilter && isAggregatable && isSearchable && scriptedOrMissing && matchName;
}

/***/ }),

/***/ "./public/application/components/sidebar/lib/get_details.ts":
/*!******************************************************************!*\
  !*** ./public/application/components/sidebar/lib/get_details.ts ***!
  \******************************************************************/
/*! exports provided: getDetails */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getDetails", function() { return getDetails; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _field_calculator__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./field_calculator */ "./public/application/components/sidebar/lib/field_calculator.ts");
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


function getDetails(field, hits, indexPattern) {
  const defaultDetails = {
    error: '',
    exists: 0,
    total: 0,
    buckets: []
  };
  if (!indexPattern) {
    return {
      ...defaultDetails,
      error: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldChooser.noIndexPatternSelectedErrorMessage', {
        defaultMessage: 'Index pattern not specified.'
      })
    };
  }
  const details = {
    ...defaultDetails,
    ...Object(_field_calculator__WEBPACK_IMPORTED_MODULE_1__["getFieldValueCounts"])({
      hits,
      field,
      indexPattern,
      count: 5,
      grouped: false
    })
  };
  if (details.buckets) {
    for (const bucket of details.buckets) {
      bucket.display = indexPattern.getFormatterForField(field).convert(bucket.value);
    }
  }
  return details;
}

/***/ }),

/***/ "./public/application/components/sidebar/lib/get_field_type_name.ts":
/*!**************************************************************************!*\
  !*** ./public/application/components/sidebar/lib/get_field_type_name.ts ***!
  \**************************************************************************/
/*! exports provided: getFieldTypeName */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getFieldTypeName", function() { return getFieldTypeName; });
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


function getFieldTypeName(type) {
  switch (type) {
    case 'boolean':
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldNameIcons.booleanAriaLabel', {
        defaultMessage: 'Boolean field'
      });
    case 'conflict':
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldNameIcons.conflictFieldAriaLabel', {
        defaultMessage: 'Conflicting field'
      });
    case 'date':
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldNameIcons.dateFieldAriaLabel', {
        defaultMessage: 'Date field'
      });
    case 'geo_point':
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldNameIcons.geoPointFieldAriaLabel', {
        defaultMessage: 'Geo point field'
      });
    case 'geo_shape':
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldNameIcons.geoShapeFieldAriaLabel', {
        defaultMessage: 'Geo shape field'
      });
    case 'ip':
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldNameIcons.ipAddressFieldAriaLabel', {
        defaultMessage: 'IP address field'
      });
    case 'murmur3':
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldNameIcons.murmur3FieldAriaLabel', {
        defaultMessage: 'Murmur3 field'
      });
    case 'number':
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldNameIcons.numberFieldAriaLabel', {
        defaultMessage: 'Number field'
      });
    case 'source':
      // Note that this type is currently not provided, type for _source is undefined
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldNameIcons.sourceFieldAriaLabel', {
        defaultMessage: 'Source field'
      });
    case 'string':
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldNameIcons.stringFieldAriaLabel', {
        defaultMessage: 'String field'
      });
    case 'nested':
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldNameIcons.nestedFieldAriaLabel', {
        defaultMessage: 'Nested field'
      });
    default:
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldNameIcons.unknownFieldAriaLabel', {
        defaultMessage: 'Unknown field'
      });
  }
}

/***/ }),

/***/ "./public/application/components/sidebar/lib/get_index_pattern_field_list.ts":
/*!***********************************************************************************!*\
  !*** ./public/application/components/sidebar/lib/get_index_pattern_field_list.ts ***!
  \***********************************************************************************/
/*! exports provided: getIndexPatternFieldList */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getIndexPatternFieldList", function() { return getIndexPatternFieldList; });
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

function getIndexPatternFieldList(indexPattern, fieldCounts) {
  if (!indexPattern || !fieldCounts) return [];
  return [...indexPattern.fields.getAll()];
}

/***/ }),

/***/ "./public/application/components/sidebar/lib/get_warnings.ts":
/*!*******************************************************************!*\
  !*** ./public/application/components/sidebar/lib/get_warnings.ts ***!
  \*******************************************************************/
/*! exports provided: getWarnings */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getWarnings", function() { return getWarnings; });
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


function getWarnings(field) {
  let warnings = [];
  if (field.scripted) {
    warnings.push(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldChooser.discoverField.scriptedFieldsTakeLongExecuteDescription', {
      defaultMessage: 'Scripted fields can take a long time to execute.'
    }));
  }
  if (warnings.length > 1) {
    warnings = warnings.map(function (warning, i) {
      return (i > 0 ? '\n' : '') + (i + 1) + ' - ' + warning;
    });
  }
  return warnings;
}

/***/ }),

/***/ "./public/application/components/sidebar/lib/group_fields.tsx":
/*!********************************************************************!*\
  !*** ./public/application/components/sidebar/lib/group_fields.tsx ***!
  \********************************************************************/
/*! exports provided: groupFields */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "groupFields", function() { return groupFields; });
/* harmony import */ var _field_filter__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./field_filter */ "./public/application/components/sidebar/lib/field_filter.ts");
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
 * group the fields into selected, popular and unpopular, filter by fieldFilterState
 */
function groupFields(fields, columns, popularLimit, fieldCounts, fieldFilterState) {
  const result = {
    selected: [],
    popular: [],
    unpopular: []
  };
  if (!Array.isArray(fields) || !Array.isArray(columns) || typeof fieldCounts !== 'object') {
    return result;
  }
  const popular = fields.filter(field => !columns.includes(field.name) && field.count).sort((a, b) => (b.count || 0) - (a.count || 0)).map(field => field.name).slice(0, popularLimit);
  const compareFn = (a, b) => {
    if (!a.displayName) {
      return 0;
    }
    return a.displayName.localeCompare(b.displayName || '');
  };
  const fieldsSorted = fields.sort(compareFn);
  for (const field of fieldsSorted) {
    if (!Object(_field_filter__WEBPACK_IMPORTED_MODULE_0__["isFieldFiltered"])(field, fieldFilterState, fieldCounts)) {
      continue;
    }
    if (columns.includes(field.name)) {
      result.selected.push(field);
    } else if (popular.includes(field.name) && field.type !== '_source') {
      result.popular.push(field);
    } else if (field.type !== '_source') {
      result.unpopular.push(field);
    }
  }

  // sort the selected fields by the column order
  result.selected.sort((a, b) => {
    const aIndex = columns.indexOf(a.name);
    const bIndex = columns.indexOf(b.name);
    return aIndex - bIndex;
  });
  return result;
}

/***/ }),

/***/ "./public/application/components/sidebar/lib/visualize_trigger_utils.ts":
/*!******************************************************************************!*\
  !*** ./public/application/components/sidebar/lib/visualize_trigger_utils.ts ***!
  \******************************************************************************/
/*! exports provided: getVisualizeHref, triggerVisualizeActions, isFieldVisualizable */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getVisualizeHref", function() { return getVisualizeHref; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "triggerVisualizeActions", function() { return triggerVisualizeActions; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isFieldVisualizable", function() { return isFieldVisualizable; });
/* harmony import */ var _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../ui_actions/public */ "plugin/uiActions/public");
/* harmony import */ var _ui_actions_public__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_ui_actions_public__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../opensearch_dashboards_services */ "./public/opensearch_dashboards_services.ts");
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../../data/public */ "plugin/data/public");
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_data_public__WEBPACK_IMPORTED_MODULE_2__);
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




function getTriggerConstant(type) {
  return type === _data_public__WEBPACK_IMPORTED_MODULE_2__["OSD_FIELD_TYPES"].GEO_POINT || type === _data_public__WEBPACK_IMPORTED_MODULE_2__["OSD_FIELD_TYPES"].GEO_SHAPE ? _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__["VISUALIZE_GEO_FIELD_TRIGGER"] : _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__["VISUALIZE_FIELD_TRIGGER"];
}
function getTrigger(type) {
  return type === _data_public__WEBPACK_IMPORTED_MODULE_2__["OSD_FIELD_TYPES"].GEO_POINT || type === _data_public__WEBPACK_IMPORTED_MODULE_2__["OSD_FIELD_TYPES"].GEO_SHAPE ? _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__["visualizeGeoFieldTrigger"] : _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__["visualizeFieldTrigger"];
}
async function getCompatibleActions(fieldName, indexPatternId, contextualFields, trigger) {
  const compatibleActions = await Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_1__["getUiActions"])().getTriggerCompatibleActions(trigger, {
    indexPatternId,
    fieldName,
    contextualFields
  });
  return compatibleActions;
}
async function getVisualizeHref(field, indexPatternId, contextualFields) {
  var _compatibleActions$0$, _compatibleActions$;
  if (!indexPatternId) return undefined;
  const triggerOptions = {
    indexPatternId,
    fieldName: field.name,
    contextualFields,
    trigger: getTrigger(field.type)
  };
  const compatibleActions = await getCompatibleActions(field.name, indexPatternId, contextualFields, getTriggerConstant(field.type));
  // enable the link only if only one action is registered
  return compatibleActions.length === 1 ? (_compatibleActions$0$ = (_compatibleActions$ = compatibleActions[0]).getHref) === null || _compatibleActions$0$ === void 0 ? void 0 : _compatibleActions$0$.call(_compatibleActions$, triggerOptions) : undefined;
}
function triggerVisualizeActions(field, indexPatternId, contextualFields) {
  if (!indexPatternId) return;
  const trigger = getTriggerConstant(field.type);
  const triggerOptions = {
    indexPatternId,
    fieldName: field.name,
    contextualFields
  };
  Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_1__["getUiActions"])().getTrigger(trigger).exec(triggerOptions);
}
async function isFieldVisualizable(field, indexPatternId, contextualFields) {
  if (field.name === '_id' || !indexPatternId) {
    // for first condition you'd get a 'Fielddata access on the _id field is disallowed' error on OpenSearch side.
    return false;
  }
  const trigger = getTriggerConstant(field.type);
  const compatibleActions = await getCompatibleActions(field.name, indexPatternId, contextualFields, trigger);
  return compatibleActions.length > 0 && field.visualizable;
}

/***/ }),

/***/ "./public/application/components/sidebar/string_progress_bar.tsx":
/*!***********************************************************************!*\
  !*** ./public/application/components/sidebar/string_progress_bar.tsx ***!
  \***********************************************************************/
/*! exports provided: StringFieldProgressBar */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "StringFieldProgressBar", function() { return StringFieldProgressBar; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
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



function StringFieldProgressBar({
  value,
  percent,
  count
}) {
  const ariaLabel = `${value}: ${count} (${percent}%)`;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiProgress"], {
    value: percent,
    max: 100,
    color: "secondary",
    "aria-label": ariaLabel,
    size: "s"
  });
}

/***/ }),

/***/ "./public/application/helpers/popularize_field.ts":
/*!********************************************************!*\
  !*** ./public/application/helpers/popularize_field.ts ***!
  \********************************************************/
/*! exports provided: popularizeField */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "popularizeField", function() { return popularizeField; });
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

async function popularizeField(indexPattern, fieldName, indexPatternsService) {
  if (!indexPattern.id) return;
  const field = indexPattern.fields.getByName(fieldName);
  if (!field) {
    return;
  }
  field.count++;
  // Catch 409 errors caused by user adding columns in a higher frequency that the changes can be persisted to OpenSearch
  try {
    await indexPatternsService.updateSavedObject(indexPattern, 0, true);
    // eslint-disable-next-line no-empty
  } catch {}
}


/***/ }),

/***/ "./public/application/view_components/panel/index.tsx":
/*!************************************************************!*\
  !*** ./public/application/view_components/panel/index.tsx ***!
  \************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return DiscoverPanel; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_state_management__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../utils/state_management */ "./public/application/utils/state_management/index.ts");
/* harmony import */ var _components_sidebar__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/sidebar */ "./public/application/components/sidebar/index.ts");
/* harmony import */ var _context__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../context */ "./public/application/view_components/context/index.tsx");
/* harmony import */ var _utils_use_search__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../utils/use_search */ "./public/application/view_components/utils/use_search.ts");
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../../data/public */ "plugin/data/public");
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_data_public__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _helpers_popularize_field__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../helpers/popularize_field */ "./public/application/helpers/popularize_field.ts");
/* harmony import */ var _utils_columns__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utils/columns */ "./public/application/utils/columns.ts");
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */











// eslint-disable-next-line import/no-default-export
function DiscoverPanel(props) {
  const {
    services
  } = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__["useOpenSearchDashboards"])();
  const {
    data: {
      query: {
        filterManager
      }
    },
    capabilities,
    indexPatterns
  } = services;
  const {
    data$,
    indexPattern
  } = Object(_context__WEBPACK_IMPORTED_MODULE_3__["useDiscoverContext"])();
  const [fetchState, setFetchState] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(data$.getValue());
  const {
    columns
  } = Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_1__["useSelector"])(state => ({
    columns: state.discover.columns
  }));
  const prevColumns = Object(react__WEBPACK_IMPORTED_MODULE_0__["useRef"])(columns);
  const dispatch = Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_1__["useDispatch"])();
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(() => {
    const timeFieldname = indexPattern === null || indexPattern === void 0 ? void 0 : indexPattern.timeFieldName;
    if (columns !== prevColumns.current) {
      let updatedColumns = Object(_utils_columns__WEBPACK_IMPORTED_MODULE_8__["buildColumns"])(columns);
      if (timeFieldname && !prevColumns.current.includes(timeFieldname) && columns.includes(timeFieldname)) {
        // Remove timeFieldname from columns if previously chosen columns does not include time field
        updatedColumns = columns.filter(column => column !== timeFieldname);
      }
      // Update the ref with the new columns
      dispatch(Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_1__["setColumns"])({
        columns: updatedColumns
      }));
      prevColumns.current = columns;
    }
  }, [columns, dispatch, indexPattern === null || indexPattern === void 0 ? void 0 : indexPattern.timeFieldName]);
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(() => {
    const subscription = data$.subscribe(next => {
      if (next.status === _utils_use_search__WEBPACK_IMPORTED_MODULE_4__["ResultStatus"].LOADING) return;
      setFetchState(next);
    });
    return () => {
      subscription.unsubscribe();
    };
  }, [data$, fetchState]);
  const onAddFilter = Object(react__WEBPACK_IMPORTED_MODULE_0__["useCallback"])((field, values, operation) => {
    var _indexPattern$id;
    if (!indexPattern) return;
    const newFilters = _data_public__WEBPACK_IMPORTED_MODULE_5__["opensearchFilters"].generateFilters(filterManager, field, values, operation, (_indexPattern$id = indexPattern.id) !== null && _indexPattern$id !== void 0 ? _indexPattern$id : '');
    return filterManager.addFilters(newFilters);
  }, [filterManager, indexPattern]);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_components_sidebar__WEBPACK_IMPORTED_MODULE_2__["DiscoverSidebar"], {
    columns: columns || [],
    fieldCounts: fetchState.fieldCounts || {},
    hits: fetchState.rows || [],
    onAddField: (fieldName, index) => {
      var _capabilities$discove;
      if (indexPattern && (_capabilities$discove = capabilities.discover) !== null && _capabilities$discove !== void 0 && _capabilities$discove.save) {
        Object(_helpers_popularize_field__WEBPACK_IMPORTED_MODULE_7__["popularizeField"])(indexPattern, fieldName, indexPatterns);
      }
      dispatch(Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_1__["addColumn"])({
        column: fieldName,
        index
      }));
    },
    onRemoveField: fieldName => {
      var _capabilities$discove2;
      if (indexPattern && (_capabilities$discove2 = capabilities.discover) !== null && _capabilities$discove2 !== void 0 && _capabilities$discove2.save) {
        Object(_helpers_popularize_field__WEBPACK_IMPORTED_MODULE_7__["popularizeField"])(indexPattern, fieldName, indexPatterns);
      }
      dispatch(Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_1__["removeColumn"])(fieldName));
    },
    onReorderFields: (source, destination) => {
      dispatch(Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_1__["reorderColumn"])({
        source,
        destination
      }));
    },
    selectedIndexPattern: indexPattern,
    onAddFilter: onAddFilter
  });
}

/***/ }),

/***/ "./public/application/view_components/utils/get_default_sort.ts":
/*!**********************************************************************!*\
  !*** ./public/application/view_components/utils/get_default_sort.ts ***!
  \**********************************************************************/
/*! exports provided: getDefaultSort */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getDefaultSort", function() { return getDefaultSort; });
/* harmony import */ var _get_sort__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./get_sort */ "./public/application/view_components/utils/get_sort.ts");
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
 * use in case the user didn't manually sort.
 * the default sort is returned depending of the index pattern
 */
function getDefaultSort(indexPattern, defaultSortOrder = 'desc') {
  if (indexPattern.timeFieldName && Object(_get_sort__WEBPACK_IMPORTED_MODULE_0__["isSortable"])(indexPattern.timeFieldName, indexPattern)) {
    return [[indexPattern.timeFieldName, defaultSortOrder]];
  } else {
    return [['_score', defaultSortOrder]];
  }
}

/***/ }),

/***/ "./public/application/view_components/utils/get_sort.ts":
/*!**************************************************************!*\
  !*** ./public/application/view_components/utils/get_sort.ts ***!
  \**************************************************************/
/*! exports provided: isSortable, isLegacySort, getSort, getSortArray */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isSortable", function() { return isSortable; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isLegacySort", function() { return isLegacySort; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getSort", function() { return getSort; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getSortArray", function() { return getSortArray; });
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


function isSortable(fieldName, indexPattern) {
  const field = indexPattern.getFieldByName(fieldName);
  return field && field.sortable;
}
function createSortObject(sortPair, indexPattern) {
  if (Array.isArray(sortPair) && sortPair.length === 2 && isSortable(String(sortPair[0]), indexPattern)) {
    const [field, direction] = sortPair;
    return {
      [field]: direction
    };
  } else if (lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isPlainObject(sortPair) && isSortable(Object.keys(sortPair)[0], indexPattern)) {
    return sortPair;
  }
}
function isLegacySort(sort) {
  return sort.length === 2 && typeof sort[0] === 'string' && (sort[1] === 'desc' || sort[1] === 'asc');
}

/**
 * Take a sorting array and make it into an object
 * @param {array} sort two dimensional array [[fieldToSort, directionToSort]]
 *  or an array of objects [{fieldToSort: directionToSort}]
 * @param {object} indexPattern used for determining default sort
 * @returns Array<{object}> an array of sort objects
 */
function getSort(sort, indexPattern) {
  if (Array.isArray(sort)) {
    if (isLegacySort(sort)) {
      // To stay compatible with legacy sort, which just supported a single sort field
      return [{
        [sort[0]]: sort[1]
      }];
    }
    return sort.map(sortPair => createSortObject(sortPair, indexPattern)).filter(sortPairObj => typeof sortPairObj === 'object');
  }
  return [];
}

/**
 * compared to getSort it doesn't return an array of objects, it returns an array of arrays
 * [[fieldToSort: directionToSort]]
 */
function getSortArray(sort, indexPattern) {
  return getSort(sort, indexPattern).map(sortPair => Object.entries(sortPair).pop());
}

/***/ })

}]);
//# sourceMappingURL=discover.chunk.4.js.map