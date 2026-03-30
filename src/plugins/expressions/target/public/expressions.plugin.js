/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "../../../packages/osd-optimizer/target/worker/entry_point_creator.js");
/******/ })
/************************************************************************/
/******/ ({

/***/ "../../../node_modules/@babel/runtime/helpers/classCallCheck.js":
/*!************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/@babel/runtime/helpers/classCallCheck.js ***!
  \************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
module.exports = _classCallCheck, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),

/***/ "../../../node_modules/@babel/runtime/helpers/createClass.js":
/*!*********************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/@babel/runtime/helpers/createClass.js ***!
  \*********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var toPropertyKey = __webpack_require__(/*! ./toPropertyKey.js */ "../../../node_modules/@babel/runtime/helpers/toPropertyKey.js");
function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, toPropertyKey(descriptor.key), descriptor);
  }
}
function _createClass(Constructor, protoProps, staticProps) {
  if (protoProps) _defineProperties(Constructor.prototype, protoProps);
  if (staticProps) _defineProperties(Constructor, staticProps);
  Object.defineProperty(Constructor, "prototype", {
    writable: false
  });
  return Constructor;
}
module.exports = _createClass, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),

/***/ "../../../node_modules/@babel/runtime/helpers/defineProperty.js":
/*!************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/@babel/runtime/helpers/defineProperty.js ***!
  \************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var toPropertyKey = __webpack_require__(/*! ./toPropertyKey.js */ "../../../node_modules/@babel/runtime/helpers/toPropertyKey.js");
function _defineProperty(obj, key, value) {
  key = toPropertyKey(key);
  if (key in obj) {
    Object.defineProperty(obj, key, {
      value: value,
      enumerable: true,
      configurable: true,
      writable: true
    });
  } else {
    obj[key] = value;
  }
  return obj;
}
module.exports = _defineProperty, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),

/***/ "../../../node_modules/@babel/runtime/helpers/interopRequireDefault.js":
/*!*******************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/@babel/runtime/helpers/interopRequireDefault.js ***!
  \*******************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _interopRequireDefault(obj) {
  return obj && obj.__esModule ? obj : {
    "default": obj
  };
}
module.exports = _interopRequireDefault, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),

/***/ "../../../node_modules/@babel/runtime/helpers/toPrimitive.js":
/*!*********************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/@babel/runtime/helpers/toPrimitive.js ***!
  \*********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__(/*! ./typeof.js */ "../../../node_modules/@babel/runtime/helpers/typeof.js")["default"];
function _toPrimitive(input, hint) {
  if (_typeof(input) !== "object" || input === null) return input;
  var prim = input[Symbol.toPrimitive];
  if (prim !== undefined) {
    var res = prim.call(input, hint || "default");
    if (_typeof(res) !== "object") return res;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (hint === "string" ? String : Number)(input);
}
module.exports = _toPrimitive, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),

/***/ "../../../node_modules/@babel/runtime/helpers/toPropertyKey.js":
/*!***********************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/@babel/runtime/helpers/toPropertyKey.js ***!
  \***********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var _typeof = __webpack_require__(/*! ./typeof.js */ "../../../node_modules/@babel/runtime/helpers/typeof.js")["default"];
var toPrimitive = __webpack_require__(/*! ./toPrimitive.js */ "../../../node_modules/@babel/runtime/helpers/toPrimitive.js");
function _toPropertyKey(arg) {
  var key = toPrimitive(arg, "string");
  return _typeof(key) === "symbol" ? key : String(key);
}
module.exports = _toPropertyKey, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),

/***/ "../../../node_modules/@babel/runtime/helpers/typeof.js":
/*!****************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/@babel/runtime/helpers/typeof.js ***!
  \****************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function _typeof(o) {
  "@babel/helpers - typeof";

  return (module.exports = _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, module.exports.__esModule = true, module.exports["default"] = module.exports), _typeof(o);
}
module.exports = _typeof, module.exports.__esModule = true, module.exports["default"] = module.exports;

/***/ }),

/***/ "../../../node_modules/classnames/index.js":
/*!***************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/classnames/index.js ***!
  \***************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var __WEBPACK_AMD_DEFINE_ARRAY__, __WEBPACK_AMD_DEFINE_RESULT__;/*!
  Copyright (c) 2018 Jed Watson.
  Licensed under the MIT License (MIT), see
  http://jedwatson.github.io/classnames
*/
/* global define */

(function () {
	'use strict';

	var hasOwn = {}.hasOwnProperty;

	function classNames() {
		var classes = [];

		for (var i = 0; i < arguments.length; i++) {
			var arg = arguments[i];
			if (!arg) continue;

			var argType = typeof arg;

			if (argType === 'string' || argType === 'number') {
				classes.push(arg);
			} else if (Array.isArray(arg)) {
				if (arg.length) {
					var inner = classNames.apply(null, arg);
					if (inner) {
						classes.push(inner);
					}
				}
			} else if (argType === 'object') {
				if (arg.toString === Object.prototype.toString) {
					for (var key in arg) {
						if (hasOwn.call(arg, key) && arg[key]) {
							classes.push(key);
						}
					}
				} else {
					classes.push(arg.toString());
				}
			}
		}

		return classes.join(' ');
	}

	if ( true && module.exports) {
		classNames.default = classNames;
		module.exports = classNames;
	} else if (true) {
		// register as 'classnames', consistent with npm package name
		!(__WEBPACK_AMD_DEFINE_ARRAY__ = [], __WEBPACK_AMD_DEFINE_RESULT__ = (function () {
			return classNames;
		}).apply(exports, __WEBPACK_AMD_DEFINE_ARRAY__),
				__WEBPACK_AMD_DEFINE_RESULT__ !== undefined && (module.exports = __WEBPACK_AMD_DEFINE_RESULT__));
	} else {}
}());


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/index.scss?v7dark":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-0-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./public/index.scss?v7dark ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.expExpressionRenderer{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:100%}.expExpressionRenderer__expression{display:flex;flex-direction:column;width:100%;height:100%;overflow:auto;position:relative;flex:1 1 100%}.expExpressionRenderer-isEmpty .expExpressionRenderer__expression,.expExpressionRenderer-hasError .expExpressionRenderer__expression{display:none}\n", "",{"version":3,"sources":["webpack://./public/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,uBAAuB,iBAAiB,CAAC,YAAY,CAAC,kBAAkB,CAAC,sBAAsB,CAAC,UAAU,CAAC,WAAW,CAAC,mCAAmC,YAAY,CAAC,qBAAqB,CAAC,UAAU,CAAC,WAAW,CAAC,aAAa,CAAC,iBAAiB,CAAC,aAAa,CAAC,qIAAqI,YAAY","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.expExpressionRenderer{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:100%}.expExpressionRenderer__expression{display:flex;flex-direction:column;width:100%;height:100%;overflow:auto;position:relative;flex:1 1 100%}.expExpressionRenderer-isEmpty .expExpressionRenderer__expression,.expExpressionRenderer-hasError .expExpressionRenderer__expression{display:none}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/index.scss?v7light":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-1-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./public/index.scss?v7light ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.expExpressionRenderer{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:100%}.expExpressionRenderer__expression{display:flex;flex-direction:column;width:100%;height:100%;overflow:auto;position:relative;flex:1 1 100%}.expExpressionRenderer-isEmpty .expExpressionRenderer__expression,.expExpressionRenderer-hasError .expExpressionRenderer__expression{display:none}\n", "",{"version":3,"sources":["webpack://./public/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,uBAAuB,iBAAiB,CAAC,YAAY,CAAC,kBAAkB,CAAC,sBAAsB,CAAC,UAAU,CAAC,WAAW,CAAC,mCAAmC,YAAY,CAAC,qBAAqB,CAAC,UAAU,CAAC,WAAW,CAAC,aAAa,CAAC,iBAAiB,CAAC,aAAa,CAAC,qIAAqI,YAAY","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.expExpressionRenderer{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:100%}.expExpressionRenderer__expression{display:flex;flex-direction:column;width:100%;height:100%;overflow:auto;position:relative;flex:1 1 100%}.expExpressionRenderer-isEmpty .expExpressionRenderer__expression,.expExpressionRenderer-hasError .expExpressionRenderer__expression{display:none}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/index.scss?v8dark":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-2-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./public/index.scss?v8dark ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.expExpressionRenderer{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:100%}.expExpressionRenderer__expression{display:flex;flex-direction:column;width:100%;height:100%;overflow:auto;position:relative;flex:1 1 100%}.expExpressionRenderer-isEmpty .expExpressionRenderer__expression,.expExpressionRenderer-hasError .expExpressionRenderer__expression{display:none}\n", "",{"version":3,"sources":["webpack://./public/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,uBAAuB,iBAAiB,CAAC,YAAY,CAAC,kBAAkB,CAAC,sBAAsB,CAAC,UAAU,CAAC,WAAW,CAAC,mCAAmC,YAAY,CAAC,qBAAqB,CAAC,UAAU,CAAC,WAAW,CAAC,aAAa,CAAC,iBAAiB,CAAC,aAAa,CAAC,qIAAqI,YAAY","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.expExpressionRenderer{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:100%}.expExpressionRenderer__expression{display:flex;flex-direction:column;width:100%;height:100%;overflow:auto;position:relative;flex:1 1 100%}.expExpressionRenderer-isEmpty .expExpressionRenderer__expression,.expExpressionRenderer-hasError .expExpressionRenderer__expression{display:none}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/index.scss?v8light":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-3-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./public/index.scss?v8light ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.expExpressionRenderer{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:100%}.expExpressionRenderer__expression{display:flex;flex-direction:column;width:100%;height:100%;overflow:auto;position:relative;flex:1 1 100%}.expExpressionRenderer-isEmpty .expExpressionRenderer__expression,.expExpressionRenderer-hasError .expExpressionRenderer__expression{display:none}\n", "",{"version":3,"sources":["webpack://./public/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,uBAAuB,iBAAiB,CAAC,YAAY,CAAC,kBAAkB,CAAC,sBAAsB,CAAC,UAAU,CAAC,WAAW,CAAC,mCAAmC,YAAY,CAAC,qBAAqB,CAAC,UAAU,CAAC,WAAW,CAAC,aAAa,CAAC,iBAAiB,CAAC,aAAa,CAAC,qIAAqI,YAAY","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.expExpressionRenderer{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:100%}.expExpressionRenderer__expression{display:flex;flex-direction:column;width:100%;height:100%;overflow:auto;position:relative;flex:1 1 100%}.expExpressionRenderer-isEmpty .expExpressionRenderer__expression,.expExpressionRenderer-hasError .expExpressionRenderer__expression{display:none}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/runtime/api.js":
/*!**************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/runtime/api.js ***!
  \**************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


/*
  MIT License http://www.opensource.org/licenses/mit-license.php
  Author Tobias Koppers @sokra
*/
// css base code, injected by the css-loader
// eslint-disable-next-line func-names
module.exports = function (cssWithMappingToString) {
  var list = []; // return the list of modules as css string

  list.toString = function toString() {
    return this.map(function (item) {
      var content = cssWithMappingToString(item);

      if (item[2]) {
        return "@media ".concat(item[2], " {").concat(content, "}");
      }

      return content;
    }).join("");
  }; // import a list of modules into the list
  // eslint-disable-next-line func-names


  list.i = function (modules, mediaQuery, dedupe) {
    if (typeof modules === "string") {
      // eslint-disable-next-line no-param-reassign
      modules = [[null, modules, ""]];
    }

    var alreadyImportedModules = {};

    if (dedupe) {
      for (var i = 0; i < this.length; i++) {
        // eslint-disable-next-line prefer-destructuring
        var id = this[i][0];

        if (id != null) {
          alreadyImportedModules[id] = true;
        }
      }
    }

    for (var _i = 0; _i < modules.length; _i++) {
      var item = [].concat(modules[_i]);

      if (dedupe && alreadyImportedModules[item[0]]) {
        // eslint-disable-next-line no-continue
        continue;
      }

      if (mediaQuery) {
        if (!item[2]) {
          item[2] = mediaQuery;
        } else {
          item[2] = "".concat(mediaQuery, " and ").concat(item[2]);
        }
      }

      list.push(item);
    }
  };

  return list;
};

/***/ }),

/***/ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js":
/*!*********************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/runtime/cssWithMappingToString.js ***!
  \*********************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }

function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }

function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }

function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) { arr2[i] = arr[i]; } return arr2; }

function _iterableToArrayLimit(arr, i) { var _i = arr && (typeof Symbol !== "undefined" && arr[Symbol.iterator] || arr["@@iterator"]); if (_i == null) return; var _arr = []; var _n = true; var _d = false; var _s, _e; try { for (_i = _i.call(arr); !(_n = (_s = _i.next()).done); _n = true) { _arr.push(_s.value); if (i && _arr.length === i) break; } } catch (err) { _d = true; _e = err; } finally { try { if (!_n && _i["return"] != null) _i["return"](); } finally { if (_d) throw _e; } } return _arr; }

function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }

module.exports = function cssWithMappingToString(item) {
  var _item = _slicedToArray(item, 4),
      content = _item[1],
      cssMapping = _item[3];

  if (!cssMapping) {
    return content;
  }

  if (typeof btoa === "function") {
    // eslint-disable-next-line no-undef
    var base64 = btoa(unescape(encodeURIComponent(JSON.stringify(cssMapping))));
    var data = "sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(base64);
    var sourceMapping = "/*# ".concat(data, " */");
    var sourceURLs = cssMapping.sources.map(function (source) {
      return "/*# sourceURL=".concat(cssMapping.sourceRoot || "").concat(source, " */");
    });
    return [content].concat(sourceURLs).concat([sourceMapping]).join("\n");
  }

  return [content].join("\n");
};

/***/ }),

/***/ "../../../node_modules/fast-shallow-equal/index.js":
/*!***********************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/fast-shallow-equal/index.js ***!
  \***********************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

var keyList = Object.keys;

exports.equal = function equal (a, b) {
  if (a === b) return true;
  if (!(a instanceof Object) || !(b instanceof Object)) return false;

  var keys = keyList(a);
  var length = keys.length;

  for (var i = 0; i < length; i++)
    if (!(keys[i] in b)) return false;

  for (var i = 0; i < length; i++)
    if (a[keys[i]] !== b[keys[i]]) return false;

  return length === keyList(b).length;
};


/***/ }),

/***/ "../../../node_modules/react-use/lib/useCustomCompareEffect.js":
/*!***********************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/react-use/lib/useCustomCompareEffect.js ***!
  \***********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = __webpack_require__(/*! react */ "react");
var isPrimitive = function (val) { return val !== Object(val); };
var useCustomCompareEffect = function (effect, deps, depsEqual) {
    if (true) {
        if (!(deps instanceof Array) || !deps.length) {
            console.warn('`useCustomCompareEffect` should not be used with no dependencies. Use React.useEffect instead.');
        }
        if (deps.every(isPrimitive)) {
            console.warn('`useCustomCompareEffect` should not be used with dependencies that are all primitive values. Use React.useEffect instead.');
        }
        if (typeof depsEqual !== 'function') {
            console.warn('`useCustomCompareEffect` should be used with depsEqual callback for comparing deps list');
        }
    }
    var ref = react_1.useRef(undefined);
    if (!ref.current || !depsEqual(deps, ref.current)) {
        ref.current = deps;
    }
    react_1.useEffect(effect, ref.current);
};
exports.default = useCustomCompareEffect;


/***/ }),

/***/ "../../../node_modules/react-use/lib/useShallowCompareEffect.js":
/*!************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/react-use/lib/useShallowCompareEffect.js ***!
  \************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

Object.defineProperty(exports, "__esModule", { value: true });
var tslib_1 = __webpack_require__(/*! tslib */ "tslib");
var fast_shallow_equal_1 = __webpack_require__(/*! fast-shallow-equal */ "../../../node_modules/fast-shallow-equal/index.js");
var useCustomCompareEffect_1 = tslib_1.__importDefault(__webpack_require__(/*! ./useCustomCompareEffect */ "../../../node_modules/react-use/lib/useCustomCompareEffect.js"));
var isPrimitive = function (val) { return val !== Object(val); };
var shallowEqualDepsList = function (prevDeps, nextDeps) {
    return prevDeps.every(function (dep, index) { return fast_shallow_equal_1.equal(dep, nextDeps[index]); });
};
var useShallowCompareEffect = function (effect, deps) {
    if (true) {
        if (!(deps instanceof Array) || !deps.length) {
            console.warn('`useShallowCompareEffect` should not be used with no dependencies. Use React.useEffect instead.');
        }
        if (deps.every(isPrimitive)) {
            console.warn('`useShallowCompareEffect` should not be used with dependencies that are all primitive values. Use React.useEffect instead.');
        }
    }
    useCustomCompareEffect_1.default(effect, deps, shallowEqualDepsList);
};
exports.default = useShallowCompareEffect;


/***/ }),

/***/ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js":
/*!*************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \*************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var isOldIE = function isOldIE() {
  var memo;
  return function memorize() {
    if (typeof memo === 'undefined') {
      // Test for IE <= 9 as proposed by Browserhacks
      // @see http://browserhacks.com/#hack-e71d8692f65334173fee715c222cb805
      // Tests for existence of standard globals is to allow style-loader
      // to operate correctly into non-standard environments
      // @see https://github.com/webpack-contrib/style-loader/issues/177
      memo = Boolean(window && document && document.all && !window.atob);
    }

    return memo;
  };
}();

var getTarget = function getTarget() {
  var memo = {};
  return function memorize(target) {
    if (typeof memo[target] === 'undefined') {
      var styleTarget = document.querySelector(target); // Special case to return head of iframe instead of iframe itself

      if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {
        try {
          // This will throw an exception if access to iframe is blocked
          // due to cross-origin restrictions
          styleTarget = styleTarget.contentDocument.head;
        } catch (e) {
          // istanbul ignore next
          styleTarget = null;
        }
      }

      memo[target] = styleTarget;
    }

    return memo[target];
  };
}();

var stylesInDom = [];

function getIndexByIdentifier(identifier) {
  var result = -1;

  for (var i = 0; i < stylesInDom.length; i++) {
    if (stylesInDom[i].identifier === identifier) {
      result = i;
      break;
    }
  }

  return result;
}

function modulesToDom(list, options) {
  var idCountMap = {};
  var identifiers = [];

  for (var i = 0; i < list.length; i++) {
    var item = list[i];
    var id = options.base ? item[0] + options.base : item[0];
    var count = idCountMap[id] || 0;
    var identifier = "".concat(id, " ").concat(count);
    idCountMap[id] = count + 1;
    var index = getIndexByIdentifier(identifier);
    var obj = {
      css: item[1],
      media: item[2],
      sourceMap: item[3]
    };

    if (index !== -1) {
      stylesInDom[index].references++;
      stylesInDom[index].updater(obj);
    } else {
      stylesInDom.push({
        identifier: identifier,
        updater: addStyle(obj, options),
        references: 1
      });
    }

    identifiers.push(identifier);
  }

  return identifiers;
}

function insertStyleElement(options) {
  var style = document.createElement('style');
  var attributes = options.attributes || {};

  if (typeof attributes.nonce === 'undefined') {
    var nonce =  true ? __webpack_require__.nc : undefined;

    if (nonce) {
      attributes.nonce = nonce;
    }
  }

  Object.keys(attributes).forEach(function (key) {
    style.setAttribute(key, attributes[key]);
  });

  if (typeof options.insert === 'function') {
    options.insert(style);
  } else {
    var target = getTarget(options.insert || 'head');

    if (!target) {
      throw new Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");
    }

    target.appendChild(style);
  }

  return style;
}

function removeStyleElement(style) {
  // istanbul ignore if
  if (style.parentNode === null) {
    return false;
  }

  style.parentNode.removeChild(style);
}
/* istanbul ignore next  */


var replaceText = function replaceText() {
  var textStore = [];
  return function replace(index, replacement) {
    textStore[index] = replacement;
    return textStore.filter(Boolean).join('\n');
  };
}();

function applyToSingletonTag(style, index, remove, obj) {
  var css = remove ? '' : obj.media ? "@media ".concat(obj.media, " {").concat(obj.css, "}") : obj.css; // For old IE

  /* istanbul ignore if  */

  if (style.styleSheet) {
    style.styleSheet.cssText = replaceText(index, css);
  } else {
    var cssNode = document.createTextNode(css);
    var childNodes = style.childNodes;

    if (childNodes[index]) {
      style.removeChild(childNodes[index]);
    }

    if (childNodes.length) {
      style.insertBefore(cssNode, childNodes[index]);
    } else {
      style.appendChild(cssNode);
    }
  }
}

function applyToTag(style, options, obj) {
  var css = obj.css;
  var media = obj.media;
  var sourceMap = obj.sourceMap;

  if (media) {
    style.setAttribute('media', media);
  } else {
    style.removeAttribute('media');
  }

  if (sourceMap && typeof btoa !== 'undefined') {
    css += "\n/*# sourceMappingURL=data:application/json;base64,".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), " */");
  } // For old IE

  /* istanbul ignore if  */


  if (style.styleSheet) {
    style.styleSheet.cssText = css;
  } else {
    while (style.firstChild) {
      style.removeChild(style.firstChild);
    }

    style.appendChild(document.createTextNode(css));
  }
}

var singleton = null;
var singletonCounter = 0;

function addStyle(obj, options) {
  var style;
  var update;
  var remove;

  if (options.singleton) {
    var styleIndex = singletonCounter++;
    style = singleton || (singleton = insertStyleElement(options));
    update = applyToSingletonTag.bind(null, style, styleIndex, false);
    remove = applyToSingletonTag.bind(null, style, styleIndex, true);
  } else {
    style = insertStyleElement(options);
    update = applyToTag.bind(null, style, options);

    remove = function remove() {
      removeStyleElement(style);
    };
  }

  update(obj);
  return function updateStyle(newObj) {
    if (newObj) {
      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap) {
        return;
      }

      update(obj = newObj);
    } else {
      remove();
    }
  };
}

module.exports = function (list, options) {
  options = options || {}; // Force single-tag solution on IE6-9, which has a hard limit on the # of <style>
  // tags it will allow on a page

  if (!options.singleton && typeof options.singleton !== 'boolean') {
    options.singleton = isOldIE();
  }

  list = list || [];
  var lastIdentifiers = modulesToDom(list, options);
  return function update(newList) {
    newList = newList || [];

    if (Object.prototype.toString.call(newList) !== '[object Array]') {
      return;
    }

    for (var i = 0; i < lastIdentifiers.length; i++) {
      var identifier = lastIdentifiers[i];
      var index = getIndexByIdentifier(identifier);
      stylesInDom[index].references--;
    }

    var newLastIdentifiers = modulesToDom(newList, options);

    for (var _i = 0; _i < lastIdentifiers.length; _i++) {
      var _identifier = lastIdentifiers[_i];

      var _index = getIndexByIdentifier(_identifier);

      if (stylesInDom[_index].references === 0) {
        stylesInDom[_index].updater();

        stylesInDom.splice(_index, 1);
      }
    }

    lastIdentifiers = newLastIdentifiers;
  };
};

/***/ }),

/***/ "../../../node_modules/val-loader/dist/cjs.js?key=expressions!../../../packages/osd-ui-shared-deps/public_path_module_creator.js":
/*!*******************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/val-loader/dist/cjs.js?key=expressions!/home/openserach-123/Documents/wazuh-dashboard/packages/osd-ui-shared-deps/public_path_module_creator.js ***!
  \*******************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

__webpack_require__.p = window.__osdPublicPath__['expressions']

/***/ }),

/***/ "../../../packages/osd-interpreter/target/common/index.js":
/*!******************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-interpreter/target/common/index.js ***!
  \******************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
Object.defineProperty(exports, "Fn", {
  enumerable: true,
  get: function get() {
    return _fn.Fn;
  }
});
Object.defineProperty(exports, "Registry", {
  enumerable: true,
  get: function get() {
    return _registry.Registry;
  }
});
Object.defineProperty(exports, "addRegistries", {
  enumerable: true,
  get: function get() {
    return _registries.addRegistries;
  }
});
Object.defineProperty(exports, "castProvider", {
  enumerable: true,
  get: function get() {
    return _cast.castProvider;
  }
});
Object.defineProperty(exports, "fromExpression", {
  enumerable: true,
  get: function get() {
    return _ast.fromExpression;
  }
});
Object.defineProperty(exports, "getByAlias", {
  enumerable: true,
  get: function get() {
    return _get_by_alias.getByAlias;
  }
});
Object.defineProperty(exports, "getType", {
  enumerable: true,
  get: function get() {
    return _get_type.getType;
  }
});
Object.defineProperty(exports, "parse", {
  enumerable: true,
  get: function get() {
    return _grammar.parse;
  }
});
Object.defineProperty(exports, "register", {
  enumerable: true,
  get: function get() {
    return _registries.register;
  }
});
Object.defineProperty(exports, "registryFactory", {
  enumerable: true,
  get: function get() {
    return _registries.registryFactory;
  }
});
Object.defineProperty(exports, "safeElementFromExpression", {
  enumerable: true,
  get: function get() {
    return _ast.safeElementFromExpression;
  }
});
Object.defineProperty(exports, "toExpression", {
  enumerable: true,
  get: function get() {
    return _ast.toExpression;
  }
});
var _ast = __webpack_require__(/*! ./lib/ast */ "../../../packages/osd-interpreter/target/common/lib/ast.js");
var _fn = __webpack_require__(/*! ./lib/fn */ "../../../packages/osd-interpreter/target/common/lib/fn.js");
var _get_type = __webpack_require__(/*! ./lib/get_type */ "../../../packages/osd-interpreter/target/common/lib/get_type.js");
var _cast = __webpack_require__(/*! ./lib/cast */ "../../../packages/osd-interpreter/target/common/lib/cast.js");
var _grammar = __webpack_require__(/*! ./lib/grammar */ "../../../packages/osd-interpreter/target/common/lib/grammar.js");
var _get_by_alias = __webpack_require__(/*! ./lib/get_by_alias */ "../../../packages/osd-interpreter/target/common/lib/get_by_alias.js");
var _registry = __webpack_require__(/*! ./lib/registry */ "../../../packages/osd-interpreter/target/common/lib/registry.js");
var _registries = __webpack_require__(/*! ./registries */ "../../../packages/osd-interpreter/target/common/registries.js");

/***/ }),

/***/ "../../../packages/osd-interpreter/target/common/lib/arg.js":
/*!********************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-interpreter/target/common/lib/arg.js ***!
  \********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Arg = Arg;
var _lodash = __webpack_require__(/*! lodash */ "lodash");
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

function Arg(config) {
  var _this = this;
  if (config.name === '_') throw Error('Arg names must not be _. Use it in aliases instead.');
  this.name = config.name;
  this.required = config.required || false;
  this.help = config.help || '';
  this.types = config.types || [];
  this["default"] = config["default"];
  this.aliases = config.aliases || [];
  this.multi = config.multi == null ? false : config.multi;
  this.resolve = config.resolve == null ? true : config.resolve;
  this.options = config.options || [];
  this.accepts = function (type) {
    if (!_this.types.length) return true;
    return (0, _lodash.includes)(config.types, type);
  };
}

/***/ }),

/***/ "../../../packages/osd-interpreter/target/common/lib/ast.js":
/*!********************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-interpreter/target/common/lib/ast.js ***!
  \********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ "../../../node_modules/@babel/runtime/helpers/interopRequireDefault.js");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.fromExpression = fromExpression;
exports.safeElementFromExpression = safeElementFromExpression;
exports.toExpression = toExpression;
var _typeof2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/typeof */ "../../../node_modules/@babel/runtime/helpers/typeof.js"));
var _get_type = __webpack_require__(/*! ./get_type */ "../../../packages/osd-interpreter/target/common/lib/get_type.js");
var _grammar = __webpack_require__(/*! ./grammar */ "../../../packages/osd-interpreter/target/common/lib/grammar.js");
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

function getArgumentString(arg, argKey) {
  var level = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
  var type = (0, _get_type.getType)(arg);
  function maybeArgKey(argKey, argString) {
    return argKey == null || argKey === '_' ? argString : "".concat(argKey, "=").concat(argString);
  }
  if (type === 'string') {
    // correctly (re)escape double quotes
    var escapedArg = arg.replace(/[\\"]/g, '\\$&'); // $& means the whole matched string
    return maybeArgKey(argKey, "\"".concat(escapedArg, "\""));
  }
  if (type === 'boolean' || type === 'null' || type === 'number') {
    // use values directly
    return maybeArgKey(argKey, "".concat(arg));
  }
  if (type === 'expression') {
    // build subexpressions
    return maybeArgKey(argKey, "{".concat(getExpression(arg.chain, level + 1), "}"));
  }

  // unknown type, throw with type value
  throw new Error("Invalid argument type in AST: ".concat(type));
}
function getExpressionArgs(block) {
  var level = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  var args = block.arguments;
  var hasValidArgs = (0, _typeof2["default"])(args) === 'object' && args != null && !Array.isArray(args);
  if (!hasValidArgs) throw new Error('Arguments can only be an object');
  var argKeys = Object.keys(args);
  var MAX_LINE_LENGTH = 80; // length before wrapping arguments
  return argKeys.map(function (argKey) {
    return args[argKey].reduce(function (acc, arg) {
      var argString = getArgumentString(arg, argKey, level);
      var lineLength = acc.split('\n').pop().length;

      // if arg values are too long, move it to the next line
      if (level === 0 && lineLength + argString.length > MAX_LINE_LENGTH) {
        return "".concat(acc, "\n  ").concat(argString);
      }

      // append arg values to existing arg values
      if (lineLength > 0) return "".concat(acc, " ").concat(argString);

      // start the accumulator with the first arg value
      return argString;
    }, '');
  });
}
function fnWithArgs(fnName, args) {
  if (!args || args.length === 0) return fnName;
  return "".concat(fnName, " ").concat(args.join(' '));
}
function getExpression(chain) {
  var level = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  if (!chain) throw new Error('Expressions must contain a chain');

  // break new functions onto new lines if we're not in a nested/sub-expression
  var separator = level > 0 ? ' | ' : '\n| ';
  return chain.map(function (chainObj) {
    var type = (0, _get_type.getType)(chainObj);
    if (type === 'function') {
      var fn = chainObj["function"];
      if (!fn || fn.length === 0) throw new Error('Functions must have a function name');
      var expArgs = getExpressionArgs(chainObj, level);
      return fnWithArgs(fn, expArgs);
    }
  }, []).join(separator);
}
function fromExpression(expression) {
  var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'expression';
  try {
    return (0, _grammar.parse)(String(expression), {
      startRule: type
    });
  } catch (e) {
    throw new Error("Unable to parse expression: ".concat(e.message));
  }
}

// TODO: OMG This is so bad, we need to talk about the right way to handle bad expressions since some are element based and others not
function safeElementFromExpression(expression) {
  try {
    return fromExpression(expression);
  } catch (e) {
    return fromExpression("markdown\n\"## Crud.\nCanvas could not parse this element's expression. I am so sorry this error isn't more useful. I promise it will be soon.\n\nThanks for understanding,\n#### Management\n\"");
  }
}

// TODO: Respect the user's existing formatting
function toExpression(astObj) {
  var type = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'expression';
  if (type === 'argument') return getArgumentString(astObj);
  var validType = ['expression', 'function'].includes((0, _get_type.getType)(astObj));
  if (!validType) throw new Error('Expression must be an expression or argument function');
  if ((0, _get_type.getType)(astObj) === 'expression') {
    if (!Array.isArray(astObj.chain)) throw new Error('Expressions must contain a chain');
    return getExpression(astObj.chain);
  }
  var expArgs = getExpressionArgs(astObj);
  return fnWithArgs(astObj["function"], expArgs);
}

/***/ }),

/***/ "../../../packages/osd-interpreter/target/common/lib/cast.js":
/*!*********************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-interpreter/target/common/lib/cast.js ***!
  \*********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.castProvider = castProvider;
var _get_type = __webpack_require__(/*! ../lib/get_type */ "../../../packages/osd-interpreter/target/common/lib/get_type.js");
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

function castProvider(types) {
  return function cast(node, toTypeNames) {
    // If you don't give us anything to cast to, you'll get your input back
    if (!toTypeNames || toTypeNames.length === 0) return node;

    // No need to cast if node is already one of the valid types
    var fromTypeName = (0, _get_type.getType)(node);
    if (toTypeNames.includes(fromTypeName)) return node;
    var fromTypeDef = types[fromTypeName];
    for (var i = 0; i < toTypeNames.length; i++) {
      // First check if the current type can cast to this type
      if (fromTypeDef && fromTypeDef.castsTo(toTypeNames[i])) {
        return fromTypeDef.to(node, toTypeNames[i], types);
      }

      // If that isn't possible, check if this type can cast from the current type
      var toTypeDef = types[toTypeNames[i]];
      if (toTypeDef && toTypeDef.castsFrom(fromTypeName)) return toTypeDef.from(node, types);
    }
    throw new Error("Can not cast '".concat(fromTypeName, "' to any of '").concat(toTypeNames.join(', '), "'"));
  };
}

/***/ }),

/***/ "../../../packages/osd-interpreter/target/common/lib/fn.js":
/*!*******************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-interpreter/target/common/lib/fn.js ***!
  \*******************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ "../../../node_modules/@babel/runtime/helpers/interopRequireDefault.js");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Fn = Fn;
var _defineProperty2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/defineProperty */ "../../../node_modules/@babel/runtime/helpers/defineProperty.js"));
var _lodash = __webpack_require__(/*! lodash */ "lodash");
var _arg = __webpack_require__(/*! ./arg */ "../../../packages/osd-interpreter/target/common/lib/arg.js");
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), !0).forEach(function (r) {
      (0, _defineProperty2["default"])(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
} /*
  * SPDX-License-Identifier: Apache-2.0
  *
  * The OpenSearch Contributors require contributions made to
  * this file be licensed under the Apache-2.0 license or a
  * compatible open source license.
  *
  * Any modifications Copyright OpenSearch Contributors. See
  * GitHub history for details.
  */ /*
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
function Fn(config) {
  var _this = this;
  // Required
  this.name = config.name; // Name of function

  // Return type of function.
  // This SHOULD be supplied. We use it for UI and autocomplete hinting,
  // We may also use it for optimizations in the future.
  this.type = config.type;
  this.aliases = config.aliases || [];

  // Function to run function (context, args)
  this.fn = function () {
    return Promise.resolve(config.fn.apply(config, arguments));
  };

  // Optional
  this.help = config.help || ''; // A short help text
  this.args = (0, _lodash.mapValues)(config.args || {}, function (arg, name) {
    return new _arg.Arg(_objectSpread({
      name: name
    }, arg));
  });
  this.context = config.context || {};
  this.accepts = function (type) {
    if (!_this.context.types) return true; // If you don't tell us about context, we'll assume you don't care what you get
    return (0, _lodash.includes)(_this.context.types, type); // Otherwise, check it
  };
}

/***/ }),

/***/ "../../../packages/osd-interpreter/target/common/lib/get_by_alias.js":
/*!*****************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-interpreter/target/common/lib/get_by_alias.js ***!
  \*****************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getByAlias = getByAlias;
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
 * This is used for looking up function/argument definitions. It looks through
 * the given object/array for a case-insensitive match, which could be either the
 * `name` itself, or something under the `aliases` property.
 */
function getByAlias(specs, name) {
  var lowerCaseName = name.toLowerCase();
  return Object.values(specs).find(function (_ref) {
    var name = _ref.name,
      aliases = _ref.aliases;
    if (name.toLowerCase() === lowerCaseName) return true;
    return (aliases || []).some(function (alias) {
      return alias.toLowerCase() === lowerCaseName;
    });
  });
}

/***/ }),

/***/ "../../../packages/osd-interpreter/target/common/lib/get_type.js":
/*!*************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-interpreter/target/common/lib/get_type.js ***!
  \*************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ "../../../node_modules/@babel/runtime/helpers/interopRequireDefault.js");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getType = getType;
var _typeof2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/typeof */ "../../../node_modules/@babel/runtime/helpers/typeof.js"));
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

function getType(node) {
  if (node == null) return 'null';
  if ((0, _typeof2["default"])(node) === 'object') {
    if (!node.type) throw new Error('Objects must have a type property');
    return node.type;
  }
  return (0, _typeof2["default"])(node);
}

/***/ }),

/***/ "../../../packages/osd-interpreter/target/common/lib/grammar.js":
/*!************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-interpreter/target/common/lib/grammar.js ***!
  \************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ "../../../node_modules/@babel/runtime/helpers/interopRequireDefault.js");
var _defineProperty2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/defineProperty */ "../../../node_modules/@babel/runtime/helpers/defineProperty.js"));
function ownKeys(e, r) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    r && (o = o.filter(function (r) {
      return Object.getOwnPropertyDescriptor(e, r).enumerable;
    })), t.push.apply(t, o);
  }
  return t;
}
function _objectSpread(e) {
  for (var r = 1; r < arguments.length; r++) {
    var t = null != arguments[r] ? arguments[r] : {};
    r % 2 ? ownKeys(Object(t), !0).forEach(function (r) {
      (0, _defineProperty2["default"])(e, r, t[r]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) {
      Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
    });
  }
  return e;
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

/*
 * Generated by PEG.js 0.10.0.
 *
 * http://pegjs.org/
 */

function peg$subclass(child, parent) {
  function ctor() {
    this.constructor = child;
  }
  ctor.prototype = parent.prototype;
  child.prototype = new ctor();
}
function peg$SyntaxError(message, expected, found, location) {
  this.message = message;
  this.expected = expected;
  this.found = found;
  this.location = location;
  this.name = 'SyntaxError';
  if (typeof Error.captureStackTrace === 'function') {
    Error.captureStackTrace(this, peg$SyntaxError);
  }
}
peg$subclass(peg$SyntaxError, Error);
peg$SyntaxError.buildMessage = function (expected, found) {
  var DESCRIBE_EXPECTATION_FNS = {
    literal: function literal(expectation) {
      return '"' + literalEscape(expectation.text) + '"';
    },
    "class": function _class(expectation) {
      var escapedParts = '';
      var i;
      for (i = 0; i < expectation.parts.length; i++) {
        escapedParts += expectation.parts[i] instanceof Array ? classEscape(expectation.parts[i][0]) + '-' + classEscape(expectation.parts[i][1]) : classEscape(expectation.parts[i]);
      }
      return '[' + (expectation.inverted ? '^' : '') + escapedParts + ']';
    },
    any: function any(expectation) {
      return 'any character';
    },
    end: function end(expectation) {
      return 'end of input';
    },
    other: function other(expectation) {
      return expectation.description;
    }
  };
  function hex(ch) {
    return ch.charCodeAt(0).toString(16).toUpperCase();
  }
  function literalEscape(s) {
    return s.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/\0/g, '\\0').replace(/\t/g, '\\t').replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/[\x00-\x0F]/g, function (ch) {
      return '\\x0' + hex(ch);
    }).replace(/[\x10-\x1F\x7F-\x9F]/g, function (ch) {
      return '\\x' + hex(ch);
    });
  }
  function classEscape(s) {
    return s.replace(/\\/g, '\\\\').replace(/\]/g, '\\]').replace(/\^/g, '\\^').replace(/-/g, '\\-').replace(/\0/g, '\\0').replace(/\t/g, '\\t').replace(/\n/g, '\\n').replace(/\r/g, '\\r').replace(/[\x00-\x0F]/g, function (ch) {
      return '\\x0' + hex(ch);
    }).replace(/[\x10-\x1F\x7F-\x9F]/g, function (ch) {
      return '\\x' + hex(ch);
    });
  }
  function describeExpectation(expectation) {
    return DESCRIBE_EXPECTATION_FNS[expectation.type](expectation);
  }
  function describeExpected(expected) {
    var descriptions = new Array(expected.length);
    var i;
    var j;
    for (i = 0; i < expected.length; i++) {
      descriptions[i] = describeExpectation(expected[i]);
    }
    descriptions.sort();
    if (descriptions.length > 0) {
      for (i = 1, j = 1; i < descriptions.length; i++) {
        if (descriptions[i - 1] !== descriptions[i]) {
          descriptions[j] = descriptions[i];
          j++;
        }
      }
      descriptions.length = j;
    }
    switch (descriptions.length) {
      case 1:
        return descriptions[0];
      case 2:
        return descriptions[0] + ' or ' + descriptions[1];
      default:
        return descriptions.slice(0, -1).join(', ') + ', or ' + descriptions[descriptions.length - 1];
    }
  }
  function describeFound(found) {
    return found ? '"' + literalEscape(found) + '"' : 'end of input';
  }
  return 'Expected ' + describeExpected(expected) + ' but ' + describeFound(found) + ' found.';
};
function peg$parse(input, options) {
  options = options !== void 0 ? options : {};
  var peg$FAILED = {};
  var peg$startRuleFunctions = {
    expression: peg$parseexpression,
    argument: peg$parseargument
  };
  var peg$startRuleFunction = peg$parseexpression;
  var peg$c0 = '|';
  var peg$c1 = peg$literalExpectation('|', false);
  var peg$c2 = function peg$c2(first, fn) {
    return fn;
  };
  var peg$c3 = function peg$c3(first, rest) {
    return addMeta({
      type: 'expression',
      chain: [first].concat(rest)
    }, text(), location());
  };
  var peg$c4 = peg$otherExpectation('function');
  var peg$c5 = function peg$c5(name, arg_list) {
    return addMeta({
      type: 'function',
      "function": name,
      arguments: arg_list
    }, text(), location());
  };
  var peg$c6 = '=';
  var peg$c7 = peg$literalExpectation('=', false);
  var peg$c8 = function peg$c8(name, value) {
    return {
      name: name,
      value: value
    };
  };
  var peg$c9 = function peg$c9(value) {
    return {
      name: '_',
      value: value
    };
  };
  var peg$c10 = '$';
  var peg$c11 = peg$literalExpectation('$', false);
  var peg$c12 = '{';
  var peg$c13 = peg$literalExpectation('{', false);
  var peg$c14 = '}';
  var peg$c15 = peg$literalExpectation('}', false);
  var peg$c16 = function peg$c16(expression) {
    return expression;
  };
  var peg$c17 = function peg$c17(value) {
    return addMeta(value, text(), location());
  };
  var peg$c18 = function peg$c18(arg) {
    return arg;
  };
  var peg$c19 = function peg$c19(args) {
    return args.reduce(function (accumulator, _ref) {
      var name = _ref.name,
        value = _ref.value;
      return _objectSpread(_objectSpread({}, accumulator), {}, (0, _defineProperty2["default"])({}, name, (accumulator[name] || []).concat(value)));
    }, {});
  };
  var peg$c20 = /^[a-zA-Z0-9_\-]/;
  var peg$c21 = peg$classExpectation([['a', 'z'], ['A', 'Z'], ['0', '9'], '_', '-'], false, false);
  var peg$c22 = function peg$c22(name) {
    return name.join('');
  };
  var peg$c23 = peg$otherExpectation('literal');
  var peg$c24 = '"';
  var peg$c25 = peg$literalExpectation('"', false);
  var peg$c26 = function peg$c26(chars) {
    return chars.join('');
  };
  var peg$c27 = "'";
  var peg$c28 = peg$literalExpectation("'", false);
  var peg$c29 = function peg$c29(string) {
    // this also matches nulls, booleans, and numbers
    var result = string.join('');
    // Sort of hacky, but PEG doesn't have backtracking so
    // a null/boolean/number rule is hard to read, and performs worse
    if (result === 'null') return null;
    if (result === 'true') return true;
    if (result === 'false') return false;
    if (isNaN(Number(result))) return result; // 5bears
    return Number(result);
  };
  var peg$c30 = /^[ \t\r\n]/;
  var peg$c31 = peg$classExpectation([' ', '\t', '\r', '\n'], false, false);
  var peg$c32 = '\\';
  var peg$c33 = peg$literalExpectation('\\', false);
  var peg$c34 = /^["'(){}<>[\]$`|= \t\n\r]/;
  var peg$c35 = peg$classExpectation(['"', "'", '(', ')', '{', '}', '<', '>', '[', ']', '$', '`', '|', '=', ' ', '\t', '\n', '\r'], false, false);
  var peg$c36 = function peg$c36(sequence) {
    return sequence;
  };
  var peg$c37 = /^[^"'(){}<>[\]$`|= \t\n\r]/;
  var peg$c38 = peg$classExpectation(['"', "'", '(', ')', '{', '}', '<', '>', '[', ']', '$', '`', '|', '=', ' ', '\t', '\n', '\r'], true, false);
  var peg$c39 = /^[^"]/;
  var peg$c40 = peg$classExpectation(['"'], true, false);
  var peg$c41 = /^[^']/;
  var peg$c42 = peg$classExpectation(["'"], true, false);
  var peg$currPos = 0;
  var peg$savedPos = 0;
  var peg$posDetailsCache = [{
    line: 1,
    column: 1
  }];
  var peg$maxFailPos = 0;
  var peg$maxFailExpected = [];
  var peg$silentFails = 0;
  var peg$result;
  if ('startRule' in options) {
    if (!(options.startRule in peg$startRuleFunctions)) {
      throw new Error('Can\'t start parsing from rule "' + options.startRule + '".');
    }
    peg$startRuleFunction = peg$startRuleFunctions[options.startRule];
  }
  function text() {
    return input.substring(peg$savedPos, peg$currPos);
  }
  function location() {
    return peg$computeLocation(peg$savedPos, peg$currPos);
  }
  function expected(description, location) {
    location = location !== void 0 ? location : peg$computeLocation(peg$savedPos, peg$currPos);
    throw peg$buildStructuredError([peg$otherExpectation(description)], input.substring(peg$savedPos, peg$currPos), location);
  }
  function error(message, location) {
    location = location !== void 0 ? location : peg$computeLocation(peg$savedPos, peg$currPos);
    throw peg$buildSimpleError(message, location);
  }
  function peg$literalExpectation(text, ignoreCase) {
    return {
      type: 'literal',
      text: text,
      ignoreCase: ignoreCase
    };
  }
  function peg$classExpectation(parts, inverted, ignoreCase) {
    return {
      type: 'class',
      parts: parts,
      inverted: inverted,
      ignoreCase: ignoreCase
    };
  }
  function peg$anyExpectation() {
    return {
      type: 'any'
    };
  }
  function peg$endExpectation() {
    return {
      type: 'end'
    };
  }
  function peg$otherExpectation(description) {
    return {
      type: 'other',
      description: description
    };
  }
  function peg$computePosDetails(pos) {
    var details = peg$posDetailsCache[pos];
    var p;
    if (details) {
      return details;
    } else {
      p = pos - 1;
      while (!peg$posDetailsCache[p]) {
        p--;
      }
      details = peg$posDetailsCache[p];
      details = {
        line: details.line,
        column: details.column
      };
      while (p < pos) {
        if (input.charCodeAt(p) === 10) {
          details.line++;
          details.column = 1;
        } else {
          details.column++;
        }
        p++;
      }
      peg$posDetailsCache[pos] = details;
      return details;
    }
  }
  function peg$computeLocation(startPos, endPos) {
    var startPosDetails = peg$computePosDetails(startPos);
    var endPosDetails = peg$computePosDetails(endPos);
    return {
      start: {
        offset: startPos,
        line: startPosDetails.line,
        column: startPosDetails.column
      },
      end: {
        offset: endPos,
        line: endPosDetails.line,
        column: endPosDetails.column
      }
    };
  }
  function peg$fail(expected) {
    if (peg$currPos < peg$maxFailPos) {
      return;
    }
    if (peg$currPos > peg$maxFailPos) {
      peg$maxFailPos = peg$currPos;
      peg$maxFailExpected = [];
    }
    peg$maxFailExpected.push(expected);
  }
  function peg$buildSimpleError(message, location) {
    return new peg$SyntaxError(message, null, null, location);
  }
  function peg$buildStructuredError(expected, found, location) {
    return new peg$SyntaxError(peg$SyntaxError.buildMessage(expected, found), expected, found, location);
  }
  function peg$parseexpression() {
    var s0;
    var s1;
    var s2;
    var s3;
    var s4;
    var s5;
    var s6;
    var s7;
    s0 = peg$currPos;
    s1 = peg$parsespace();
    if (s1 === peg$FAILED) {
      s1 = null;
    }
    if (s1 !== peg$FAILED) {
      s2 = peg$parsefunction();
      if (s2 !== peg$FAILED) {
        s3 = [];
        s4 = peg$currPos;
        if (input.charCodeAt(peg$currPos) === 124) {
          s5 = peg$c0;
          peg$currPos++;
        } else {
          s5 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$c1);
          }
        }
        if (s5 !== peg$FAILED) {
          s6 = peg$parsespace();
          if (s6 === peg$FAILED) {
            s6 = null;
          }
          if (s6 !== peg$FAILED) {
            s7 = peg$parsefunction();
            if (s7 !== peg$FAILED) {
              peg$savedPos = s4;
              s5 = peg$c2(s2, s7);
              s4 = s5;
            } else {
              peg$currPos = s4;
              s4 = peg$FAILED;
            }
          } else {
            peg$currPos = s4;
            s4 = peg$FAILED;
          }
        } else {
          peg$currPos = s4;
          s4 = peg$FAILED;
        }
        while (s4 !== peg$FAILED) {
          s3.push(s4);
          s4 = peg$currPos;
          if (input.charCodeAt(peg$currPos) === 124) {
            s5 = peg$c0;
            peg$currPos++;
          } else {
            s5 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$c1);
            }
          }
          if (s5 !== peg$FAILED) {
            s6 = peg$parsespace();
            if (s6 === peg$FAILED) {
              s6 = null;
            }
            if (s6 !== peg$FAILED) {
              s7 = peg$parsefunction();
              if (s7 !== peg$FAILED) {
                peg$savedPos = s4;
                s5 = peg$c2(s2, s7);
                s4 = s5;
              } else {
                peg$currPos = s4;
                s4 = peg$FAILED;
              }
            } else {
              peg$currPos = s4;
              s4 = peg$FAILED;
            }
          } else {
            peg$currPos = s4;
            s4 = peg$FAILED;
          }
        }
        if (s3 !== peg$FAILED) {
          peg$savedPos = s0;
          s1 = peg$c3(s2, s3);
          s0 = s1;
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    return s0;
  }
  function peg$parsefunction() {
    var s0;
    var s1;
    var s2;
    peg$silentFails++;
    s0 = peg$currPos;
    s1 = peg$parseidentifier();
    if (s1 !== peg$FAILED) {
      s2 = peg$parsearg_list();
      if (s2 !== peg$FAILED) {
        peg$savedPos = s0;
        s1 = peg$c5(s1, s2);
        s0 = s1;
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    peg$silentFails--;
    if (s0 === peg$FAILED) {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$c4);
      }
    }
    return s0;
  }
  function peg$parseargument_assignment() {
    var s0;
    var s1;
    var s2;
    var s3;
    var s4;
    var s5;
    s0 = peg$currPos;
    s1 = peg$parseidentifier();
    if (s1 !== peg$FAILED) {
      s2 = peg$parsespace();
      if (s2 === peg$FAILED) {
        s2 = null;
      }
      if (s2 !== peg$FAILED) {
        if (input.charCodeAt(peg$currPos) === 61) {
          s3 = peg$c6;
          peg$currPos++;
        } else {
          s3 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$c7);
          }
        }
        if (s3 !== peg$FAILED) {
          s4 = peg$parsespace();
          if (s4 === peg$FAILED) {
            s4 = null;
          }
          if (s4 !== peg$FAILED) {
            s5 = peg$parseargument();
            if (s5 !== peg$FAILED) {
              peg$savedPos = s0;
              s1 = peg$c8(s1, s5);
              s0 = s1;
            } else {
              peg$currPos = s0;
              s0 = peg$FAILED;
            }
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    if (s0 === peg$FAILED) {
      s0 = peg$currPos;
      s1 = peg$parseargument();
      if (s1 !== peg$FAILED) {
        peg$savedPos = s0;
        s1 = peg$c9(s1);
      }
      s0 = s1;
    }
    return s0;
  }
  function peg$parseargument() {
    var s0;
    var s1;
    var s2;
    var s3;
    var s4;
    s0 = peg$currPos;
    if (input.charCodeAt(peg$currPos) === 36) {
      s1 = peg$c10;
      peg$currPos++;
    } else {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$c11);
      }
    }
    if (s1 === peg$FAILED) {
      s1 = null;
    }
    if (s1 !== peg$FAILED) {
      if (input.charCodeAt(peg$currPos) === 123) {
        s2 = peg$c12;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$c13);
        }
      }
      if (s2 !== peg$FAILED) {
        s3 = peg$parseexpression();
        if (s3 !== peg$FAILED) {
          if (input.charCodeAt(peg$currPos) === 125) {
            s4 = peg$c14;
            peg$currPos++;
          } else {
            s4 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$c15);
            }
          }
          if (s4 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$c16(s3);
            s0 = s1;
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    if (s0 === peg$FAILED) {
      s0 = peg$currPos;
      s1 = peg$parseliteral();
      if (s1 !== peg$FAILED) {
        peg$savedPos = s0;
        s1 = peg$c17(s1);
      }
      s0 = s1;
    }
    return s0;
  }
  function peg$parsearg_list() {
    var s0;
    var s1;
    var s2;
    var s3;
    var s4;
    s0 = peg$currPos;
    s1 = [];
    s2 = peg$currPos;
    s3 = peg$parsespace();
    if (s3 !== peg$FAILED) {
      s4 = peg$parseargument_assignment();
      if (s4 !== peg$FAILED) {
        peg$savedPos = s2;
        s3 = peg$c18(s4);
        s2 = s3;
      } else {
        peg$currPos = s2;
        s2 = peg$FAILED;
      }
    } else {
      peg$currPos = s2;
      s2 = peg$FAILED;
    }
    while (s2 !== peg$FAILED) {
      s1.push(s2);
      s2 = peg$currPos;
      s3 = peg$parsespace();
      if (s3 !== peg$FAILED) {
        s4 = peg$parseargument_assignment();
        if (s4 !== peg$FAILED) {
          peg$savedPos = s2;
          s3 = peg$c18(s4);
          s2 = s3;
        } else {
          peg$currPos = s2;
          s2 = peg$FAILED;
        }
      } else {
        peg$currPos = s2;
        s2 = peg$FAILED;
      }
    }
    if (s1 !== peg$FAILED) {
      s2 = peg$parsespace();
      if (s2 === peg$FAILED) {
        s2 = null;
      }
      if (s2 !== peg$FAILED) {
        peg$savedPos = s0;
        s1 = peg$c19(s1);
        s0 = s1;
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    return s0;
  }
  function peg$parseidentifier() {
    var s0;
    var s1;
    var s2;
    s0 = peg$currPos;
    s1 = [];
    if (peg$c20.test(input.charAt(peg$currPos))) {
      s2 = input.charAt(peg$currPos);
      peg$currPos++;
    } else {
      s2 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$c21);
      }
    }
    if (s2 !== peg$FAILED) {
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        if (peg$c20.test(input.charAt(peg$currPos))) {
          s2 = input.charAt(peg$currPos);
          peg$currPos++;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$c21);
          }
        }
      }
    } else {
      s1 = peg$FAILED;
    }
    if (s1 !== peg$FAILED) {
      peg$savedPos = s0;
      s1 = peg$c22(s1);
    }
    s0 = s1;
    return s0;
  }
  function peg$parseliteral() {
    var s0;
    var s1;
    peg$silentFails++;
    s0 = peg$parsephrase();
    if (s0 === peg$FAILED) {
      s0 = peg$parseunquoted_string_or_number();
    }
    peg$silentFails--;
    if (s0 === peg$FAILED) {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$c23);
      }
    }
    return s0;
  }
  function peg$parsephrase() {
    var s0;
    var s1;
    var s2;
    var s3;
    s0 = peg$currPos;
    if (input.charCodeAt(peg$currPos) === 34) {
      s1 = peg$c24;
      peg$currPos++;
    } else {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$c25);
      }
    }
    if (s1 !== peg$FAILED) {
      s2 = [];
      s3 = peg$parsedq_char();
      while (s3 !== peg$FAILED) {
        s2.push(s3);
        s3 = peg$parsedq_char();
      }
      if (s2 !== peg$FAILED) {
        if (input.charCodeAt(peg$currPos) === 34) {
          s3 = peg$c24;
          peg$currPos++;
        } else {
          s3 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$c25);
          }
        }
        if (s3 !== peg$FAILED) {
          peg$savedPos = s0;
          s1 = peg$c26(s2);
          s0 = s1;
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    if (s0 === peg$FAILED) {
      s0 = peg$currPos;
      if (input.charCodeAt(peg$currPos) === 39) {
        s1 = peg$c27;
        peg$currPos++;
      } else {
        s1 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$c28);
        }
      }
      if (s1 !== peg$FAILED) {
        s2 = [];
        s3 = peg$parsesq_char();
        while (s3 !== peg$FAILED) {
          s2.push(s3);
          s3 = peg$parsesq_char();
        }
        if (s2 !== peg$FAILED) {
          if (input.charCodeAt(peg$currPos) === 39) {
            s3 = peg$c27;
            peg$currPos++;
          } else {
            s3 = peg$FAILED;
            if (peg$silentFails === 0) {
              peg$fail(peg$c28);
            }
          }
          if (s3 !== peg$FAILED) {
            peg$savedPos = s0;
            s1 = peg$c26(s2);
            s0 = s1;
          } else {
            peg$currPos = s0;
            s0 = peg$FAILED;
          }
        } else {
          peg$currPos = s0;
          s0 = peg$FAILED;
        }
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
    }
    return s0;
  }
  function peg$parseunquoted_string_or_number() {
    var s0;
    var s1;
    var s2;
    s0 = peg$currPos;
    s1 = [];
    s2 = peg$parseunquoted();
    if (s2 !== peg$FAILED) {
      while (s2 !== peg$FAILED) {
        s1.push(s2);
        s2 = peg$parseunquoted();
      }
    } else {
      s1 = peg$FAILED;
    }
    if (s1 !== peg$FAILED) {
      peg$savedPos = s0;
      s1 = peg$c29(s1);
    }
    s0 = s1;
    return s0;
  }
  function peg$parsespace() {
    var s0;
    var s1;
    s0 = [];
    if (peg$c30.test(input.charAt(peg$currPos))) {
      s1 = input.charAt(peg$currPos);
      peg$currPos++;
    } else {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$c31);
      }
    }
    if (s1 !== peg$FAILED) {
      while (s1 !== peg$FAILED) {
        s0.push(s1);
        if (peg$c30.test(input.charAt(peg$currPos))) {
          s1 = input.charAt(peg$currPos);
          peg$currPos++;
        } else {
          s1 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$c31);
          }
        }
      }
    } else {
      s0 = peg$FAILED;
    }
    return s0;
  }
  function peg$parseunquoted() {
    var s0;
    var s1;
    var s2;
    s0 = peg$currPos;
    if (input.charCodeAt(peg$currPos) === 92) {
      s1 = peg$c32;
      peg$currPos++;
    } else {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$c33);
      }
    }
    if (s1 !== peg$FAILED) {
      if (peg$c34.test(input.charAt(peg$currPos))) {
        s2 = input.charAt(peg$currPos);
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$c35);
        }
      }
      if (s2 === peg$FAILED) {
        if (input.charCodeAt(peg$currPos) === 92) {
          s2 = peg$c32;
          peg$currPos++;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$c33);
          }
        }
      }
      if (s2 !== peg$FAILED) {
        peg$savedPos = s0;
        s1 = peg$c36(s2);
        s0 = s1;
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    if (s0 === peg$FAILED) {
      if (peg$c37.test(input.charAt(peg$currPos))) {
        s0 = input.charAt(peg$currPos);
        peg$currPos++;
      } else {
        s0 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$c38);
        }
      }
    }
    return s0;
  }
  function peg$parsedq_char() {
    var s0;
    var s1;
    var s2;
    s0 = peg$currPos;
    if (input.charCodeAt(peg$currPos) === 92) {
      s1 = peg$c32;
      peg$currPos++;
    } else {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$c33);
      }
    }
    if (s1 !== peg$FAILED) {
      if (input.charCodeAt(peg$currPos) === 34) {
        s2 = peg$c24;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$c25);
        }
      }
      if (s2 === peg$FAILED) {
        if (input.charCodeAt(peg$currPos) === 92) {
          s2 = peg$c32;
          peg$currPos++;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$c33);
          }
        }
      }
      if (s2 !== peg$FAILED) {
        peg$savedPos = s0;
        s1 = peg$c36(s2);
        s0 = s1;
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    if (s0 === peg$FAILED) {
      if (peg$c39.test(input.charAt(peg$currPos))) {
        s0 = input.charAt(peg$currPos);
        peg$currPos++;
      } else {
        s0 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$c40);
        }
      }
    }
    return s0;
  }
  function peg$parsesq_char() {
    var s0;
    var s1;
    var s2;
    s0 = peg$currPos;
    if (input.charCodeAt(peg$currPos) === 92) {
      s1 = peg$c32;
      peg$currPos++;
    } else {
      s1 = peg$FAILED;
      if (peg$silentFails === 0) {
        peg$fail(peg$c33);
      }
    }
    if (s1 !== peg$FAILED) {
      if (input.charCodeAt(peg$currPos) === 39) {
        s2 = peg$c27;
        peg$currPos++;
      } else {
        s2 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$c28);
        }
      }
      if (s2 === peg$FAILED) {
        if (input.charCodeAt(peg$currPos) === 92) {
          s2 = peg$c32;
          peg$currPos++;
        } else {
          s2 = peg$FAILED;
          if (peg$silentFails === 0) {
            peg$fail(peg$c33);
          }
        }
      }
      if (s2 !== peg$FAILED) {
        peg$savedPos = s0;
        s1 = peg$c36(s2);
        s0 = s1;
      } else {
        peg$currPos = s0;
        s0 = peg$FAILED;
      }
    } else {
      peg$currPos = s0;
      s0 = peg$FAILED;
    }
    if (s0 === peg$FAILED) {
      if (peg$c41.test(input.charAt(peg$currPos))) {
        s0 = input.charAt(peg$currPos);
        peg$currPos++;
      } else {
        s0 = peg$FAILED;
        if (peg$silentFails === 0) {
          peg$fail(peg$c42);
        }
      }
    }
    return s0;
  }
  function addMeta(node, text, _ref2) {
    var start = _ref2.start.offset,
      end = _ref2.end.offset;
    if (!options.addMeta) return node;
    return {
      node: node,
      text: text,
      start: start,
      end: end
    };
  }
  peg$result = peg$startRuleFunction();
  if (peg$result !== peg$FAILED && peg$currPos === input.length) {
    return peg$result;
  } else {
    if (peg$result !== peg$FAILED && peg$currPos < input.length) {
      peg$fail(peg$endExpectation());
    }
    throw peg$buildStructuredError(peg$maxFailExpected, peg$maxFailPos < input.length ? input.charAt(peg$maxFailPos) : null, peg$maxFailPos < input.length ? peg$computeLocation(peg$maxFailPos, peg$maxFailPos + 1) : peg$computeLocation(peg$maxFailPos, peg$maxFailPos));
  }
}
module.exports = {
  SyntaxError: peg$SyntaxError,
  parse: peg$parse
};

/***/ }),

/***/ "../../../packages/osd-interpreter/target/common/lib/registry.js":
/*!*************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-interpreter/target/common/lib/registry.js ***!
  \*************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ "../../../node_modules/@babel/runtime/helpers/interopRequireDefault.js");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Registry = void 0;
var _typeof2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/typeof */ "../../../node_modules/@babel/runtime/helpers/typeof.js"));
var _classCallCheck2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/classCallCheck */ "../../../node_modules/@babel/runtime/helpers/classCallCheck.js"));
var _createClass2 = _interopRequireDefault(__webpack_require__(/*! @babel/runtime/helpers/createClass */ "../../../node_modules/@babel/runtime/helpers/createClass.js"));
var _lodash = __webpack_require__(/*! lodash */ "lodash");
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
var Registry = exports.Registry = /*#__PURE__*/function () {
  function Registry() {
    var prop = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'name';
    (0, _classCallCheck2["default"])(this, Registry);
    if (typeof prop !== 'string') throw new Error('Registry property name must be a string');
    this._prop = prop;
    this._indexed = new Object();
  }
  (0, _createClass2["default"])(Registry, [{
    key: "wrapper",
    value: function wrapper(obj) {
      return obj;
    }
  }, {
    key: "register",
    value: function register(fn) {
      var obj = typeof fn === 'function' ? fn() : fn;
      if ((0, _typeof2["default"])(obj) !== 'object' || !obj[this._prop]) {
        throw new Error("Registered functions must return an object with a ".concat(this._prop, " property"));
      }
      this._indexed[obj[this._prop].toLowerCase()] = this.wrapper(obj);
    }
  }, {
    key: "toJS",
    value: function toJS() {
      var _this = this;
      return Object.keys(this._indexed).reduce(function (acc, key) {
        acc[key] = _this.get(key);
        return acc;
      }, {});
    }
  }, {
    key: "toArray",
    value: function toArray() {
      var _this2 = this;
      return Object.keys(this._indexed).map(function (key) {
        return _this2.get(key);
      });
    }
  }, {
    key: "get",
    value: function get(name) {
      if (name === undefined) return null;
      var lowerCaseName = name.toLowerCase();
      return this._indexed[lowerCaseName] ? (0, _lodash.clone)(this._indexed[lowerCaseName]) : null;
    }
  }, {
    key: "getProp",
    value: function getProp() {
      return this._prop;
    }
  }, {
    key: "reset",
    value: function reset() {
      this._indexed = new Object();
    }
  }]);
  return Registry;
}();

/***/ }),

/***/ "../../../packages/osd-interpreter/target/common/registries.js":
/*!***********************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-interpreter/target/common/registries.js ***!
  \***********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";


Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.addRegistries = addRegistries;
exports.register = _register;
exports.registryFactory = registryFactory;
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
 * Add a new set of registries to an existing set of registries.
 *
 * @param {*} registries - The existing set of registries
 * @param {*} newRegistries - The new set of registries
 */
function addRegistries(registries, newRegistries) {
  Object.keys(newRegistries).forEach(function (registryName) {
    if (registries[registryName]) {
      throw new Error("There is already a registry named \"".concat(registryName, "\"."));
    }
    registries[registryName] = newRegistries[registryName];
  });
  return registries;
}

/**
 * Register a set of interpreter specs (functions, types, renderers, etc)
 *
 * @param {*} registries - The set of registries
 * @param {*} specs - The specs to be regsitered (e.g. { types: [], browserFunctions: [] })
 */
function _register(registries, specs) {
  Object.keys(specs).forEach(function (registryName) {
    if (!registries[registryName]) {
      throw new Error("There is no registry named \"".concat(registryName, "\"."));
    }
    if (!registries[registryName].register) {
      throw new Error("Registry \"".concat(registryName, "\" must have a register function."));
    }
    specs[registryName].forEach(function (f) {
      return registries[registryName].register(f);
    });
  });
  return registries;
}

/**
 * A convenience function for exposing registries and register in a plugin-friendly way
 * as a global in the browser, and as server.plugins.interpreter.register | registries
 * on the server.
 *
 * @param {*} registries - The registries to wrap.
 */
function registryFactory(_registries) {
  return {
    // This is a getter function. We can't make it a property or a proper
    // getter, because OpenSearch Dashboards server will improperly clone it.
    registries: function registries() {
      return _registries;
    },
    register: function register(specs) {
      return _register(_registries, specs);
    }
  };
}

/***/ }),

/***/ "../../../packages/osd-optimizer/target/worker/entry_point_creator.js":
/*!******************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-optimizer/target/worker/entry_point_creator.js ***!
  \******************************************************************************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_val_loader_dist_cjs_js_key_expressions_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../node_modules/val-loader/dist/cjs.js?key=expressions!../../../osd-ui-shared-deps/public_path_module_creator.js */ "../../../node_modules/val-loader/dist/cjs.js?key=expressions!../../../packages/osd-ui-shared-deps/public_path_module_creator.js");
/* harmony import */ var _node_modules_val_loader_dist_cjs_js_key_expressions_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_val_loader_dist_cjs_js_key_expressions_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0__);
__osdBundles__.define('plugin/expressions/public', __webpack_require__, /*require.resolve*/(/*! ../../../../src/plugins/expressions/public */ "./public/index.ts"))
__osdBundles__.define('plugin/expressions/common', __webpack_require__, /*require.resolve*/(/*! ../../../../src/plugins/expressions/common */ "./common/index.ts"))
__osdBundles__.define('plugin/expressions/common/fonts', __webpack_require__, /*require.resolve*/(/*! ../../../../src/plugins/expressions/common/fonts */ "./common/fonts.ts"))

/***/ }),

/***/ "./common/ast/build_expression.ts":
/*!****************************************!*\
  !*** ./common/ast/build_expression.ts ***!
  \****************************************/
/*! exports provided: isExpressionAstBuilder, isExpressionAst, buildExpression */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isExpressionAstBuilder", function() { return isExpressionAstBuilder; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isExpressionAst", function() { return isExpressionAst; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "buildExpression", function() { return buildExpression; });
/* harmony import */ var _build_function__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./build_function */ "./common/ast/build_function.ts");
/* harmony import */ var _format__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./format */ "./common/ast/format.ts");
/* harmony import */ var _parse__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./parse */ "./common/ast/parse.ts");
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
 * Type guard that checks whether a given value is an
 * `ExpressionAstExpressionBuilder`. This is useful when working
 * with subexpressions, where you might be retrieving a function
 * argument, and need to know whether it is an expression builder
 * instance which you can perform operations on.
 *
 * @example
 * const arg = myFunction.getArgument('foo');
 * if (isExpressionAstBuilder(foo)) {
 *   foo.toAst();
 * }
 *
 * @param val Value you want to check.
 * @return boolean
 */
function isExpressionAstBuilder(val) {
  return (val === null || val === void 0 ? void 0 : val.type) === 'expression_builder';
}

/** @internal */
function isExpressionAst(val) {
  return (val === null || val === void 0 ? void 0 : val.type) === 'expression';
}
var generateExpressionAst = function generateExpressionAst(fns) {
  return {
    type: 'expression',
    chain: fns.map(function (fn) {
      return fn.toAst();
    })
  };
};

/**
 * Makes it easy to progressively build, update, and traverse an
 * expression AST. You can either start with an empty AST, or
 * provide an expression string, AST, or array of expression
 * function builders to use as initial state.
 *
 * @param initialState Optional. An expression string, AST, or array of `ExpressionAstFunctionBuilder[]`.
 * @return `this`
 */
function buildExpression(initialState) {
  var chainToFunctionBuilder = function chainToFunctionBuilder(chain) {
    return chain.map(function (fn) {
      return Object(_build_function__WEBPACK_IMPORTED_MODULE_0__["buildExpressionFunction"])(fn["function"], fn.arguments);
    });
  };

  // Takes `initialState` and converts it to an array of `ExpressionAstFunctionBuilder`
  var extractFunctionsFromState = function extractFunctionsFromState(state) {
    if (typeof state === 'string') {
      return chainToFunctionBuilder(Object(_parse__WEBPACK_IMPORTED_MODULE_2__["parse"])(state, 'expression').chain);
    } else if (!Array.isArray(state)) {
      // If it isn't an array, it is an `ExpressionAstExpression`
      return chainToFunctionBuilder(state.chain);
    }
    return state;
  };
  var fns = initialState ? extractFunctionsFromState(initialState) : [];
  return {
    type: 'expression_builder',
    functions: fns,
    findFunction: function findFunction(fnName) {
      var foundFns = [];
      return fns.reduce(function (found, currFn) {
        Object.values(currFn.arguments).forEach(function (values) {
          values.forEach(function (value) {
            if (isExpressionAstBuilder(value)) {
              // `value` is a subexpression, recurse and continue searching
              found = found.concat(value.findFunction(fnName));
            }
          });
        });
        if (currFn.name === fnName) {
          found.push(currFn);
        }
        return found;
      }, foundFns);
    },
    toAst: function toAst() {
      if (fns.length < 1) {
        throw new Error('Functions have not been added to the expression builder');
      }
      return generateExpressionAst(fns);
    },
    toString: function toString() {
      if (fns.length < 1) {
        throw new Error('Functions have not been added to the expression builder');
      }
      return Object(_format__WEBPACK_IMPORTED_MODULE_1__["format"])(generateExpressionAst(fns), 'expression');
    }
  };
}

/***/ }),

/***/ "./common/ast/build_function.ts":
/*!**************************************!*\
  !*** ./common/ast/build_function.ts ***!
  \**************************************/
/*! exports provided: buildExpressionFunction */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "buildExpressionFunction", function() { return buildExpressionFunction; });
/* harmony import */ var _build_expression__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./build_expression */ "./common/ast/build_expression.ts");
/* harmony import */ var _format__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./format */ "./common/ast/format.ts");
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




// Infers the types from an ExpressionFunctionDefinition.
// @internal
// Shortcut for inferring args from a function definition.
// Gets a list of possible arg names for a given function.
// Gets all optional string keys from an interface.
// Represents the shape of arguments as they are stored
// in the function builder.
/**
 * Manages an AST for a single expression function. The return value
 * can be provided to `buildExpression` to add this function to an
 * expression.
 *
 * Note that to preserve type safety and ensure no args are missing,
 * all required arguments for the specified function must be provided
 * up front. If desired, they can be changed or removed later.
 *
 * @param fnName String representing the name of this expression function.
 * @param initialArgs Object containing the arguments to this function.
 * @return `this`
 */
function buildExpressionFunction(fnName,
/**
 * To support subexpressions, we override all args to also accept an
 * ExpressionBuilder. This isn't perfectly typesafe since we don't
 * know with certainty that the builder's output matches the required
 * argument input, so we trust that folks using subexpressions in the
 * builder know what they're doing.
 */
initialArgs) {
  var args = Object.entries(initialArgs).reduce(function (acc, _ref) {
    var _ref2 = _slicedToArray(_ref, 2),
      key = _ref2[0],
      value = _ref2[1];
    if (Array.isArray(value)) {
      acc[key] = value.map(function (v) {
        return Object(_build_expression__WEBPACK_IMPORTED_MODULE_0__["isExpressionAst"])(v) ? Object(_build_expression__WEBPACK_IMPORTED_MODULE_0__["buildExpression"])(v) : v;
      });
    } else if (value !== undefined) {
      acc[key] = Object(_build_expression__WEBPACK_IMPORTED_MODULE_0__["isExpressionAst"])(value) ? [Object(_build_expression__WEBPACK_IMPORTED_MODULE_0__["buildExpression"])(value)] : [value];
    } else {
      delete acc[key];
    }
    return acc;
  }, initialArgs);
  return {
    type: 'expression_function_builder',
    name: fnName,
    arguments: args,
    addArgument: function addArgument(key, value) {
      if (value !== undefined) {
        if (!args.hasOwnProperty(key)) {
          args[key] = [];
        }
        args[key].push(value);
      }
      return this;
    },
    getArgument: function getArgument(key) {
      if (!args.hasOwnProperty(key)) {
        return;
      }
      return args[key];
    },
    replaceArgument: function replaceArgument(key, values) {
      if (!args.hasOwnProperty(key)) {
        throw new Error('Argument to replace does not exist on this function');
      }
      args[key] = values;
      return this;
    },
    removeArgument: function removeArgument(key) {
      delete args[key];
      return this;
    },
    toAst: function toAst() {
      var ast = {};
      return {
        type: 'function',
        "function": fnName,
        arguments: Object.entries(args).reduce(function (acc, _ref3) {
          var _ref4 = _slicedToArray(_ref3, 2),
            key = _ref4[0],
            values = _ref4[1];
          acc[key] = values.map(function (val) {
            return Object(_build_expression__WEBPACK_IMPORTED_MODULE_0__["isExpressionAstBuilder"])(val) ? val.toAst() : val;
          });
          return acc;
        }, ast)
      };
    },
    toString: function toString() {
      return Object(_format__WEBPACK_IMPORTED_MODULE_1__["format"])({
        type: 'expression',
        chain: [this.toAst()]
      }, 'expression');
    }
  };
}

/***/ }),

/***/ "./common/ast/format.ts":
/*!******************************!*\
  !*** ./common/ast/format.ts ***!
  \******************************/
/*! exports provided: format */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "format", function() { return format; });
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

// eslint-disable-next-line @typescript-eslint/no-var-requires
var _require = __webpack_require__(/*! @osd/interpreter/common */ "../../../packages/osd-interpreter/target/common/index.js"),
  toExpression = _require.toExpression;
function format(ast, type) {
  return toExpression(ast, type);
}

/***/ }),

/***/ "./common/ast/format_expression.ts":
/*!*****************************************!*\
  !*** ./common/ast/format_expression.ts ***!
  \*****************************************/
/*! exports provided: formatExpression */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "formatExpression", function() { return formatExpression; });
/* harmony import */ var _format__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./format */ "./common/ast/format.ts");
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
 * Given expression pipeline AST, returns formatted string.
 *
 * @param ast Expression pipeline AST.
 */
function formatExpression(ast) {
  return Object(_format__WEBPACK_IMPORTED_MODULE_0__["format"])(ast, 'expression');
}

/***/ }),

/***/ "./common/ast/index.ts":
/*!*****************************!*\
  !*** ./common/ast/index.ts ***!
  \*****************************/
/*! exports provided: isExpressionAstBuilder, isExpressionAst, buildExpression, buildExpressionFunction, formatExpression, format, parseExpression, parse */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _build_expression__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./build_expression */ "./common/ast/build_expression.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isExpressionAstBuilder", function() { return _build_expression__WEBPACK_IMPORTED_MODULE_0__["isExpressionAstBuilder"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isExpressionAst", function() { return _build_expression__WEBPACK_IMPORTED_MODULE_0__["isExpressionAst"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "buildExpression", function() { return _build_expression__WEBPACK_IMPORTED_MODULE_0__["buildExpression"]; });

/* harmony import */ var _build_function__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./build_function */ "./common/ast/build_function.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "buildExpressionFunction", function() { return _build_function__WEBPACK_IMPORTED_MODULE_1__["buildExpressionFunction"]; });

/* harmony import */ var _format_expression__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./format_expression */ "./common/ast/format_expression.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "formatExpression", function() { return _format_expression__WEBPACK_IMPORTED_MODULE_2__["formatExpression"]; });

/* harmony import */ var _format__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./format */ "./common/ast/format.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "format", function() { return _format__WEBPACK_IMPORTED_MODULE_3__["format"]; });

/* harmony import */ var _parse_expression__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./parse_expression */ "./common/ast/parse_expression.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "parseExpression", function() { return _parse_expression__WEBPACK_IMPORTED_MODULE_4__["parseExpression"]; });

/* harmony import */ var _parse__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./parse */ "./common/ast/parse.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "parse", function() { return _parse__WEBPACK_IMPORTED_MODULE_5__["parse"]; });

/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./types */ "./common/ast/types.ts");
/* empty/unused harmony star reexport *//*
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

/***/ "./common/ast/parse.ts":
/*!*****************************!*\
  !*** ./common/ast/parse.ts ***!
  \*****************************/
/*! exports provided: parse */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "parse", function() { return parse; });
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

// eslint-disable-next-line @typescript-eslint/no-var-requires
var _require = __webpack_require__(/*! @osd/interpreter/common */ "../../../packages/osd-interpreter/target/common/index.js"),
  parseRaw = _require.parse;
function parse(expression, startRule) {
  try {
    return parseRaw(String(expression), {
      startRule: startRule
    });
  } catch (e) {
    throw new Error("Unable to parse expression: ".concat(e.message));
  }
}

/***/ }),

/***/ "./common/ast/parse_expression.ts":
/*!****************************************!*\
  !*** ./common/ast/parse_expression.ts ***!
  \****************************************/
/*! exports provided: parseExpression */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "parseExpression", function() { return parseExpression; });
/* harmony import */ var _parse__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./parse */ "./common/ast/parse.ts");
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
 * Given expression pipeline string, returns parsed AST.
 *
 * @param expression Expression pipeline string.
 */
function parseExpression(expression) {
  return Object(_parse__WEBPACK_IMPORTED_MODULE_0__["parse"])(expression, 'expression');
}

/***/ }),

/***/ "./common/ast/types.ts":
/*!*****************************!*\
  !*** ./common/ast/types.ts ***!
  \*****************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./common/execution/container.ts":
/*!***************************************!*\
  !*** ./common/execution/container.ts ***!
  \***************************************/
/*! exports provided: executionPureTransitions, createExecutionContainer */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "executionPureTransitions", function() { return executionPureTransitions; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createExecutionContainer", function() { return createExecutionContainer; });
/* harmony import */ var _opensearch_dashboards_utils_common_state_containers__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../opensearch_dashboards_utils/common/state_containers */ "plugin/opensearchDashboardsUtils/common/state_containers");
/* harmony import */ var _opensearch_dashboards_utils_common_state_containers__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_utils_common_state_containers__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _executor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../executor */ "./common/executor/index.ts");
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



var executionDefaultState = _objectSpread(_objectSpread({}, _executor__WEBPACK_IMPORTED_MODULE_1__["defaultState"]), {}, {
  state: 'not-started',
  ast: {
    type: 'expression',
    chain: []
  }
});
var executionPureTransitions = {
  start: function start(state) {
    return function () {
      return _objectSpread(_objectSpread({}, state), {}, {
        state: 'pending'
      });
    };
  },
  setResult: function setResult(state) {
    return function (result) {
      return _objectSpread(_objectSpread({}, state), {}, {
        state: 'result',
        result: result
      });
    };
  },
  setError: function setError(state) {
    return function (error) {
      return _objectSpread(_objectSpread({}, state), {}, {
        state: 'error',
        error: error
      });
    };
  }
};
var freeze = function freeze(state) {
  return state;
};
var createExecutionContainer = function createExecutionContainer() {
  var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : executionDefaultState;
  var container = Object(_opensearch_dashboards_utils_common_state_containers__WEBPACK_IMPORTED_MODULE_0__["createStateContainer"])(state, executionPureTransitions, {}, {
    freeze: freeze
  });
  return container;
};

/***/ }),

/***/ "./common/execution/execution.ts":
/*!***************************************!*\
  !*** ./common/execution/execution.ts ***!
  \***************************************/
/*! exports provided: Execution */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Execution", function() { return Execution; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _container__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./container */ "./common/execution/container.ts");
/* harmony import */ var _util__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../util */ "./common/util/index.ts");
/* harmony import */ var _opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../opensearch_dashboards_utils/common */ "plugin/opensearchDashboardsUtils/common");
/* harmony import */ var _opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _data_common_utils_abort_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../data/common/utils/abort_utils */ "plugin/data/common/utils/abort_utils");
/* harmony import */ var _data_common_utils_abort_utils__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_data_common_utils_abort_utils__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _inspector_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../inspector/common */ "plugin/inspector/common");
/* harmony import */ var _inspector_common__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_inspector_common__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _expression_types_specs_error__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../expression_types/specs/error */ "./common/expression_types/specs/error.ts");
/* harmony import */ var _ast__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../ast */ "./common/ast/index.ts");
/* harmony import */ var _expression_types__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../expression_types */ "./common/expression_types/index.ts");
/* harmony import */ var _util_get_by_alias__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../util/get_by_alias */ "./common/util/get_by_alias.ts");
/* harmony import */ var _execution_contract__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./execution_contract */ "./common/execution/execution_contract.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it["return"] != null) it["return"](); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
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












var createAbortErrorValue = function createAbortErrorValue() {
  return Object(_util__WEBPACK_IMPORTED_MODULE_2__["createError"])({
    message: 'The expression was aborted.',
    name: 'AbortError'
  });
};
var createDefaultInspectorAdapters = function createDefaultInspectorAdapters() {
  return {
    requests: new _inspector_common__WEBPACK_IMPORTED_MODULE_5__["RequestAdapter"](),
    data: new _inspector_common__WEBPACK_IMPORTED_MODULE_5__["DataAdapter"]()
  };
};
var Execution = /*#__PURE__*/function () {
  function Execution(params) {
    var _this = this;
    _classCallCheck(this, Execution);
    this.params = params;
    /**
     * Dynamic state of the execution.
     */
    _defineProperty(this, "state", void 0);
    /**
     * Initial input of the execution.
     *
     * N.B. It is initialized to `null` rather than `undefined` for legacy reasons,
     * because in legacy interpreter it was set to `null` by default.
     */
    _defineProperty(this, "input", null);
    /**
     * Execution context - object that allows to do side-effects. Context is passed
     * to every function.
     */
    _defineProperty(this, "context", void 0);
    /**
     * AbortController to cancel this Execution.
     */
    _defineProperty(this, "abortController", new AbortController());
    /**
     * Promise that rejects if/when abort controller sends "abort" signal.
     */
    _defineProperty(this, "abortRejection", Object(_data_common_utils_abort_utils__WEBPACK_IMPORTED_MODULE_4__["toPromise"])(this.abortController.signal));
    /**
     * Whether .start() method has been called.
     */
    _defineProperty(this, "hasStarted", false);
    /**
     * Future that tracks result or error of this execution.
     */
    _defineProperty(this, "firstResultFuture", new _opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_3__["Defer"]());
    /**
     * Contract is a public representation of `Execution` instances. Contract we
     * can return to other plugins for their consumption.
     */
    _defineProperty(this, "contract", new _execution_contract__WEBPACK_IMPORTED_MODULE_10__["ExecutionContract"](this));
    _defineProperty(this, "expression", void 0);
    var executor = params.executor;
    if (!params.ast && !params.expression) {
      throw new TypeError('Execution params should contain at least .ast or .expression key.');
    } else if (params.ast && params.expression) {
      throw new TypeError('Execution params cannot contain both .ast and .expression key.');
    }
    this.expression = params.expression || Object(_ast__WEBPACK_IMPORTED_MODULE_7__["formatExpression"])(params.ast);
    var ast = params.ast || Object(_ast__WEBPACK_IMPORTED_MODULE_7__["parseExpression"])(this.expression);
    this.state = Object(_container__WEBPACK_IMPORTED_MODULE_1__["createExecutionContainer"])(_objectSpread(_objectSpread({}, executor.state.get()), {}, {
      state: 'not-started',
      ast: ast
    }));
    this.context = _objectSpread(_objectSpread({
      getInitialInput: function getInitialInput() {
        return _this.input;
      },
      variables: {},
      types: executor.getTypes(),
      abortSignal: this.abortController.signal
    }, params.context || {}), {}, {
      inspectorAdapters: params.context && params.context.inspectorAdapters ? params.context.inspectorAdapters : createDefaultInspectorAdapters()
    });
  }

  /**
   * Stop execution of expression.
   */
  _createClass(Execution, [{
    key: "race",
    value:
    /**
     * Races a given promise against the "abort" event of `abortController`.
     */
    function race(promise) {
      return Promise.race([this.abortRejection.promise, promise]);
    }
  }, {
    key: "result",
    get: function get() {
      return this.firstResultFuture.promise;
    }
  }, {
    key: "inspectorAdapters",
    get: function get() {
      return this.context.inspectorAdapters;
    }
  }, {
    key: "cancel",
    value: function cancel() {
      this.abortController.abort();
    }

    /**
     * Call this method to start execution.
     *
     * N.B. `input` is initialized to `null` rather than `undefined` for legacy reasons,
     * because in legacy interpreter it was set to `null` by default.
     */
  }, {
    key: "start",
    value: function start() {
      var _this2 = this;
      var input = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : null;
      if (this.hasStarted) throw new Error('Execution already started.');
      this.hasStarted = true;
      this.input = input;
      this.state.transitions.start();
      var _this$firstResultFutu = this.firstResultFuture,
        resolve = _this$firstResultFutu.resolve,
        reject = _this$firstResultFutu.reject;
      var chainPromise = this.invokeChain(this.state.get().ast.chain, input);
      this.race(chainPromise).then(resolve, function (error) {
        if (_this2.abortController.signal.aborted) resolve(createAbortErrorValue());else reject(error);
      });
      this.firstResultFuture.promise.then(function (result) {
        _this2.state.transitions.setResult(result);
      }, function (error) {
        _this2.state.transitions.setError(error);
      })["finally"](function () {
        return _this2.abortRejection.cleanup();
      });
    }
  }, {
    key: "invokeChain",
    value: function () {
      var _invokeChain = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(chainArr, input) {
        var _iterator, _step, link, fnName, fnArgs, fn, args, timeStart, _yield$this$race, resolvedArgs, output, timeEnd, _timeEnd, error;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              if (chainArr.length) {
                _context.next = 2;
                break;
              }
              return _context.abrupt("return", input);
            case 2:
              _iterator = _createForOfIteratorHelper(chainArr);
              _context.prev = 3;
              _iterator.s();
            case 5:
              if ((_step = _iterator.n()).done) {
                _context.next = 38;
                break;
              }
              link = _step.value;
              fnName = link["function"], fnArgs = link.arguments;
              fn = Object(_util_get_by_alias__WEBPACK_IMPORTED_MODULE_9__["getByAlias"])(this.state.get().functions, fnName);
              if (fn) {
                _context.next = 11;
                break;
              }
              return _context.abrupt("return", Object(_util__WEBPACK_IMPORTED_MODULE_2__["createError"])({
                message: "Function ".concat(fnName, " could not be found.")
              }));
            case 11:
              args = {};
              timeStart = void 0;
              _context.prev = 13;
              _context.next = 16;
              return this.race(this.resolveArgs(fn, input, fnArgs));
            case 16:
              _yield$this$race = _context.sent;
              resolvedArgs = _yield$this$race.resolvedArgs;
              args = resolvedArgs;
              timeStart = this.params.debug ? Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_3__["now"])() : 0;
              _context.next = 22;
              return this.race(this.invokeFunction(fn, input, resolvedArgs));
            case 22:
              output = _context.sent;
              if (this.params.debug) {
                timeEnd = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_3__["now"])();
                link.debug = {
                  success: true,
                  fn: fn.name,
                  input: input,
                  args: resolvedArgs,
                  output: output,
                  duration: timeEnd - timeStart
                };
              }
              if (!(Object(_expression_types__WEBPACK_IMPORTED_MODULE_8__["getType"])(output) === 'error')) {
                _context.next = 26;
                break;
              }
              return _context.abrupt("return", output);
            case 26:
              input = output;
              _context.next = 36;
              break;
            case 29:
              _context.prev = 29;
              _context.t0 = _context["catch"](13);
              _timeEnd = this.params.debug ? Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_3__["now"])() : 0;
              error = Object(_util__WEBPACK_IMPORTED_MODULE_2__["createError"])(_context.t0);
              error.error.message = "[".concat(fnName, "] > ").concat(error.error.message);
              if (this.params.debug) {
                link.debug = {
                  success: false,
                  fn: fn.name,
                  input: input,
                  args: args,
                  error: error,
                  rawError: _context.t0,
                  duration: timeStart ? _timeEnd - timeStart : undefined
                };
              }
              return _context.abrupt("return", error);
            case 36:
              _context.next = 5;
              break;
            case 38:
              _context.next = 43;
              break;
            case 40:
              _context.prev = 40;
              _context.t1 = _context["catch"](3);
              _iterator.e(_context.t1);
            case 43:
              _context.prev = 43;
              _iterator.f();
              return _context.finish(43);
            case 46:
              return _context.abrupt("return", input);
            case 47:
            case "end":
              return _context.stop();
          }
        }, _callee, this, [[3, 40, 43, 46], [13, 29]]);
      }));
      function invokeChain(_x, _x2) {
        return _invokeChain.apply(this, arguments);
      }
      return invokeChain;
    }()
  }, {
    key: "invokeFunction",
    value: function () {
      var _invokeFunction = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(fn, input, args) {
        var normalizedInput, output, returnType, expectedType, type;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              normalizedInput = this.cast(input, fn.inputTypes);
              _context2.next = 3;
              return this.race(fn.fn(normalizedInput, args, this.context));
            case 3:
              output = _context2.sent;
              // Validate that the function returned the type it said it would.
              // This isn't required, but it keeps function developers honest.
              returnType = Object(_expression_types__WEBPACK_IMPORTED_MODULE_8__["getType"])(output);
              expectedType = fn.type;
              if (!(expectedType && returnType !== expectedType)) {
                _context2.next = 8;
                break;
              }
              throw new Error("Function '".concat(fn.name, "' should return '").concat(expectedType, "',") + " actually returned '".concat(returnType, "'"));
            case 8:
              // Validate the function output against the type definition's validate function.
              type = this.context.types[fn.type];
              if (!(type && type.validate)) {
                _context2.next = 17;
                break;
              }
              _context2.prev = 10;
              type.validate(output);
              _context2.next = 17;
              break;
            case 14:
              _context2.prev = 14;
              _context2.t0 = _context2["catch"](10);
              throw new Error("Output of '".concat(fn.name, "' is not a valid type '").concat(fn.type, "': ").concat(_context2.t0));
            case 17:
              return _context2.abrupt("return", output);
            case 18:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this, [[10, 14]]);
      }));
      function invokeFunction(_x3, _x4, _x5) {
        return _invokeFunction.apply(this, arguments);
      }
      return invokeFunction;
    }()
  }, {
    key: "cast",
    value: function cast(value, toTypeNames) {
      // If you don't give us anything to cast to, you'll get your input back
      if (!toTypeNames || toTypeNames.length === 0) return value;

      // No need to cast if node is already one of the valid types
      var fromTypeName = Object(_expression_types__WEBPACK_IMPORTED_MODULE_8__["getType"])(value);
      if (toTypeNames.includes(fromTypeName)) return value;
      var _this$state$get = this.state.get(),
        types = _this$state$get.types;
      var fromTypeDef = types[fromTypeName];
      var _iterator2 = _createForOfIteratorHelper(toTypeNames),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var toTypeName = _step2.value;
          // First check if the current type can cast to this type
          if (fromTypeDef && fromTypeDef.castsTo(toTypeName)) {
            return fromTypeDef.to(value, toTypeName, types);
          }

          // If that isn't possible, check if this type can cast from the current type
          var toTypeDef = types[toTypeName];
          if (toTypeDef && toTypeDef.castsFrom(fromTypeName)) return toTypeDef.from(value, types);
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      throw new Error("Can not cast '".concat(fromTypeName, "' to any of '").concat(toTypeNames.join(', '), "'"));
    }

    // Processes the multi-valued AST argument values into arguments that can be passed to the function
  }, {
    key: "resolveArgs",
    value: function () {
      var _resolveArgs = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee4(fnDef, input, argAsts) {
        var _this3 = this;
        var argDefs, dealiasedArgAsts, _i, _Object$values, argDef, _ref, aliases, argDefault, argName, required, errorArg, argAstsWithDefaults, resolveArgFns, argNames, resolvedArgValues, resolvedMultiArgs, resolvedArgs;
        return _regeneratorRuntime().wrap(function _callee4$(_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              argDefs = fnDef.args; // Use the non-alias name from the argument definition
              dealiasedArgAsts = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["reduce"])(argAsts, function (acc, argAst, argName) {
                var argDef = Object(_util_get_by_alias__WEBPACK_IMPORTED_MODULE_9__["getByAlias"])(argDefs, argName);
                if (!argDef) {
                  throw new Error("Unknown argument '".concat(argName, "' passed to function '").concat(fnDef.name, "'"));
                }
                acc[argDef.name] = (acc[argDef.name] || []).concat(argAst);
                return acc;
              }, {}); // Check for missing required arguments.
              _i = 0, _Object$values = Object.values(argDefs);
            case 3:
              if (!(_i < _Object$values.length)) {
                _context4.next = 15;
                break;
              }
              argDef = _Object$values[_i];
              _ref = argDef, aliases = _ref.aliases, argDefault = _ref["default"], argName = _ref.name, required = _ref.required;
              if (!(typeof argDefault !== 'undefined' || !required || typeof dealiasedArgAsts[argName] !== 'undefined')) {
                _context4.next = 8;
                break;
              }
              return _context4.abrupt("continue", 12);
            case 8:
              if (!(!aliases || aliases.length === 0)) {
                _context4.next = 10;
                break;
              }
              throw new Error("".concat(fnDef.name, " requires an argument"));
            case 10:
              // use an alias if _ is the missing arg
              errorArg = argName === '_' ? aliases[0] : argName;
              throw new Error("".concat(fnDef.name, " requires an \"").concat(errorArg, "\" argument"));
            case 12:
              _i++;
              _context4.next = 3;
              break;
            case 15:
              // Fill in default values from argument definition
              argAstsWithDefaults = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["reduce"])(argDefs, function (acc, argDef, argName) {
                if (typeof acc[argName] === 'undefined' && typeof argDef["default"] !== 'undefined') {
                  acc[argName] = [Object(_ast__WEBPACK_IMPORTED_MODULE_7__["parse"])(argDef["default"], 'argument')];
                }
                return acc;
              }, dealiasedArgAsts); // Create the functions to resolve the argument ASTs into values
              // These are what are passed to the actual functions if you opt out of resolving
              resolveArgFns = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["mapValues"])(argAstsWithDefaults, function (asts, argName) {
                return asts.map(function (item) {
                  return /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
                    var subInput,
                      output,
                      casted,
                      _args3 = arguments;
                    return _regeneratorRuntime().wrap(function _callee3$(_context3) {
                      while (1) switch (_context3.prev = _context3.next) {
                        case 0:
                          subInput = _args3.length > 0 && _args3[0] !== undefined ? _args3[0] : input;
                          _context3.next = 3;
                          return _this3.interpret(item, subInput, {
                            debug: _this3.params.debug
                          });
                        case 3:
                          output = _context3.sent;
                          if (!Object(_expression_types_specs_error__WEBPACK_IMPORTED_MODULE_6__["isExpressionValueError"])(output)) {
                            _context3.next = 6;
                            break;
                          }
                          throw output.error;
                        case 6:
                          casted = _this3.cast(output, argDefs[argName].types);
                          return _context3.abrupt("return", casted);
                        case 8:
                        case "end":
                          return _context3.stop();
                      }
                    }, _callee3);
                  }));
                });
              });
              argNames = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["keys"])(resolveArgFns); // Actually resolve unless the argument definition says not to
              _context4.next = 20;
              return Promise.all(argNames.map(function (argName) {
                var interpretFns = resolveArgFns[argName];
                if (!argDefs[argName].resolve) return interpretFns;
                return Promise.all(interpretFns.map(function (fn) {
                  return fn();
                }));
              }));
            case 20:
              resolvedArgValues = _context4.sent;
              resolvedMultiArgs = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["zipObject"])(argNames, resolvedArgValues); // Just return the last unless the argument definition allows multiple
              resolvedArgs = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["mapValues"])(resolvedMultiArgs, function (argValues, argName) {
                if (argDefs[argName].multi) return argValues;
                return Object(lodash__WEBPACK_IMPORTED_MODULE_0__["last"])(argValues);
              }); // Return an object here because the arguments themselves might actually have a 'then'
              // function which would be treated as a promise
              return _context4.abrupt("return", {
                resolvedArgs: resolvedArgs
              });
            case 24:
            case "end":
              return _context4.stop();
          }
        }, _callee4);
      }));
      function resolveArgs(_x6, _x7, _x8) {
        return _resolveArgs.apply(this, arguments);
      }
      return resolveArgs;
    }()
  }, {
    key: "interpret",
    value: function () {
      var _interpret = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee5(ast, input, options) {
        var execution;
        return _regeneratorRuntime().wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              _context5.t0 = Object(_expression_types__WEBPACK_IMPORTED_MODULE_8__["getType"])(ast);
              _context5.next = _context5.t0 === 'expression' ? 3 : _context5.t0 === 'string' ? 8 : _context5.t0 === 'number' ? 8 : _context5.t0 === 'null' ? 8 : _context5.t0 === 'boolean' ? 8 : 9;
              break;
            case 3:
              execution = this.params.executor.createExecution(ast, this.context, options);
              execution.start(input);
              _context5.next = 7;
              return execution.result;
            case 7:
              return _context5.abrupt("return", _context5.sent);
            case 8:
              return _context5.abrupt("return", ast);
            case 9:
              throw new Error("Unknown AST object: ".concat(JSON.stringify(ast)));
            case 10:
            case "end":
              return _context5.stop();
          }
        }, _callee5, this);
      }));
      function interpret(_x9, _x10, _x11) {
        return _interpret.apply(this, arguments);
      }
      return interpret;
    }()
  }]);
  return Execution;
}();

/***/ }),

/***/ "./common/execution/execution_contract.ts":
/*!************************************************!*\
  !*** ./common/execution/execution_contract.ts ***!
  \************************************************/
/*! exports provided: ExecutionContract */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExecutionContract", function() { return ExecutionContract; });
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

/**
 * `ExecutionContract` is a wrapper around `Execution` class. It provides the
 * same functionality but does not expose Expressions plugin internals.
 */
var ExecutionContract = /*#__PURE__*/function () {
  function ExecutionContract(execution) {
    var _this = this;
    _classCallCheck(this, ExecutionContract);
    this.execution = execution;
    /**
     * Cancel the execution of the expression. This will set abort signal
     * (available in execution context) to aborted state, letting expression
     * functions to stop their execution.
     */
    _defineProperty(this, "cancel", function () {
      _this.execution.cancel();
    });
    /**
     * Returns the final output of expression, if any error happens still
     * wraps that error into `ExpressionValueError` type and returns that.
     * This function never throws.
     */
    _defineProperty(this, "getData", /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            _context.prev = 0;
            _context.next = 3;
            return _this.execution.result;
          case 3:
            return _context.abrupt("return", _context.sent);
          case 6:
            _context.prev = 6;
            _context.t0 = _context["catch"](0);
            return _context.abrupt("return", {
              type: 'error',
              error: {
                type: _context.t0.type,
                message: _context.t0.message,
                stack: _context.t0.stack
              }
            });
          case 9:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[0, 6]]);
    })));
    /**
     * Get string representation of the expression. Returns the original string
     * if execution was started from a string. If execution was started from an
     * AST this method returns a string generated from AST.
     */
    _defineProperty(this, "getExpression", function () {
      return _this.execution.expression;
    });
    /**
     * Get AST used to execute the expression.
     */
    _defineProperty(this, "getAst", function () {
      return _this.execution.state.get().ast;
    });
    /**
     * Get Inspector adapters provided to all functions of expression through
     * execution context.
     */
    _defineProperty(this, "inspect", function () {
      return _this.execution.inspectorAdapters;
    });
  }
  _createClass(ExecutionContract, [{
    key: "isPending",
    get: function get() {
      var state = this.execution.state.get().state;
      var finished = state === 'error' || state === 'result';
      return !finished;
    }
  }]);
  return ExecutionContract;
}();

/***/ }),

/***/ "./common/execution/index.ts":
/*!***********************************!*\
  !*** ./common/execution/index.ts ***!
  \***********************************/
/*! exports provided: executionPureTransitions, createExecutionContainer, Execution, ExecutionContract */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./types */ "./common/execution/types.ts");
/* empty/unused harmony star reexport *//* harmony import */ var _container__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./container */ "./common/execution/container.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "executionPureTransitions", function() { return _container__WEBPACK_IMPORTED_MODULE_1__["executionPureTransitions"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createExecutionContainer", function() { return _container__WEBPACK_IMPORTED_MODULE_1__["createExecutionContainer"]; });

/* harmony import */ var _execution__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./execution */ "./common/execution/execution.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Execution", function() { return _execution__WEBPACK_IMPORTED_MODULE_2__["Execution"]; });

/* harmony import */ var _execution_contract__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./execution_contract */ "./common/execution/execution_contract.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExecutionContract", function() { return _execution_contract__WEBPACK_IMPORTED_MODULE_3__["ExecutionContract"]; });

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

/***/ "./common/execution/types.ts":
/*!***********************************!*\
  !*** ./common/execution/types.ts ***!
  \***********************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./common/executor/container.ts":
/*!**************************************!*\
  !*** ./common/executor/container.ts ***!
  \**************************************/
/*! exports provided: defaultState, pureTransitions, pureSelectors, createExecutorContainer */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "defaultState", function() { return defaultState; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "pureTransitions", function() { return pureTransitions; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "pureSelectors", function() { return pureSelectors; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createExecutorContainer", function() { return createExecutorContainer; });
/* harmony import */ var _opensearch_dashboards_utils_common_state_containers__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../opensearch_dashboards_utils/common/state_containers */ "plugin/opensearchDashboardsUtils/common/state_containers");
/* harmony import */ var _opensearch_dashboards_utils_common_state_containers__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_utils_common_state_containers__WEBPACK_IMPORTED_MODULE_0__);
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


var defaultState = {
  functions: {},
  types: {},
  context: {}
};
var pureTransitions = {
  addFunction: function addFunction(state) {
    return function (fn) {
      return _objectSpread(_objectSpread({}, state), {}, {
        functions: _objectSpread(_objectSpread({}, state.functions), {}, _defineProperty({}, fn.name, fn))
      });
    };
  },
  addType: function addType(state) {
    return function (type) {
      return _objectSpread(_objectSpread({}, state), {}, {
        types: _objectSpread(_objectSpread({}, state.types), {}, _defineProperty({}, type.name, type))
      });
    };
  },
  extendContext: function extendContext(state) {
    return function (extraContext) {
      return _objectSpread(_objectSpread({}, state), {}, {
        context: _objectSpread(_objectSpread({}, state.context), extraContext)
      });
    };
  }
};
var pureSelectors = {
  getFunction: function getFunction(state) {
    return function (id) {
      return state.functions[id] || null;
    };
  },
  getType: function getType(state) {
    return function (id) {
      return state.types[id] || null;
    };
  },
  getContext: function getContext(_ref) {
    var context = _ref.context;
    return function () {
      return context;
    };
  }
};
var createExecutorContainer = function createExecutorContainer() {
  var state = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : defaultState;
  var container = Object(_opensearch_dashboards_utils_common_state_containers__WEBPACK_IMPORTED_MODULE_0__["createStateContainer"])(state, pureTransitions, pureSelectors);
  return container;
};

/***/ }),

/***/ "./common/executor/executor.ts":
/*!*************************************!*\
  !*** ./common/executor/executor.ts ***!
  \*************************************/
/*! exports provided: TypesRegistry, FunctionsRegistry, Executor */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TypesRegistry", function() { return TypesRegistry; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FunctionsRegistry", function() { return FunctionsRegistry; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Executor", function() { return Executor; });
/* harmony import */ var _container__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./container */ "./common/executor/container.ts");
/* harmony import */ var _expression_functions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../expression_functions */ "./common/expression_functions/index.ts");
/* harmony import */ var _execution_execution__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../execution/execution */ "./common/execution/execution.ts");
/* harmony import */ var _expression_types_expression_type__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../expression_types/expression_type */ "./common/expression_types/expression_type.ts");
/* harmony import */ var _expression_types_specs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../expression_types/specs */ "./common/expression_types/specs/index.ts");
/* harmony import */ var _expression_functions_specs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../expression_functions/specs */ "./common/expression_functions/specs/index.ts");
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it["return"] != null) it["return"](); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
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

/* eslint-disable max-classes-per-file */







var TypesRegistry = /*#__PURE__*/function () {
  function TypesRegistry(executor) {
    _classCallCheck(this, TypesRegistry);
    this.executor = executor;
  }
  _createClass(TypesRegistry, [{
    key: "register",
    value: function register(typeDefinition) {
      this.executor.registerType(typeDefinition);
    }
  }, {
    key: "get",
    value: function get(id) {
      return this.executor.state.selectors.getType(id);
    }
  }, {
    key: "toJS",
    value: function toJS() {
      return this.executor.getTypes();
    }
  }, {
    key: "toArray",
    value: function toArray() {
      return Object.values(this.toJS());
    }
  }]);
  return TypesRegistry;
}();
var FunctionsRegistry = /*#__PURE__*/function () {
  function FunctionsRegistry(executor) {
    _classCallCheck(this, FunctionsRegistry);
    this.executor = executor;
  }
  _createClass(FunctionsRegistry, [{
    key: "register",
    value: function register(functionDefinition) {
      this.executor.registerFunction(functionDefinition);
    }
  }, {
    key: "get",
    value: function get(id) {
      return this.executor.state.selectors.getFunction(id);
    }
  }, {
    key: "toJS",
    value: function toJS() {
      return this.executor.getFunctions();
    }
  }, {
    key: "toArray",
    value: function toArray() {
      return Object.values(this.toJS());
    }
  }]);
  return FunctionsRegistry;
}();
var Executor = /*#__PURE__*/function () {
  function Executor(state) {
    _classCallCheck(this, Executor);
    _defineProperty(this, "state", void 0);
    /**
     * @deprecated
     */
    _defineProperty(this, "functions", void 0);
    /**
     * @deprecated
     */
    _defineProperty(this, "types", void 0);
    this.state = Object(_container__WEBPACK_IMPORTED_MODULE_0__["createExecutorContainer"])(state);
    this.functions = new FunctionsRegistry(this);
    this.types = new TypesRegistry(this);
  }
  _createClass(Executor, [{
    key: "registerFunction",
    value: function registerFunction(functionDefinition) {
      var fn = new _expression_functions__WEBPACK_IMPORTED_MODULE_1__["ExpressionFunction"](_typeof(functionDefinition) === 'object' ? functionDefinition : functionDefinition());
      this.state.transitions.addFunction(fn);
    }
  }, {
    key: "getFunction",
    value: function getFunction(name) {
      return this.state.get().functions[name];
    }
  }, {
    key: "getFunctions",
    value: function getFunctions() {
      return _objectSpread({}, this.state.get().functions);
    }
  }, {
    key: "registerType",
    value: function registerType(typeDefinition) {
      var type = new _expression_types_expression_type__WEBPACK_IMPORTED_MODULE_3__["ExpressionType"](_typeof(typeDefinition) === 'object' ? typeDefinition : typeDefinition());
      this.state.transitions.addType(type);
    }
  }, {
    key: "getType",
    value: function getType(name) {
      return this.state.get().types[name];
    }
  }, {
    key: "getTypes",
    value: function getTypes() {
      return _objectSpread({}, this.state.get().types);
    }
  }, {
    key: "extendContext",
    value: function extendContext(extraContext) {
      this.state.transitions.extendContext(extraContext);
    }
  }, {
    key: "context",
    get: function get() {
      return this.state.selectors.getContext();
    }

    /**
     * Execute expression and return result.
     *
     * @param ast Expression AST or a string representing expression.
     * @param input Initial input to the first expression function.
     * @param context Extra global context object that will be merged into the
     *    expression global context object that is provided to each function to allow side-effects.
     */
  }, {
    key: "run",
    value: function () {
      var _run = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(ast, input, context) {
        var execution;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              execution = this.createExecution(ast, context);
              execution.start(input);
              _context.next = 4;
              return execution.result;
            case 4:
              return _context.abrupt("return", _context.sent);
            case 5:
            case "end":
              return _context.stop();
          }
        }, _callee, this);
      }));
      function run(_x, _x2, _x3) {
        return _run.apply(this, arguments);
      }
      return run;
    }()
  }, {
    key: "createExecution",
    value: function createExecution(ast) {
      var context = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var _ref = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {},
        debug = _ref.debug;
      var params = {
        executor: this,
        context: _objectSpread(_objectSpread({}, this.context), context),
        debug: debug
      };
      if (typeof ast === 'string') params.expression = ast;else params.ast = ast;
      var execution = new _execution_execution__WEBPACK_IMPORTED_MODULE_2__["Execution"](params);
      return execution;
    }
  }, {
    key: "fork",
    value: function fork() {
      var initialState = this.state.get();
      var fork = new Executor(initialState);

      /**
       * Synchronize registry state - make any new types, functions and context
       * also available in the forked instance of `Executor`.
       */
      this.state.state$.subscribe(function (_ref2) {
        var types = _ref2.types,
          functions = _ref2.functions,
          context = _ref2.context;
        var state = fork.state.get();
        fork.state.set(_objectSpread(_objectSpread({}, state), {}, {
          types: _objectSpread(_objectSpread({}, types), state.types),
          functions: _objectSpread(_objectSpread({}, functions), state.functions),
          context: _objectSpread(_objectSpread({}, context), state.context)
        }));
      });
      return fork;
    }
  }], [{
    key: "createWithDefaults",
    value: function createWithDefaults(state) {
      var executor = new Executor(state);
      var _iterator = _createForOfIteratorHelper(_expression_types_specs__WEBPACK_IMPORTED_MODULE_4__["typeSpecs"]),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var type = _step.value;
          executor.registerType(type);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      var _iterator2 = _createForOfIteratorHelper(_expression_functions_specs__WEBPACK_IMPORTED_MODULE_5__["functionSpecs"]),
        _step2;
      try {
        for (_iterator2.s(); !(_step2 = _iterator2.n()).done;) {
          var func = _step2.value;
          executor.registerFunction(func);
        }
      } catch (err) {
        _iterator2.e(err);
      } finally {
        _iterator2.f();
      }
      return executor;
    }
  }]);
  return Executor;
}();

/***/ }),

/***/ "./common/executor/index.ts":
/*!**********************************!*\
  !*** ./common/executor/index.ts ***!
  \**********************************/
/*! exports provided: defaultState, pureTransitions, pureSelectors, createExecutorContainer, TypesRegistry, FunctionsRegistry, Executor */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _container__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./container */ "./common/executor/container.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "defaultState", function() { return _container__WEBPACK_IMPORTED_MODULE_0__["defaultState"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "pureTransitions", function() { return _container__WEBPACK_IMPORTED_MODULE_0__["pureTransitions"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "pureSelectors", function() { return _container__WEBPACK_IMPORTED_MODULE_0__["pureSelectors"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createExecutorContainer", function() { return _container__WEBPACK_IMPORTED_MODULE_0__["createExecutorContainer"]; });

/* harmony import */ var _executor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./executor */ "./common/executor/executor.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TypesRegistry", function() { return _executor__WEBPACK_IMPORTED_MODULE_1__["TypesRegistry"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FunctionsRegistry", function() { return _executor__WEBPACK_IMPORTED_MODULE_1__["FunctionsRegistry"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Executor", function() { return _executor__WEBPACK_IMPORTED_MODULE_1__["Executor"]; });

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

/***/ "./common/expression_functions/arguments.ts":
/*!**************************************************!*\
  !*** ./common/expression_functions/arguments.ts ***!
  \**************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./common/expression_functions/expression_function.ts":
/*!************************************************************!*\
  !*** ./common/expression_functions/expression_function.ts ***!
  \************************************************************/
/*! exports provided: ExpressionFunction */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExpressionFunction", function() { return ExpressionFunction; });
/* harmony import */ var _expression_function_parameter__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./expression_function_parameter */ "./common/expression_functions/expression_function_parameter.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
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


var ExpressionFunction = /*#__PURE__*/_createClass(function ExpressionFunction(functionDefinition) {
  var _this = this;
  _classCallCheck(this, ExpressionFunction);
  /**
   * Name of function
   */
  _defineProperty(this, "name", void 0);
  /**
   * Aliases that can be used instead of `name`.
   */
  _defineProperty(this, "aliases", void 0);
  /**
   * Return type of function. This SHOULD be supplied. We use it for UI
   * and autocomplete hinting. We may also use it for optimizations in
   * the future.
   */
  _defineProperty(this, "type", void 0);
  /**
   * Function to run function (context, args)
   */
  _defineProperty(this, "fn", void 0);
  /**
   * A short help text.
   */
  _defineProperty(this, "help", void 0);
  /**
   * Specification of expression function parameters.
   */
  _defineProperty(this, "args", {});
  /**
   * Type of inputs that this function supports.
   */
  _defineProperty(this, "inputTypes", void 0);
  _defineProperty(this, "accepts", function (type) {
    // If you don't tell us input types, we'll assume you don't care what you get.
    if (!_this.inputTypes) return true;
    return _this.inputTypes.indexOf(type) > -1;
  });
  var name = functionDefinition.name,
    _type = functionDefinition.type,
    aliases = functionDefinition.aliases,
    fn = functionDefinition.fn,
    help = functionDefinition.help,
    args = functionDefinition.args,
    inputTypes = functionDefinition.inputTypes,
    context = functionDefinition.context;
  this.name = name;
  this.type = _type;
  this.aliases = aliases || [];
  this.fn = function (input, params, handlers) {
    return Promise.resolve(fn(input, params, handlers));
  };
  this.help = help || '';
  this.inputTypes = inputTypes || (context === null || context === void 0 ? void 0 : context.types);
  for (var _i = 0, _Object$entries = Object.entries(args || {}); _i < _Object$entries.length; _i++) {
    var _Object$entries$_i = _slicedToArray(_Object$entries[_i], 2),
      key = _Object$entries$_i[0],
      arg = _Object$entries$_i[1];
    this.args[key] = new _expression_function_parameter__WEBPACK_IMPORTED_MODULE_0__["ExpressionFunctionParameter"](key, arg);
  }
});

/***/ }),

/***/ "./common/expression_functions/expression_function_parameter.ts":
/*!**********************************************************************!*\
  !*** ./common/expression_functions/expression_function_parameter.ts ***!
  \**********************************************************************/
/*! exports provided: ExpressionFunctionParameter */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExpressionFunctionParameter", function() { return ExpressionFunctionParameter; });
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

var ExpressionFunctionParameter = /*#__PURE__*/function () {
  function ExpressionFunctionParameter(name, arg) {
    _classCallCheck(this, ExpressionFunctionParameter);
    _defineProperty(this, "name", void 0);
    _defineProperty(this, "required", void 0);
    _defineProperty(this, "help", void 0);
    _defineProperty(this, "types", void 0);
    _defineProperty(this, "default", void 0);
    _defineProperty(this, "aliases", void 0);
    _defineProperty(this, "multi", void 0);
    _defineProperty(this, "resolve", void 0);
    _defineProperty(this, "options", void 0);
    var required = arg.required,
      help = arg.help,
      types = arg.types,
      aliases = arg.aliases,
      multi = arg.multi,
      resolve = arg.resolve,
      options = arg.options;
    if (name === '_') {
      throw Error('Arg names must not be _. Use it in aliases instead.');
    }
    this.name = name;
    this.required = !!required;
    this.help = help || '';
    this.types = types || [];
    this["default"] = arg["default"];
    this.aliases = aliases || [];
    this.multi = !!multi;
    this.resolve = resolve == null ? true : resolve;
    this.options = options || [];
  }
  _createClass(ExpressionFunctionParameter, [{
    key: "accepts",
    value: function accepts(type) {
      if (!this.types.length) return true;
      return this.types.indexOf(type) > -1;
    }
  }]);
  return ExpressionFunctionParameter;
}();

/***/ }),

/***/ "./common/expression_functions/index.ts":
/*!**********************************************!*\
  !*** ./common/expression_functions/index.ts ***!
  \**********************************************/
/*! exports provided: ExpressionFunctionParameter, ExpressionFunction, functionSpecs, clog, font, opensearchDashboards, opensearchDashboardsContextFunction, variableSet, variable, theme */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./types */ "./common/expression_functions/types.ts");
/* empty/unused harmony star reexport *//* harmony import */ var _arguments__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./arguments */ "./common/expression_functions/arguments.ts");
/* empty/unused harmony star reexport *//* harmony import */ var _expression_function_parameter__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./expression_function_parameter */ "./common/expression_functions/expression_function_parameter.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionFunctionParameter", function() { return _expression_function_parameter__WEBPACK_IMPORTED_MODULE_2__["ExpressionFunctionParameter"]; });

/* harmony import */ var _expression_function__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./expression_function */ "./common/expression_functions/expression_function.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionFunction", function() { return _expression_function__WEBPACK_IMPORTED_MODULE_3__["ExpressionFunction"]; });

/* harmony import */ var _specs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./specs */ "./common/expression_functions/specs/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "functionSpecs", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["functionSpecs"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "clog", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["clog"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "font", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["font"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "opensearchDashboards", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["opensearchDashboards"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "opensearchDashboardsContextFunction", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["opensearchDashboardsContextFunction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "variableSet", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["variableSet"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "variable", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["variable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "theme", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["theme"]; });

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

/***/ "./common/expression_functions/specs/clog.ts":
/*!***************************************************!*\
  !*** ./common/expression_functions/specs/clog.ts ***!
  \***************************************************/
/*! exports provided: clog */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "clog", function() { return clog; });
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

var clog = {
  name: 'clog',
  args: {},
  help: 'Outputs the context to the console',
  fn: function fn(input) {
    // eslint-disable-next-line no-console
    console.log(input);
    return input;
  }
};

/***/ }),

/***/ "./common/expression_functions/specs/font.ts":
/*!***************************************************!*\
  !*** ./common/expression_functions/specs/font.ts ***!
  \***************************************************/
/*! exports provided: font */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "font", function() { return font; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _fonts__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../fonts */ "./common/fonts.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../types */ "./common/types/index.ts");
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




var dashify = function dashify(str) {
  return str.trim().replace(/([a-z])([A-Z])/g, '$1-$2').replace(/\W/g, function (m) {
    return /[À-ž]/.test(m) ? m : '-';
  }).replace(/^-+|-+$/g, '').toLowerCase();
};
var inlineStyle = function inlineStyle(obj) {
  if (!obj) return '';
  var styles = Object.keys(obj).map(function (key) {
    var prop = dashify(key);
    var line = prop.concat(':').concat(String(obj[key]));
    return line;
  });
  return styles.join(';');
};
var font = {
  name: 'font',
  aliases: [],
  type: 'style',
  help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.fontHelpText', {
    defaultMessage: 'Create a font style.'
  }),
  inputTypes: ['null'],
  args: {
    align: {
      "default": '{ theme "font.align" default="left" }',
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.font.args.alignHelpText', {
        defaultMessage: 'The horizontal text alignment.'
      }),
      options: Object.values(_types__WEBPACK_IMPORTED_MODULE_2__["TextAlignment"]),
      types: ['string']
    },
    color: {
      "default": "{ theme \"font.color\" }",
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.font.args.colorHelpText', {
        defaultMessage: 'The text color.'
      }),
      types: ['string']
    },
    family: {
      "default": "{ theme \"font.family\" default=\"".concat(_fonts__WEBPACK_IMPORTED_MODULE_1__["openSans"].value, "\" }"),
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.font.args.familyHelpText', {
        defaultMessage: 'An acceptable {css} web font string',
        values: {
          css: 'CSS'
        }
      }),
      types: ['string']
    },
    italic: {
      "default": "{ theme \"font.italic\" default=false }",
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.font.args.italicHelpText', {
        defaultMessage: 'Italicize the text?'
      }),
      options: [true, false],
      types: ['boolean']
    },
    lHeight: {
      "default": "{ theme \"font.lHeight\" }",
      aliases: ['lineHeight'],
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.font.args.lHeightHelpText', {
        defaultMessage: 'The line height in pixels'
      }),
      types: ['number', 'null']
    },
    size: {
      "default": "{ theme \"font.size\" default=14 }",
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.font.args.sizeHelpText', {
        defaultMessage: 'The font size in pixels'
      }),
      types: ['number']
    },
    underline: {
      "default": "{ theme \"font.underline\" default=false }",
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.font.args.underlineHelpText', {
        defaultMessage: 'Underline the text?'
      }),
      options: [true, false],
      types: ['boolean']
    },
    weight: {
      "default": "{ theme \"font.weight\" default=\"normal\" }",
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.font.args.weightHelpText', {
        defaultMessage: 'The font weight. For example, {list}, or {end}.',
        values: {
          list: Object.values(_types__WEBPACK_IMPORTED_MODULE_2__["FontWeight"]).slice(0, -1).map(function (weight) {
            return "`\"".concat(weight, "\"`");
          }).join(', '),
          end: "`\"".concat(Object.values(_types__WEBPACK_IMPORTED_MODULE_2__["FontWeight"]).slice(-1)[0], "\"`")
        }
      }),
      options: Object.values(_types__WEBPACK_IMPORTED_MODULE_2__["FontWeight"]),
      types: ['string']
    }
  },
  fn: function fn(input, args) {
    if (!Object.values(_types__WEBPACK_IMPORTED_MODULE_2__["FontWeight"]).includes(args.weight)) {
      throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.font.invalidFontWeightErrorMessage', {
        defaultMessage: "Invalid font weight: '{weight}'",
        values: {
          weight: args.weight
        }
      }));
    }
    if (!Object.values(_types__WEBPACK_IMPORTED_MODULE_2__["TextAlignment"]).includes(args.align)) {
      throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.font.invalidTextAlignmentErrorMessage', {
        defaultMessage: "Invalid text alignment: '{align}'",
        values: {
          align: args.align
        }
      }));
    }

    // the line height shouldn't ever be lower than the size, and apply as a
    // pixel setting
    var lineHeight = args.lHeight != null ? "".concat(args.lHeight, "px") : '1';
    var spec = {
      fontFamily: args.family,
      fontWeight: args.weight,
      fontStyle: args.italic ? _types__WEBPACK_IMPORTED_MODULE_2__["FontStyle"].ITALIC : _types__WEBPACK_IMPORTED_MODULE_2__["FontStyle"].NORMAL,
      textDecoration: args.underline ? _types__WEBPACK_IMPORTED_MODULE_2__["TextDecoration"].UNDERLINE : _types__WEBPACK_IMPORTED_MODULE_2__["TextDecoration"].NONE,
      textAlign: args.align,
      fontSize: "".concat(args.size, "px"),
      // apply font size as a pixel setting
      lineHeight: lineHeight // apply line height as a pixel setting
    };

    // conditionally apply styles based on input
    if (args.color) {
      spec.color = args.color;
    }
    return {
      type: 'style',
      spec: spec,
      css: inlineStyle(spec)
    };
  }
};

/***/ }),

/***/ "./common/expression_functions/specs/index.ts":
/*!****************************************************!*\
  !*** ./common/expression_functions/specs/index.ts ***!
  \****************************************************/
/*! exports provided: functionSpecs, clog, font, opensearchDashboards, opensearchDashboardsContextFunction, variableSet, variable, theme */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "functionSpecs", function() { return functionSpecs; });
/* harmony import */ var _clog__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./clog */ "./common/expression_functions/specs/clog.ts");
/* harmony import */ var _font__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./font */ "./common/expression_functions/specs/font.ts");
/* harmony import */ var _opensearch_dashboards__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./opensearch_dashboards */ "./common/expression_functions/specs/opensearch_dashboards.ts");
/* harmony import */ var _opensearch_dashboards_context__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./opensearch_dashboards_context */ "./common/expression_functions/specs/opensearch_dashboards_context.ts");
/* harmony import */ var _var_set__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./var_set */ "./common/expression_functions/specs/var_set.ts");
/* harmony import */ var _var__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./var */ "./common/expression_functions/specs/var.ts");
/* harmony import */ var _theme__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./theme */ "./common/expression_functions/specs/theme.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "clog", function() { return _clog__WEBPACK_IMPORTED_MODULE_0__["clog"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "font", function() { return _font__WEBPACK_IMPORTED_MODULE_1__["font"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "opensearchDashboards", function() { return _opensearch_dashboards__WEBPACK_IMPORTED_MODULE_2__["opensearchDashboards"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "opensearchDashboardsContextFunction", function() { return _opensearch_dashboards_context__WEBPACK_IMPORTED_MODULE_3__["opensearchDashboardsContextFunction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "variableSet", function() { return _var_set__WEBPACK_IMPORTED_MODULE_4__["variableSet"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "variable", function() { return _var__WEBPACK_IMPORTED_MODULE_5__["variable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "theme", function() { return _theme__WEBPACK_IMPORTED_MODULE_6__["theme"]; });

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








var functionSpecs = [_clog__WEBPACK_IMPORTED_MODULE_0__["clog"], _font__WEBPACK_IMPORTED_MODULE_1__["font"], _opensearch_dashboards__WEBPACK_IMPORTED_MODULE_2__["opensearchDashboards"], _opensearch_dashboards_context__WEBPACK_IMPORTED_MODULE_3__["opensearchDashboardsContextFunction"], _var_set__WEBPACK_IMPORTED_MODULE_4__["variableSet"], _var__WEBPACK_IMPORTED_MODULE_5__["variable"], _theme__WEBPACK_IMPORTED_MODULE_6__["theme"]];








/***/ }),

/***/ "./common/expression_functions/specs/opensearch_dashboards.ts":
/*!********************************************************************!*\
  !*** ./common/expression_functions/specs/opensearch_dashboards.ts ***!
  \********************************************************************/
/*! exports provided: opensearchDashboards */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "opensearchDashboards", function() { return opensearchDashboards; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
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


var toArray = function toArray(query) {
  return !query ? [] : Array.isArray(query) ? query : [query];
};
var opensearchDashboards = {
  name: 'opensearchDashboards',
  type: 'opensearch_dashboards_context',
  inputTypes: ['opensearch_dashboards_context', 'null'],
  help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.opensearchDashboards.help', {
    defaultMessage: 'Gets OpenSearch Dashboards global context'
  }),
  args: {},
  fn: function fn(input, _, _ref) {
    var _ref$search = _ref.search,
      search = _ref$search === void 0 ? {} : _ref$search;
    var output = _objectSpread(_objectSpread({}, input), {}, {
      type: 'opensearch_dashboards_context',
      query: [].concat(_toConsumableArray(toArray(search.query)), _toConsumableArray(toArray((input || {}).query))),
      filters: [].concat(_toConsumableArray(search.filters || []), _toConsumableArray((input || {}).filters || [])),
      timeRange: search.timeRange || (input ? input.timeRange : undefined)
    });
    return output;
  }
};

/***/ }),

/***/ "./common/expression_functions/specs/opensearch_dashboards_context.ts":
/*!****************************************************************************!*\
  !*** ./common/expression_functions/specs/opensearch_dashboards_context.ts ***!
  \****************************************************************************/
/*! exports provided: opensearchDashboardsContextFunction */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "opensearchDashboardsContextFunction", function() { return opensearchDashboardsContextFunction; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _data_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../data/common */ "plugin/data/common");
/* harmony import */ var _data_common__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_data_common__WEBPACK_IMPORTED_MODULE_2__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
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




var getParsedValue = function getParsedValue(data, defaultValue) {
  return typeof data === 'string' && data.length ? JSON.parse(data) || defaultValue : defaultValue;
};
var mergeQueries = function mergeQueries() {
  var first = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [];
  var second = arguments.length > 1 ? arguments[1] : undefined;
  return Object(lodash__WEBPACK_IMPORTED_MODULE_0__["uniqBy"])([].concat(_toConsumableArray(Array.isArray(first) ? first : [first]), _toConsumableArray(Array.isArray(second) ? second : [second])), function (n) {
    return JSON.stringify(n.query);
  });
};
var opensearchDashboardsContextFunction = {
  name: 'opensearch_dashboards_context',
  type: 'opensearch_dashboards_context',
  inputTypes: ['opensearch_dashboards_context', 'null'],
  help: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('expressions.functions.opensearch_dashboards_context.help', {
    defaultMessage: 'Updates opensearch dashboards global context'
  }),
  args: {
    q: {
      types: ['string', 'null'],
      aliases: ['query', '_'],
      "default": null,
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('expressions.functions.opensearch_dashboards_context.q.help', {
        defaultMessage: 'Specify OpenSearch Dashboards free form text query'
      })
    },
    filters: {
      types: ['string', 'null'],
      "default": '"[]"',
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('expressions.functions.opensearch_dashboards_context.filters.help', {
        defaultMessage: 'Specify OpenSearch Dashboards generic filters'
      })
    },
    timeRange: {
      types: ['string', 'null'],
      "default": null,
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('expressions.functions.opensearch_dashboards_context.timeRange.help', {
        defaultMessage: 'Specify OpenSearch Dashboards time range filter'
      })
    },
    savedSearchId: {
      types: ['string', 'null'],
      "default": null,
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('expressions.functions.opensearch_dashboards_context.savedSearchId.help', {
        defaultMessage: 'Specify saved search ID to be used for queries and filters'
      })
    }
  },
  fn: function fn(input, args, _ref) {
    return _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
      var getSavedObject, timeRange, queries, filters, obj, search, _getParsedValue, query, filter;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            getSavedObject = _ref.getSavedObject;
            timeRange = getParsedValue(args.timeRange, input === null || input === void 0 ? void 0 : input.timeRange);
            queries = mergeQueries(input === null || input === void 0 ? void 0 : input.query, getParsedValue(args === null || args === void 0 ? void 0 : args.q, []));
            filters = [].concat(_toConsumableArray((input === null || input === void 0 ? void 0 : input.filters) || []), _toConsumableArray(getParsedValue(args === null || args === void 0 ? void 0 : args.filters, [])));
            if (!args.savedSearchId) {
              _context.next = 14;
              break;
            }
            if (!(typeof getSavedObject !== 'function')) {
              _context.next = 7;
              break;
            }
            throw new Error('"getSavedObject" function not available in execution context. ' + 'When you execute expression you need to add extra execution context ' + 'as the third argument and provide "getSavedObject" implementation.');
          case 7:
            _context.next = 9;
            return getSavedObject('search', args.savedSearchId);
          case 9:
            obj = _context.sent;
            search = obj.attributes.kibanaSavedObjectMeta;
            _getParsedValue = getParsedValue(search.searchSourceJSON, {}), query = _getParsedValue.query, filter = _getParsedValue.filter;
            if (query) {
              queries = mergeQueries(queries, query);
            }
            if (filter) {
              filters = [].concat(_toConsumableArray(filters), _toConsumableArray(Array.isArray(filter) ? filter : [filter]));
            }
          case 14:
            return _context.abrupt("return", {
              type: 'opensearch_dashboards_context',
              query: queries,
              filters: Object(_data_common__WEBPACK_IMPORTED_MODULE_2__["uniqFilters"])(filters).filter(function (f) {
                var _f$meta;
                return !((_f$meta = f.meta) !== null && _f$meta !== void 0 && _f$meta.disabled);
              }),
              timeRange: timeRange
            });
          case 15:
          case "end":
            return _context.stop();
        }
      }, _callee);
    }))();
  }
};

/***/ }),

/***/ "./common/expression_functions/specs/theme.ts":
/*!****************************************************!*\
  !*** ./common/expression_functions/specs/theme.ts ***!
  \****************************************************/
/*! exports provided: theme */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "theme", function() { return theme; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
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



var theme = {
  name: 'theme',
  aliases: [],
  help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.themeHelpText', {
    defaultMessage: 'Reads a theme setting.'
  }),
  inputTypes: ['null'],
  args: {
    variable: {
      aliases: ['_'],
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.theme.args.variableHelpText', {
        defaultMessage: 'Name of the theme variable to read.'
      }),
      required: true,
      types: ['string']
    },
    "default": {
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.theme.args.defaultHelpText', {
        defaultMessage: 'default value in case theming info is not available.'
      })
    }
  },
  fn: function fn(input, args, handlers) {
    // currently we use variable `theme`, but external theme service would be preferable
    var vars = handlers.variables.theme || {};
    return Object(lodash__WEBPACK_IMPORTED_MODULE_1__["get"])(vars, args.variable, args["default"]);
  }
};

/***/ }),

/***/ "./common/expression_functions/specs/var.ts":
/*!**************************************************!*\
  !*** ./common/expression_functions/specs/var.ts ***!
  \**************************************************/
/*! exports provided: variable */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "variable", function() { return variable; });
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


var variable = {
  name: 'var',
  help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.var.help', {
    defaultMessage: 'Updates the OpenSearch Dashboards global context.'
  }),
  args: {
    name: {
      types: ['string'],
      aliases: ['_'],
      required: true,
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.var.name.help', {
        defaultMessage: 'Specify the name of the variable.'
      })
    }
  },
  fn: function fn(input, args, context) {
    var variables = context.variables;
    return variables[args.name];
  }
};

/***/ }),

/***/ "./common/expression_functions/specs/var_set.ts":
/*!******************************************************!*\
  !*** ./common/expression_functions/specs/var_set.ts ***!
  \******************************************************/
/*! exports provided: variableSet */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "variableSet", function() { return variableSet; });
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


var variableSet = {
  name: 'var_set',
  help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.varset.help', {
    defaultMessage: 'Updates the OpenSearch Dashboards global context.'
  }),
  args: {
    name: {
      types: ['string'],
      aliases: ['_'],
      required: true,
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.varset.name.help', {
        defaultMessage: 'Specify the name of the variable.'
      })
    },
    value: {
      aliases: ['val'],
      help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.functions.varset.val.help', {
        defaultMessage: 'Specify the value for the variable. When unspecified, the input context is used.'
      })
    }
  },
  fn: function fn(input, args, context) {
    var variables = context.variables;
    variables[args.name] = args.value === undefined ? input : args.value;
    return input;
  }
};

/***/ }),

/***/ "./common/expression_functions/types.ts":
/*!**********************************************!*\
  !*** ./common/expression_functions/types.ts ***!
  \**********************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./common/expression_renderers/expression_renderer.ts":
/*!************************************************************!*\
  !*** ./common/expression_renderers/expression_renderer.ts ***!
  \************************************************************/
/*! exports provided: ExpressionRenderer */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExpressionRenderer", function() { return ExpressionRenderer; });
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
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

var ExpressionRenderer = /*#__PURE__*/_createClass(function ExpressionRenderer(config) {
  _classCallCheck(this, ExpressionRenderer);
  _defineProperty(this, "name", void 0);
  _defineProperty(this, "displayName", void 0);
  _defineProperty(this, "help", void 0);
  _defineProperty(this, "validate", void 0);
  _defineProperty(this, "reuseDomNode", void 0);
  _defineProperty(this, "render", void 0);
  var name = config.name,
    displayName = config.displayName,
    help = config.help,
    validate = config.validate,
    reuseDomNode = config.reuseDomNode,
    render = config.render;
  this.name = name;
  this.displayName = displayName || name;
  this.help = help || '';
  this.validate = validate || function () {};
  this.reuseDomNode = Boolean(reuseDomNode);
  this.render = render;
});

/***/ }),

/***/ "./common/expression_renderers/expression_renderer_registry.ts":
/*!*********************************************************************!*\
  !*** ./common/expression_renderers/expression_renderer_registry.ts ***!
  \*********************************************************************/
/*! exports provided: ExpressionRendererRegistry */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExpressionRendererRegistry", function() { return ExpressionRendererRegistry; });
/* harmony import */ var _expression_renderer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./expression_renderer */ "./common/expression_renderers/expression_renderer.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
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


var ExpressionRendererRegistry = /*#__PURE__*/function () {
  function ExpressionRendererRegistry() {
    _classCallCheck(this, ExpressionRendererRegistry);
    _defineProperty(this, "renderers", new Map());
  }
  _createClass(ExpressionRendererRegistry, [{
    key: "register",
    value: function register(definition) {
      if (typeof definition === 'function') definition = definition();
      var renderer = new _expression_renderer__WEBPACK_IMPORTED_MODULE_0__["ExpressionRenderer"](definition);
      this.renderers.set(renderer.name, renderer);
    }
  }, {
    key: "get",
    value: function get(id) {
      return this.renderers.get(id) || null;
    }
  }, {
    key: "toJS",
    value: function toJS() {
      return this.toArray().reduce(function (acc, renderer) {
        return _objectSpread(_objectSpread({}, acc), {}, _defineProperty({}, renderer.name, renderer));
      }, {});
    }
  }, {
    key: "toArray",
    value: function toArray() {
      return _toConsumableArray(this.renderers.values());
    }
  }]);
  return ExpressionRendererRegistry;
}();

/***/ }),

/***/ "./common/expression_renderers/index.ts":
/*!**********************************************!*\
  !*** ./common/expression_renderers/index.ts ***!
  \**********************************************/
/*! exports provided: ExpressionRenderer, ExpressionRendererRegistry */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./types */ "./common/expression_renderers/types.ts");
/* empty/unused harmony star reexport *//* harmony import */ var _expression_renderer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./expression_renderer */ "./common/expression_renderers/expression_renderer.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionRenderer", function() { return _expression_renderer__WEBPACK_IMPORTED_MODULE_1__["ExpressionRenderer"]; });

/* harmony import */ var _expression_renderer_registry__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./expression_renderer_registry */ "./common/expression_renderers/expression_renderer_registry.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionRendererRegistry", function() { return _expression_renderer_registry__WEBPACK_IMPORTED_MODULE_2__["ExpressionRendererRegistry"]; });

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

/***/ "./common/expression_renderers/types.ts":
/*!**********************************************!*\
  !*** ./common/expression_renderers/types.ts ***!
  \**********************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./common/expression_types/expression_type.ts":
/*!****************************************************!*\
  !*** ./common/expression_types/expression_type.ts ***!
  \****************************************************/
/*! exports provided: ExpressionType */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExpressionType", function() { return ExpressionType; });
/* harmony import */ var _get_type__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./get_type */ "./common/expression_types/get_type.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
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


var ExpressionType = /*#__PURE__*/_createClass(function ExpressionType(definition) {
  var _this = this;
  _classCallCheck(this, ExpressionType);
  this.definition = definition;
  _defineProperty(this, "name", void 0);
  /**
   * A short help text.
   */
  _defineProperty(this, "help", void 0);
  /**
   * Type validation, useful for checking function output.
   */
  _defineProperty(this, "validate", void 0);
  _defineProperty(this, "create", void 0);
  /**
   * Optional serialization (used when passing context around client/server).
   */
  _defineProperty(this, "serialize", void 0);
  _defineProperty(this, "deserialize", void 0);
  _defineProperty(this, "getToFn", function (typeName) {
    return !_this.definition.to ? undefined : _this.definition.to[typeName] || _this.definition.to['*'];
  });
  _defineProperty(this, "getFromFn", function (typeName) {
    return !_this.definition.from ? undefined : _this.definition.from[typeName] || _this.definition.from['*'];
  });
  _defineProperty(this, "castsTo", function (value) {
    return typeof _this.getToFn(value) === 'function';
  });
  _defineProperty(this, "castsFrom", function (value) {
    return typeof _this.getFromFn(value) === 'function';
  });
  _defineProperty(this, "to", function (value, toTypeName, types) {
    var typeName = Object(_get_type__WEBPACK_IMPORTED_MODULE_0__["getType"])(value);
    if (typeName !== _this.name) {
      throw new Error("Can not cast object of type '".concat(typeName, "' using '").concat(_this.name, "'"));
    } else if (!_this.castsTo(toTypeName)) {
      throw new Error("Can not cast '".concat(typeName, "' to '").concat(toTypeName, "'"));
    }
    return _this.getToFn(toTypeName)(value, types);
  });
  _defineProperty(this, "from", function (value, types) {
    var typeName = Object(_get_type__WEBPACK_IMPORTED_MODULE_0__["getType"])(value);
    if (!_this.castsFrom(typeName)) {
      throw new Error("Can not cast '".concat(_this.name, "' from ").concat(typeName));
    }
    return _this.getFromFn(typeName)(value, types);
  });
  var name = definition.name,
    help = definition.help,
    deserialize = definition.deserialize,
    serialize = definition.serialize,
    validate = definition.validate;
  this.name = name;
  this.help = help || '';
  this.validate = validate || function () {};

  // Optional
  this.create = definition.create;
  this.serialize = serialize;
  this.deserialize = deserialize;
});

/***/ }),

/***/ "./common/expression_types/get_type.ts":
/*!*********************************************!*\
  !*** ./common/expression_types/get_type.ts ***!
  \*********************************************/
/*! exports provided: getType */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getType", function() { return getType; });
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

function getType(node) {
  if (node == null) return 'null';
  if (_typeof(node) === 'object') {
    if (!node.type) throw new Error('Objects must have a type property');
    return node.type;
  }
  return _typeof(node);
}

/***/ }),

/***/ "./common/expression_types/index.ts":
/*!******************************************!*\
  !*** ./common/expression_types/index.ts ***!
  \******************************************/
/*! exports provided: getType, serializeProvider, ExpressionType, typeSpecs, boolean, isDatatable, datatable, isExpressionValueError, error, filter, image, opensearchDashboardsContext, opensearchDashboardsDatatable, nullType, num, number, pointseries, range, render, shape, string, style */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./types */ "./common/expression_types/types.ts");
/* empty/unused harmony star reexport *//* harmony import */ var _get_type__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./get_type */ "./common/expression_types/get_type.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getType", function() { return _get_type__WEBPACK_IMPORTED_MODULE_1__["getType"]; });

/* harmony import */ var _serialize_provider__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./serialize_provider */ "./common/expression_types/serialize_provider.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "serializeProvider", function() { return _serialize_provider__WEBPACK_IMPORTED_MODULE_2__["serializeProvider"]; });

/* harmony import */ var _expression_type__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./expression_type */ "./common/expression_types/expression_type.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionType", function() { return _expression_type__WEBPACK_IMPORTED_MODULE_3__["ExpressionType"]; });

/* harmony import */ var _specs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./specs */ "./common/expression_types/specs/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "typeSpecs", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["typeSpecs"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "boolean", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["boolean"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isDatatable", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["isDatatable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "datatable", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["datatable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isExpressionValueError", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["isExpressionValueError"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "error", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["error"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "filter", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["filter"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "image", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["image"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "opensearchDashboardsContext", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["opensearchDashboardsContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "opensearchDashboardsDatatable", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["opensearchDashboardsDatatable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "nullType", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["nullType"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "num", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["num"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "number", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["number"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "pointseries", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["pointseries"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "range", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["range"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "shape", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["shape"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "string", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["string"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "style", function() { return _specs__WEBPACK_IMPORTED_MODULE_4__["style"]; });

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

/***/ "./common/expression_types/serialize_provider.ts":
/*!*******************************************************!*\
  !*** ./common/expression_types/serialize_provider.ts ***!
  \*******************************************************/
/*! exports provided: serializeProvider */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "serializeProvider", function() { return serializeProvider; });
/* harmony import */ var _get_type__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./get_type */ "./common/expression_types/get_type.ts");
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


var identity = function identity(x) {
  return x;
};
var serializeProvider = function serializeProvider(types) {
  return {
    serialize: function serialize(value) {
      return (types[Object(_get_type__WEBPACK_IMPORTED_MODULE_0__["getType"])(value)].serialize || identity)(value);
    },
    deserialize: function deserialize(value) {
      return (types[Object(_get_type__WEBPACK_IMPORTED_MODULE_0__["getType"])(value)].deserialize || identity)(value);
    }
  };
};

/***/ }),

/***/ "./common/expression_types/specs/boolean.ts":
/*!**************************************************!*\
  !*** ./common/expression_types/specs/boolean.ts ***!
  \**************************************************/
/*! exports provided: boolean */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "boolean", function() { return _boolean; });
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

var name = 'boolean';
var _boolean = {
  name: name,
  from: {
    "null": function _null() {
      return false;
    },
    number: function number(n) {
      return Boolean(n);
    },
    string: function string(s) {
      return Boolean(s);
    }
  },
  to: {
    render: function render(value) {
      var text = "".concat(value);
      return {
        type: 'render',
        as: 'text',
        value: {
          text: text
        }
      };
    },
    datatable: function datatable(value) {
      return {
        type: 'datatable',
        columns: [{
          id: 'value',
          name: 'value',
          meta: {
            type: name
          }
        }],
        rows: [{
          value: value
        }]
      };
    }
  }
};


/***/ }),

/***/ "./common/expression_types/specs/datatable.ts":
/*!****************************************************!*\
  !*** ./common/expression_types/specs/datatable.ts ***!
  \****************************************************/
/*! exports provided: isDatatable, datatable */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isDatatable", function() { return isDatatable; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "datatable", function() { return datatable; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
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



/** @internal **/

var name = 'datatable';

/**
 * A Utility function that Typescript can use to determine if an object is a Datatable.
 * @param datatable
 */
var isDatatable = function isDatatable(datatable) {
  return !!datatable && _typeof(datatable) === 'object' && datatable.type === 'datatable';
};

/**
 * This type represents the `type` of any `DatatableColumn` in a `Datatable`.
 */

/**
 * This type represents a row in a `Datatable`.
 */

/**
 * This type represents the shape of a column in a `Datatable`.
 */

/**
 * A `Datatable` in Canvas is a unique structure that represents tabulated data.
 */

var datatable = {
  name: name,
  validate: function validate(table) {
    // TODO: Check columns types. Only string, boolean, number, date, allowed for now.
    if (!table.columns) {
      throw new Error('datatable must have a columns array, even if it is empty');
    }
    if (!table.rows) {
      throw new Error('datatable must have a rows array, even if it is empty');
    }
  },
  serialize: function serialize(table) {
    var columns = table.columns,
      rows = table.rows;
    return _objectSpread(_objectSpread({}, table), {}, {
      rows: rows.map(function (row) {
        return columns.map(function (column) {
          return row[column.name];
        });
      })
    });
  },
  deserialize: function deserialize(table) {
    var columns = table.columns,
      rows = table.rows;
    return _objectSpread(_objectSpread({}, table), {}, {
      rows: rows.map(function (row) {
        return Object(lodash__WEBPACK_IMPORTED_MODULE_0__["zipObject"])(Object(lodash__WEBPACK_IMPORTED_MODULE_0__["map"])(columns, 'name'), row);
      })
    });
  },
  from: {
    "null": function _null() {
      return {
        type: name,
        meta: {},
        rows: [],
        columns: []
      };
    },
    pointseries: function pointseries(value) {
      return {
        type: name,
        meta: {},
        rows: value.rows,
        columns: Object(lodash__WEBPACK_IMPORTED_MODULE_0__["map"])(value.columns, function (val, colName) {
          return {
            id: colName,
            name: colName,
            meta: {
              type: val.type
            }
          };
        })
      };
    }
  },
  to: {
    render: function render(table) {
      return {
        type: 'render',
        as: 'table',
        value: {
          datatable: table,
          paginate: true,
          perPage: 10,
          showHeader: true
        }
      };
    },
    pointseries: function pointseries(table) {
      var validFields = ['x', 'y', 'color', 'size', 'text'];
      var columns = table.columns.filter(function (column) {
        return validFields.includes(column.id);
      });
      var rows = table.rows.map(function (row) {
        return Object(lodash__WEBPACK_IMPORTED_MODULE_0__["pick"])(row, validFields);
      });
      return {
        type: 'pointseries',
        columns: columns.reduce(function (acc, column) {
          acc[column.name] = {
            type: column.meta.type,
            expression: column.name,
            role: 'dimension'
          };
          return acc;
        }, {}),
        rows: rows
      };
    }
  }
};

/***/ }),

/***/ "./common/expression_types/specs/error.ts":
/*!************************************************!*\
  !*** ./common/expression_types/specs/error.ts ***!
  \************************************************/
/*! exports provided: isExpressionValueError, error */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isExpressionValueError", function() { return isExpressionValueError; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "error", function() { return error; });
/* harmony import */ var _get_type__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../get_type */ "./common/expression_types/get_type.ts");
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


var name = 'error';
var isExpressionValueError = function isExpressionValueError(value) {
  return Object(_get_type__WEBPACK_IMPORTED_MODULE_0__["getType"])(value) === 'error';
};

/**
 * @deprecated
 *
 * Exported for backwards compatibility.
 */

var error = {
  name: name,
  to: {
    render: function render(input) {
      return {
        type: 'render',
        as: name,
        value: {
          error: input.error,
          info: input.info
        }
      };
    }
  }
};

/***/ }),

/***/ "./common/expression_types/specs/filter.ts":
/*!*************************************************!*\
  !*** ./common/expression_types/specs/filter.ts ***!
  \*************************************************/
/*! exports provided: filter */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "filter", function() { return filter; });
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
 * Represents an object that is a Filter.
 */

var filter = {
  name: 'filter',
  from: {
    "null": function _null() {
      return {
        type: 'filter',
        filterType: 'filter',
        // Any meta data you wish to pass along.
        meta: {},
        // And filters. If you need an "or", create a filter type for it.
        and: []
      };
    }
  }
};

/***/ }),

/***/ "./common/expression_types/specs/image.ts":
/*!************************************************!*\
  !*** ./common/expression_types/specs/image.ts ***!
  \************************************************/
/*! exports provided: image */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "image", function() { return image; });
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

var name = 'image';
var image = {
  name: name,
  to: {
    render: function render(input) {
      return {
        type: 'render',
        as: 'image',
        value: input
      };
    }
  }
};

/***/ }),

/***/ "./common/expression_types/specs/index.ts":
/*!************************************************!*\
  !*** ./common/expression_types/specs/index.ts ***!
  \************************************************/
/*! exports provided: typeSpecs, boolean, isDatatable, datatable, isExpressionValueError, error, filter, image, opensearchDashboardsContext, opensearchDashboardsDatatable, nullType, num, number, pointseries, range, render, shape, string, style */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "typeSpecs", function() { return typeSpecs; });
/* harmony import */ var _boolean__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./boolean */ "./common/expression_types/specs/boolean.ts");
/* harmony import */ var _datatable__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./datatable */ "./common/expression_types/specs/datatable.ts");
/* harmony import */ var _error__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./error */ "./common/expression_types/specs/error.ts");
/* harmony import */ var _filter__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./filter */ "./common/expression_types/specs/filter.ts");
/* harmony import */ var _image__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./image */ "./common/expression_types/specs/image.ts");
/* harmony import */ var _opensearch_dashboards_context__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./opensearch_dashboards_context */ "./common/expression_types/specs/opensearch_dashboards_context.ts");
/* harmony import */ var _opensearch_dashboards_datatable__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./opensearch_dashboards_datatable */ "./common/expression_types/specs/opensearch_dashboards_datatable.ts");
/* harmony import */ var _null__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./null */ "./common/expression_types/specs/null.ts");
/* harmony import */ var _num__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./num */ "./common/expression_types/specs/num.ts");
/* harmony import */ var _number__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./number */ "./common/expression_types/specs/number.ts");
/* harmony import */ var _pointseries__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./pointseries */ "./common/expression_types/specs/pointseries.ts");
/* harmony import */ var _range__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./range */ "./common/expression_types/specs/range.ts");
/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./render */ "./common/expression_types/specs/render.ts");
/* harmony import */ var _shape__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./shape */ "./common/expression_types/specs/shape.ts");
/* harmony import */ var _string__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./string */ "./common/expression_types/specs/string.ts");
/* harmony import */ var _style__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./style */ "./common/expression_types/specs/style.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "boolean", function() { return _boolean__WEBPACK_IMPORTED_MODULE_0__["boolean"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isDatatable", function() { return _datatable__WEBPACK_IMPORTED_MODULE_1__["isDatatable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "datatable", function() { return _datatable__WEBPACK_IMPORTED_MODULE_1__["datatable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isExpressionValueError", function() { return _error__WEBPACK_IMPORTED_MODULE_2__["isExpressionValueError"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "error", function() { return _error__WEBPACK_IMPORTED_MODULE_2__["error"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "filter", function() { return _filter__WEBPACK_IMPORTED_MODULE_3__["filter"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "image", function() { return _image__WEBPACK_IMPORTED_MODULE_4__["image"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "opensearchDashboardsContext", function() { return _opensearch_dashboards_context__WEBPACK_IMPORTED_MODULE_5__["opensearchDashboardsContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "opensearchDashboardsDatatable", function() { return _opensearch_dashboards_datatable__WEBPACK_IMPORTED_MODULE_6__["opensearchDashboardsDatatable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "nullType", function() { return _null__WEBPACK_IMPORTED_MODULE_7__["nullType"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "num", function() { return _num__WEBPACK_IMPORTED_MODULE_8__["num"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "number", function() { return _number__WEBPACK_IMPORTED_MODULE_9__["number"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "pointseries", function() { return _pointseries__WEBPACK_IMPORTED_MODULE_10__["pointseries"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "range", function() { return _range__WEBPACK_IMPORTED_MODULE_11__["range"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _render__WEBPACK_IMPORTED_MODULE_12__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "shape", function() { return _shape__WEBPACK_IMPORTED_MODULE_13__["shape"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "string", function() { return _string__WEBPACK_IMPORTED_MODULE_14__["string"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "style", function() { return _style__WEBPACK_IMPORTED_MODULE_15__["style"]; });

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

















var typeSpecs = [_boolean__WEBPACK_IMPORTED_MODULE_0__["boolean"], _datatable__WEBPACK_IMPORTED_MODULE_1__["datatable"], _error__WEBPACK_IMPORTED_MODULE_2__["error"], _filter__WEBPACK_IMPORTED_MODULE_3__["filter"], _image__WEBPACK_IMPORTED_MODULE_4__["image"], _opensearch_dashboards_context__WEBPACK_IMPORTED_MODULE_5__["opensearchDashboardsContext"], _opensearch_dashboards_datatable__WEBPACK_IMPORTED_MODULE_6__["opensearchDashboardsDatatable"], _null__WEBPACK_IMPORTED_MODULE_7__["nullType"], _num__WEBPACK_IMPORTED_MODULE_8__["num"], _number__WEBPACK_IMPORTED_MODULE_9__["number"], _pointseries__WEBPACK_IMPORTED_MODULE_10__["pointseries"], _range__WEBPACK_IMPORTED_MODULE_11__["range"], _render__WEBPACK_IMPORTED_MODULE_12__["render"], _shape__WEBPACK_IMPORTED_MODULE_13__["shape"], _string__WEBPACK_IMPORTED_MODULE_14__["string"], _style__WEBPACK_IMPORTED_MODULE_15__["style"]];

















/***/ }),

/***/ "./common/expression_types/specs/null.ts":
/*!***********************************************!*\
  !*** ./common/expression_types/specs/null.ts ***!
  \***********************************************/
/*! exports provided: nullType */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "nullType", function() { return nullType; });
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

var name = 'null';
var nullType = {
  name: name,
  from: {
    '*': function _() {
      return null;
    }
  }
};

/***/ }),

/***/ "./common/expression_types/specs/num.ts":
/*!**********************************************!*\
  !*** ./common/expression_types/specs/num.ts ***!
  \**********************************************/
/*! exports provided: num */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "num", function() { return num; });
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


var num = {
  name: 'num',
  from: {
    "null": function _null() {
      return {
        type: 'num',
        value: 0
      };
    },
    "boolean": function boolean(b) {
      return {
        type: 'num',
        value: Number(b)
      };
    },
    string: function string(n) {
      var value = Number(n);
      if (Number.isNaN(value)) {
        throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.types.number.fromStringConversionErrorMessage', {
          defaultMessage: 'Can\'t typecast "{string}" string to number',
          values: {
            string: n
          }
        }));
      }
      return {
        type: 'num',
        value: value
      };
    },
    '*': function _(value) {
      return {
        type: 'num',
        value: Number(value)
      };
    }
  },
  to: {
    render: function render(_ref) {
      var value = _ref.value;
      var text = "".concat(value);
      return {
        type: 'render',
        as: 'text',
        value: {
          text: text
        }
      };
    },
    datatable: function datatable(_ref2) {
      var value = _ref2.value;
      return {
        type: 'datatable',
        columns: [{
          id: 'value',
          name: 'value',
          meta: {
            type: 'number'
          }
        }],
        rows: [{
          value: value
        }]
      };
    }
  }
};

/***/ }),

/***/ "./common/expression_types/specs/number.ts":
/*!*************************************************!*\
  !*** ./common/expression_types/specs/number.ts ***!
  \*************************************************/
/*! exports provided: number */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "number", function() { return number; });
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


var name = 'number';
var number = {
  name: name,
  from: {
    "null": function _null() {
      return 0;
    },
    "boolean": function boolean(b) {
      return Number(b);
    },
    string: function string(n) {
      var value = Number(n);
      if (Number.isNaN(value)) {
        throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.types.number.fromStringConversionErrorMessage', {
          defaultMessage: 'Can\'t typecast "{string}" string to number',
          values: {
            string: n
          }
        }));
      }
      return value;
    }
  },
  to: {
    render: function render(value) {
      var text = "".concat(value);
      return {
        type: 'render',
        as: 'text',
        value: {
          text: text
        }
      };
    },
    datatable: function datatable(value) {
      return {
        type: 'datatable',
        columns: [{
          id: 'value',
          name: 'value',
          meta: {
            type: 'number'
          }
        }],
        rows: [{
          value: value
        }]
      };
    }
  }
};

/***/ }),

/***/ "./common/expression_types/specs/opensearch_dashboards_context.ts":
/*!************************************************************************!*\
  !*** ./common/expression_types/specs/opensearch_dashboards_context.ts ***!
  \************************************************************************/
/*! exports provided: opensearchDashboardsContext */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "opensearchDashboardsContext", function() { return opensearchDashboardsContext; });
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

// TODO: These two are exported for legacy reasons - remove them eventually.

var opensearchDashboardsContext = {
  name: 'opensearch_dashboards_context',
  from: {
    "null": function _null() {
      return {
        type: 'opensearch_dashboards_context'
      };
    }
  },
  to: {
    "null": function _null() {
      return {
        type: 'null'
      };
    }
  }
};

/***/ }),

/***/ "./common/expression_types/specs/opensearch_dashboards_datatable.ts":
/*!**************************************************************************!*\
  !*** ./common/expression_types/specs/opensearch_dashboards_datatable.ts ***!
  \**************************************************************************/
/*! exports provided: opensearchDashboardsDatatable */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "opensearchDashboardsDatatable", function() { return opensearchDashboardsDatatable; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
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


var name = 'opensearch_dashboards_datatable';
var opensearchDashboardsDatatable = {
  name: name,
  from: {
    datatable: function datatable(context) {
      return {
        type: name,
        rows: context.rows,
        columns: context.columns.map(function (column) {
          return {
            id: column.name,
            name: column.name
          };
        })
      };
    },
    pointseries: function pointseries(context) {
      var columns = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["map"])(context.columns, function (column, n) {
        return _objectSpread({
          id: n,
          name: n
        }, column);
      });
      return {
        type: name,
        rows: context.rows,
        columns: columns
      };
    }
  }
};

/***/ }),

/***/ "./common/expression_types/specs/pointseries.ts":
/*!******************************************************!*\
  !*** ./common/expression_types/specs/pointseries.ts ***!
  \******************************************************/
/*! exports provided: pointseries */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "pointseries", function() { return pointseries; });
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

var name = 'pointseries';

/**
 * Allowed column names in a PointSeries
 */

/**
 * Column in a PointSeries
 */

/**
 * Represents a collection of valid Columns in a PointSeries
 */

/**
 * A `PointSeries` is a unique structure that represents dots on a chart.
 */

var pointseries = {
  name: name,
  from: {
    "null": function _null() {
      return {
        type: name,
        rows: [],
        columns: {}
      };
    }
  },
  to: {
    render: function render(pseries, types) {
      var datatable = types.datatable.from(pseries, types);
      return {
        type: 'render',
        as: 'table',
        value: {
          datatable: datatable,
          showHeader: true
        }
      };
    }
  }
};

/***/ }),

/***/ "./common/expression_types/specs/range.ts":
/*!************************************************!*\
  !*** ./common/expression_types/specs/range.ts ***!
  \************************************************/
/*! exports provided: range */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "range", function() { return range; });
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

var name = 'range';
var range = {
  name: name,
  from: {
    "null": function _null() {
      return {
        type: 'range',
        from: 0,
        to: 0
      };
    }
  },
  to: {
    render: function render(value) {
      var text = "from ".concat(value.from, " to ").concat(value.to);
      return {
        type: 'render',
        as: 'text',
        value: {
          text: text
        }
      };
    }
  }
};

/***/ }),

/***/ "./common/expression_types/specs/render.ts":
/*!*************************************************!*\
  !*** ./common/expression_types/specs/render.ts ***!
  \*************************************************/
/*! exports provided: render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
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

var name = 'render';

/**
 * Represents an object that is intended to be rendered.
 */

/**
 * @deprecated
 *
 * Use `ExpressionValueRender` instead.
 */

var render = {
  name: name,
  from: {
    '*': function _(v) {
      return {
        type: name,
        as: 'debug',
        value: v
      };
    }
  }
};

/***/ }),

/***/ "./common/expression_types/specs/shape.ts":
/*!************************************************!*\
  !*** ./common/expression_types/specs/shape.ts ***!
  \************************************************/
/*! exports provided: shape */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "shape", function() { return shape; });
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

var name = 'shape';
var shape = {
  name: 'shape',
  to: {
    render: function render(input) {
      return {
        type: 'render',
        as: name,
        value: input
      };
    }
  }
};

/***/ }),

/***/ "./common/expression_types/specs/string.ts":
/*!*************************************************!*\
  !*** ./common/expression_types/specs/string.ts ***!
  \*************************************************/
/*! exports provided: string */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "string", function() { return string; });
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

var name = 'string';
var string = {
  name: name,
  from: {
    "null": function _null() {
      return '';
    },
    "boolean": function boolean(b) {
      return String(b);
    },
    number: function number(n) {
      return String(n);
    }
  },
  to: {
    render: function render(text) {
      return {
        type: 'render',
        as: 'text',
        value: {
          text: text
        }
      };
    },
    datatable: function datatable(value) {
      return {
        type: 'datatable',
        columns: [{
          id: 'value',
          name: 'value',
          meta: {
            type: 'string'
          }
        }],
        rows: [{
          value: value
        }]
      };
    }
  }
};

/***/ }),

/***/ "./common/expression_types/specs/style.ts":
/*!************************************************!*\
  !*** ./common/expression_types/specs/style.ts ***!
  \************************************************/
/*! exports provided: style */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "style", function() { return style; });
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

var name = 'style';
var style = {
  name: name,
  from: {
    "null": function _null() {
      return {
        type: 'style',
        spec: {},
        css: ''
      };
    }
  }
};

/***/ }),

/***/ "./common/expression_types/types.ts":
/*!******************************************!*\
  !*** ./common/expression_types/types.ts ***!
  \******************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./common/fonts.ts":
/*!*************************!*\
  !*** ./common/fonts.ts ***!
  \*************************/
/*! exports provided: americanTypewriter, arial, baskerville, bookAntiqua, brushScript, chalkboard, didot, futura, gillSans, helveticaNeue, hoeflerText, lucidaGrande, myriad, openSans, optima, palatino, fonts */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "americanTypewriter", function() { return americanTypewriter; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "arial", function() { return arial; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "baskerville", function() { return baskerville; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "bookAntiqua", function() { return bookAntiqua; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "brushScript", function() { return brushScript; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "chalkboard", function() { return chalkboard; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "didot", function() { return didot; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "futura", function() { return futura; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "gillSans", function() { return gillSans; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "helveticaNeue", function() { return helveticaNeue; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "hoeflerText", function() { return hoeflerText; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "lucidaGrande", function() { return lucidaGrande; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "myriad", function() { return myriad; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "openSans", function() { return openSans; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "optima", function() { return optima; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "palatino", function() { return palatino; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fonts", function() { return fonts; });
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
 * This type contains a unions of all supported font labels, or the the name of
 * the font the user would see in a UI.
 */

/**
 * This type contains a union of all supported font values, equivalent to the CSS
 * `font-value` property.
 */

/**
 * An interface representing a font in Canvas, with a textual label and the CSS
 * `font-value`.
 */

// This function allows one to create a strongly-typed font for inclusion in
// the font collection.  As a result, the values and labels are known to the
// type system, preventing one from specifying a non-existent font at build
// time.
function createFont(font) {
  return font;
}
var americanTypewriter = createFont({
  label: 'American Typewriter',
  value: "'American Typewriter', 'Courier New', Courier, Monaco, mono"
});
var arial = createFont({
  label: 'Arial',
  value: 'Arial, sans-serif'
});
var baskerville = createFont({
  label: 'Baskerville',
  value: "Baskerville, Georgia, Garamond, 'Times New Roman', Times, serif"
});
var bookAntiqua = createFont({
  label: 'Book Antiqua',
  value: "'Book Antiqua', Georgia, Garamond, 'Times New Roman', Times, serif"
});
var brushScript = createFont({
  label: 'Brush Script',
  value: "'Brush Script MT', 'Comic Sans', sans-serif"
});
var chalkboard = createFont({
  label: 'Chalkboard',
  value: "Chalkboard, 'Comic Sans', sans-serif"
});
var didot = createFont({
  label: 'Didot',
  value: "Didot, Georgia, Garamond, 'Times New Roman', Times, serif"
});
var futura = createFont({
  label: 'Futura',
  value: 'Futura, Impact, Helvetica, Arial, sans-serif'
});
var gillSans = createFont({
  label: 'Gill Sans',
  value: "'Gill Sans', 'Lucida Grande', 'Lucida Sans Unicode', Verdana, Helvetica, Arial, sans-serif"
});
var helveticaNeue = createFont({
  label: 'Helvetica Neue',
  value: "'Helvetica Neue', Helvetica, Arial, sans-serif"
});
var hoeflerText = createFont({
  label: 'Hoefler Text',
  value: "'Hoefler Text', Garamond, Georgia, 'Times New Roman', Times, serif"
});
var lucidaGrande = createFont({
  label: 'Lucida Grande',
  value: "'Lucida Grande', 'Lucida Sans Unicode', Lucida, Verdana, Helvetica, Arial, sans-serif"
});
var myriad = createFont({
  label: 'Myriad',
  value: 'Myriad, Helvetica, Arial, sans-serif'
});
var openSans = createFont({
  label: 'Open Sans',
  value: "'Open Sans', Helvetica, Arial, sans-serif"
});
var optima = createFont({
  label: 'Optima',
  value: "Optima, 'Lucida Grande', 'Lucida Sans Unicode', Verdana, Helvetica, Arial, sans-serif"
});
var palatino = createFont({
  label: 'Palatino',
  value: "Palatino, 'Book Antiqua', Georgia, Garamond, 'Times New Roman', Times, serif"
});

/**
 * A collection of supported fonts.
 */
var fonts = [americanTypewriter, arial, baskerville, bookAntiqua, brushScript, chalkboard, didot, futura, gillSans, helveticaNeue, hoeflerText, lucidaGrande, myriad, openSans, optima, palatino];

/***/ }),

/***/ "./common/index.ts":
/*!*************************!*\
  !*** ./common/index.ts ***!
  \*************************/
/*! exports provided: TypeToString, KnownTypeToString, TypeString, UnmappedTypeStrings, SerializedFieldFormat, BackgroundRepeat, BackgroundSize, FontStyle, FontWeight, Overflow, TextAlignment, TextDecoration, isExpressionAstBuilder, isExpressionAst, buildExpression, buildExpressionFunction, formatExpression, format, parseExpression, parse, americanTypewriter, arial, baskerville, bookAntiqua, brushScript, chalkboard, didot, futura, gillSans, helveticaNeue, hoeflerText, lucidaGrande, myriad, openSans, optima, palatino, fonts, getType, serializeProvider, ExpressionType, typeSpecs, boolean, isDatatable, datatable, isExpressionValueError, error, filter, image, opensearchDashboardsContext, opensearchDashboardsDatatable, nullType, num, number, pointseries, range, render, shape, string, style, ExpressionFunctionParameter, ExpressionFunction, functionSpecs, clog, font, opensearchDashboards, opensearchDashboardsContextFunction, variableSet, variable, theme, ExpressionRenderer, ExpressionRendererRegistry, defaultState, pureTransitions, pureSelectors, createExecutorContainer, TypesRegistry, FunctionsRegistry, Executor, executionPureTransitions, createExecutionContainer, Execution, ExecutionContract, ExpressionsService, createError, getByAlias */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./types */ "./common/types/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TypeToString", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["TypeToString"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "KnownTypeToString", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["KnownTypeToString"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TypeString", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["TypeString"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "UnmappedTypeStrings", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["UnmappedTypeStrings"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SerializedFieldFormat", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["SerializedFieldFormat"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "BackgroundRepeat", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["BackgroundRepeat"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "BackgroundSize", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["BackgroundSize"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FontStyle", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["FontStyle"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FontWeight", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["FontWeight"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Overflow", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["Overflow"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TextAlignment", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["TextAlignment"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TextDecoration", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["TextDecoration"]; });

/* harmony import */ var _ast__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ast */ "./common/ast/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isExpressionAstBuilder", function() { return _ast__WEBPACK_IMPORTED_MODULE_1__["isExpressionAstBuilder"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isExpressionAst", function() { return _ast__WEBPACK_IMPORTED_MODULE_1__["isExpressionAst"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "buildExpression", function() { return _ast__WEBPACK_IMPORTED_MODULE_1__["buildExpression"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "buildExpressionFunction", function() { return _ast__WEBPACK_IMPORTED_MODULE_1__["buildExpressionFunction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "formatExpression", function() { return _ast__WEBPACK_IMPORTED_MODULE_1__["formatExpression"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "format", function() { return _ast__WEBPACK_IMPORTED_MODULE_1__["format"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "parseExpression", function() { return _ast__WEBPACK_IMPORTED_MODULE_1__["parseExpression"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "parse", function() { return _ast__WEBPACK_IMPORTED_MODULE_1__["parse"]; });

/* harmony import */ var _fonts__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./fonts */ "./common/fonts.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "americanTypewriter", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["americanTypewriter"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "arial", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["arial"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "baskerville", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["baskerville"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "bookAntiqua", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["bookAntiqua"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "brushScript", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["brushScript"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "chalkboard", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["chalkboard"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "didot", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["didot"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "futura", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["futura"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "gillSans", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["gillSans"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "helveticaNeue", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["helveticaNeue"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "hoeflerText", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["hoeflerText"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "lucidaGrande", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["lucidaGrande"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "myriad", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["myriad"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "openSans", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["openSans"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "optima", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["optima"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "palatino", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["palatino"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "fonts", function() { return _fonts__WEBPACK_IMPORTED_MODULE_2__["fonts"]; });

/* harmony import */ var _expression_types__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./expression_types */ "./common/expression_types/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getType", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["getType"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "serializeProvider", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["serializeProvider"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionType", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["ExpressionType"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "typeSpecs", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["typeSpecs"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "boolean", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["boolean"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isDatatable", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["isDatatable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "datatable", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["datatable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isExpressionValueError", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["isExpressionValueError"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "error", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["error"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "filter", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["filter"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "image", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["image"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "opensearchDashboardsContext", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["opensearchDashboardsContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "opensearchDashboardsDatatable", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["opensearchDashboardsDatatable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "nullType", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["nullType"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "num", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["num"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "number", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["number"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "pointseries", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["pointseries"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "range", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["range"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "shape", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["shape"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "string", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["string"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "style", function() { return _expression_types__WEBPACK_IMPORTED_MODULE_3__["style"]; });

/* harmony import */ var _expression_functions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./expression_functions */ "./common/expression_functions/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionFunctionParameter", function() { return _expression_functions__WEBPACK_IMPORTED_MODULE_4__["ExpressionFunctionParameter"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionFunction", function() { return _expression_functions__WEBPACK_IMPORTED_MODULE_4__["ExpressionFunction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "functionSpecs", function() { return _expression_functions__WEBPACK_IMPORTED_MODULE_4__["functionSpecs"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "clog", function() { return _expression_functions__WEBPACK_IMPORTED_MODULE_4__["clog"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "font", function() { return _expression_functions__WEBPACK_IMPORTED_MODULE_4__["font"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "opensearchDashboards", function() { return _expression_functions__WEBPACK_IMPORTED_MODULE_4__["opensearchDashboards"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "opensearchDashboardsContextFunction", function() { return _expression_functions__WEBPACK_IMPORTED_MODULE_4__["opensearchDashboardsContextFunction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "variableSet", function() { return _expression_functions__WEBPACK_IMPORTED_MODULE_4__["variableSet"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "variable", function() { return _expression_functions__WEBPACK_IMPORTED_MODULE_4__["variable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "theme", function() { return _expression_functions__WEBPACK_IMPORTED_MODULE_4__["theme"]; });

/* harmony import */ var _expression_renderers__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./expression_renderers */ "./common/expression_renderers/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionRenderer", function() { return _expression_renderers__WEBPACK_IMPORTED_MODULE_5__["ExpressionRenderer"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionRendererRegistry", function() { return _expression_renderers__WEBPACK_IMPORTED_MODULE_5__["ExpressionRendererRegistry"]; });

/* harmony import */ var _executor__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./executor */ "./common/executor/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "defaultState", function() { return _executor__WEBPACK_IMPORTED_MODULE_6__["defaultState"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "pureTransitions", function() { return _executor__WEBPACK_IMPORTED_MODULE_6__["pureTransitions"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "pureSelectors", function() { return _executor__WEBPACK_IMPORTED_MODULE_6__["pureSelectors"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createExecutorContainer", function() { return _executor__WEBPACK_IMPORTED_MODULE_6__["createExecutorContainer"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TypesRegistry", function() { return _executor__WEBPACK_IMPORTED_MODULE_6__["TypesRegistry"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FunctionsRegistry", function() { return _executor__WEBPACK_IMPORTED_MODULE_6__["FunctionsRegistry"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Executor", function() { return _executor__WEBPACK_IMPORTED_MODULE_6__["Executor"]; });

/* harmony import */ var _execution__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./execution */ "./common/execution/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "executionPureTransitions", function() { return _execution__WEBPACK_IMPORTED_MODULE_7__["executionPureTransitions"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createExecutionContainer", function() { return _execution__WEBPACK_IMPORTED_MODULE_7__["createExecutionContainer"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Execution", function() { return _execution__WEBPACK_IMPORTED_MODULE_7__["Execution"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExecutionContract", function() { return _execution__WEBPACK_IMPORTED_MODULE_7__["ExecutionContract"]; });

/* harmony import */ var _service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./service */ "./common/service/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionsService", function() { return _service__WEBPACK_IMPORTED_MODULE_8__["ExpressionsService"]; });

/* harmony import */ var _util__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./util */ "./common/util/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createError", function() { return _util__WEBPACK_IMPORTED_MODULE_9__["createError"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getByAlias", function() { return _util__WEBPACK_IMPORTED_MODULE_9__["getByAlias"]; });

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

/***/ "./common/service/expressions_services.ts":
/*!************************************************!*\
  !*** ./common/service/expressions_services.ts ***!
  \************************************************/
/*! exports provided: ExpressionsService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExpressionsService", function() { return ExpressionsService; });
/* harmony import */ var _executor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../executor */ "./common/executor/index.ts");
/* harmony import */ var _expression_renderers__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../expression_renderers */ "./common/expression_renderers/index.ts");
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
 * The public contract that `ExpressionsService` provides to other plugins
 * in OpenSearch Dashboards Platform in *setup* life-cycle.
 */

/**
 * The public contract that `ExpressionsService` provides to other plugins
 * in OpenSearch Dashboards Platform in *start* life-cycle.
 */

/**
 * `ExpressionsService` class is used for multiple purposes:
 *
 * 1. It implements the same Expressions service that can be used on both:
 *    (1) server-side and (2) browser-side.
 * 2. It implements the same Expressions service that users can fork/clone,
 *    thus have their own instance of the Expressions plugin.
 * 3. `ExpressionsService` defines the public contracts of *setup* and *start*
 *    OpenSearch Dashboards Platform life-cycles for ease-of-use on server-side and browser-side.
 * 4. `ExpressionsService` creates a bound version of all exported contract functions.
 * 5. Functions are bound the way there are:
 *
 *    ```ts
 *    registerFunction = (...args: Parameters<Executor['registerFunction']>
 *      ): ReturnType<Executor['registerFunction']> => this.executor.registerFunction(...args);
 *    ```
 *
 *    so that JSDoc appears in developers IDE when they use those `plugins.expressions.registerFunction(`.
 */
var ExpressionsService = /*#__PURE__*/function () {
  function ExpressionsService() {
    var _this = this;
    var _ref = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
      _ref$executor = _ref.executor,
      _executor = _ref$executor === void 0 ? _executor__WEBPACK_IMPORTED_MODULE_0__["Executor"].createWithDefaults() : _ref$executor,
      _ref$renderers = _ref.renderers,
      _renderers = _ref$renderers === void 0 ? new _expression_renderers__WEBPACK_IMPORTED_MODULE_1__["ExpressionRendererRegistry"]() : _ref$renderers;
    _classCallCheck(this, ExpressionsService);
    _defineProperty(this, "executor", void 0);
    _defineProperty(this, "renderers", void 0);
    /**
     * Register an expression function, which will be possible to execute as
     * part of the expression pipeline.
     *
     * Below we register a function which simply sleeps for given number of
     * milliseconds to delay the execution and outputs its input as-is.
     *
     * ```ts
     * expressions.registerFunction({
     *   name: 'sleep',
     *   args: {
     *     time: {
     *       aliases: ['_'],
     *       help: 'Time in milliseconds for how long to sleep',
     *       types: ['number'],
     *     },
     *   },
     *   help: '',
     *   fn: async (input, args, context) => {
     *     await new Promise(r => setTimeout(r, args.time));
     *     return input;
     *   },
     * }
     * ```
     *
     * The actual function is defined in the `fn` key. The function can be *async*.
     * It receives three arguments: (1) `input` is the output of the previous function
     * or the initial input of the expression if the function is first in chain;
     * (2) `args` are function arguments as defined in expression string, that can
     * be edited by user (e.g in case of Canvas); (3) `context` is a shared object
     * passed to all functions that can be used for side-effects.
     */
    _defineProperty(this, "registerFunction", function () {
      var _this$executor;
      return (_this$executor = _this.executor).registerFunction.apply(_this$executor, arguments);
    });
    _defineProperty(this, "registerType", function () {
      var _this$executor2;
      return (_this$executor2 = _this.executor).registerType.apply(_this$executor2, arguments);
    });
    _defineProperty(this, "registerRenderer", function () {
      var _this$renderers;
      return (_this$renderers = _this.renderers).register.apply(_this$renderers, arguments);
    });
    /**
     * Executes expression string or a parsed expression AST and immediately
     * returns the result.
     *
     * Below example will execute `sleep 100 | clog` expression with `123` initial
     * input to the first function.
     *
     * ```ts
     * expressions.run('sleep 100 | clog', 123);
     * ```
     *
     * - `sleep 100` will delay execution by 100 milliseconds and pass the `123` input as
     *   its output.
     * - `clog` will print to console `123` and pass it as its output.
     * - The final result of the execution will be `123`.
     *
     * Optionally, you can pass an object as the third argument which will be used
     * to extend the `ExecutionContext`&mdash;an object passed to each function
     * as the third argument, that allows functions to perform side-effects.
     *
     * ```ts
     * expressions.run('...', null, { opensearchClient });
     * ```
     */
    _defineProperty(this, "run", function (ast, input, context) {
      return _this.executor.run(ast, input, context);
    });
    /**
     * Get a registered `ExpressionFunction` by its name, which was registered
     * using the `registerFunction` method. The returned `ExpressionFunction`
     * instance is an internal representation of the function in Expressions
     * service - do not mutate that object.
     */
    _defineProperty(this, "getFunction", function (name) {
      return _this.executor.getFunction(name);
    });
    /**
     * Returns POJO map of all registered expression functions, where keys are
     * names of the functions and values are `ExpressionFunction` instances.
     */
    _defineProperty(this, "getFunctions", function () {
      return _this.executor.getFunctions();
    });
    /**
     * Get a registered `ExpressionRenderer` by its name, which was registered
     * using the `registerRenderer` method. The returned `ExpressionRenderer`
     * instance is an internal representation of the renderer in Expressions
     * service - do not mutate that object.
     */
    _defineProperty(this, "getRenderer", function (name) {
      return _this.renderers.get(name);
    });
    /**
     * Returns POJO map of all registered expression renderers, where keys are
     * names of the renderers and values are `ExpressionRenderer` instances.
     */
    _defineProperty(this, "getRenderers", function () {
      return _this.renderers.toJS();
    });
    /**
     * Get a registered `ExpressionType` by its name, which was registered
     * using the `registerType` method. The returned `ExpressionType`
     * instance is an internal representation of the type in Expressions
     * service - do not mutate that object.
     */
    _defineProperty(this, "getType", function (name) {
      return _this.executor.getType(name);
    });
    /**
     * Returns POJO map of all registered expression types, where keys are
     * names of the types and values are `ExpressionType` instances.
     */
    _defineProperty(this, "getTypes", function () {
      return _this.executor.getTypes();
    });
    /**
     * Starts expression execution and immediately returns `ExecutionContract`
     * instance that tracks the progress of the execution and can be used to
     * interact with the execution.
     */
    _defineProperty(this, "execute", function (ast) {
      var input = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {
        type: 'null'
      };
      var context = arguments.length > 2 ? arguments[2] : undefined;
      var execution = _this.executor.createExecution(ast, context);
      execution.start(input);
      return execution.contract;
    });
    /**
     * Create a new instance of `ExpressionsService`. The new instance inherits
     * all state of the original `ExpressionsService`, including all expression
     * types, expression functions and context. Also, all new types and functions
     * registered in the original services AFTER the forking event will be
     * available in the forked instance. However, all new types and functions
     * registered in the forked instances will NOT be available to the original
     * service.
     */
    _defineProperty(this, "fork", function () {
      var executor = _this.executor.fork();
      var renderers = _this.renderers;
      var fork = new ExpressionsService({
        executor: executor,
        renderers: renderers
      });
      return fork;
    });
    this.executor = _executor;
    this.renderers = _renderers;
  }
  _createClass(ExpressionsService, [{
    key: "setup",
    value:
    /**
     * Returns OpenSearch Dashboards Platform *setup* life-cycle contract. Useful to return the
     * same contract on server-side and browser-side.
     */
    function setup() {
      return this;
    }

    /**
     * Returns OpenSearch Dashboards Platform *start* life-cycle contract. Useful to return the
     * same contract on server-side and browser-side.
     */
  }, {
    key: "start",
    value: function start() {
      return this;
    }
  }, {
    key: "stop",
    value: function stop() {}
  }]);
  return ExpressionsService;
}();

/***/ }),

/***/ "./common/service/index.ts":
/*!*********************************!*\
  !*** ./common/service/index.ts ***!
  \*********************************/
/*! exports provided: ExpressionsService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _expressions_services__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./expressions_services */ "./common/service/expressions_services.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionsService", function() { return _expressions_services__WEBPACK_IMPORTED_MODULE_0__["ExpressionsService"]; });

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

/***/ "./common/types/common.ts":
/*!********************************!*\
  !*** ./common/types/common.ts ***!
  \********************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./common/types/index.ts":
/*!*******************************!*\
  !*** ./common/types/index.ts ***!
  \*******************************/
/*! exports provided: TypeToString, KnownTypeToString, TypeString, UnmappedTypeStrings, SerializedFieldFormat, BackgroundRepeat, BackgroundSize, FontStyle, FontWeight, Overflow, TextAlignment, TextDecoration */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./common */ "./common/types/common.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TypeToString", function() { return _common__WEBPACK_IMPORTED_MODULE_0__["TypeToString"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "KnownTypeToString", function() { return _common__WEBPACK_IMPORTED_MODULE_0__["KnownTypeToString"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TypeString", function() { return _common__WEBPACK_IMPORTED_MODULE_0__["TypeString"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "UnmappedTypeStrings", function() { return _common__WEBPACK_IMPORTED_MODULE_0__["UnmappedTypeStrings"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SerializedFieldFormat", function() { return _common__WEBPACK_IMPORTED_MODULE_0__["SerializedFieldFormat"]; });

/* harmony import */ var _style__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./style */ "./common/types/style.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "BackgroundRepeat", function() { return _style__WEBPACK_IMPORTED_MODULE_1__["BackgroundRepeat"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "BackgroundSize", function() { return _style__WEBPACK_IMPORTED_MODULE_1__["BackgroundSize"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FontStyle", function() { return _style__WEBPACK_IMPORTED_MODULE_1__["FontStyle"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FontWeight", function() { return _style__WEBPACK_IMPORTED_MODULE_1__["FontWeight"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Overflow", function() { return _style__WEBPACK_IMPORTED_MODULE_1__["Overflow"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TextAlignment", function() { return _style__WEBPACK_IMPORTED_MODULE_1__["TextAlignment"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TextDecoration", function() { return _style__WEBPACK_IMPORTED_MODULE_1__["TextDecoration"]; });

/* harmony import */ var _registry__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./registry */ "./common/types/registry.ts");
/* empty/unused harmony star reexport *//*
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

/***/ "./common/types/registry.ts":
/*!**********************************!*\
  !*** ./common/types/registry.ts ***!
  \**********************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./common/types/style.ts":
/*!*******************************!*\
  !*** ./common/types/style.ts ***!
  \*******************************/
/*! exports provided: BackgroundRepeat, BackgroundSize, FontStyle, FontWeight, Overflow, TextAlignment, TextDecoration */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BackgroundRepeat", function() { return BackgroundRepeat; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BackgroundSize", function() { return BackgroundSize; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FontStyle", function() { return FontStyle; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FontWeight", function() { return FontWeight; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Overflow", function() { return Overflow; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TextAlignment", function() { return TextAlignment; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TextDecoration", function() { return TextDecoration; });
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
 * Enum of supported CSS `background-repeat` properties.
 */
var BackgroundRepeat = /*#__PURE__*/function (BackgroundRepeat) {
  BackgroundRepeat["REPEAT"] = "repeat";
  BackgroundRepeat["REPEAT_NO"] = "no-repeat";
  BackgroundRepeat["REPEAT_X"] = "repeat-x";
  BackgroundRepeat["REPEAT_Y"] = "repeat-y";
  BackgroundRepeat["ROUND"] = "round";
  BackgroundRepeat["SPACE"] = "space";
  return BackgroundRepeat;
}({});

/**
 * Enum of supported CSS `background-size` properties.
 */
var BackgroundSize = /*#__PURE__*/function (BackgroundSize) {
  BackgroundSize["AUTO"] = "auto";
  BackgroundSize["CONTAIN"] = "contain";
  BackgroundSize["COVER"] = "cover";
  return BackgroundSize;
}({});

/**
 * Enum of supported CSS `font-style` properties.
 */
var FontStyle = /*#__PURE__*/function (FontStyle) {
  FontStyle["ITALIC"] = "italic";
  FontStyle["NORMAL"] = "normal";
  return FontStyle;
}({});

/**
 * Enum of supported CSS `font-weight` properties.
 */
var FontWeight = /*#__PURE__*/function (FontWeight) {
  FontWeight["NORMAL"] = "normal";
  FontWeight["BOLD"] = "bold";
  FontWeight["BOLDER"] = "bolder";
  FontWeight["LIGHTER"] = "lighter";
  FontWeight["ONE"] = "100";
  FontWeight["TWO"] = "200";
  FontWeight["THREE"] = "300";
  FontWeight["FOUR"] = "400";
  FontWeight["FIVE"] = "500";
  FontWeight["SIX"] = "600";
  FontWeight["SEVEN"] = "700";
  FontWeight["EIGHT"] = "800";
  FontWeight["NINE"] = "900";
  return FontWeight;
}({});

/**
 * Enum of supported CSS `overflow` properties.
 */
var Overflow = /*#__PURE__*/function (Overflow) {
  Overflow["AUTO"] = "auto";
  Overflow["HIDDEN"] = "hidden";
  Overflow["SCROLL"] = "scroll";
  Overflow["VISIBLE"] = "visible";
  return Overflow;
}({});

/**
 * Enum of supported CSS `text-align` properties.
 */
var TextAlignment = /*#__PURE__*/function (TextAlignment) {
  TextAlignment["CENTER"] = "center";
  TextAlignment["JUSTIFY"] = "justify";
  TextAlignment["LEFT"] = "left";
  TextAlignment["RIGHT"] = "right";
  return TextAlignment;
}({});

/**
 * Enum of supported CSS `text-decoration` properties.
 */
var TextDecoration = /*#__PURE__*/function (TextDecoration) {
  TextDecoration["NONE"] = "none";
  TextDecoration["UNDERLINE"] = "underline";
  return TextDecoration;
}({});

/**
 * Represents the various style properties that can be applied to an element.
 */

/**
 * Represents an object containing style information for a Container.
 */

/**
 * An object that represents style information, typically CSS.
 */

/***/ }),

/***/ "./common/util/create_error.ts":
/*!*************************************!*\
  !*** ./common/util/create_error.ts ***!
  \*************************************/
/*! exports provided: createError */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createError", function() { return createError; });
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

var createError = function createError(err) {
  return {
    type: 'error',
    error: {
      stack:  false ? undefined : _typeof(err) === 'object' ? err.stack : undefined,
      message: typeof err === 'string' ? err : String(err.message),
      name: _typeof(err) === 'object' ? err.name || 'Error' : 'Error',
      original: err instanceof Error ? err : _typeof(err) === 'object' && 'original' in err && err.original instanceof Error ? err.original : undefined
    }
  };
};

/***/ }),

/***/ "./common/util/get_by_alias.ts":
/*!*************************************!*\
  !*** ./common/util/get_by_alias.ts ***!
  \*************************************/
/*! exports provided: getByAlias */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getByAlias", function() { return getByAlias; });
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
 * This is used for looking up function/argument definitions. It looks through
 * the given object/array for a case-insensitive match, which could be either the
 * `name` itself, or something under the `aliases` property.
 */
function getByAlias(node, nodeName) {
  var lowerCaseName = nodeName.toLowerCase();
  return Object.values(node).find(function (_ref) {
    var name = _ref.name,
      aliases = _ref.aliases;
    if (!name) return false;
    if (name.toLowerCase() === lowerCaseName) return true;
    return (aliases || []).some(function (alias) {
      return alias.toLowerCase() === lowerCaseName;
    });
  });
}

/***/ }),

/***/ "./common/util/index.ts":
/*!******************************!*\
  !*** ./common/util/index.ts ***!
  \******************************/
/*! exports provided: createError, getByAlias */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _create_error__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./create_error */ "./common/util/create_error.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createError", function() { return _create_error__WEBPACK_IMPORTED_MODULE_0__["createError"]; });

/* harmony import */ var _get_by_alias__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./get_by_alias */ "./common/util/get_by_alias.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getByAlias", function() { return _get_by_alias__WEBPACK_IMPORTED_MODULE_1__["getByAlias"]; });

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

/***/ "./public/index.scss":
/*!***************************!*\
  !*** ./public/index.scss ***!
  \***************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {


switch (window.__osdThemeTag__) {
  case 'v7dark':
    return __webpack_require__(/*! ./index.scss?v7dark */ "./public/index.scss?v7dark");

  case 'v7light':
    return __webpack_require__(/*! ./index.scss?v7light */ "./public/index.scss?v7light");

  case 'v8dark':
    return __webpack_require__(/*! ./index.scss?v8dark */ "./public/index.scss?v8dark");

  case 'v8light':
    return __webpack_require__(/*! ./index.scss?v8light */ "./public/index.scss?v8light");
}

/***/ }),

/***/ "./public/index.scss?v7dark":
/*!**********************************!*\
  !*** ./public/index.scss?v7dark ***!
  \**********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!../../../../node_modules/comment-stripper??ref--6-oneOf-0-3!../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./index.scss?v7dark */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/index.scss?v7dark");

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

/***/ "./public/index.scss?v7light":
/*!***********************************!*\
  !*** ./public/index.scss?v7light ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!../../../../node_modules/comment-stripper??ref--6-oneOf-1-3!../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./index.scss?v7light */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/index.scss?v7light");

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

/***/ "./public/index.scss?v8dark":
/*!**********************************!*\
  !*** ./public/index.scss?v8dark ***!
  \**********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!../../../../node_modules/comment-stripper??ref--6-oneOf-2-3!../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./index.scss?v8dark */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/index.scss?v8dark");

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

/***/ "./public/index.scss?v8light":
/*!***********************************!*\
  !*** ./public/index.scss?v8light ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!../../../../node_modules/comment-stripper??ref--6-oneOf-3-3!../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./index.scss?v8light */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/index.scss?v8light");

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

/***/ "./public/index.ts":
/*!*************************!*\
  !*** ./public/index.ts ***!
  \*************************/
/*! exports provided: Plugin, ExpressionsPublicPlugin, plugin, ExpressionExecutor, IExpressionLoaderParams, ExpressionRenderError, ExpressionRendererComponent, ReactExpressionRenderer, ReactExpressionRendererProps, ReactExpressionRendererType, ExpressionRenderHandler, ExpressionRendererEvent, AnyExpressionFunctionDefinition, AnyExpressionTypeDefinition, ArgumentType, buildExpression, buildExpressionFunction, Datatable, DatatableColumn, DatatableColumnType, DatatableRow, Execution, ExecutionContract, ExecutionContainer, ExecutionContext, ExecutionParams, ExecutionState, Executor, ExecutorContainer, ExecutorState, ExpressionAstArgument, ExpressionAstExpression, ExpressionAstExpressionBuilder, ExpressionAstFunction, ExpressionAstFunctionBuilder, ExpressionAstNode, ExpressionFunction, ExpressionFunctionDefinition, ExpressionFunctionDefinitions, ExpressionFunctionOpenSearchDashboards, ExpressionFunctionParameter, ExpressionImage, ExpressionRenderDefinition, ExpressionRenderer, ExpressionRendererRegistry, ExpressionType, ExpressionTypeDefinition, ExpressionTypeStyle, ExpressionValue, ExpressionValueBoxed, ExpressionValueConverter, ExpressionValueError, ExpressionValueNum, ExpressionValueRender, ExpressionValueSearchContext, ExpressionValueUnboxed, ExpressionValueFilter, Font, FontLabel, FontStyle, FontValue, FontWeight, format, formatExpression, FunctionsRegistry, IInterpreterRenderHandlers, InterpreterErrorType, IRegistry, isExpressionAstBuilder, OPENSEARCH_DASHBOARDS_CONTEXT_NAME, OpenSearchDashboardsContext, OpenSearchDashboardsDatatable, OpenSearchDashboardsDatatableColumn, OpenSearchDashboardsDatatableColumnMeta, OpenSearchDashboardsDatatableRow, KnownTypeToString, Overflow, parse, parseExpression, PointSeries, PointSeriesColumn, PointSeriesColumnName, PointSeriesColumns, PointSeriesRow, Range, SerializedDatatable, SerializedFieldFormat, Style, TextAlignment, TextDecoration, TypesRegistry, TypeString, TypeToString, UnmappedTypeStrings, Render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "plugin", function() { return plugin; });
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index.scss */ "./public/index.scss");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_index_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _plugin__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./plugin */ "./public/plugin.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Plugin", function() { return _plugin__WEBPACK_IMPORTED_MODULE_1__["ExpressionsPublicPlugin"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionsPublicPlugin", function() { return _plugin__WEBPACK_IMPORTED_MODULE_1__["ExpressionsPublicPlugin"]; });

/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./types */ "./public/types/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionExecutor", function() { return _types__WEBPACK_IMPORTED_MODULE_2__["ExpressionExecutor"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "IExpressionLoaderParams", function() { return _types__WEBPACK_IMPORTED_MODULE_2__["IExpressionLoaderParams"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionRenderError", function() { return _types__WEBPACK_IMPORTED_MODULE_2__["ExpressionRenderError"]; });

/* harmony import */ var _react_expression_renderer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./react_expression_renderer */ "./public/react_expression_renderer.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionRendererComponent", function() { return _react_expression_renderer__WEBPACK_IMPORTED_MODULE_3__["ExpressionRendererComponent"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ReactExpressionRenderer", function() { return _react_expression_renderer__WEBPACK_IMPORTED_MODULE_3__["ReactExpressionRenderer"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ReactExpressionRendererProps", function() { return _react_expression_renderer__WEBPACK_IMPORTED_MODULE_3__["ReactExpressionRendererProps"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ReactExpressionRendererType", function() { return _react_expression_renderer__WEBPACK_IMPORTED_MODULE_3__["ReactExpressionRendererType"]; });

/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./render */ "./public/render.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionRenderHandler", function() { return _render__WEBPACK_IMPORTED_MODULE_4__["ExpressionRenderHandler"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionRendererEvent", function() { return _render__WEBPACK_IMPORTED_MODULE_4__["ExpressionRendererEvent"]; });

/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../common */ "./common/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "AnyExpressionFunctionDefinition", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["AnyExpressionFunctionDefinition"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "AnyExpressionTypeDefinition", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["AnyExpressionTypeDefinition"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ArgumentType", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ArgumentType"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "buildExpression", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["buildExpression"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "buildExpressionFunction", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["buildExpressionFunction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Datatable", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["Datatable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "DatatableColumn", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["DatatableColumn"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "DatatableColumnType", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["DatatableColumnType"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "DatatableRow", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["DatatableRow"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Execution", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["Execution"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExecutionContract", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExecutionContract"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExecutionContainer", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExecutionContainer"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExecutionContext", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExecutionContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExecutionParams", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExecutionParams"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExecutionState", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExecutionState"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Executor", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["Executor"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExecutorContainer", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExecutorContainer"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExecutorState", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExecutorState"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionAstArgument", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionAstArgument"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionAstExpression", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionAstExpression"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionAstExpressionBuilder", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionAstExpressionBuilder"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionAstFunction", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionAstFunction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionAstFunctionBuilder", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionAstFunctionBuilder"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionAstNode", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionAstNode"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionFunction", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionFunction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionFunctionDefinition", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionFunctionDefinition"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionFunctionDefinitions", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionFunctionDefinitions"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionFunctionOpenSearchDashboards", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionFunctionOpenSearchDashboards"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionFunctionParameter", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionFunctionParameter"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionImage", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionImage"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionRenderDefinition", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionRenderDefinition"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionRenderer", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionRenderer"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionRendererRegistry", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionRendererRegistry"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionType", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionType"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionTypeDefinition", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionTypeDefinition"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionTypeStyle", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionTypeStyle"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionValue", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionValue"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionValueBoxed", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionValueBoxed"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionValueConverter", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionValueConverter"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionValueError", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionValueError"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionValueNum", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionValueNum"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionValueRender", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionValueRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionValueSearchContext", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionValueSearchContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionValueUnboxed", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionValueUnboxed"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExpressionValueFilter", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionValueFilter"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Font", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["Font"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FontLabel", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["FontLabel"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FontStyle", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["FontStyle"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FontValue", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["FontValue"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FontWeight", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["FontWeight"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "format", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["format"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "formatExpression", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["formatExpression"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FunctionsRegistry", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["FunctionsRegistry"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "IInterpreterRenderHandlers", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["IInterpreterRenderHandlers"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "InterpreterErrorType", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["InterpreterErrorType"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "IRegistry", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["IRegistry"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isExpressionAstBuilder", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["isExpressionAstBuilder"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OPENSEARCH_DASHBOARDS_CONTEXT_NAME", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["OPENSEARCH_DASHBOARDS_CONTEXT_NAME"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsContext", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["OpenSearchDashboardsContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsDatatable", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["OpenSearchDashboardsDatatable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsDatatableColumn", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["OpenSearchDashboardsDatatableColumn"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsDatatableColumnMeta", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["OpenSearchDashboardsDatatableColumnMeta"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsDatatableRow", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["OpenSearchDashboardsDatatableRow"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "KnownTypeToString", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["KnownTypeToString"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Overflow", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["Overflow"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "parse", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["parse"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "parseExpression", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["parseExpression"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PointSeries", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["PointSeries"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PointSeriesColumn", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["PointSeriesColumn"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PointSeriesColumnName", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["PointSeriesColumnName"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PointSeriesColumns", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["PointSeriesColumns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PointSeriesRow", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["PointSeriesRow"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Range", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["Range"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SerializedDatatable", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["SerializedDatatable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SerializedFieldFormat", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["SerializedFieldFormat"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Style", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["Style"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TextAlignment", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["TextAlignment"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TextDecoration", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["TextDecoration"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TypesRegistry", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["TypesRegistry"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TypeString", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["TypeString"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TypeToString", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["TypeToString"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "UnmappedTypeStrings", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["UnmappedTypeStrings"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Render", function() { return _common__WEBPACK_IMPORTED_MODULE_5__["ExpressionValueRender"]; });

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




// OpenSearchDashboards Platform.


function plugin(initializerContext) {
  return new _plugin__WEBPACK_IMPORTED_MODULE_1__["ExpressionsPublicPlugin"](initializerContext);
}

// Static exports.





/***/ }),

/***/ "./public/loader.ts":
/*!**************************!*\
  !*** ./public/loader.ts ***!
  \**************************/
/*! exports provided: ExpressionLoader, loader */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExpressionLoader", function() { return ExpressionLoader; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "loader", function() { return loader; });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ "rxjs");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(rxjs__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs/operators */ "rxjs/operators");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(rxjs_operators__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./render */ "./public/render.ts");
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./services */ "./public/services.ts");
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






var ExpressionLoader = /*#__PURE__*/function () {
  function ExpressionLoader(element, _expression, _params) {
    var _this = this;
    _classCallCheck(this, ExpressionLoader);
    _defineProperty(this, "data$", void 0);
    _defineProperty(this, "update$", void 0);
    _defineProperty(this, "render$", void 0);
    _defineProperty(this, "events$", void 0);
    _defineProperty(this, "loading$", void 0);
    _defineProperty(this, "execution", void 0);
    _defineProperty(this, "renderHandler", void 0);
    _defineProperty(this, "dataSubject", void 0);
    _defineProperty(this, "loadingSubject", void 0);
    _defineProperty(this, "data", void 0);
    _defineProperty(this, "params", {});
    _defineProperty(this, "loadData", /*#__PURE__*/function () {
      var _ref = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(expression, params) {
        var prevDataHandler, data;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              if (_this.execution && _this.execution.isPending) {
                _this.execution.cancel();
              }
              _this.setParams(params);
              _this.execution = Object(_services__WEBPACK_IMPORTED_MODULE_4__["getExpressionsService"])().execute(expression, params.context, {
                search: params.searchContext,
                variables: params.variables || {},
                inspectorAdapters: params.inspectorAdapters
              });
              prevDataHandler = _this.execution;
              _context.next = 6;
              return prevDataHandler.getData();
            case 6:
              data = _context.sent;
              if (!(_this.execution !== prevDataHandler)) {
                _context.next = 9;
                break;
              }
              return _context.abrupt("return");
            case 9:
              _this.dataSubject.next(data);
            case 10:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      return function (_x, _x2) {
        return _ref.apply(this, arguments);
      };
    }());
    this.dataSubject = new rxjs__WEBPACK_IMPORTED_MODULE_0__["Subject"]();
    this.data$ = this.dataSubject.asObservable();
    this.loadingSubject = new rxjs__WEBPACK_IMPORTED_MODULE_0__["BehaviorSubject"](false);
    // loading is a "hot" observable,
    // as loading$ could emit straight away in the constructor
    // and we want to notify subscribers about it, but all subscriptions will happen later
    this.loading$ = this.loadingSubject.asObservable().pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_1__["filter"])(function (_) {
      return _ === true;
    }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_1__["map"])(function () {
      return void 0;
    }));
    this.renderHandler = new _render__WEBPACK_IMPORTED_MODULE_3__["ExpressionRenderHandler"](element, {
      onRenderError: _params && _params.onRenderError
    });
    this.render$ = this.renderHandler.render$;
    this.update$ = this.renderHandler.update$;
    this.events$ = this.renderHandler.events$;
    this.update$.subscribe(function (value) {
      if (value) {
        var newExpression = value.newExpression,
          newParams = value.newParams;
        _this.update(newExpression, newParams);
      }
    });
    this.data$.subscribe(function (data) {
      _this.render(data);
    });
    this.render$.subscribe(function () {
      _this.loadingSubject.next(false);
    });
    this.setParams(_params);
    if (_expression) {
      this.loadingSubject.next(true);
      this.loadData(_expression, this.params);
    }
  }
  _createClass(ExpressionLoader, [{
    key: "destroy",
    value: function destroy() {
      this.dataSubject.complete();
      this.loadingSubject.complete();
      this.renderHandler.destroy();
      if (this.execution) {
        this.execution.cancel();
      }
    }
  }, {
    key: "cancel",
    value: function cancel() {
      if (this.execution) {
        this.execution.cancel();
      }
    }
  }, {
    key: "getExpression",
    value: function getExpression() {
      if (this.execution) {
        return this.execution.getExpression();
      }
    }
  }, {
    key: "getAst",
    value: function getAst() {
      if (this.execution) {
        return this.execution.getAst();
      }
    }
  }, {
    key: "getElement",
    value: function getElement() {
      return this.renderHandler.getElement();
    }
  }, {
    key: "inspect",
    value: function inspect() {
      return this.execution ? this.execution.inspect() : undefined;
    }
  }, {
    key: "update",
    value: function update(expression, params) {
      this.setParams(params);
      this.loadingSubject.next(true);
      if (expression) {
        this.loadData(expression, this.params);
      } else if (this.data) {
        this.render(this.data);
      }
    }
  }, {
    key: "render",
    value: function render(data) {
      this.renderHandler.render(data, this.params.uiState);
    }
  }, {
    key: "setParams",
    value: function setParams(params) {
      var _this$execution;
      if (!params || !Object.keys(params).length) {
        return;
      }
      if (params.searchContext) {
        this.params.searchContext = Object(lodash__WEBPACK_IMPORTED_MODULE_2__["defaults"])({}, params.searchContext, this.params.searchContext || {});
      }
      if (params.uiState && this.params) {
        this.params.uiState = params.uiState;
      }
      if (params.variables && this.params) {
        this.params.variables = params.variables;
      }
      this.params.inspectorAdapters = params.inspectorAdapters || ((_this$execution = this.execution) === null || _this$execution === void 0 ? void 0 : _this$execution.inspect());
    }
  }]);
  return ExpressionLoader;
}();
var loader = function loader(element, expression, params) {
  return new ExpressionLoader(element, expression, params);
};

/***/ }),

/***/ "./public/plugin.ts":
/*!**************************!*\
  !*** ./public/plugin.ts ***!
  \**************************/
/*! exports provided: ExpressionsPublicPlugin */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExpressionsPublicPlugin", function() { return ExpressionsPublicPlugin; });
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../common */ "./common/index.ts");
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./services */ "./public/services.ts");
/* harmony import */ var _react_expression_renderer__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./react_expression_renderer */ "./public/react_expression_renderer.tsx");
/* harmony import */ var _loader__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./loader */ "./public/loader.ts");
/* harmony import */ var _render__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./render */ "./public/render.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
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






var ExpressionsPublicPlugin = /*#__PURE__*/function () {
  function ExpressionsPublicPlugin(initializerContext) {
    _classCallCheck(this, ExpressionsPublicPlugin);
    _defineProperty(this, "expressions", new _common__WEBPACK_IMPORTED_MODULE_0__["ExpressionsService"]());
  }
  _createClass(ExpressionsPublicPlugin, [{
    key: "configureExecutor",
    value: function configureExecutor(core) {
      var executor = this.expressions.executor;
      var getSavedObject = /*#__PURE__*/function () {
        var _ref = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(type, id) {
          var _yield$core$getStartS, _yield$core$getStartS2, start;
          return _regeneratorRuntime().wrap(function _callee$(_context) {
            while (1) switch (_context.prev = _context.next) {
              case 0:
                _context.next = 2;
                return core.getStartServices();
              case 2:
                _yield$core$getStartS = _context.sent;
                _yield$core$getStartS2 = _slicedToArray(_yield$core$getStartS, 1);
                start = _yield$core$getStartS2[0];
                return _context.abrupt("return", start.savedObjects.client.get(type, id));
              case 6:
              case "end":
                return _context.stop();
            }
          }, _callee);
        }));
        return function getSavedObject(_x, _x2) {
          return _ref.apply(this, arguments);
        };
      }();
      executor.extendContext({
        environment: 'client',
        getSavedObject: getSavedObject
      });
    }
  }, {
    key: "setup",
    value: function setup(core) {
      this.configureExecutor(core);
      var expressions = this.expressions;
      var renderers = expressions.renderers;
      Object(_services__WEBPACK_IMPORTED_MODULE_1__["setRenderersRegistry"])(renderers);
      Object(_services__WEBPACK_IMPORTED_MODULE_1__["setExpressionsService"])(expressions);
      var setup = expressions.setup();
      return Object.freeze(setup);
    }
  }, {
    key: "start",
    value: function start(core) {
      Object(_services__WEBPACK_IMPORTED_MODULE_1__["setNotifications"])(core.notifications);
      var expressions = this.expressions;
      var start = _objectSpread(_objectSpread({}, expressions.start()), {}, {
        ExpressionLoader: _loader__WEBPACK_IMPORTED_MODULE_3__["ExpressionLoader"],
        ExpressionRenderHandler: _render__WEBPACK_IMPORTED_MODULE_4__["ExpressionRenderHandler"],
        loader: _loader__WEBPACK_IMPORTED_MODULE_3__["loader"],
        ReactExpressionRenderer: _react_expression_renderer__WEBPACK_IMPORTED_MODULE_2__["ReactExpressionRenderer"],
        render: _render__WEBPACK_IMPORTED_MODULE_4__["render"]
      });
      return Object.freeze(start);
    }
  }, {
    key: "stop",
    value: function stop() {
      this.expressions.stop();
    }
  }]);
  return ExpressionsPublicPlugin;
}();

/***/ }),

/***/ "./public/react_expression_renderer.tsx":
/*!**********************************************!*\
  !*** ./public/react_expression_renderer.tsx ***!
  \**********************************************/
/*! exports provided: ReactExpressionRenderer */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ReactExpressionRenderer", function() { return ReactExpressionRenderer; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ "rxjs/operators");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_use_lib_useShallowCompareEffect__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-use/lib/useShallowCompareEffect */ "../../../node_modules/react-use/lib/useShallowCompareEffect.js");
/* harmony import */ var react_use_lib_useShallowCompareEffect__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_use_lib_useShallowCompareEffect__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @osd/ui-shared-deps/theme */ "@osd/ui-shared-deps/theme");
/* harmony import */ var _osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _loader__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./loader */ "./public/loader.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["className", "dataAttrs", "padding", "renderError", "expression", "onEvent", "reload$"];
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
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
function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }
function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }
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









// Accept all options of the runner as props except for the
// dom element which is provided by the component itself
var defaultState = {
  isEmpty: true,
  isLoading: false,
  error: null
};
var ReactExpressionRenderer = function ReactExpressionRenderer(_ref) {
  var className = _ref.className,
    dataAttrs = _ref.dataAttrs,
    padding = _ref.padding,
    renderError = _ref.renderError,
    expression = _ref.expression,
    onEvent = _ref.onEvent,
    reload$ = _ref.reload$,
    expressionLoaderOptions = _objectWithoutProperties(_ref, _excluded);
  var mountpoint = Object(react__WEBPACK_IMPORTED_MODULE_0__["useRef"])(null);
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(_objectSpread({}, defaultState)),
    _useState2 = _slicedToArray(_useState, 2),
    state = _useState2[0],
    setState = _useState2[1];
  var hasCustomRenderErrorHandler = !!renderError;
  var expressionLoaderRef = Object(react__WEBPACK_IMPORTED_MODULE_0__["useRef"])(null);
  // flag to skip next render$ notification,
  // because of just handled error
  var hasHandledErrorRef = Object(react__WEBPACK_IMPORTED_MODULE_0__["useRef"])(false);

  // will call done() in LayoutEffect when done with rendering custom error state
  var errorRenderHandlerRef = Object(react__WEBPACK_IMPORTED_MODULE_0__["useRef"])(null);

  /* eslint-disable react-hooks/exhaustive-deps */
  // OK to ignore react-hooks/exhaustive-deps because options update is handled by calling .update()
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(function () {
    var subs = [];
    expressionLoaderRef.current = new _loader__WEBPACK_IMPORTED_MODULE_6__["ExpressionLoader"](mountpoint.current, expression, _objectSpread(_objectSpread({}, expressionLoaderOptions), {}, {
      // react component wrapper provides different
      // error handling api which is easier to work with from react
      // if custom renderError is not provided then we fallback to default error handling from ExpressionLoader
      onRenderError: hasCustomRenderErrorHandler ? function (domNode, error, handlers) {
        errorRenderHandlerRef.current = handlers;
        setState(function () {
          return _objectSpread(_objectSpread({}, defaultState), {}, {
            isEmpty: false,
            error: error
          });
        });
        if (expressionLoaderOptions.onRenderError) {
          expressionLoaderOptions.onRenderError(domNode, error, handlers);
        }
      } : expressionLoaderOptions.onRenderError
    }));
    if (onEvent) {
      subs.push(expressionLoaderRef.current.events$.subscribe(function (event) {
        onEvent(event);
      }));
    }
    subs.push(expressionLoaderRef.current.loading$.subscribe(function () {
      hasHandledErrorRef.current = false;
      setState(function (prevState) {
        return _objectSpread(_objectSpread({}, prevState), {}, {
          isLoading: true
        });
      });
    }), expressionLoaderRef.current.render$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["filter"])(function () {
      return !hasHandledErrorRef.current;
    })).subscribe(function (item) {
      setState(function () {
        return _objectSpread(_objectSpread({}, defaultState), {}, {
          isEmpty: false
        });
      });
    }));
    return function () {
      subs.forEach(function (s) {
        return s.unsubscribe();
      });
      if (expressionLoaderRef.current) {
        expressionLoaderRef.current.destroy();
        expressionLoaderRef.current = null;
      }
      errorRenderHandlerRef.current = null;
    };
  }, [hasCustomRenderErrorHandler, onEvent]);
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(function () {
    var subscription = reload$ === null || reload$ === void 0 ? void 0 : reload$.subscribe(function () {
      if (expressionLoaderRef.current) {
        expressionLoaderRef.current.update(expression, expressionLoaderOptions);
      }
    });
    return function () {
      return subscription === null || subscription === void 0 ? void 0 : subscription.unsubscribe();
    };
  }, [reload$, expression].concat(_toConsumableArray(Object.values(expressionLoaderOptions))));

  // Re-fetch data automatically when the inputs change
  react_use_lib_useShallowCompareEffect__WEBPACK_IMPORTED_MODULE_3___default()(function () {
    if (expressionLoaderRef.current) {
      expressionLoaderRef.current.update(expression, expressionLoaderOptions);
    }
  },
  // when expression is changed by reference and when any other loaderOption is changed by reference
  [_objectSpread({
    expression: expression
  }, expressionLoaderOptions)]);

  /* eslint-enable react-hooks/exhaustive-deps */
  // call expression loader's done() handler when finished rendering custom error state
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useLayoutEffect"])(function () {
    if (state.error && errorRenderHandlerRef.current) {
      hasHandledErrorRef.current = true;
      errorRenderHandlerRef.current.done();
      errorRenderHandlerRef.current = null;
    }
  }, [state.error]);
  var classes = classnames__WEBPACK_IMPORTED_MODULE_1___default()('expExpressionRenderer', className, {
    'expExpressionRenderer-isEmpty': state.isEmpty,
    'expExpressionRenderer-hasError': !!state.error
  });
  var expressionStyles = {};

  // TODO: refactor to SCSS instead of getting values from theme: https://github.com/opensearch-project/OpenSearch-Dashboards/issues/5661
  if (padding) {
    expressionStyles.padding = _osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__["euiThemeVars"].paddingSizes[padding];
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", _extends({}, dataAttrs, {
    className: classes
  }), state.isEmpty && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiLoadingChart"], {
    mono: true,
    size: "l"
  }), state.isLoading && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiProgress"], {
    size: "xs",
    color: "accent",
    position: "absolute"
  }), !state.isLoading && state.error && renderError && renderError(state.error.message, state.error), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "expExpressionRenderer__expression",
    style: expressionStyles,
    ref: mountpoint
  }));
};

/***/ }),

/***/ "./public/render.ts":
/*!**************************!*\
  !*** ./public/render.ts ***!
  \**************************/
/*! exports provided: ExpressionRenderHandler, render */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExpressionRenderHandler", function() { return ExpressionRenderHandler; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ "rxjs");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(rxjs__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs/operators */ "rxjs/operators");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(rxjs_operators__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _render_error_handler__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./render_error_handler */ "./public/render_error_handler.ts");
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./services */ "./public/services.ts");
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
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





var ExpressionRenderHandler = /*#__PURE__*/_createClass(function ExpressionRenderHandler(element) {
  var _this = this;
  var _ref = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {},
    onRenderError = _ref.onRenderError;
  _classCallCheck(this, ExpressionRenderHandler);
  _defineProperty(this, "render$", void 0);
  _defineProperty(this, "update$", void 0);
  _defineProperty(this, "events$", void 0);
  _defineProperty(this, "element", void 0);
  _defineProperty(this, "destroyFn", void 0);
  _defineProperty(this, "renderCount", 0);
  _defineProperty(this, "renderSubject", void 0);
  _defineProperty(this, "eventsSubject", void 0);
  _defineProperty(this, "updateSubject", void 0);
  _defineProperty(this, "handlers", void 0);
  _defineProperty(this, "onRenderError", void 0);
  _defineProperty(this, "render", /*#__PURE__*/function () {
    var _ref2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(data, uiState) {
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            if (!(!data || _typeof(data) !== 'object')) {
              _context.next = 2;
              break;
            }
            return _context.abrupt("return", _this.handleRenderError(new Error('invalid data provided to the expression renderer')));
          case 2:
            if (!(data.type !== 'render' || !data.as)) {
              _context.next = 8;
              break;
            }
            if (!(data.type === 'error')) {
              _context.next = 7;
              break;
            }
            return _context.abrupt("return", _this.handleRenderError(data.error));
          case 7:
            return _context.abrupt("return", _this.handleRenderError(new Error('invalid data provided to the expression renderer')));
          case 8:
            if (Object(_services__WEBPACK_IMPORTED_MODULE_3__["getRenderersRegistry"])().get(data.as)) {
              _context.next = 10;
              break;
            }
            return _context.abrupt("return", _this.handleRenderError(new Error("invalid renderer id '".concat(data.as, "'"))));
          case 10:
            _context.prev = 10;
            _context.next = 13;
            return Object(_services__WEBPACK_IMPORTED_MODULE_3__["getRenderersRegistry"])().get(data.as).render(_this.element, data.value, _objectSpread(_objectSpread({}, _this.handlers), {}, {
              uiState: uiState
            }));
          case 13:
            _context.next = 18;
            break;
          case 15:
            _context.prev = 15;
            _context.t0 = _context["catch"](10);
            return _context.abrupt("return", _this.handleRenderError(_context.t0));
          case 18:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[10, 15]]);
    }));
    return function (_x, _x2) {
      return _ref2.apply(this, arguments);
    };
  }());
  _defineProperty(this, "destroy", function () {
    _this.renderSubject.complete();
    _this.eventsSubject.complete();
    _this.updateSubject.complete();
    if (_this.destroyFn) {
      _this.destroyFn();
    }
  });
  _defineProperty(this, "getElement", function () {
    return _this.element;
  });
  _defineProperty(this, "handleRenderError", function (error) {
    _this.onRenderError(_this.element, error, _this.handlers);
  });
  this.element = element;
  this.eventsSubject = new rxjs__WEBPACK_IMPORTED_MODULE_0__["Subject"]();
  this.events$ = this.eventsSubject.asObservable();
  this.onRenderError = onRenderError || _render_error_handler__WEBPACK_IMPORTED_MODULE_2__["renderErrorHandler"];
  this.renderSubject = new rxjs__WEBPACK_IMPORTED_MODULE_0__["BehaviorSubject"](null);
  this.render$ = this.renderSubject.asObservable().pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_1__["filter"])(function (_) {
    return _ !== null;
  }));
  this.updateSubject = new rxjs__WEBPACK_IMPORTED_MODULE_0__["Subject"]();
  this.update$ = this.updateSubject.asObservable();
  this.handlers = {
    onDestroy: function onDestroy(fn) {
      _this.destroyFn = fn;
    },
    done: function done() {
      _this.renderCount++;
      _this.renderSubject.next(_this.renderCount);
    },
    reload: function reload() {
      _this.updateSubject.next(null);
    },
    update: function update(params) {
      _this.updateSubject.next(params);
    },
    event: function event(data) {
      _this.eventsSubject.next(data);
    }
  };
});
function render(element, data, options) {
  var handler = new ExpressionRenderHandler(element, options);
  handler.render(data);
  return handler;
}

/***/ }),

/***/ "./public/render_error_handler.ts":
/*!****************************************!*\
  !*** ./public/render_error_handler.ts ***!
  \****************************************/
/*! exports provided: renderErrorHandler */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "renderErrorHandler", function() { return renderErrorHandler; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./services */ "./public/services.ts");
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



var renderErrorHandler = function renderErrorHandler(element, error, handlers) {
  if (error.name === 'AbortError') {
    handlers.done();
    return;
  }
  Object(_services__WEBPACK_IMPORTED_MODULE_1__["getNotifications"])().toasts.addError(error, {
    title: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('expressions.defaultErrorRenderer.errorTitle', {
      defaultMessage: 'Error in visualisation'
    }),
    toastMessage: error.message
  });
  handlers.done();
};

/***/ }),

/***/ "./public/services.ts":
/*!****************************!*\
  !*** ./public/services.ts ***!
  \****************************/
/*! exports provided: getNotifications, setNotifications, getRenderersRegistry, setRenderersRegistry, getExpressionsService, setExpressionsService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getNotifications", function() { return getNotifications; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setNotifications", function() { return setNotifications; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getRenderersRegistry", function() { return getRenderersRegistry; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setRenderersRegistry", function() { return setRenderersRegistry; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getExpressionsService", function() { return getExpressionsService; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setExpressionsService", function() { return setExpressionsService; });
/* harmony import */ var _opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../opensearch_dashboards_utils/public */ "plugin/opensearchDashboardsUtils/public");
/* harmony import */ var _opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_0__);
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


var _createGetterSetter = Object(_opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('Notifications'),
  _createGetterSetter2 = _slicedToArray(_createGetterSetter, 2),
  getNotifications = _createGetterSetter2[0],
  setNotifications = _createGetterSetter2[1];

var _createGetterSetter3 = Object(_opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('Renderers registry'),
  _createGetterSetter4 = _slicedToArray(_createGetterSetter3, 2),
  getRenderersRegistry = _createGetterSetter4[0],
  setRenderersRegistry = _createGetterSetter4[1];

var _createGetterSetter5 = Object(_opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('ExpressionsService'),
  _createGetterSetter6 = _slicedToArray(_createGetterSetter5, 2),
  getExpressionsService = _createGetterSetter6[0],
  setExpressionsService = _createGetterSetter6[1];


/***/ }),

/***/ "./public/types/index.ts":
/*!*******************************!*\
  !*** ./public/types/index.ts ***!
  \*******************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "@elastic/eui":
/*!***********************************************!*\
  !*** external "__osdSharedDeps__.ElasticEui" ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.ElasticEui;

/***/ }),

/***/ "@osd/i18n":
/*!********************************************!*\
  !*** external "__osdSharedDeps__.OsdI18n" ***!
  \********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.OsdI18n;

/***/ }),

/***/ "@osd/ui-shared-deps/theme":
/*!******************************************!*\
  !*** external "__osdSharedDeps__.Theme" ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.Theme;

/***/ }),

/***/ "lodash":
/*!*******************************************!*\
  !*** external "__osdSharedDeps__.Lodash" ***!
  \*******************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.Lodash;

/***/ }),

/***/ "plugin/data/common":
/*!*******************************************!*\
  !*** @osd/bundleRef "plugin/data/common" ***!
  \*******************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/data/common');
      Object.defineProperties(__webpack_exports__, Object.getOwnPropertyDescriptors(ns))
    

/***/ }),

/***/ "plugin/data/common/utils/abort_utils":
/*!*************************************************************!*\
  !*** @osd/bundleRef "plugin/data/common/utils/abort_utils" ***!
  \*************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/data/common/utils/abort_utils');
      Object.defineProperties(__webpack_exports__, Object.getOwnPropertyDescriptors(ns))
    

/***/ }),

/***/ "plugin/inspector/common":
/*!************************************************!*\
  !*** @osd/bundleRef "plugin/inspector/common" ***!
  \************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/inspector/common');
      Object.defineProperties(__webpack_exports__, Object.getOwnPropertyDescriptors(ns))
    

/***/ }),

/***/ "plugin/opensearchDashboardsUtils/common":
/*!****************************************************************!*\
  !*** @osd/bundleRef "plugin/opensearchDashboardsUtils/common" ***!
  \****************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/opensearchDashboardsUtils/common');
      Object.defineProperties(__webpack_exports__, Object.getOwnPropertyDescriptors(ns))
    

/***/ }),

/***/ "plugin/opensearchDashboardsUtils/common/state_containers":
/*!*********************************************************************************!*\
  !*** @osd/bundleRef "plugin/opensearchDashboardsUtils/common/state_containers" ***!
  \*********************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/opensearchDashboardsUtils/common/state_containers');
      Object.defineProperties(__webpack_exports__, Object.getOwnPropertyDescriptors(ns))
    

/***/ }),

/***/ "plugin/opensearchDashboardsUtils/public":
/*!****************************************************************!*\
  !*** @osd/bundleRef "plugin/opensearchDashboardsUtils/public" ***!
  \****************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/opensearchDashboardsUtils/public');
      Object.defineProperties(__webpack_exports__, Object.getOwnPropertyDescriptors(ns))
    

/***/ }),

/***/ "react":
/*!******************************************!*\
  !*** external "__osdSharedDeps__.React" ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.React;

/***/ }),

/***/ "rxjs":
/*!*****************************************!*\
  !*** external "__osdSharedDeps__.Rxjs" ***!
  \*****************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.Rxjs;

/***/ }),

/***/ "rxjs/operators":
/*!**************************************************!*\
  !*** external "__osdSharedDeps__.RxjsOperators" ***!
  \**************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.RxjsOperators;

/***/ }),

/***/ "tslib":
/*!******************************************!*\
  !*** external "__osdSharedDeps__.TsLib" ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.TsLib;

/***/ })

/******/ });
//# sourceMappingURL=expressions.plugin.js.map