(window["discover_bundle_jsonpfunction"] = window["discover_bundle_jsonpfunction"] || []).push([[6],{

/***/ "../../../node_modules/@elastic/datemath/target/index.js":
/*!*****************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/@elastic/datemath/target/index.js ***!
  \*****************************************************************************************************/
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
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-0-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./public/application/components/sidebar/discover_field.scss?v7dark ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSidebarItem__fieldPopoverPanel{min-width:260px;max-width:300px}.dscSidebarField__actionButton{opacity:0;transition:opacity 150ms}@media only screen and (max-width: 574px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 575px)and (max-width: 767px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 768px)and (max-width: 991px){.dscSidebarField__actionButton{opacity:1}}.dscSidebarField:hover .dscSidebarField__actionButton,.dscSidebarField:focus .dscSidebarField__actionButton,.dscSidebarField .dscSidebarField__actionButton:focus{opacity:1}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_field.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,mCAAmC,eAAe,CAAC,eAAe,CAAC,+BAA+B,SAAS,CAAC,wBAAwB,CAAC,0CAA0C,+BAA+B,SAAS,CAAC,CAAC,gEAAgE,+BAA+B,SAAS,CAAC,CAAC,gEAAgE,+BAA+B,SAAS,CAAC,CAAC,kKAAkK,SAAS","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSidebarItem__fieldPopoverPanel{min-width:260px;max-width:300px}.dscSidebarField__actionButton{opacity:0;transition:opacity 150ms}@media only screen and (max-width: 574px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 575px)and (max-width: 767px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 768px)and (max-width: 991px){.dscSidebarField__actionButton{opacity:1}}.dscSidebarField:hover .dscSidebarField__actionButton,.dscSidebarField:focus .dscSidebarField__actionButton,.dscSidebarField .dscSidebarField__actionButton:focus{opacity:1}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field.scss?v7light":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-1-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./public/application/components/sidebar/discover_field.scss?v7light ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSidebarItem__fieldPopoverPanel{min-width:260px;max-width:300px}.dscSidebarField__actionButton{opacity:0;transition:opacity 150ms}@media only screen and (max-width: 574px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 575px)and (max-width: 767px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 768px)and (max-width: 991px){.dscSidebarField__actionButton{opacity:1}}.dscSidebarField:hover .dscSidebarField__actionButton,.dscSidebarField:focus .dscSidebarField__actionButton,.dscSidebarField .dscSidebarField__actionButton:focus{opacity:1}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_field.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,mCAAmC,eAAe,CAAC,eAAe,CAAC,+BAA+B,SAAS,CAAC,wBAAwB,CAAC,0CAA0C,+BAA+B,SAAS,CAAC,CAAC,gEAAgE,+BAA+B,SAAS,CAAC,CAAC,gEAAgE,+BAA+B,SAAS,CAAC,CAAC,kKAAkK,SAAS","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSidebarItem__fieldPopoverPanel{min-width:260px;max-width:300px}.dscSidebarField__actionButton{opacity:0;transition:opacity 150ms}@media only screen and (max-width: 574px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 575px)and (max-width: 767px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 768px)and (max-width: 991px){.dscSidebarField__actionButton{opacity:1}}.dscSidebarField:hover .dscSidebarField__actionButton,.dscSidebarField:focus .dscSidebarField__actionButton,.dscSidebarField .dscSidebarField__actionButton:focus{opacity:1}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field.scss?v8dark":
/*!*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-2-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./public/application/components/sidebar/discover_field.scss?v8dark ***!
  \*********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSidebarItem__fieldPopoverPanel{min-width:260px;max-width:300px}.dscSidebarField__actionButton{opacity:0;transition:opacity 150ms}@media only screen and (max-width: 574px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 575px)and (max-width: 767px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 768px)and (max-width: 991px){.dscSidebarField__actionButton{opacity:1}}.dscSidebarField:hover .dscSidebarField__actionButton,.dscSidebarField:focus .dscSidebarField__actionButton,.dscSidebarField .dscSidebarField__actionButton:focus{opacity:1}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_field.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,mCAAmC,eAAe,CAAC,eAAe,CAAC,+BAA+B,SAAS,CAAC,wBAAwB,CAAC,0CAA0C,+BAA+B,SAAS,CAAC,CAAC,gEAAgE,+BAA+B,SAAS,CAAC,CAAC,gEAAgE,+BAA+B,SAAS,CAAC,CAAC,kKAAkK,SAAS","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSidebarItem__fieldPopoverPanel{min-width:260px;max-width:300px}.dscSidebarField__actionButton{opacity:0;transition:opacity 150ms}@media only screen and (max-width: 574px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 575px)and (max-width: 767px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 768px)and (max-width: 991px){.dscSidebarField__actionButton{opacity:1}}.dscSidebarField:hover .dscSidebarField__actionButton,.dscSidebarField:focus .dscSidebarField__actionButton,.dscSidebarField .dscSidebarField__actionButton:focus{opacity:1}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field.scss?v8light":
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-3-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./public/application/components/sidebar/discover_field.scss?v8light ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSidebarItem__fieldPopoverPanel{min-width:260px;max-width:300px}.dscSidebarField__actionButton{opacity:0;transition:opacity 150ms}@media only screen and (max-width: 574px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 575px)and (max-width: 767px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 768px)and (max-width: 991px){.dscSidebarField__actionButton{opacity:1}}.dscSidebarField:hover .dscSidebarField__actionButton,.dscSidebarField:focus .dscSidebarField__actionButton,.dscSidebarField .dscSidebarField__actionButton:focus{opacity:1}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_field.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,mCAAmC,eAAe,CAAC,eAAe,CAAC,+BAA+B,SAAS,CAAC,wBAAwB,CAAC,0CAA0C,+BAA+B,SAAS,CAAC,CAAC,gEAAgE,+BAA+B,SAAS,CAAC,CAAC,gEAAgE,+BAA+B,SAAS,CAAC,CAAC,kKAAkK,SAAS","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSidebarItem__fieldPopoverPanel{min-width:260px;max-width:300px}.dscSidebarField__actionButton{opacity:0;transition:opacity 150ms}@media only screen and (max-width: 574px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 575px)and (max-width: 767px){.dscSidebarField__actionButton{opacity:1}}@media only screen and (min-width: 768px)and (max-width: 991px){.dscSidebarField__actionButton{opacity:1}}.dscSidebarField:hover .dscSidebarField__actionButton,.dscSidebarField:focus .dscSidebarField__actionButton,.dscSidebarField .dscSidebarField__actionButton:focus{opacity:1}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field_bucket.scss?v7dark":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-0-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./public/application/components/sidebar/discover_field_bucket.scss?v7dark ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscFieldDetails__barContainer{min-width:0}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_field_bucket.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,+BAA+B,WAAW","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscFieldDetails__barContainer{min-width:0}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field_bucket.scss?v7light":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-1-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./public/application/components/sidebar/discover_field_bucket.scss?v7light ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscFieldDetails__barContainer{min-width:0}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_field_bucket.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,+BAA+B,WAAW","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscFieldDetails__barContainer{min-width:0}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field_bucket.scss?v8dark":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-2-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./public/application/components/sidebar/discover_field_bucket.scss?v8dark ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscFieldDetails__barContainer{min-width:0}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_field_bucket.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,+BAA+B,WAAW","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscFieldDetails__barContainer{min-width:0}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_field_bucket.scss?v8light":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-3-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./public/application/components/sidebar/discover_field_bucket.scss?v8light ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscFieldDetails__barContainer{min-width:0}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_field_bucket.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,+BAA+B,WAAW","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscFieldDetails__barContainer{min-width:0}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_sidebar.scss?v7dark":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-0-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./public/application/components/sidebar/discover_sidebar.scss?v7dark ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSideBar_fieldGroup{width:100%}.dscSideBar_fieldGroup .euiButtonEmpty__content{justify-content:flex-end}.dscSidebar__item:hover,.dscSidebar__item:focus{background-color:#25262e;padding-left:4px;margin-left:-4px}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_sidebar.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,uBAAuB,UAAU,CAAC,gDAAgD,wBAAwB,CAAC,gDAAgD,wBAAwB,CAAC,gBAAgB,CAAC,gBAAgB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSideBar_fieldGroup{width:100%}.dscSideBar_fieldGroup .euiButtonEmpty__content{justify-content:flex-end}.dscSidebar__item:hover,.dscSidebar__item:focus{background-color:#25262e;padding-left:4px;margin-left:-4px}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_sidebar.scss?v7light":
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-1-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./public/application/components/sidebar/discover_sidebar.scss?v7light ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSideBar_fieldGroup{width:100%}.dscSideBar_fieldGroup .euiButtonEmpty__content{justify-content:flex-end}.dscSidebar__item:hover,.dscSidebar__item:focus{background-color:#f5f7fa;padding-left:4px;margin-left:-4px}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_sidebar.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,uBAAuB,UAAU,CAAC,gDAAgD,wBAAwB,CAAC,gDAAgD,wBAAwB,CAAC,gBAAgB,CAAC,gBAAgB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSideBar_fieldGroup{width:100%}.dscSideBar_fieldGroup .euiButtonEmpty__content{justify-content:flex-end}.dscSidebar__item:hover,.dscSidebar__item:focus{background-color:#f5f7fa;padding-left:4px;margin-left:-4px}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_sidebar.scss?v8dark":
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-2-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./public/application/components/sidebar/discover_sidebar.scss?v8dark ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSideBar_fieldGroup{width:100%}.dscSideBar_fieldGroup .euiButtonEmpty__content{justify-content:flex-end}.dscSidebar__item:hover,.dscSidebar__item:focus{background-color:#101b25;padding-left:4px;margin-left:-4px}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_sidebar.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,uBAAuB,UAAU,CAAC,gDAAgD,wBAAwB,CAAC,gDAAgD,wBAAwB,CAAC,gBAAgB,CAAC,gBAAgB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSideBar_fieldGroup{width:100%}.dscSideBar_fieldGroup .euiButtonEmpty__content{justify-content:flex-end}.dscSidebar__item:hover,.dscSidebar__item:focus{background-color:#101b25;padding-left:4px;margin-left:-4px}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/application/components/sidebar/discover_sidebar.scss?v8light":
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-3-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./public/application/components/sidebar/discover_sidebar.scss?v8light ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSideBar_fieldGroup{width:100%}.dscSideBar_fieldGroup .euiButtonEmpty__content{justify-content:flex-end}.dscSidebar__item:hover,.dscSidebar__item:focus{background-color:#e3e5e8;padding-left:4px;margin-left:-4px}\n", "",{"version":3,"sources":["webpack://./public/application/components/sidebar/discover_sidebar.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,uBAAuB,UAAU,CAAC,gDAAgD,wBAAwB,CAAC,gDAAgD,wBAAwB,CAAC,gBAAgB,CAAC,gBAAgB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dscSideBar_fieldGroup{width:100%}.dscSideBar_fieldGroup .euiButtonEmpty__content{justify-content:flex-end}.dscSidebar__item:hover,.dscSidebar__item:focus{background-color:#e3e5e8;padding-left:4px;margin-left:-4px}\n"],"sourceRoot":""}]);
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









var DiscoverField = function DiscoverField(_ref) {
  var field = _ref.field,
    selected = _ref.selected,
    onAddField = _ref.onAddField,
    onRemoveField = _ref.onRemoveField,
    columns = _ref.columns,
    indexPattern = _ref.indexPattern,
    onAddFilter = _ref.onAddFilter,
    getDetails = _ref.getDetails,
    useShortDots = _ref.useShortDots;
  var addLabelAria = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.discoverField.addButtonAriaLabel', {
    defaultMessage: 'Add {field} to table',
    values: {
      field: field.name
    }
  });
  var removeLabelAria = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.discoverField.removeButtonAriaLabel', {
    defaultMessage: 'Remove {field} from table',
    values: {
      field: field.name
    }
  });
  var infoLabelAria = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.discoverField.infoButtonAriaLabel', {
    defaultMessage: 'View {field} summary',
    values: {
      field: field.name
    }
  });
  var isSourceField = field.name === '_source';
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(false),
    _useState2 = _slicedToArray(_useState, 2),
    infoIsOpen = _useState2[0],
    setOpen = _useState2[1];
  var toggleDisplay = function toggleDisplay(f) {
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
    return str ? str.replace(/\./g, ".\u200B") : '';
  }
  var fieldName = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("span", {
    "data-test-subj": "field-".concat(field.name),
    title: field.name,
    className: "dscSidebarField__name eui-textBreakWord"
  }, useShortDots ? wrapOnDot(Object(_helpers__WEBPACK_IMPORTED_MODULE_5__["shortenDottedString"])(field.name)) : wrapOnDot(field.displayName));
  var actionButton;
  if (!isSourceField && !selected) {
    actionButton = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiToolTip"], {
      delay: "long",
      content: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.discoverField.addFieldTooltip', {
        defaultMessage: 'Add field as column'
      })
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonIcon"], {
      iconType: "plusInCircleFilled",
      onClick: function onClick(ev) {
        if (ev.type === 'click') {
          ev.currentTarget.focus();
        }
        ev.preventDefault();
        ev.stopPropagation();
        toggleDisplay(field);
      },
      "data-test-subj": "fieldToggle-".concat(field.name),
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
      onClick: function onClick(ev) {
        if (ev.type === 'click') {
          ev.currentTarget.focus();
        }
        ev.preventDefault();
        ev.stopPropagation();
        toggleDisplay(field);
      },
      "data-test-subj": "fieldToggle-".concat(field.name),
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
    closePopover: function closePopover() {
      return setOpen(false);
    },
    anchorPosition: "rightUp",
    button: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonIcon"], {
      iconType: "inspect",
      size: "xs",
      onClick: function onClick() {
        return setOpen(function (state) {
          return !state;
        });
      },
      "aria-label": infoLabelAria,
      "data-test-subj": "field-".concat(field.name, "-showDetails"),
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






function DiscoverFieldBucket(_ref) {
  var field = _ref.field,
    bucket = _ref.bucket,
    onAddFilter = _ref.onAddFilter;
  var emptyTxt = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.detailViews.emptyStringText', {
    defaultMessage: 'Empty string'
  });
  var addLabel = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.detailViews.filterValueButtonAriaLabel', {
    defaultMessage: 'Filter for {field}: "{value}"',
    values: {
      value: bucket.value,
      field: field.name
    }
  });
  var removeLabel = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('discover.fieldChooser.detailViews.filterOutValueButtonAriaLabel', {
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
    title: bucket.display === '' ? emptyTxt : "".concat(bucket.display, ": ").concat(bucket.count, " (").concat(bucket.percent.toFixed(1), "%)"),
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
    onClick: function onClick() {
      return onAddFilter(field, bucket.value, '+');
    },
    "aria-label": addLabel,
    "data-test-subj": "plus-".concat(field.name, "-").concat(bucket.value),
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
    onClick: function onClick() {
      return onAddFilter(field, bucket.value, '-');
    },
    "aria-label": removeLabel,
    "data-test-subj": "minus-".concat(field.name, "-").concat(bucket.value),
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
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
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







function DiscoverFieldDetails(_ref) {
  var columns = _ref.columns,
    details = _ref.details,
    field = _ref.field,
    indexPattern = _ref.indexPattern,
    onAddFilter = _ref.onAddFilter;
  var warnings = Object(_lib_get_warnings__WEBPACK_IMPORTED_MODULE_4__["getWarnings"])(field);
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(false),
    _useState2 = _slicedToArray(_useState, 2),
    showVisualizeLink = _useState2[0],
    setShowVisualizeLink = _useState2[1];
  var _useState3 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(''),
    _useState4 = _slicedToArray(_useState3, 2),
    visualizeLink = _useState4[0],
    setVisualizeLink = _useState4[1];
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(function () {
    var checkIfVisualizable = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
        var visualizable, href;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _context.next = 2;
              return Object(_lib_visualize_trigger_utils__WEBPACK_IMPORTED_MODULE_5__["isFieldVisualizable"])(field, indexPattern.id, columns)["catch"](function () {
                return false;
              });
            case 2:
              visualizable = _context.sent;
              setShowVisualizeLink(visualizable);
              if (!visualizable) {
                _context.next = 9;
                break;
              }
              _context.next = 7;
              return Object(_lib_visualize_trigger_utils__WEBPACK_IMPORTED_MODULE_5__["getVisualizeHref"])(field, indexPattern.id, columns)["catch"](function () {
                return '';
              });
            case 7:
              href = _context.sent;
              setVisualizeLink(href || '');
            case 9:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      return function checkIfVisualizable() {
        return _ref2.apply(this, arguments);
      };
    }();
    checkIfVisualizable();
  }, [field, indexPattern.id, columns]);
  var handleVisualizeLinkClick = function handleVisualizeLinkClick(event) {
    // regular link click. let the uiActions code handle the navigation and show popup if needed
    event.preventDefault();
    Object(_lib_visualize_trigger_utils__WEBPACK_IMPORTED_MODULE_5__["triggerVisualizeActions"])(field, indexPattern.id, columns);
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "dscFieldDetails",
    "data-test-subj": "fieldVisualizeContainer"
  }, details.error && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
    size: "xs",
    "data-test-subj": "fieldVisualizeError"
  }, details.error), !details.error && details.buckets.length > 0 && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    style: {
      marginTop: '4px'
    },
    "data-test-subj": "fieldVisualizeBucketContainer"
  }, details.buckets.map(function (bucket, idx) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_discover_field_bucket__WEBPACK_IMPORTED_MODULE_3__["DiscoverFieldBucket"], {
      key: "bucket".concat(idx),
      bucket: bucket,
      field: field,
      onAddFilter: onAddFilter
    });
  })), showVisualizeLink && visualizeLink && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    "data-test-subj": "fieldVisualizeLink"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
    size: "xs"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
    onClick: function onClick(e) {
      return handleVisualizeLinkClick(e);
    },
    href: visualizeLink,
    size: "s",
    className: "dscFieldDetails__visualizeBtn",
    "data-test-subj": "fieldVisualize-".concat(field.name)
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
    onClick: function onClick() {
      return onAddFilter('_exists_', field.name, '+');
    }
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
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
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





var NUM_FILTERS = 3;
/**
 * Component is Discover's side bar to  search of available fields
 * Additionally there's a button displayed that allows the user to show/hide more filter fields
 */
function DiscoverFieldSearch(_ref) {
  var _onChange = _ref.onChange,
    value = _ref.value,
    types = _ref.types;
  var searchPlaceholder = _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.fieldChooser.searchPlaceHolder', {
    defaultMessage: 'Search field names'
  });
  var aggregatableLabel = _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.fieldChooser.filter.aggregatableLabel', {
    defaultMessage: 'Aggregatable'
  });
  var searchableLabel = _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.fieldChooser.filter.searchableLabel', {
    defaultMessage: 'Searchable'
  });
  var typeLabel = _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.fieldChooser.filter.typeLabel', {
    defaultMessage: 'Type'
  });
  var typeOptions = types ? types.map(function (type) {
    return {
      value: type,
      text: type
    };
  }) : [{
    value: 'any',
    text: 'any'
  }];
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(0),
    _useState2 = _slicedToArray(_useState, 2),
    activeFiltersCount = _useState2[0],
    setActiveFiltersCount = _useState2[1];
  var _useState3 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(false),
    _useState4 = _slicedToArray(_useState3, 2),
    isPopoverOpen = _useState4[0],
    setPopoverOpen = _useState4[1];
  var _useState5 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])({
      searchable: 'any',
      aggregatable: 'any',
      type: 'any',
      missing: true
    }),
    _useState6 = _slicedToArray(_useState5, 2),
    values = _useState6[0],
    setValues = _useState6[1];
  var filterBtnAriaLabel = isPopoverOpen ? _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.fieldChooser.toggleFieldFilterButtonHideAriaLabel', {
    defaultMessage: 'Hide field filter settings'
  }) : _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.fieldChooser.toggleFieldFilterButtonShowAriaLabel', {
    defaultMessage: 'Show field filter settings'
  });
  var handleFacetButtonClicked = function handleFacetButtonClicked() {
    setPopoverOpen(!isPopoverOpen);
  };
  var applyFilterValue = function applyFilterValue(id, filterValue) {
    switch (filterValue) {
      case 'any':
        if (id !== 'type') {
          _onChange(id, undefined);
        } else {
          _onChange(id, filterValue);
        }
        break;
      case 'true':
        _onChange(id, true);
        break;
      case 'false':
        _onChange(id, false);
        break;
      default:
        _onChange(id, filterValue);
    }
  };
  var isFilterActive = function isFilterActive(name, filterValue) {
    return name !== 'missing' && filterValue !== 'any';
  };
  var handleValueChange = function handleValueChange(name, filterValue) {
    var previousValue = values[name];
    updateFilterCount(name, previousValue, filterValue);
    var updatedValues = _objectSpread({}, values);
    updatedValues[name] = filterValue;
    setValues(updatedValues);
    applyFilterValue(name, filterValue);
  };
  var updateFilterCount = function updateFilterCount(name, previousValue, currentValue) {
    var previouslyFilterActive = isFilterActive(name, previousValue);
    var filterActive = isFilterActive(name, currentValue);
    var diff = Number(filterActive) - Number(previouslyFilterActive);
    setActiveFiltersCount(activeFiltersCount + diff);
  };
  var handleMissingChange = function handleMissingChange(e) {
    var missingValue = e.target.checked;
    handleValueChange('missing', missingValue);
  };
  var select = function select(id, selectOptions, selectValue) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiSelect"], {
      id: "".concat(id, "-select"),
      options: selectOptions,
      value: selectValue,
      onChange: function onChange(e) {
        return handleValueChange(id, e.target.value);
      },
      "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.fieldChooser.filter.fieldSelectorLabel', {
        defaultMessage: 'Selection of {id} filter options',
        values: {
          id: id
        }
      }),
      "data-test-subj": "".concat(id, "Select"),
      compressed: true
    });
  };
  var toggleButtons = function toggleButtons(id) {
    return [{
      id: "".concat(id, "-any"),
      label: 'any'
    }, {
      id: "".concat(id, "-true"),
      label: 'yes'
    }, {
      id: "".concat(id, "-false"),
      label: 'no'
    }];
  };
  var buttonGroup = function buttonGroup(id, legend) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiButtonGroup"], {
      legend: legend,
      options: toggleButtons(id),
      idSelected: "".concat(id, "-").concat(values[id]),
      onChange: function onChange(optionId) {
        return handleValueChange(id, optionId.replace("".concat(id, "-"), ''));
      },
      buttonSize: "compressed",
      isFullWidth: true,
      "data-test-subj": "".concat(id, "ButtonGroup")
    });
  };
  var selectionPanel = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiPanel"], {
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
    onOutsideClick: function onOutsideClick() {},
    isDisabled: !isPopoverOpen
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFieldSearch"], {
    "aria-label": searchPlaceholder,
    "data-test-subj": "fieldFilterSearchInput",
    fullWidth: true,
    onChange: function onChange(event) {
      return _onChange('name', event.currentTarget.value);
    },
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
    closePopover: function closePopover() {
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
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it["return"] != null) it["return"](); } finally { if (didErr) throw err; } } }; }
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















function DiscoverSidebar(props) {
  var columns = props.columns,
    fieldCounts = props.fieldCounts,
    hits = props.hits,
    onAddField = props.onAddField,
    onReorderFields = props.onReorderFields,
    selectedIndexPattern = props.selectedIndexPattern;
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])(null),
    _useState2 = _slicedToArray(_useState, 2),
    fields = _useState2[0],
    setFields = _useState2[1];
  var _useState3 = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])(Object(_lib_field_filter__WEBPACK_IMPORTED_MODULE_11__["getDefaultFieldFilter"])()),
    _useState4 = _slicedToArray(_useState3, 2),
    fieldFilterState = _useState4[0],
    setFieldFilterState = _useState4[1];
  var services = Object(react__WEBPACK_IMPORTED_MODULE_1__["useMemo"])(function () {
    return Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_13__["getServices"])();
  }, []);
  Object(react__WEBPACK_IMPORTED_MODULE_1__["useEffect"])(function () {
    var newFields = Object(_lib_get_index_pattern_field_list__WEBPACK_IMPORTED_MODULE_12__["getIndexPatternFieldList"])(selectedIndexPattern, fieldCounts);
    setFields(newFields);
  }, [selectedIndexPattern, fieldCounts, hits, services]);
  var onChangeFieldSearch = Object(react__WEBPACK_IMPORTED_MODULE_1__["useCallback"])(function (field, value) {
    var newState = Object(_lib_field_filter__WEBPACK_IMPORTED_MODULE_11__["setFieldFilterProp"])(fieldFilterState, field, value);
    setFieldFilterState(newState);
  }, [fieldFilterState]);
  var getDetailsByField = Object(react__WEBPACK_IMPORTED_MODULE_1__["useCallback"])(function (ipField) {
    return Object(_lib_get_details__WEBPACK_IMPORTED_MODULE_10__["getDetails"])(ipField, hits, selectedIndexPattern);
  }, [hits, selectedIndexPattern]);
  var popularLimit = services.uiSettings.get(_common__WEBPACK_IMPORTED_MODULE_7__["FIELDS_LIMIT_SETTING"]);
  var shortDotsEnabled = services.uiSettings.get(_data_public__WEBPACK_IMPORTED_MODULE_9__["UI_SETTINGS"].SHORT_DOTS_ENABLE);
  var _useMemo = Object(react__WEBPACK_IMPORTED_MODULE_1__["useMemo"])(function () {
      return Object(_lib_group_fields__WEBPACK_IMPORTED_MODULE_8__["groupFields"])(fields, columns, popularLimit, fieldCounts, fieldFilterState);
    }, [fields, columns, popularLimit, fieldCounts, fieldFilterState]),
    selectedFields = _useMemo.selected,
    popularFields = _useMemo.popular,
    unpopularFields = _useMemo.unpopular;
  var fieldTypes = Object(react__WEBPACK_IMPORTED_MODULE_1__["useMemo"])(function () {
    var result = ['any'];
    if (Array.isArray(fields)) {
      var _iterator = _createForOfIteratorHelper(fields),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var _field = _step.value;
          if (result.indexOf(_field.type) === -1) {
            result.push(_field.type);
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
    }
    return result;
  }, [fields]);
  var onDragEnd = Object(react__WEBPACK_IMPORTED_MODULE_1__["useCallback"])(function (_ref) {
    var source = _ref.source,
      destination = _ref.destination;
    if (!source || !destination || !fields) return;

    // Rearranging fields within the selected fields list
    if (source.droppableId === 'SELECTED_FIELDS' && destination.droppableId === 'SELECTED_FIELDS') {
      onReorderFields(source.index, destination.index);
      return;
    }
    // Dropping fields into the selected fields list
    if (source.droppableId !== 'SELECTED_FIELDS' && destination.droppableId === 'SELECTED_FIELDS') {
      var fieldListMap = {
        POPULAR_FIELDS: popularFields,
        UNPOPULAR_FIELDS: unpopularFields
      };
      var fieldList = fieldListMap[source.droppableId];
      var _field2 = fieldList[source.index];
      onAddField(_field2.name, destination.index);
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
var FieldList = function FieldList(_ref2) {
  var category = _ref2.category,
    title = _ref2.title,
    fields = _ref2.fields,
    columns = _ref2.columns,
    selectedIndexPattern = _ref2.selectedIndexPattern,
    onAddField = _ref2.onAddField,
    onRemoveField = _ref2.onRemoveField,
    onAddFilter = _ref2.onAddFilter,
    getDetailsByField = _ref2.getDetailsByField,
    shortDotsEnabled = _ref2.shortDotsEnabled;
  var _useState5 = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])(true),
    _useState6 = _slicedToArray(_useState5, 2),
    expanded = _useState6[0],
    setExpanded = _useState6[1];
  if (!selectedIndexPattern) return null;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiButtonEmpty"], {
    iconSide: "right",
    color: "text",
    iconType: expanded ? 'arrowDown' : 'arrowRight',
    onClick: function onClick() {
      return setExpanded(!expanded);
    },
    size: "xs",
    className: "dscSideBar_fieldGroup"
  }, title), expanded && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiDroppable"], {
    droppableId: "".concat(category.toUpperCase(), "_FIELDS"),
    spacing: "m",
    "data-test-subj": "fieldList-".concat(category),
    cloneDraggables: category !== 'selected'
  }, fields.map(function (field, index) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiDraggable"], {
      spacing: "m",
      key: "field".concat(field.name),
      draggableId: field.name,
      index: index
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiPanel"], {
      "data-attr-field": field.name,
      paddingSize: "none",
      hasBorder: false,
      hasShadow: false,
      color: "transparent",
      className: "dscSidebar__item",
      "data-test-subj": "fieldList-field"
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


var NO_ANALYSIS_TYPES = ['geo_point', 'geo_shape', 'attachment'];
var getFieldValues = function getFieldValues(_ref) {
  var hits = _ref.hits,
    field = _ref.field,
    indexPattern = _ref.indexPattern;
  var name = field.name;
  var flattenHit = indexPattern.flattenHit;
  return hits.map(function (hit) {
    return flattenHit(hit)[name];
  });
};
var getFieldValueCounts = function getFieldValueCounts(params) {
  var hits = params.hits,
    field = params.field,
    indexPattern = params.indexPattern,
    _params$count = params.count,
    count = _params$count === void 0 ? 5 : _params$count,
    _params$grouped = params.grouped,
    grouped = _params$grouped === void 0 ? false : _params$grouped;
  var fieldType = field.type;
  if (NO_ANALYSIS_TYPES.includes(fieldType)) {
    return {
      error: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldChooser.fieldCalculator.analysisIsNotAvailableForGeoFieldsErrorMessage', {
        defaultMessage: 'Analysis is not available for {fieldType} fields.',
        values: {
          fieldType: fieldType
        }
      })
    };
  }
  var allValues = getFieldValues({
    hits: hits,
    field: field,
    indexPattern: indexPattern
  });
  var missing = allValues.filter(function (v) {
    return v === undefined || v === null;
  }).length;
  try {
    var groups = groupValues(allValues, grouped);
    var counts = Object.keys(groups).sort(function (a, b) {
      return groups[b].count - groups[a].count;
    }).slice(0, count).map(function (key) {
      return {
        value: groups[key].value,
        count: groups[key].count,
        percent: groups[key].count / (hits.length - missing) * 100,
        display: indexPattern.getFormatterForField(field).convert(groups[key].value)
      };
    });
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
      missing: missing,
      buckets: counts
    };
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : String(e)
    };
  }
};
var groupValues = function groupValues(allValues, grouped) {
  var values = grouped ? allValues : allValues.flat();
  return values.filter(function (v) {
    if (v instanceof Object && !Array.isArray(v)) {
      throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldChooser.fieldCalculator.analysisIsNotAvailableForObjectFieldsErrorMessage', {
        defaultMessage: 'Analysis is not available for object fields.'
      }));
    }
    return v !== undefined && v !== null;
  }).reduce(function (groups, value) {
    if (groups.hasOwnProperty(value)) {
      groups[value].count++;
    } else {
      groups[value] = {
        value: value,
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
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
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
  var newState = _objectSpread({}, state);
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
  var matchFilter = filterState.type === 'any' || field.type === filterState.type;
  var isAggregatable = filterState.aggregatable === null || field.aggregatable === filterState.aggregatable;
  var isSearchable = filterState.searchable === null || field.searchable === filterState.searchable;
  var scriptedOrMissing = !filterState.missing || field.type === '_source' || field.scripted || fieldCounts[field.name] > 0;
  var matchName = !filterState.name || field.name.indexOf(filterState.name) !== -1;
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
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it["return"] != null) it["return"](); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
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


function getDetails(field, hits, indexPattern) {
  var defaultDetails = {
    error: '',
    exists: 0,
    total: 0,
    buckets: []
  };
  if (!indexPattern) {
    return _objectSpread(_objectSpread({}, defaultDetails), {}, {
      error: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('discover.fieldChooser.noIndexPatternSelectedErrorMessage', {
        defaultMessage: 'Index pattern not specified.'
      })
    });
  }
  var details = _objectSpread(_objectSpread({}, defaultDetails), Object(_field_calculator__WEBPACK_IMPORTED_MODULE_1__["getFieldValueCounts"])({
    hits: hits,
    field: field,
    indexPattern: indexPattern,
    count: 5,
    grouped: false
  }));
  if (details.buckets) {
    var _iterator = _createForOfIteratorHelper(details.buckets),
      _step;
    try {
      for (_iterator.s(); !(_step = _iterator.n()).done;) {
        var bucket = _step.value;
        bucket.display = indexPattern.getFormatterForField(field).convert(bucket.value);
      }
    } catch (err) {
      _iterator.e(err);
    } finally {
      _iterator.f();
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
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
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
  return _toConsumableArray(indexPattern.fields.getAll());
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
  var warnings = [];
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
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it["return"] != null) it["return"](); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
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


/**
 * group the fields into selected, popular and unpopular, filter by fieldFilterState
 */
function groupFields(fields, columns, popularLimit, fieldCounts, fieldFilterState) {
  var result = {
    selected: [],
    popular: [],
    unpopular: []
  };
  if (!Array.isArray(fields) || !Array.isArray(columns) || _typeof(fieldCounts) !== 'object') {
    return result;
  }
  var popular = fields.filter(function (field) {
    return !columns.includes(field.name) && field.count;
  }).sort(function (a, b) {
    return (b.count || 0) - (a.count || 0);
  }).map(function (field) {
    return field.name;
  }).slice(0, popularLimit);
  var compareFn = function compareFn(a, b) {
    if (!a.displayName) {
      return 0;
    }
    return a.displayName.localeCompare(b.displayName || '');
  };
  var fieldsSorted = fields.sort(compareFn);
  var _iterator = _createForOfIteratorHelper(fieldsSorted),
    _step;
  try {
    for (_iterator.s(); !(_step = _iterator.n()).done;) {
      var field = _step.value;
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
  } catch (err) {
    _iterator.e(err);
  } finally {
    _iterator.f();
  }
  result.selected.sort(function (a, b) {
    var aIndex = columns.indexOf(a.name);
    var bIndex = columns.indexOf(b.name);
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
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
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




function getTriggerConstant(type) {
  return type === _data_public__WEBPACK_IMPORTED_MODULE_2__["OSD_FIELD_TYPES"].GEO_POINT || type === _data_public__WEBPACK_IMPORTED_MODULE_2__["OSD_FIELD_TYPES"].GEO_SHAPE ? _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__["VISUALIZE_GEO_FIELD_TRIGGER"] : _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__["VISUALIZE_FIELD_TRIGGER"];
}
function getTrigger(type) {
  return type === _data_public__WEBPACK_IMPORTED_MODULE_2__["OSD_FIELD_TYPES"].GEO_POINT || type === _data_public__WEBPACK_IMPORTED_MODULE_2__["OSD_FIELD_TYPES"].GEO_SHAPE ? _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__["visualizeGeoFieldTrigger"] : _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__["visualizeFieldTrigger"];
}
function getCompatibleActions(_x, _x2, _x3, _x4) {
  return _getCompatibleActions.apply(this, arguments);
}
function _getCompatibleActions() {
  _getCompatibleActions = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(fieldName, indexPatternId, contextualFields, trigger) {
    var compatibleActions;
    return _regeneratorRuntime().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          _context.next = 2;
          return Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_1__["getUiActions"])().getTriggerCompatibleActions(trigger, {
            indexPatternId: indexPatternId,
            fieldName: fieldName,
            contextualFields: contextualFields
          });
        case 2:
          compatibleActions = _context.sent;
          return _context.abrupt("return", compatibleActions);
        case 4:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return _getCompatibleActions.apply(this, arguments);
}
function getVisualizeHref(_x5, _x6, _x7) {
  return _getVisualizeHref.apply(this, arguments);
}
function _getVisualizeHref() {
  _getVisualizeHref = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(field, indexPatternId, contextualFields) {
    var _compatibleActions$0$, _compatibleActions$;
    var triggerOptions, compatibleActions;
    return _regeneratorRuntime().wrap(function _callee2$(_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          if (indexPatternId) {
            _context2.next = 2;
            break;
          }
          return _context2.abrupt("return", undefined);
        case 2:
          triggerOptions = {
            indexPatternId: indexPatternId,
            fieldName: field.name,
            contextualFields: contextualFields,
            trigger: getTrigger(field.type)
          };
          _context2.next = 5;
          return getCompatibleActions(field.name, indexPatternId, contextualFields, getTriggerConstant(field.type));
        case 5:
          compatibleActions = _context2.sent;
          return _context2.abrupt("return", compatibleActions.length === 1 ? (_compatibleActions$0$ = (_compatibleActions$ = compatibleActions[0]).getHref) === null || _compatibleActions$0$ === void 0 ? void 0 : _compatibleActions$0$.call(_compatibleActions$, triggerOptions) : undefined);
        case 7:
        case "end":
          return _context2.stop();
      }
    }, _callee2);
  }));
  return _getVisualizeHref.apply(this, arguments);
}
function triggerVisualizeActions(field, indexPatternId, contextualFields) {
  if (!indexPatternId) return;
  var trigger = getTriggerConstant(field.type);
  var triggerOptions = {
    indexPatternId: indexPatternId,
    fieldName: field.name,
    contextualFields: contextualFields
  };
  Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_1__["getUiActions"])().getTrigger(trigger).exec(triggerOptions);
}
function isFieldVisualizable(_x8, _x9, _x10) {
  return _isFieldVisualizable.apply(this, arguments);
}
function _isFieldVisualizable() {
  _isFieldVisualizable = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3(field, indexPatternId, contextualFields) {
    var trigger, compatibleActions;
    return _regeneratorRuntime().wrap(function _callee3$(_context3) {
      while (1) switch (_context3.prev = _context3.next) {
        case 0:
          if (!(field.name === '_id' || !indexPatternId)) {
            _context3.next = 2;
            break;
          }
          return _context3.abrupt("return", false);
        case 2:
          trigger = getTriggerConstant(field.type);
          _context3.next = 5;
          return getCompatibleActions(field.name, indexPatternId, contextualFields, trigger);
        case 5:
          compatibleActions = _context3.sent;
          return _context3.abrupt("return", compatibleActions.length > 0 && field.visualizable);
        case 7:
        case "end":
          return _context3.stop();
      }
    }, _callee3);
  }));
  return _isFieldVisualizable.apply(this, arguments);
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



function StringFieldProgressBar(_ref) {
  var value = _ref.value,
    percent = _ref.percent,
    count = _ref.count;
  var ariaLabel = "".concat(value, ": ").concat(count, " (").concat(percent, "%)");
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiProgress"], {
    value: percent,
    max: 100,
    color: "secondary",
    "aria-label": ariaLabel,
    size: "s"
  });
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
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */











// eslint-disable-next-line import/no-default-export
function DiscoverPanel(props) {
  var _useOpenSearchDashboa = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__["useOpenSearchDashboards"])(),
    services = _useOpenSearchDashboa.services;
  var filterManager = services.data.query.filterManager,
    capabilities = services.capabilities,
    indexPatterns = services.indexPatterns;
  var _useDiscoverContext = Object(_context__WEBPACK_IMPORTED_MODULE_3__["useDiscoverContext"])(),
    data$ = _useDiscoverContext.data$,
    indexPattern = _useDiscoverContext.indexPattern;
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(data$.getValue()),
    _useState2 = _slicedToArray(_useState, 2),
    fetchState = _useState2[0],
    setFetchState = _useState2[1];
  var _useSelector = Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_1__["useSelector"])(function (state) {
      return {
        columns: state.discover.columns
      };
    }),
    columns = _useSelector.columns;
  var prevColumns = Object(react__WEBPACK_IMPORTED_MODULE_0__["useRef"])(columns);
  var dispatch = Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_1__["useDispatch"])();
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(function () {
    var timeFieldname = indexPattern === null || indexPattern === void 0 ? void 0 : indexPattern.timeFieldName;
    if (columns !== prevColumns.current) {
      var updatedColumns = Object(_utils_columns__WEBPACK_IMPORTED_MODULE_8__["buildColumns"])(columns);
      if (timeFieldname && !prevColumns.current.includes(timeFieldname) && columns.includes(timeFieldname)) {
        // Remove timeFieldname from columns if previously chosen columns does not include time field
        updatedColumns = columns.filter(function (column) {
          return column !== timeFieldname;
        });
      }
      // Update the ref with the new columns
      dispatch(Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_1__["setColumns"])({
        columns: updatedColumns
      }));
      prevColumns.current = columns;
    }
  }, [columns, dispatch, indexPattern === null || indexPattern === void 0 ? void 0 : indexPattern.timeFieldName]);
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(function () {
    var subscription = data$.subscribe(function (next) {
      if (next.status === _utils_use_search__WEBPACK_IMPORTED_MODULE_4__["ResultStatus"].LOADING) return;
      setFetchState(next);
    });
    return function () {
      subscription.unsubscribe();
    };
  }, [data$, fetchState]);
  var onAddFilter = Object(react__WEBPACK_IMPORTED_MODULE_0__["useCallback"])(function (field, values, operation) {
    var _indexPattern$id;
    if (!indexPattern) return;
    var newFilters = _data_public__WEBPACK_IMPORTED_MODULE_5__["opensearchFilters"].generateFilters(filterManager, field, values, operation, (_indexPattern$id = indexPattern.id) !== null && _indexPattern$id !== void 0 ? _indexPattern$id : '');
    return filterManager.addFilters(newFilters);
  }, [filterManager, indexPattern]);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_components_sidebar__WEBPACK_IMPORTED_MODULE_2__["DiscoverSidebar"], {
    columns: columns || [],
    fieldCounts: fetchState.fieldCounts || {},
    hits: fetchState.rows || [],
    onAddField: function onAddField(fieldName, index) {
      var _capabilities$discove;
      if (indexPattern && (_capabilities$discove = capabilities.discover) !== null && _capabilities$discove !== void 0 && _capabilities$discove.save) {
        Object(_helpers_popularize_field__WEBPACK_IMPORTED_MODULE_7__["popularizeField"])(indexPattern, fieldName, indexPatterns);
      }
      dispatch(Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_1__["addColumn"])({
        column: fieldName,
        index: index
      }));
    },
    onRemoveField: function onRemoveField(fieldName) {
      var _capabilities$discove2;
      if (indexPattern && (_capabilities$discove2 = capabilities.discover) !== null && _capabilities$discove2 !== void 0 && _capabilities$discove2.save) {
        Object(_helpers_popularize_field__WEBPACK_IMPORTED_MODULE_7__["popularizeField"])(indexPattern, fieldName, indexPatterns);
      }
      dispatch(Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_1__["removeColumn"])(fieldName));
    },
    onReorderFields: function onReorderFields(source, destination) {
      dispatch(Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_1__["reorderColumn"])({
        source: source,
        destination: destination
      }));
    },
    selectedIndexPattern: indexPattern,
    onAddFilter: onAddFilter
  });
}

/***/ })

}]);
//# sourceMappingURL=discover.chunk.6.js.map