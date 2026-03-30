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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.embPanel{z-index:auto;flex:1;display:flex;flex-direction:column;height:100%;min-height:26px;position:relative}.embPanel-isLoading{justify-content:center;align-items:center}.embPanel .embPanel__content{display:flex;flex:1 1 100%;z-index:1;min-height:0}.embPanel .embPanel__content--fullWidth{width:100%}.embPanel__header{flex:0 0 auto;display:flex;justify-content:flex-end}.embPanel__title{color:#dfe5ef;font-size:12px;font-size:0.75rem;line-height:1.5rem;font-weight:700;overflow:hidden;line-height:1.5;flex-grow:1;display:flex;flex-wrap:wrap;align-items:center}.embPanel__title:not(:empty){line-height:24px;padding-left:8px}.embPanel__title .embPanel__titleInner{overflow:hidden;display:flex;align-items:center;padding-right:8px}.embPanel__title .embPanel__titleTooltipAnchor{max-width:100%}.embPanel__title .embPanel__titleText{max-width:100%;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;word-wrap:normal !important}.embPanel__title .embPanel__placeholderTitleText{max-width:100%;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;word-wrap:normal !important;font-weight:400;color:#535966}.embPanel__dragger:not(.embPanel__title){flex-grow:1}.embPanel__header--floater{position:absolute;right:0;top:0;left:0;z-index:1000}.embPanel__optionsMenuButton{background-color:rgba(212,218,229,.1);border-bottom-right-radius:0;border-top-left-radius:0}.embPanel__optionsMenuButton:focus{background-color:#093b56}.embPanel .embPanel__optionsMenuButton{opacity:0}.embPanel .embPanel__optionsMenuButton:focus{opacity:1}.embPanel:hover .embPanel__optionsMenuButton{opacity:1}.embPanel--editing{border-style:dashed;border-color:#535966;transition:all 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.embPanel--editing:hover,.embPanel--editing:focus{box-shadow:0 4px 8px 0 rgba(0,0,0,.15),0 2px 2px -1px rgba(0,0,0,.3)}.embPanel--editing .embPanel__dragger{transition:background-color 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.embPanel--editing .embPanel__dragger:hover{background-color:rgba(255,206,122,.3);cursor:move}.embPanel--editing .embPanel__optionsMenuButton{opacity:1}.embPanel--loading .embPanel__title{color:#7a7f89}.embPanel__error{text-align:center;justify-content:center;flex-direction:column;overflow:auto;padding:8px}.embPanel__label{position:absolute;padding-left:8px}.embPanel__content[data-error],.embPanel__content[data-loading]{pointer-events:none;filter:grayscale(100%);filter:gray}.embPanel__optionsMenuForm{padding:16px}\n", "",{"version":3,"sources":["webpack://./public/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,UAAU,YAAY,CAAC,MAAM,CAAC,YAAY,CAAC,qBAAqB,CAAC,WAAW,CAAC,eAAe,CAAC,iBAAiB,CAAC,oBAAoB,sBAAsB,CAAC,kBAAkB,CAAC,6BAA6B,YAAY,CAAC,aAAa,CAAC,SAAS,CAAC,YAAY,CAAC,wCAAwC,UAAU,CAAC,kBAAkB,aAAa,CAAC,YAAY,CAAC,wBAAwB,CAAC,iBAAiB,aAAa,CAAC,cAAc,CAAC,iBAAiB,CAAC,kBAAkB,CAAC,eAAe,CAAC,eAAe,CAAC,eAAe,CAAC,WAAW,CAAC,YAAY,CAAC,cAAc,CAAC,kBAAkB,CAAC,6BAA6B,gBAAgB,CAAC,gBAAgB,CAAC,uCAAuC,eAAe,CAAC,YAAY,CAAC,kBAAkB,CAAC,iBAAiB,CAAC,+CAA+C,cAAc,CAAC,sCAAsC,cAAc,CAAC,0BAA0B,CAAC,iCAAiC,CAAC,6BAA6B,CAAC,2BAA2B,CAAC,iDAAiD,cAAc,CAAC,0BAA0B,CAAC,iCAAiC,CAAC,6BAA6B,CAAC,2BAA2B,CAAC,eAAe,CAAC,aAAa,CAAC,yCAAyC,WAAW,CAAC,2BAA2B,iBAAiB,CAAC,OAAO,CAAC,KAAK,CAAC,MAAM,CAAC,YAAY,CAAC,6BAA6B,qCAAqC,CAAC,4BAA4B,CAAC,wBAAwB,CAAC,mCAAmC,wBAAwB,CAAC,uCAAuC,SAAS,CAAC,6CAA6C,SAAS,CAAC,6CAA6C,SAAS,CAAC,mBAAmB,mBAAmB,CAAC,oBAAoB,CAAC,0DAA0D,CAAC,kDAAkD,oEAAoE,CAAC,sCAAsC,uEAAuE,CAAC,4CAA4C,qCAAqC,CAAC,WAAW,CAAC,gDAAgD,SAAS,CAAC,oCAAoC,aAAa,CAAC,iBAAiB,iBAAiB,CAAC,sBAAsB,CAAC,qBAAqB,CAAC,aAAa,CAAC,WAAW,CAAC,iBAAiB,iBAAiB,CAAC,gBAAgB,CAAC,gEAAgE,mBAAmB,CAAC,sBAAsB,CAAC,WAAW,CAAC,2BAA2B,YAAY","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.embPanel{z-index:auto;flex:1;display:flex;flex-direction:column;height:100%;min-height:26px;position:relative}.embPanel-isLoading{justify-content:center;align-items:center}.embPanel .embPanel__content{display:flex;flex:1 1 100%;z-index:1;min-height:0}.embPanel .embPanel__content--fullWidth{width:100%}.embPanel__header{flex:0 0 auto;display:flex;justify-content:flex-end}.embPanel__title{color:#dfe5ef;font-size:12px;font-size:0.75rem;line-height:1.5rem;font-weight:700;overflow:hidden;line-height:1.5;flex-grow:1;display:flex;flex-wrap:wrap;align-items:center}.embPanel__title:not(:empty){line-height:24px;padding-left:8px}.embPanel__title .embPanel__titleInner{overflow:hidden;display:flex;align-items:center;padding-right:8px}.embPanel__title .embPanel__titleTooltipAnchor{max-width:100%}.embPanel__title .embPanel__titleText{max-width:100%;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;word-wrap:normal !important}.embPanel__title .embPanel__placeholderTitleText{max-width:100%;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;word-wrap:normal !important;font-weight:400;color:#535966}.embPanel__dragger:not(.embPanel__title){flex-grow:1}.embPanel__header--floater{position:absolute;right:0;top:0;left:0;z-index:1000}.embPanel__optionsMenuButton{background-color:rgba(212,218,229,.1);border-bottom-right-radius:0;border-top-left-radius:0}.embPanel__optionsMenuButton:focus{background-color:#093b56}.embPanel .embPanel__optionsMenuButton{opacity:0}.embPanel .embPanel__optionsMenuButton:focus{opacity:1}.embPanel:hover .embPanel__optionsMenuButton{opacity:1}.embPanel--editing{border-style:dashed;border-color:#535966;transition:all 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.embPanel--editing:hover,.embPanel--editing:focus{box-shadow:0 4px 8px 0 rgba(0,0,0,.15),0 2px 2px -1px rgba(0,0,0,.3)}.embPanel--editing .embPanel__dragger{transition:background-color 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.embPanel--editing .embPanel__dragger:hover{background-color:rgba(255,206,122,.3);cursor:move}.embPanel--editing .embPanel__optionsMenuButton{opacity:1}.embPanel--loading .embPanel__title{color:#7a7f89}.embPanel__error{text-align:center;justify-content:center;flex-direction:column;overflow:auto;padding:8px}.embPanel__label{position:absolute;padding-left:8px}.embPanel__content[data-error],.embPanel__content[data-loading]{pointer-events:none;filter:grayscale(100%);filter:gray}.embPanel__optionsMenuForm{padding:16px}\n"],"sourceRoot":""}]);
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.embPanel{z-index:auto;flex:1;display:flex;flex-direction:column;height:100%;min-height:26px;position:relative}.embPanel-isLoading{justify-content:center;align-items:center}.embPanel .embPanel__content{display:flex;flex:1 1 100%;z-index:1;min-height:0}.embPanel .embPanel__content--fullWidth{width:100%}.embPanel__header{flex:0 0 auto;display:flex;justify-content:flex-end}.embPanel__title{color:#1a1c21;font-size:12px;font-size:0.75rem;line-height:1.5rem;font-weight:700;overflow:hidden;line-height:1.5;flex-grow:1;display:flex;flex-wrap:wrap;align-items:center}.embPanel__title:not(:empty){line-height:24px;padding-left:8px}.embPanel__title .embPanel__titleInner{overflow:hidden;display:flex;align-items:center;padding-right:8px}.embPanel__title .embPanel__titleTooltipAnchor{max-width:100%}.embPanel__title .embPanel__titleText{max-width:100%;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;word-wrap:normal !important}.embPanel__title .embPanel__placeholderTitleText{max-width:100%;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;word-wrap:normal !important;font-weight:400;color:#98a2b3}.embPanel__dragger:not(.embPanel__title){flex-grow:1}.embPanel__header--floater{position:absolute;right:0;top:0;left:0;z-index:1000}.embPanel__optionsMenuButton{background-color:rgba(52,55,65,.1);border-bottom-right-radius:0;border-top-left-radius:0}.embPanel__optionsMenuButton:focus{background-color:#e6f0f8}.embPanel .embPanel__optionsMenuButton{opacity:0}.embPanel .embPanel__optionsMenuButton:focus{opacity:1}.embPanel:hover .embPanel__optionsMenuButton{opacity:1}.embPanel--editing{border-style:dashed;border-color:#98a2b3;transition:all 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.embPanel--editing:hover,.embPanel--editing:focus{box-shadow:0 4px 8px 0 rgba(152,162,179,.15),0 2px 2px -1px rgba(152,162,179,.3)}.embPanel--editing .embPanel__dragger{transition:background-color 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.embPanel--editing .embPanel__dragger:hover{background-color:rgba(245,167,0,.1);cursor:move}.embPanel--editing .embPanel__optionsMenuButton{opacity:1}.embPanel--loading .embPanel__title{color:#6a717d}.embPanel__error{text-align:center;justify-content:center;flex-direction:column;overflow:auto;padding:8px}.embPanel__label{position:absolute;padding-left:8px}.embPanel__content[data-error],.embPanel__content[data-loading]{pointer-events:none;filter:grayscale(100%);filter:gray}.embPanel__optionsMenuForm{padding:16px}\n", "",{"version":3,"sources":["webpack://./public/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,UAAU,YAAY,CAAC,MAAM,CAAC,YAAY,CAAC,qBAAqB,CAAC,WAAW,CAAC,eAAe,CAAC,iBAAiB,CAAC,oBAAoB,sBAAsB,CAAC,kBAAkB,CAAC,6BAA6B,YAAY,CAAC,aAAa,CAAC,SAAS,CAAC,YAAY,CAAC,wCAAwC,UAAU,CAAC,kBAAkB,aAAa,CAAC,YAAY,CAAC,wBAAwB,CAAC,iBAAiB,aAAa,CAAC,cAAc,CAAC,iBAAiB,CAAC,kBAAkB,CAAC,eAAe,CAAC,eAAe,CAAC,eAAe,CAAC,WAAW,CAAC,YAAY,CAAC,cAAc,CAAC,kBAAkB,CAAC,6BAA6B,gBAAgB,CAAC,gBAAgB,CAAC,uCAAuC,eAAe,CAAC,YAAY,CAAC,kBAAkB,CAAC,iBAAiB,CAAC,+CAA+C,cAAc,CAAC,sCAAsC,cAAc,CAAC,0BAA0B,CAAC,iCAAiC,CAAC,6BAA6B,CAAC,2BAA2B,CAAC,iDAAiD,cAAc,CAAC,0BAA0B,CAAC,iCAAiC,CAAC,6BAA6B,CAAC,2BAA2B,CAAC,eAAe,CAAC,aAAa,CAAC,yCAAyC,WAAW,CAAC,2BAA2B,iBAAiB,CAAC,OAAO,CAAC,KAAK,CAAC,MAAM,CAAC,YAAY,CAAC,6BAA6B,kCAAkC,CAAC,4BAA4B,CAAC,wBAAwB,CAAC,mCAAmC,wBAAwB,CAAC,uCAAuC,SAAS,CAAC,6CAA6C,SAAS,CAAC,6CAA6C,SAAS,CAAC,mBAAmB,mBAAmB,CAAC,oBAAoB,CAAC,0DAA0D,CAAC,kDAAkD,gFAAgF,CAAC,sCAAsC,uEAAuE,CAAC,4CAA4C,mCAAmC,CAAC,WAAW,CAAC,gDAAgD,SAAS,CAAC,oCAAoC,aAAa,CAAC,iBAAiB,iBAAiB,CAAC,sBAAsB,CAAC,qBAAqB,CAAC,aAAa,CAAC,WAAW,CAAC,iBAAiB,iBAAiB,CAAC,gBAAgB,CAAC,gEAAgE,mBAAmB,CAAC,sBAAsB,CAAC,WAAW,CAAC,2BAA2B,YAAY","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.embPanel{z-index:auto;flex:1;display:flex;flex-direction:column;height:100%;min-height:26px;position:relative}.embPanel-isLoading{justify-content:center;align-items:center}.embPanel .embPanel__content{display:flex;flex:1 1 100%;z-index:1;min-height:0}.embPanel .embPanel__content--fullWidth{width:100%}.embPanel__header{flex:0 0 auto;display:flex;justify-content:flex-end}.embPanel__title{color:#1a1c21;font-size:12px;font-size:0.75rem;line-height:1.5rem;font-weight:700;overflow:hidden;line-height:1.5;flex-grow:1;display:flex;flex-wrap:wrap;align-items:center}.embPanel__title:not(:empty){line-height:24px;padding-left:8px}.embPanel__title .embPanel__titleInner{overflow:hidden;display:flex;align-items:center;padding-right:8px}.embPanel__title .embPanel__titleTooltipAnchor{max-width:100%}.embPanel__title .embPanel__titleText{max-width:100%;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;word-wrap:normal !important}.embPanel__title .embPanel__placeholderTitleText{max-width:100%;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;word-wrap:normal !important;font-weight:400;color:#98a2b3}.embPanel__dragger:not(.embPanel__title){flex-grow:1}.embPanel__header--floater{position:absolute;right:0;top:0;left:0;z-index:1000}.embPanel__optionsMenuButton{background-color:rgba(52,55,65,.1);border-bottom-right-radius:0;border-top-left-radius:0}.embPanel__optionsMenuButton:focus{background-color:#e6f0f8}.embPanel .embPanel__optionsMenuButton{opacity:0}.embPanel .embPanel__optionsMenuButton:focus{opacity:1}.embPanel:hover .embPanel__optionsMenuButton{opacity:1}.embPanel--editing{border-style:dashed;border-color:#98a2b3;transition:all 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.embPanel--editing:hover,.embPanel--editing:focus{box-shadow:0 4px 8px 0 rgba(152,162,179,.15),0 2px 2px -1px rgba(152,162,179,.3)}.embPanel--editing .embPanel__dragger{transition:background-color 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.embPanel--editing .embPanel__dragger:hover{background-color:rgba(245,167,0,.1);cursor:move}.embPanel--editing .embPanel__optionsMenuButton{opacity:1}.embPanel--loading .embPanel__title{color:#6a717d}.embPanel__error{text-align:center;justify-content:center;flex-direction:column;overflow:auto;padding:8px}.embPanel__label{position:absolute;padding-left:8px}.embPanel__content[data-error],.embPanel__content[data-loading]{pointer-events:none;filter:grayscale(100%);filter:gray}.embPanel__optionsMenuForm{padding:16px}\n"],"sourceRoot":""}]);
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.embPanel{z-index:auto;flex:1;display:flex;flex-direction:column;height:100%;min-height:26px;position:relative}.embPanel-isLoading{justify-content:center;align-items:center}.embPanel .embPanel__content{display:flex;flex:1 1 100%;z-index:1;min-height:0}.embPanel .embPanel__content--fullWidth{width:100%}.embPanel__header{flex:0 0 auto;display:flex;justify-content:flex-end}.embPanel__title{color:#dfe5ef;font-size:13.5px;font-size:0.75rem;line-height:1.3333333333rem;font-weight:700;letter-spacing:-0.005em;overflow:hidden;line-height:1.5;flex-grow:1;display:flex;flex-wrap:wrap;align-items:center}.embPanel__title:not(:empty){line-height:24px;padding-left:8px}.embPanel__title .embPanel__titleInner{overflow:hidden;display:flex;align-items:center;padding-right:8px}.embPanel__title .embPanel__titleTooltipAnchor{max-width:100%}.embPanel__title .embPanel__titleText{max-width:100%;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;word-wrap:normal !important}.embPanel__title .embPanel__placeholderTitleText{max-width:100%;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;word-wrap:normal !important;font-weight:400;color:#5b6875}.embPanel__dragger:not(.embPanel__title){flex-grow:1}.embPanel__header--floater{position:absolute;right:0;top:0;left:0;z-index:1000}.embPanel__optionsMenuButton{background-color:rgba(223,227,232,.1);border-bottom-right-radius:0;border-top-left-radius:0}.embPanel__optionsMenuButton:focus{background-color:#0e4342}.embPanel .embPanel__optionsMenuButton{opacity:0}.embPanel .embPanel__optionsMenuButton:focus{opacity:1}.embPanel:hover .embPanel__optionsMenuButton{opacity:1}.embPanel--editing{border-style:dashed;border-color:#5b6875;transition:all 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.embPanel--editing:hover,.embPanel--editing:focus{box-shadow:0 4px 8px 0 rgba(0,0,0,.15),0 2px 2px -1px rgba(0,0,0,.3)}.embPanel--editing .embPanel__dragger{transition:background-color 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.embPanel--editing .embPanel__dragger:hover{background-color:rgba(255,206,122,.3);cursor:move}.embPanel--editing .embPanel__optionsMenuButton{opacity:1}.embPanel--loading .embPanel__title{color:#9fa6af}.embPanel__error{text-align:center;justify-content:center;flex-direction:column;overflow:auto;padding:8px}.embPanel__label{position:absolute;padding-left:8px}.embPanel__content[data-error],.embPanel__content[data-loading]{pointer-events:none;filter:grayscale(100%);filter:gray}.embPanel__optionsMenuForm{padding:16px}\n", "",{"version":3,"sources":["webpack://./public/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,UAAU,YAAY,CAAC,MAAM,CAAC,YAAY,CAAC,qBAAqB,CAAC,WAAW,CAAC,eAAe,CAAC,iBAAiB,CAAC,oBAAoB,sBAAsB,CAAC,kBAAkB,CAAC,6BAA6B,YAAY,CAAC,aAAa,CAAC,SAAS,CAAC,YAAY,CAAC,wCAAwC,UAAU,CAAC,kBAAkB,aAAa,CAAC,YAAY,CAAC,wBAAwB,CAAC,iBAAiB,aAAa,CAAC,gBAAgB,CAAC,iBAAiB,CAAC,2BAA2B,CAAC,eAAe,CAAC,uBAAuB,CAAC,eAAe,CAAC,eAAe,CAAC,WAAW,CAAC,YAAY,CAAC,cAAc,CAAC,kBAAkB,CAAC,6BAA6B,gBAAgB,CAAC,gBAAgB,CAAC,uCAAuC,eAAe,CAAC,YAAY,CAAC,kBAAkB,CAAC,iBAAiB,CAAC,+CAA+C,cAAc,CAAC,sCAAsC,cAAc,CAAC,0BAA0B,CAAC,iCAAiC,CAAC,6BAA6B,CAAC,2BAA2B,CAAC,iDAAiD,cAAc,CAAC,0BAA0B,CAAC,iCAAiC,CAAC,6BAA6B,CAAC,2BAA2B,CAAC,eAAe,CAAC,aAAa,CAAC,yCAAyC,WAAW,CAAC,2BAA2B,iBAAiB,CAAC,OAAO,CAAC,KAAK,CAAC,MAAM,CAAC,YAAY,CAAC,6BAA6B,qCAAqC,CAAC,4BAA4B,CAAC,wBAAwB,CAAC,mCAAmC,wBAAwB,CAAC,uCAAuC,SAAS,CAAC,6CAA6C,SAAS,CAAC,6CAA6C,SAAS,CAAC,mBAAmB,mBAAmB,CAAC,oBAAoB,CAAC,0DAA0D,CAAC,kDAAkD,oEAAoE,CAAC,sCAAsC,uEAAuE,CAAC,4CAA4C,qCAAqC,CAAC,WAAW,CAAC,gDAAgD,SAAS,CAAC,oCAAoC,aAAa,CAAC,iBAAiB,iBAAiB,CAAC,sBAAsB,CAAC,qBAAqB,CAAC,aAAa,CAAC,WAAW,CAAC,iBAAiB,iBAAiB,CAAC,gBAAgB,CAAC,gEAAgE,mBAAmB,CAAC,sBAAsB,CAAC,WAAW,CAAC,2BAA2B,YAAY","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.embPanel{z-index:auto;flex:1;display:flex;flex-direction:column;height:100%;min-height:26px;position:relative}.embPanel-isLoading{justify-content:center;align-items:center}.embPanel .embPanel__content{display:flex;flex:1 1 100%;z-index:1;min-height:0}.embPanel .embPanel__content--fullWidth{width:100%}.embPanel__header{flex:0 0 auto;display:flex;justify-content:flex-end}.embPanel__title{color:#dfe5ef;font-size:13.5px;font-size:0.75rem;line-height:1.3333333333rem;font-weight:700;letter-spacing:-0.005em;overflow:hidden;line-height:1.5;flex-grow:1;display:flex;flex-wrap:wrap;align-items:center}.embPanel__title:not(:empty){line-height:24px;padding-left:8px}.embPanel__title .embPanel__titleInner{overflow:hidden;display:flex;align-items:center;padding-right:8px}.embPanel__title .embPanel__titleTooltipAnchor{max-width:100%}.embPanel__title .embPanel__titleText{max-width:100%;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;word-wrap:normal !important}.embPanel__title .embPanel__placeholderTitleText{max-width:100%;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;word-wrap:normal !important;font-weight:400;color:#5b6875}.embPanel__dragger:not(.embPanel__title){flex-grow:1}.embPanel__header--floater{position:absolute;right:0;top:0;left:0;z-index:1000}.embPanel__optionsMenuButton{background-color:rgba(223,227,232,.1);border-bottom-right-radius:0;border-top-left-radius:0}.embPanel__optionsMenuButton:focus{background-color:#0e4342}.embPanel .embPanel__optionsMenuButton{opacity:0}.embPanel .embPanel__optionsMenuButton:focus{opacity:1}.embPanel:hover .embPanel__optionsMenuButton{opacity:1}.embPanel--editing{border-style:dashed;border-color:#5b6875;transition:all 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.embPanel--editing:hover,.embPanel--editing:focus{box-shadow:0 4px 8px 0 rgba(0,0,0,.15),0 2px 2px -1px rgba(0,0,0,.3)}.embPanel--editing .embPanel__dragger{transition:background-color 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.embPanel--editing .embPanel__dragger:hover{background-color:rgba(255,206,122,.3);cursor:move}.embPanel--editing .embPanel__optionsMenuButton{opacity:1}.embPanel--loading .embPanel__title{color:#9fa6af}.embPanel__error{text-align:center;justify-content:center;flex-direction:column;overflow:auto;padding:8px}.embPanel__label{position:absolute;padding-left:8px}.embPanel__content[data-error],.embPanel__content[data-loading]{pointer-events:none;filter:grayscale(100%);filter:gray}.embPanel__optionsMenuForm{padding:16px}\n"],"sourceRoot":""}]);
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.embPanel{z-index:auto;flex:1;display:flex;flex-direction:column;height:100%;min-height:26px;position:relative}.embPanel-isLoading{justify-content:center;align-items:center}.embPanel .embPanel__content{display:flex;flex:1 1 100%;z-index:1;min-height:0}.embPanel .embPanel__content--fullWidth{width:100%}.embPanel__header{flex:0 0 auto;display:flex;justify-content:flex-end}.embPanel__title{color:#1a2631;font-size:13.5px;font-size:0.75rem;line-height:1.3333333333rem;font-weight:700;letter-spacing:-0.005em;overflow:hidden;line-height:1.5;flex-grow:1;display:flex;flex-wrap:wrap;align-items:center}.embPanel__title:not(:empty){line-height:24px;padding-left:8px}.embPanel__title .embPanel__titleInner{overflow:hidden;display:flex;align-items:center;padding-right:8px}.embPanel__title .embPanel__titleTooltipAnchor{max-width:100%}.embPanel__title .embPanel__titleText{max-width:100%;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;word-wrap:normal !important}.embPanel__title .embPanel__placeholderTitleText{max-width:100%;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;word-wrap:normal !important;font-weight:400;color:#adb4ba}.embPanel__dragger:not(.embPanel__title){flex-grow:1}.embPanel__header--floater{position:absolute;right:0;top:0;left:0;z-index:1000}.embPanel__optionsMenuButton{background-color:rgba(42,57,71,.1);border-bottom-right-radius:0;border-top-left-radius:0}.embPanel__optionsMenuButton:focus{background-color:#e4f2f2}.embPanel .embPanel__optionsMenuButton{opacity:0}.embPanel .embPanel__optionsMenuButton:focus{opacity:1}.embPanel:hover .embPanel__optionsMenuButton{opacity:1}.embPanel--editing{border-style:dashed;border-color:#adb4ba;transition:all 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.embPanel--editing:hover,.embPanel--editing:focus{box-shadow:0 4px 8px 0 rgba(173,180,186,.15),0 2px 2px -1px rgba(173,180,186,.3)}.embPanel--editing .embPanel__dragger{transition:background-color 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.embPanel--editing .embPanel__dragger:hover{background-color:rgba(245,167,0,.1);cursor:move}.embPanel--editing .embPanel__optionsMenuButton{opacity:1}.embPanel--loading .embPanel__title{color:#676e75}.embPanel__error{text-align:center;justify-content:center;flex-direction:column;overflow:auto;padding:8px}.embPanel__label{position:absolute;padding-left:8px}.embPanel__content[data-error],.embPanel__content[data-loading]{pointer-events:none;filter:grayscale(100%);filter:gray}.embPanel__optionsMenuForm{padding:16px}\n", "",{"version":3,"sources":["webpack://./public/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,UAAU,YAAY,CAAC,MAAM,CAAC,YAAY,CAAC,qBAAqB,CAAC,WAAW,CAAC,eAAe,CAAC,iBAAiB,CAAC,oBAAoB,sBAAsB,CAAC,kBAAkB,CAAC,6BAA6B,YAAY,CAAC,aAAa,CAAC,SAAS,CAAC,YAAY,CAAC,wCAAwC,UAAU,CAAC,kBAAkB,aAAa,CAAC,YAAY,CAAC,wBAAwB,CAAC,iBAAiB,aAAa,CAAC,gBAAgB,CAAC,iBAAiB,CAAC,2BAA2B,CAAC,eAAe,CAAC,uBAAuB,CAAC,eAAe,CAAC,eAAe,CAAC,WAAW,CAAC,YAAY,CAAC,cAAc,CAAC,kBAAkB,CAAC,6BAA6B,gBAAgB,CAAC,gBAAgB,CAAC,uCAAuC,eAAe,CAAC,YAAY,CAAC,kBAAkB,CAAC,iBAAiB,CAAC,+CAA+C,cAAc,CAAC,sCAAsC,cAAc,CAAC,0BAA0B,CAAC,iCAAiC,CAAC,6BAA6B,CAAC,2BAA2B,CAAC,iDAAiD,cAAc,CAAC,0BAA0B,CAAC,iCAAiC,CAAC,6BAA6B,CAAC,2BAA2B,CAAC,eAAe,CAAC,aAAa,CAAC,yCAAyC,WAAW,CAAC,2BAA2B,iBAAiB,CAAC,OAAO,CAAC,KAAK,CAAC,MAAM,CAAC,YAAY,CAAC,6BAA6B,kCAAkC,CAAC,4BAA4B,CAAC,wBAAwB,CAAC,mCAAmC,wBAAwB,CAAC,uCAAuC,SAAS,CAAC,6CAA6C,SAAS,CAAC,6CAA6C,SAAS,CAAC,mBAAmB,mBAAmB,CAAC,oBAAoB,CAAC,0DAA0D,CAAC,kDAAkD,gFAAgF,CAAC,sCAAsC,uEAAuE,CAAC,4CAA4C,mCAAmC,CAAC,WAAW,CAAC,gDAAgD,SAAS,CAAC,oCAAoC,aAAa,CAAC,iBAAiB,iBAAiB,CAAC,sBAAsB,CAAC,qBAAqB,CAAC,aAAa,CAAC,WAAW,CAAC,iBAAiB,iBAAiB,CAAC,gBAAgB,CAAC,gEAAgE,mBAAmB,CAAC,sBAAsB,CAAC,WAAW,CAAC,2BAA2B,YAAY","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.embPanel{z-index:auto;flex:1;display:flex;flex-direction:column;height:100%;min-height:26px;position:relative}.embPanel-isLoading{justify-content:center;align-items:center}.embPanel .embPanel__content{display:flex;flex:1 1 100%;z-index:1;min-height:0}.embPanel .embPanel__content--fullWidth{width:100%}.embPanel__header{flex:0 0 auto;display:flex;justify-content:flex-end}.embPanel__title{color:#1a2631;font-size:13.5px;font-size:0.75rem;line-height:1.3333333333rem;font-weight:700;letter-spacing:-0.005em;overflow:hidden;line-height:1.5;flex-grow:1;display:flex;flex-wrap:wrap;align-items:center}.embPanel__title:not(:empty){line-height:24px;padding-left:8px}.embPanel__title .embPanel__titleInner{overflow:hidden;display:flex;align-items:center;padding-right:8px}.embPanel__title .embPanel__titleTooltipAnchor{max-width:100%}.embPanel__title .embPanel__titleText{max-width:100%;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;word-wrap:normal !important}.embPanel__title .embPanel__placeholderTitleText{max-width:100%;overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important;word-wrap:normal !important;font-weight:400;color:#adb4ba}.embPanel__dragger:not(.embPanel__title){flex-grow:1}.embPanel__header--floater{position:absolute;right:0;top:0;left:0;z-index:1000}.embPanel__optionsMenuButton{background-color:rgba(42,57,71,.1);border-bottom-right-radius:0;border-top-left-radius:0}.embPanel__optionsMenuButton:focus{background-color:#e4f2f2}.embPanel .embPanel__optionsMenuButton{opacity:0}.embPanel .embPanel__optionsMenuButton:focus{opacity:1}.embPanel:hover .embPanel__optionsMenuButton{opacity:1}.embPanel--editing{border-style:dashed;border-color:#adb4ba;transition:all 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.embPanel--editing:hover,.embPanel--editing:focus{box-shadow:0 4px 8px 0 rgba(173,180,186,.15),0 2px 2px -1px rgba(173,180,186,.3)}.embPanel--editing .embPanel__dragger{transition:background-color 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.embPanel--editing .embPanel__dragger:hover{background-color:rgba(245,167,0,.1);cursor:move}.embPanel--editing .embPanel__optionsMenuButton{opacity:1}.embPanel--loading .embPanel__title{color:#676e75}.embPanel__error{text-align:center;justify-content:center;flex-direction:column;overflow:auto;padding:8px}.embPanel__label{position:absolute;padding-left:8px}.embPanel__content[data-error],.embPanel__content[data-loading]{pointer-events:none;filter:grayscale(100%);filter:gray}.embPanel__optionsMenuForm{padding:16px}\n"],"sourceRoot":""}]);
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

/***/ "../../../node_modules/uuid/index.js":
/*!*********************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/uuid/index.js ***!
  \*********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var v1 = __webpack_require__(/*! ./v1 */ "../../../node_modules/uuid/v1.js");
var v4 = __webpack_require__(/*! ./v4 */ "../../../node_modules/uuid/v4.js");

var uuid = v4;
uuid.v1 = v1;
uuid.v4 = v4;

module.exports = uuid;


/***/ }),

/***/ "../../../node_modules/uuid/lib/bytesToUuid.js":
/*!*******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/uuid/lib/bytesToUuid.js ***!
  \*******************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

/**
 * Convert array of 16 byte values to UUID string format of the form:
 * XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX
 */
var byteToHex = [];
for (var i = 0; i < 256; ++i) {
  byteToHex[i] = (i + 0x100).toString(16).substr(1);
}

function bytesToUuid(buf, offset) {
  var i = offset || 0;
  var bth = byteToHex;
  // join used to fix memory issue caused by concatenation: https://bugs.chromium.org/p/v8/issues/detail?id=3175#c4
  return ([bth[buf[i++]], bth[buf[i++]], 
	bth[buf[i++]], bth[buf[i++]], '-',
	bth[buf[i++]], bth[buf[i++]], '-',
	bth[buf[i++]], bth[buf[i++]], '-',
	bth[buf[i++]], bth[buf[i++]], '-',
	bth[buf[i++]], bth[buf[i++]],
	bth[buf[i++]], bth[buf[i++]],
	bth[buf[i++]], bth[buf[i++]]]).join('');
}

module.exports = bytesToUuid;


/***/ }),

/***/ "../../../node_modules/uuid/lib/rng-browser.js":
/*!*******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/uuid/lib/rng-browser.js ***!
  \*******************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

// Unique ID creation requires a high quality random # generator.  In the
// browser this is a little complicated due to unknown quality of Math.random()
// and inconsistent support for the `crypto` API.  We do the best we can via
// feature-detection

// getRandomValues needs to be invoked in a context where "this" is a Crypto
// implementation. Also, find the complete implementation of crypto on IE11.
var getRandomValues = (typeof(crypto) != 'undefined' && crypto.getRandomValues && crypto.getRandomValues.bind(crypto)) ||
                      (typeof(msCrypto) != 'undefined' && typeof window.msCrypto.getRandomValues == 'function' && msCrypto.getRandomValues.bind(msCrypto));

if (getRandomValues) {
  // WHATWG crypto RNG - http://wiki.whatwg.org/wiki/Crypto
  var rnds8 = new Uint8Array(16); // eslint-disable-line no-undef

  module.exports = function whatwgRNG() {
    getRandomValues(rnds8);
    return rnds8;
  };
} else {
  // Math.random()-based (RNG)
  //
  // If all else fails, use Math.random().  It's fast, but is of unspecified
  // quality.
  var rnds = new Array(16);

  module.exports = function mathRNG() {
    for (var i = 0, r; i < 16; i++) {
      if ((i & 0x03) === 0) r = Math.random() * 0x100000000;
      rnds[i] = r >>> ((i & 0x03) << 3) & 0xff;
    }

    return rnds;
  };
}


/***/ }),

/***/ "../../../node_modules/uuid/v1.js":
/*!******************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/uuid/v1.js ***!
  \******************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var rng = __webpack_require__(/*! ./lib/rng */ "../../../node_modules/uuid/lib/rng-browser.js");
var bytesToUuid = __webpack_require__(/*! ./lib/bytesToUuid */ "../../../node_modules/uuid/lib/bytesToUuid.js");

// **`v1()` - Generate time-based UUID**
//
// Inspired by https://github.com/LiosK/UUID.js
// and http://docs.python.org/library/uuid.html

var _nodeId;
var _clockseq;

// Previous uuid creation time
var _lastMSecs = 0;
var _lastNSecs = 0;

// See https://github.com/broofa/node-uuid for API details
function v1(options, buf, offset) {
  var i = buf && offset || 0;
  var b = buf || [];

  options = options || {};
  var node = options.node || _nodeId;
  var clockseq = options.clockseq !== undefined ? options.clockseq : _clockseq;

  // node and clockseq need to be initialized to random values if they're not
  // specified.  We do this lazily to minimize issues related to insufficient
  // system entropy.  See #189
  if (node == null || clockseq == null) {
    var seedBytes = rng();
    if (node == null) {
      // Per 4.5, create and 48-bit node id, (47 random bits + multicast bit = 1)
      node = _nodeId = [
        seedBytes[0] | 0x01,
        seedBytes[1], seedBytes[2], seedBytes[3], seedBytes[4], seedBytes[5]
      ];
    }
    if (clockseq == null) {
      // Per 4.2.2, randomize (14 bit) clockseq
      clockseq = _clockseq = (seedBytes[6] << 8 | seedBytes[7]) & 0x3fff;
    }
  }

  // UUID timestamps are 100 nano-second units since the Gregorian epoch,
  // (1582-10-15 00:00).  JSNumbers aren't precise enough for this, so
  // time is handled internally as 'msecs' (integer milliseconds) and 'nsecs'
  // (100-nanoseconds offset from msecs) since unix epoch, 1970-01-01 00:00.
  var msecs = options.msecs !== undefined ? options.msecs : new Date().getTime();

  // Per 4.2.1.2, use count of uuid's generated during the current clock
  // cycle to simulate higher resolution clock
  var nsecs = options.nsecs !== undefined ? options.nsecs : _lastNSecs + 1;

  // Time since last uuid creation (in msecs)
  var dt = (msecs - _lastMSecs) + (nsecs - _lastNSecs)/10000;

  // Per 4.2.1.2, Bump clockseq on clock regression
  if (dt < 0 && options.clockseq === undefined) {
    clockseq = clockseq + 1 & 0x3fff;
  }

  // Reset nsecs if clock regresses (new clockseq) or we've moved onto a new
  // time interval
  if ((dt < 0 || msecs > _lastMSecs) && options.nsecs === undefined) {
    nsecs = 0;
  }

  // Per 4.2.1.2 Throw error if too many uuids are requested
  if (nsecs >= 10000) {
    throw new Error('uuid.v1(): Can\'t create more than 10M uuids/sec');
  }

  _lastMSecs = msecs;
  _lastNSecs = nsecs;
  _clockseq = clockseq;

  // Per 4.1.4 - Convert from unix epoch to Gregorian epoch
  msecs += 12219292800000;

  // `time_low`
  var tl = ((msecs & 0xfffffff) * 10000 + nsecs) % 0x100000000;
  b[i++] = tl >>> 24 & 0xff;
  b[i++] = tl >>> 16 & 0xff;
  b[i++] = tl >>> 8 & 0xff;
  b[i++] = tl & 0xff;

  // `time_mid`
  var tmh = (msecs / 0x100000000 * 10000) & 0xfffffff;
  b[i++] = tmh >>> 8 & 0xff;
  b[i++] = tmh & 0xff;

  // `time_high_and_version`
  b[i++] = tmh >>> 24 & 0xf | 0x10; // include version
  b[i++] = tmh >>> 16 & 0xff;

  // `clock_seq_hi_and_reserved` (Per 4.2.2 - include variant)
  b[i++] = clockseq >>> 8 | 0x80;

  // `clock_seq_low`
  b[i++] = clockseq & 0xff;

  // `node`
  for (var n = 0; n < 6; ++n) {
    b[i + n] = node[n];
  }

  return buf ? buf : bytesToUuid(b);
}

module.exports = v1;


/***/ }),

/***/ "../../../node_modules/uuid/v4.js":
/*!******************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/uuid/v4.js ***!
  \******************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var rng = __webpack_require__(/*! ./lib/rng */ "../../../node_modules/uuid/lib/rng-browser.js");
var bytesToUuid = __webpack_require__(/*! ./lib/bytesToUuid */ "../../../node_modules/uuid/lib/bytesToUuid.js");

function v4(options, buf, offset) {
  var i = buf && offset || 0;

  if (typeof(options) == 'string') {
    buf = options === 'binary' ? new Array(16) : null;
    options = null;
  }
  options = options || {};

  var rnds = options.random || (options.rng || rng)();

  // Per 4.4, set bits for version and `clock_seq_hi_and_reserved`
  rnds[6] = (rnds[6] & 0x0f) | 0x40;
  rnds[8] = (rnds[8] & 0x3f) | 0x80;

  // Copy bytes to buffer, if provided
  if (buf) {
    for (var ii = 0; ii < 16; ++ii) {
      buf[i + ii] = rnds[ii];
    }
  }

  return buf || bytesToUuid(rnds);
}

module.exports = v4;


/***/ }),

/***/ "../../../node_modules/val-loader/dist/cjs.js?key=embeddable!../../../packages/osd-ui-shared-deps/public_path_module_creator.js":
/*!******************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/val-loader/dist/cjs.js?key=embeddable!/home/openserach-123/Documents/wazuh-dashboard/packages/osd-ui-shared-deps/public_path_module_creator.js ***!
  \******************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

__webpack_require__.p = window.__osdPublicPath__['embeddable']

/***/ }),

/***/ "../../../packages/osd-optimizer/target/worker/entry_point_creator.js":
/*!******************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-optimizer/target/worker/entry_point_creator.js ***!
  \******************************************************************************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_val_loader_dist_cjs_js_key_embeddable_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../node_modules/val-loader/dist/cjs.js?key=embeddable!../../../osd-ui-shared-deps/public_path_module_creator.js */ "../../../node_modules/val-loader/dist/cjs.js?key=embeddable!../../../packages/osd-ui-shared-deps/public_path_module_creator.js");
/* harmony import */ var _node_modules_val_loader_dist_cjs_js_key_embeddable_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_val_loader_dist_cjs_js_key_embeddable_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0__);
__osdBundles__.define('plugin/embeddable/public', __webpack_require__, /*require.resolve*/(/*! ../../../../src/plugins/embeddable/public */ "./public/index.ts"))

/***/ }),

/***/ "./common/lib/migrate_base_input.ts":
/*!******************************************!*\
  !*** ./common/lib/migrate_base_input.ts ***!
  \******************************************/
/*! exports provided: telemetryBaseEmbeddableInput, extractBaseEmbeddableInput, injectBaseEmbeddableInput */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "telemetryBaseEmbeddableInput", function() { return telemetryBaseEmbeddableInput; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "extractBaseEmbeddableInput", function() { return extractBaseEmbeddableInput; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "injectBaseEmbeddableInput", function() { return injectBaseEmbeddableInput; });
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

var telemetryBaseEmbeddableInput = function telemetryBaseEmbeddableInput(state, telemetryData) {
  return telemetryData;
};
var extractBaseEmbeddableInput = function extractBaseEmbeddableInput(state) {
  return {
    state: state,
    references: []
  };
};
var injectBaseEmbeddableInput = function injectBaseEmbeddableInput(state, references) {
  return state;
};

/***/ }),

/***/ "./common/types.ts":
/*!*************************!*\
  !*** ./common/types.ts ***!
  \*************************/
/*! exports provided: ViewMode */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ViewMode", function() { return ViewMode; });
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

var ViewMode = /*#__PURE__*/function (ViewMode) {
  ViewMode["EDIT"] = "edit";
  ViewMode["VIEW"] = "view";
  return ViewMode;
}({});

/***/ }),

/***/ "./public/bootstrap.ts":
/*!*****************************!*\
  !*** ./public/bootstrap.ts ***!
  \*****************************/
/*! exports provided: bootstrap */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "bootstrap", function() { return bootstrap; });
/* harmony import */ var _lib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./lib */ "./public/lib/index.ts");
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
 * This method initializes Embeddable plugin with initial set of
 * triggers and actions.
 */
var bootstrap = function bootstrap(uiActions) {
  uiActions.registerTrigger(_lib__WEBPACK_IMPORTED_MODULE_0__["contextMenuTrigger"]);
  uiActions.registerTrigger(_lib__WEBPACK_IMPORTED_MODULE_0__["panelBadgeTrigger"]);
  uiActions.registerTrigger(_lib__WEBPACK_IMPORTED_MODULE_0__["panelNotificationTrigger"]);
};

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
/*! exports provided: ACTION_ADD_PANEL, ACTION_EDIT_PANEL, Adapters, AddPanelAction, ReferenceOrValueEmbeddable, isReferenceOrValueEmbeddable, ChartActionContext, Container, ContainerInput, ContainerOutput, CONTEXT_MENU_TRIGGER, contextMenuTrigger, defaultEmbeddableFactoryProvider, EditPanelAction, Embeddable, EmbeddableChildPanel, EmbeddableChildPanelProps, EmbeddableContext, EmbeddableFactory, EmbeddableFactoryDefinition, EmbeddableFactoryNotFoundError, EmbeddableInput, EmbeddableInstanceConfiguration, EmbeddableOutput, EmbeddablePanel, EmbeddableRoot, ValueClickContext, RangeSelectContext, ErrorEmbeddable, IContainer, IEmbeddable, isErrorEmbeddable, openAddPanelFlyout, OutputSpec, PANEL_BADGE_TRIGGER, panelBadgeTrigger, PANEL_NOTIFICATION_TRIGGER, panelNotificationTrigger, PanelNotFoundError, PanelState, PropertySpec, ViewMode, withEmbeddableSubscription, SavedObjectEmbeddableInput, isSavedObjectEmbeddableInput, isRangeSelectTriggerContext, isValueClickTriggerContext, EmbeddableStateTransfer, EmbeddableEditorState, EmbeddablePackageState, EmbeddableRenderer, EmbeddableRendererProps, EnhancementRegistryDefinition, plugin, EmbeddableSetup, EmbeddableStart, EmbeddableSetupDependencies, EmbeddableStartDependencies, EmbeddablePanelHOC */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "plugin", function() { return plugin; });
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index.scss */ "./public/index.scss");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_index_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _plugin__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./plugin */ "./public/plugin.tsx");
/* harmony import */ var _lib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./lib */ "./public/lib/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_ADD_PANEL", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["ACTION_ADD_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_EDIT_PANEL", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["ACTION_EDIT_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Adapters", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["Adapters"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "AddPanelAction", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["AddPanelAction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ReferenceOrValueEmbeddable", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["ReferenceOrValueEmbeddable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isReferenceOrValueEmbeddable", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["isReferenceOrValueEmbeddable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ChartActionContext", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["ChartActionContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Container", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["Container"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ContainerInput", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["ContainerInput"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ContainerOutput", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["ContainerOutput"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "CONTEXT_MENU_TRIGGER", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["CONTEXT_MENU_TRIGGER"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "contextMenuTrigger", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["contextMenuTrigger"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "defaultEmbeddableFactoryProvider", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["defaultEmbeddableFactoryProvider"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EditPanelAction", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EditPanelAction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Embeddable", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["Embeddable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableChildPanel", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EmbeddableChildPanel"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableChildPanelProps", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EmbeddableChildPanelProps"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableContext", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EmbeddableContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableFactory", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EmbeddableFactory"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableFactoryDefinition", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EmbeddableFactoryDefinition"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableFactoryNotFoundError", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EmbeddableFactoryNotFoundError"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableInput", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EmbeddableInput"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableInstanceConfiguration", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EmbeddableInstanceConfiguration"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableOutput", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EmbeddableOutput"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddablePanel", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EmbeddablePanel"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableRoot", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EmbeddableRoot"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ValueClickContext", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["ValueClickContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "RangeSelectContext", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["RangeSelectContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ErrorEmbeddable", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["ErrorEmbeddable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "IContainer", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["IContainer"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "IEmbeddable", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["IEmbeddable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isErrorEmbeddable", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["isErrorEmbeddable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "openAddPanelFlyout", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["openAddPanelFlyout"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OutputSpec", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["OutputSpec"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PANEL_BADGE_TRIGGER", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["PANEL_BADGE_TRIGGER"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "panelBadgeTrigger", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["panelBadgeTrigger"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PANEL_NOTIFICATION_TRIGGER", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["PANEL_NOTIFICATION_TRIGGER"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "panelNotificationTrigger", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["panelNotificationTrigger"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PanelNotFoundError", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["PanelNotFoundError"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PanelState", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["PanelState"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PropertySpec", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["PropertySpec"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ViewMode", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["ViewMode"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "withEmbeddableSubscription", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["withEmbeddableSubscription"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectEmbeddableInput", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["SavedObjectEmbeddableInput"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isSavedObjectEmbeddableInput", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["isSavedObjectEmbeddableInput"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isRangeSelectTriggerContext", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["isRangeSelectTriggerContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isValueClickTriggerContext", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["isValueClickTriggerContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableStateTransfer", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EmbeddableStateTransfer"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableEditorState", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EmbeddableEditorState"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddablePackageState", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EmbeddablePackageState"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableRenderer", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EmbeddableRenderer"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableRendererProps", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["EmbeddableRendererProps"]; });

/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./types */ "./public/types.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EnhancementRegistryDefinition", function() { return _types__WEBPACK_IMPORTED_MODULE_3__["EnhancementRegistryDefinition"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableSetup", function() { return _plugin__WEBPACK_IMPORTED_MODULE_1__["EmbeddableSetup"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableStart", function() { return _plugin__WEBPACK_IMPORTED_MODULE_1__["EmbeddableStart"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableSetupDependencies", function() { return _plugin__WEBPACK_IMPORTED_MODULE_1__["EmbeddableSetupDependencies"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableStartDependencies", function() { return _plugin__WEBPACK_IMPORTED_MODULE_1__["EmbeddableStartDependencies"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddablePanelHOC", function() { return _plugin__WEBPACK_IMPORTED_MODULE_1__["EmbeddablePanelHOC"]; });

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





function plugin(initializerContext) {
  return new _plugin__WEBPACK_IMPORTED_MODULE_1__["EmbeddablePublicPlugin"](initializerContext);
}


/***/ }),

/***/ "./public/lib/actions/edit_panel_action.ts":
/*!*************************************************!*\
  !*** ./public/lib/actions/edit_panel_action.ts ***!
  \*************************************************/
/*! exports provided: ACTION_EDIT_PANEL, EditPanelAction */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ACTION_EDIT_PANEL", function() { return ACTION_EDIT_PANEL; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EditPanelAction", function() { return EditPanelAction; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs/operators */ "rxjs/operators");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(rxjs_operators__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../types */ "./public/lib/types.ts");
/* harmony import */ var _errors__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../errors */ "./public/lib/errors.ts");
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





var ACTION_EDIT_PANEL = 'editPanel';
var EditPanelAction = /*#__PURE__*/function () {
  function EditPanelAction(getEmbeddableFactory, application, stateTransfer) {
    var _this$application,
      _this = this;
    _classCallCheck(this, EditPanelAction);
    this.getEmbeddableFactory = getEmbeddableFactory;
    this.application = application;
    this.stateTransfer = stateTransfer;
    _defineProperty(this, "type", ACTION_EDIT_PANEL);
    _defineProperty(this, "id", ACTION_EDIT_PANEL);
    _defineProperty(this, "order", 50);
    _defineProperty(this, "currentAppId", void 0);
    if ((_this$application = this.application) !== null && _this$application !== void 0 && _this$application.currentAppId$) {
      this.application.currentAppId$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_1__["take"])(1)).subscribe(function (appId) {
        return _this.currentAppId = appId;
      });
    }
  }
  _createClass(EditPanelAction, [{
    key: "getDisplayName",
    value: function getDisplayName(_ref) {
      var embeddable = _ref.embeddable;
      var factory = this.getEmbeddableFactory(embeddable.type);
      if (!factory) {
        throw new _errors__WEBPACK_IMPORTED_MODULE_3__["EmbeddableFactoryNotFoundError"](embeddable.type);
      }
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('embeddableApi.panel.editPanel.displayName', {
        defaultMessage: 'Edit {value}',
        values: {
          value: factory.getDisplayName()
        }
      });
    }
  }, {
    key: "getIconType",
    value: function getIconType() {
      return 'pencil';
    }
  }, {
    key: "isCompatible",
    value: function () {
      var _isCompatible = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(_ref2) {
        var embeddable, canEditEmbeddable, inDashboardEditMode;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              embeddable = _ref2.embeddable;
              canEditEmbeddable = Boolean(embeddable && embeddable.getOutput().editable && (embeddable.getOutput().editUrl || embeddable.getOutput().editApp && embeddable.getOutput().editPath));
              inDashboardEditMode = embeddable.getInput().viewMode === _types__WEBPACK_IMPORTED_MODULE_2__["ViewMode"].EDIT;
              return _context.abrupt("return", Boolean(canEditEmbeddable && inDashboardEditMode));
            case 4:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      function isCompatible(_x) {
        return _isCompatible.apply(this, arguments);
      }
      return isCompatible;
    }()
  }, {
    key: "execute",
    value: function () {
      var _execute = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(context) {
        var appTarget, href;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              appTarget = this.getAppTarget(context);
              if (!appTarget) {
                _context2.next = 10;
                break;
              }
              if (!(this.stateTransfer && appTarget.state)) {
                _context2.next = 7;
                break;
              }
              _context2.next = 5;
              return this.stateTransfer.navigateToEditor(appTarget.app, {
                path: appTarget.path,
                state: appTarget.state
              });
            case 5:
              _context2.next = 9;
              break;
            case 7:
              _context2.next = 9;
              return this.application.navigateToApp(appTarget.app, {
                path: appTarget.path
              });
            case 9:
              return _context2.abrupt("return");
            case 10:
              _context2.next = 12;
              return this.getHref(context);
            case 12:
              href = _context2.sent;
              if (!href) {
                _context2.next = 16;
                break;
              }
              window.location.href = href;
              return _context2.abrupt("return");
            case 16:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));
      function execute(_x2) {
        return _execute.apply(this, arguments);
      }
      return execute;
    }()
  }, {
    key: "getAppTarget",
    value: function getAppTarget(_ref3) {
      var embeddable = _ref3.embeddable;
      var app = embeddable ? embeddable.getOutput().editApp : undefined;
      var path = embeddable ? embeddable.getOutput().editPath : undefined;
      if (app && path) {
        if (this.currentAppId) {
          var byValueMode = !embeddable.getInput().savedObjectId;
          var state = {
            originatingApp: this.currentAppId,
            valueInput: byValueMode ? this.getExplicitInput({
              embeddable: embeddable
            }) : undefined,
            embeddableId: embeddable.id
          };
          return {
            app: app,
            path: path,
            state: state
          };
        }
        return {
          app: app,
          path: path
        };
      }
    }
  }, {
    key: "getHref",
    value: function () {
      var _getHref = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3(_ref4) {
        var embeddable, editUrl;
        return _regeneratorRuntime().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              embeddable = _ref4.embeddable;
              editUrl = embeddable ? embeddable.getOutput().editUrl : undefined;
              return _context3.abrupt("return", editUrl ? editUrl : '');
            case 3:
            case "end":
              return _context3.stop();
          }
        }, _callee3);
      }));
      function getHref(_x3) {
        return _getHref.apply(this, arguments);
      }
      return getHref;
    }()
  }, {
    key: "getExplicitInput",
    value: function getExplicitInput(_ref5) {
      var _getInput$panels$embe, _embeddable$getRoot;
      var embeddable = _ref5.embeddable;
      return (_getInput$panels$embe = (_embeddable$getRoot = embeddable.getRoot()) === null || _embeddable$getRoot === void 0 || (_embeddable$getRoot = _embeddable$getRoot.getInput()) === null || _embeddable$getRoot === void 0 || (_embeddable$getRoot = _embeddable$getRoot.panels) === null || _embeddable$getRoot === void 0 || (_embeddable$getRoot = _embeddable$getRoot[embeddable.id]) === null || _embeddable$getRoot === void 0 ? void 0 : _embeddable$getRoot.explicitInput) !== null && _getInput$panels$embe !== void 0 ? _getInput$panels$embe : embeddable.getInput();
    }
  }]);
  return EditPanelAction;
}();

/***/ }),

/***/ "./public/lib/actions/index.ts":
/*!*************************************!*\
  !*** ./public/lib/actions/index.ts ***!
  \*************************************/
/*! exports provided: ACTION_EDIT_PANEL, EditPanelAction */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _edit_panel_action__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./edit_panel_action */ "./public/lib/actions/edit_panel_action.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_EDIT_PANEL", function() { return _edit_panel_action__WEBPACK_IMPORTED_MODULE_0__["ACTION_EDIT_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EditPanelAction", function() { return _edit_panel_action__WEBPACK_IMPORTED_MODULE_0__["EditPanelAction"]; });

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

/***/ "./public/lib/containers/container.ts":
/*!********************************************!*\
  !*** ./public/lib/containers/container.ts ***!
  \********************************************/
/*! exports provided: Container */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Container", function() { return Container; });
/* harmony import */ var uuid__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! uuid */ "../../../node_modules/uuid/index.js");
/* harmony import */ var uuid__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(uuid__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ "rxjs");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(rxjs__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _embeddables__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../embeddables */ "./public/lib/embeddables/index.ts");
/* harmony import */ var _errors__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../errors */ "./public/lib/errors.ts");
/* harmony import */ var _embeddables_saved_object_embeddable__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../embeddables/saved_object_embeddable */ "./public/lib/embeddables/saved_object_embeddable.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _get() { if (typeof Reflect !== "undefined" && Reflect.get) { _get = Reflect.get.bind(); } else { _get = function _get(target, property, receiver) { var base = _superPropBase(target, property); if (!base) return; var desc = Object.getOwnPropertyDescriptor(base, property); if (desc.get) { return desc.get.call(arguments.length < 3 ? target : receiver); } return desc.value; }; } return _get.apply(this, arguments); }
function _superPropBase(object, property) { while (!Object.prototype.hasOwnProperty.call(object, property)) { object = _getPrototypeOf(object); if (object === null) break; } return object; }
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






var getKeys = function getKeys(o) {
  return Object.keys(o);
};
var Container = /*#__PURE__*/function (_ref) {
  _inherits(Container, _ref);
  var _super = _createSuper(Container);
  function Container(input, output, getFactory, parent) {
    var _this;
    _classCallCheck(this, Container);
    _this = _super.call(this, input, output, parent);
    _this.getFactory = getFactory;
    _defineProperty(_assertThisInitialized(_this), "isContainer", true);
    _defineProperty(_assertThisInitialized(_this), "children", {});
    _defineProperty(_assertThisInitialized(_this), "subscription", void 0);
    _this.subscription = _this.getInput$().subscribe(function () {
      return _this.maybeUpdateChildren();
    });
    return _this;
  }
  _createClass(Container, [{
    key: "updateInputForChild",
    value: function updateInputForChild(id, changes) {
      if (!this.input.panels[id]) {
        throw new _errors__WEBPACK_IMPORTED_MODULE_3__["PanelNotFoundError"]();
      }
      var panels = {
        panels: _objectSpread(_objectSpread({}, this.input.panels), {}, _defineProperty({}, id, _objectSpread(_objectSpread({}, this.input.panels[id]), {}, {
          explicitInput: _objectSpread(_objectSpread({}, this.input.panels[id].explicitInput), changes)
        })))
      };
      this.updateInput(panels);
    }
  }, {
    key: "reload",
    value: function reload() {
      Object.values(this.children).forEach(function (child) {
        return child.reload();
      });
    }
  }, {
    key: "addNewEmbeddable",
    value: function () {
      var _addNewEmbeddable = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(type, explicitInput) {
        var factory, panelState;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              factory = this.getFactory(type);
              if (factory) {
                _context.next = 3;
                break;
              }
              throw new _errors__WEBPACK_IMPORTED_MODULE_3__["EmbeddableFactoryNotFoundError"](type);
            case 3:
              panelState = this.createNewPanelState(factory, explicitInput);
              return _context.abrupt("return", this.createAndSaveEmbeddable(type, panelState));
            case 5:
            case "end":
              return _context.stop();
          }
        }, _callee, this);
      }));
      function addNewEmbeddable(_x, _x2) {
        return _addNewEmbeddable.apply(this, arguments);
      }
      return addNewEmbeddable;
    }()
  }, {
    key: "removeEmbeddable",
    value: function removeEmbeddable(embeddableId) {
      // Just a shortcut for removing the panel from input state, all internal state will get cleaned up naturally
      // by the listener.
      var panels = _objectSpread({}, this.input.panels);
      delete panels[embeddableId];
      this.updateInput({
        panels: panels
      });
    }
  }, {
    key: "getChildIds",
    value: function getChildIds() {
      return Object.keys(this.children);
    }
  }, {
    key: "getChild",
    value: function getChild(id) {
      return this.children[id];
    }
  }, {
    key: "getInputForChild",
    value: function getInputForChild(embeddableId) {
      var containerInput = this.getInheritedInput(embeddableId);
      var panelState = this.getPanelState(embeddableId);
      var explicitInput = panelState.explicitInput;
      var explicitFiltered = {};
      var keys = getKeys(panelState.explicitInput);

      // If explicit input for a particular value is undefined, and container has that input defined,
      // we will use the inherited container input. This way children can set a value to undefined in order
      // to default back to inherited input. However, if the particular value is not part of the container, then
      // the caller may be trying to explicitly tell the child to clear out a given value, so in that case, we want
      // to pass it along.
      keys.forEach(function (key) {
        if (explicitInput[key] === undefined && containerInput[key] !== undefined) {
          return;
        }
        explicitFiltered[key] = explicitInput[key];
      });
      return _objectSpread(_objectSpread({}, containerInput), explicitFiltered);
    }
  }, {
    key: "destroy",
    value: function destroy() {
      _get(_getPrototypeOf(Container.prototype), "destroy", this).call(this);
      Object.values(this.children).forEach(function (child) {
        return child.destroy();
      });
      this.subscription.unsubscribe();
    }
  }, {
    key: "untilEmbeddableLoaded",
    value: function () {
      var _untilEmbeddableLoaded = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(id) {
        var _this2 = this;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              if (this.input.panels[id]) {
                _context2.next = 2;
                break;
              }
              throw new _errors__WEBPACK_IMPORTED_MODULE_3__["PanelNotFoundError"]();
            case 2:
              if (!this.output.embeddableLoaded[id]) {
                _context2.next = 4;
                break;
              }
              return _context2.abrupt("return", this.children[id]);
            case 4:
              return _context2.abrupt("return", new Promise(function (resolve, reject) {
                var subscription = Object(rxjs__WEBPACK_IMPORTED_MODULE_1__["merge"])(_this2.getOutput$(), _this2.getInput$()).subscribe(function () {
                  if (_this2.output.embeddableLoaded[id]) {
                    subscription.unsubscribe();
                    resolve(_this2.children[id]);
                  }

                  // If we hit this, the panel was removed before the embeddable finished loading.
                  if (_this2.input.panels[id] === undefined) {
                    subscription.unsubscribe();
                    resolve(undefined);
                  }
                });
              }));
            case 5:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));
      function untilEmbeddableLoaded(_x3) {
        return _untilEmbeddableLoaded.apply(this, arguments);
      }
      return untilEmbeddableLoaded;
    }()
  }, {
    key: "createNewPanelState",
    value: function createNewPanelState(factory) {
      var partial = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var embeddableId = partial.id || uuid__WEBPACK_IMPORTED_MODULE_0___default.a.v4();
      var explicitInput = this.createNewExplicitEmbeddableInput(embeddableId, factory, partial);
      return {
        type: factory.type,
        explicitInput: _objectSpread(_objectSpread({}, explicitInput), {}, {
          id: embeddableId
        })
      };
    }
  }, {
    key: "getPanelState",
    value: function getPanelState(embeddableId) {
      if (this.input.panels[embeddableId] === undefined) {
        throw new _errors__WEBPACK_IMPORTED_MODULE_3__["PanelNotFoundError"]();
      }
      var panelState = this.input.panels[embeddableId];
      return panelState;
    }

    /**
     * Return state that comes from the container and is passed down to the child. For instance, time range and
     * filters are common inherited input state. Note that any state stored in `this.input.panels[embeddableId].explicitInput`
     * will override inherited input.
     */
  }, {
    key: "createAndSaveEmbeddable",
    value: function () {
      var _createAndSaveEmbeddable = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3(type, panelState) {
        return _regeneratorRuntime().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              this.updateInput({
                panels: _objectSpread(_objectSpread({}, this.input.panels), {}, _defineProperty({}, panelState.explicitInput.id, panelState))
              });
              _context3.next = 3;
              return this.untilEmbeddableLoaded(panelState.explicitInput.id);
            case 3:
              return _context3.abrupt("return", _context3.sent);
            case 4:
            case "end":
              return _context3.stop();
          }
        }, _callee3, this);
      }));
      function createAndSaveEmbeddable(_x4, _x5) {
        return _createAndSaveEmbeddable.apply(this, arguments);
      }
      return createAndSaveEmbeddable;
    }()
  }, {
    key: "createNewExplicitEmbeddableInput",
    value: function createNewExplicitEmbeddableInput(id, factory) {
      var partial = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
      var inheritedInput = this.getInheritedInput(id);
      var defaults = factory.getDefaultInput(partial);

      // Container input overrides defaults.
      var explicitInput = partial;
      getKeys(defaults).forEach(function (key) {
        // @ts-ignore We know this key might not exist on inheritedInput.
        var inheritedValue = inheritedInput[key];
        if (inheritedValue === undefined && explicitInput[key] === undefined) {
          explicitInput[key] = defaults[key];
        }
      });
      return explicitInput;
    }
  }, {
    key: "onPanelRemoved",
    value: function onPanelRemoved(id) {
      // Clean up
      var embeddable = this.getChild(id);
      if (embeddable) {
        embeddable.destroy();

        // Remove references.
        delete this.children[id];
      }
      this.updateOutput({
        embeddableLoaded: _objectSpread(_objectSpread({}, this.output.embeddableLoaded), {}, _defineProperty({}, id, undefined))
      });
    }
  }, {
    key: "onPanelAdded",
    value: function () {
      var _onPanelAdded = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee4(panel) {
        var embeddable, inputForChild, factory;
        return _regeneratorRuntime().wrap(function _callee4$(_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              this.updateOutput({
                embeddableLoaded: _objectSpread(_objectSpread({}, this.output.embeddableLoaded), {}, _defineProperty({}, panel.explicitInput.id, false))
              });
              inputForChild = this.getInputForChild(panel.explicitInput.id);
              _context4.prev = 2;
              factory = this.getFactory(panel.type);
              if (factory) {
                _context4.next = 6;
                break;
              }
              throw new _errors__WEBPACK_IMPORTED_MODULE_3__["EmbeddableFactoryNotFoundError"](panel.type);
            case 6:
              if (!Object(_embeddables_saved_object_embeddable__WEBPACK_IMPORTED_MODULE_4__["isSavedObjectEmbeddableInput"])(inputForChild)) {
                _context4.next = 12;
                break;
              }
              _context4.next = 9;
              return factory.createFromSavedObject(inputForChild.savedObjectId, inputForChild, this);
            case 9:
              _context4.t0 = _context4.sent;
              _context4.next = 15;
              break;
            case 12:
              _context4.next = 14;
              return factory.create(inputForChild, this);
            case 14:
              _context4.t0 = _context4.sent;
            case 15:
              embeddable = _context4.t0;
              _context4.next = 21;
              break;
            case 18:
              _context4.prev = 18;
              _context4.t1 = _context4["catch"](2);
              embeddable = new _embeddables__WEBPACK_IMPORTED_MODULE_2__["ErrorEmbeddable"](_context4.t1, {
                id: panel.explicitInput.id
              }, this);
            case 21:
              if (!embeddable) {
                _context4.next = 29;
                break;
              }
              if (this.input.panels[panel.explicitInput.id]) {
                _context4.next = 25;
                break;
              }
              embeddable.destroy();
              return _context4.abrupt("return");
            case 25:
              this.children[embeddable.id] = embeddable;
              this.updateOutput({
                embeddableLoaded: _objectSpread(_objectSpread({}, this.output.embeddableLoaded), {}, _defineProperty({}, panel.explicitInput.id, true))
              });
              _context4.next = 30;
              break;
            case 29:
              if (embeddable === undefined) {
                this.removeEmbeddable(panel.explicitInput.id);
              }
            case 30:
              return _context4.abrupt("return", embeddable);
            case 31:
            case "end":
              return _context4.stop();
          }
        }, _callee4, this, [[2, 18]]);
      }));
      function onPanelAdded(_x6) {
        return _onPanelAdded.apply(this, arguments);
      }
      return onPanelAdded;
    }()
  }, {
    key: "maybeUpdateChildren",
    value: function maybeUpdateChildren() {
      var _this3 = this;
      var allIds = Object.keys(_objectSpread(_objectSpread({}, this.input.panels), this.output.embeddableLoaded));
      allIds.forEach(function (id) {
        if (_this3.input.panels[id] !== undefined && _this3.output.embeddableLoaded[id] === undefined) {
          _this3.onPanelAdded(_this3.input.panels[id]);
        } else if (_this3.input.panels[id] === undefined && _this3.output.embeddableLoaded[id] !== undefined) {
          _this3.onPanelRemoved(id);
        }
      });
    }
  }]);
  return Container;
}(_embeddables__WEBPACK_IMPORTED_MODULE_2__["Embeddable"]);

/***/ }),

/***/ "./public/lib/containers/embeddable_child_panel.tsx":
/*!**********************************************************!*\
  !*** ./public/lib/containers/embeddable_child_panel.tsx ***!
  \**********************************************************/
/*! exports provided: EmbeddableChildPanel */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EmbeddableChildPanel", function() { return EmbeddableChildPanel; });
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__);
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




/**
 * This component can be used by embeddable containers using react to easily render children. It waits
 * for the child to be initialized, showing a loading indicator until that is complete.
 */

var EmbeddableChildPanel = /*#__PURE__*/function (_React$Component) {
  _inherits(EmbeddableChildPanel, _React$Component);
  var _super = _createSuper(EmbeddableChildPanel);
  function EmbeddableChildPanel(props) {
    var _this;
    _classCallCheck(this, EmbeddableChildPanel);
    _this = _super.call(this, props);
    _defineProperty(_assertThisInitialized(_this), "mounted", void 0);
    _defineProperty(_assertThisInitialized(_this), "embeddable", void 0);
    _defineProperty(_assertThisInitialized(_this), "subscription", void 0);
    _this.state = {
      loading: true
    };
    _this.mounted = false;
    return _this;
  }
  _createClass(EmbeddableChildPanel, [{
    key: "componentDidMount",
    value: function () {
      var _componentDidMount = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
        var container;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              this.mounted = true;
              container = this.props.container;
              _context.next = 4;
              return container.untilEmbeddableLoaded(this.props.embeddableId);
            case 4:
              this.embeddable = _context.sent;
              if (this.mounted) {
                this.setState({
                  loading: false
                });
              }
            case 6:
            case "end":
              return _context.stop();
          }
        }, _callee, this);
      }));
      function componentDidMount() {
        return _componentDidMount.apply(this, arguments);
      }
      return componentDidMount;
    }()
  }, {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      this.mounted = false;
      if (this.subscription) {
        this.subscription.unsubscribe();
      }
    }
  }, {
    key: "render",
    value: function render() {
      var PanelComponent = this.props.PanelComponent;
      var classes = classnames__WEBPACK_IMPORTED_MODULE_0___default()('embPanel', {
        'embPanel-isLoading': this.state.loading
      });
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: classes
      }, this.state.loading || !this.embeddable ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiLoadingChart"], {
        size: "l",
        mono: true
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(PanelComponent, {
        embeddable: this.embeddable
      }));
    }
  }]);
  return EmbeddableChildPanel;
}(react__WEBPACK_IMPORTED_MODULE_1___default.a.Component);

/***/ }),

/***/ "./public/lib/containers/i_container.ts":
/*!**********************************************!*\
  !*** ./public/lib/containers/i_container.ts ***!
  \**********************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./public/lib/containers/index.ts":
/*!****************************************!*\
  !*** ./public/lib/containers/index.ts ***!
  \****************************************/
/*! exports provided: IContainer, PanelState, ContainerInput, ContainerOutput, Container, EmbeddableChildPanel */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _i_container__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./i_container */ "./public/lib/containers/i_container.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "IContainer", function() { return _i_container__WEBPACK_IMPORTED_MODULE_0__["IContainer"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PanelState", function() { return _i_container__WEBPACK_IMPORTED_MODULE_0__["PanelState"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ContainerInput", function() { return _i_container__WEBPACK_IMPORTED_MODULE_0__["ContainerInput"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ContainerOutput", function() { return _i_container__WEBPACK_IMPORTED_MODULE_0__["ContainerOutput"]; });

/* harmony import */ var _container__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./container */ "./public/lib/containers/container.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Container", function() { return _container__WEBPACK_IMPORTED_MODULE_1__["Container"]; });

/* harmony import */ var _embeddable_child_panel__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./embeddable_child_panel */ "./public/lib/containers/embeddable_child_panel.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableChildPanel", function() { return _embeddable_child_panel__WEBPACK_IMPORTED_MODULE_2__["EmbeddableChildPanel"]; });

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

/***/ "./public/lib/embeddables/default_embeddable_factory_provider.ts":
/*!***********************************************************************!*\
  !*** ./public/lib/embeddables/default_embeddable_factory_provider.ts ***!
  \***********************************************************************/
/*! exports provided: defaultEmbeddableFactoryProvider */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "defaultEmbeddableFactoryProvider", function() { return defaultEmbeddableFactoryProvider; });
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

var defaultEmbeddableFactoryProvider = function defaultEmbeddableFactoryProvider(def) {
  var _def$isContainerType;
  var factory = {
    isContainerType: (_def$isContainerType = def.isContainerType) !== null && _def$isContainerType !== void 0 ? _def$isContainerType : false,
    canCreateNew: def.canCreateNew ? def.canCreateNew.bind(def) : function () {
      return true;
    },
    getDefaultInput: def.getDefaultInput ? def.getDefaultInput.bind(def) : function () {
      return {};
    },
    getExplicitInput: def.getExplicitInput ? def.getExplicitInput.bind(def) : function () {
      return Promise.resolve({});
    },
    createFromSavedObject: def.createFromSavedObject ? def.createFromSavedObject.bind(def) : function (savedObjectId, input, parent) {
      throw new Error("Creation from saved object not supported by type ".concat(def.type));
    },
    create: def.create.bind(def),
    type: def.type,
    isEditable: def.isEditable.bind(def),
    getDisplayName: def.getDisplayName.bind(def),
    savedObjectMetaData: def.savedObjectMetaData,
    telemetry: def.telemetry || function () {
      return {};
    },
    inject: def.inject || function (state) {
      return state;
    },
    extract: def.extract || function (state) {
      return {
        state: state,
        references: []
      };
    }
  };
  return factory;
};

/***/ }),

/***/ "./public/lib/embeddables/embeddable.tsx":
/*!***********************************************!*\
  !*** ./public/lib/embeddables/embeddable.tsx ***!
  \***********************************************/
/*! exports provided: Embeddable */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Embeddable", function() { return Embeddable; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ "rxjs");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(rxjs__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ "rxjs/operators");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../opensearch_dashboards_utils/public */ "plugin/opensearchDashboardsUtils/public");
/* harmony import */ var _opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _common_types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../common/types */ "./common/types.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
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






function getPanelTitle(input, output) {
  return input.hidePanelTitles ? '' : input.title === undefined ? output.defaultTitle : input.title;
}
var Embeddable = /*#__PURE__*/function () {
  function Embeddable(input, output, parent) {
    var _this = this;
    _classCallCheck(this, Embeddable);
    _defineProperty(this, "runtimeId", Embeddable.runtimeId++);
    _defineProperty(this, "parent", void 0);
    _defineProperty(this, "isContainer", false);
    _defineProperty(this, "type", void 0);
    _defineProperty(this, "id", void 0);
    _defineProperty(this, "fatalError", void 0);
    _defineProperty(this, "output", void 0);
    _defineProperty(this, "input", void 0);
    _defineProperty(this, "input$", void 0);
    _defineProperty(this, "output$", void 0);
    _defineProperty(this, "renderComplete", new _opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_3__["RenderCompleteDispatcher"]());
    // Listener to parent changes, if this embeddable exists in a parent, in order
    // to update input when the parent changes.
    _defineProperty(this, "parentSubscription", void 0);
    _defineProperty(this, "destroyed", false);
    this.id = input.id;
    this.output = _objectSpread({
      title: getPanelTitle(input, output)
    }, output);
    this.input = _objectSpread({
      viewMode: _common_types__WEBPACK_IMPORTED_MODULE_4__["ViewMode"].EDIT
    }, input);
    this.parent = parent;
    this.input$ = new rxjs__WEBPACK_IMPORTED_MODULE_1__["BehaviorSubject"](this.input);
    this.output$ = new rxjs__WEBPACK_IMPORTED_MODULE_1__["BehaviorSubject"](this.output);
    if (parent) {
      this.parentSubscription = rxjs__WEBPACK_IMPORTED_MODULE_1__["merge"](parent.getInput$(), parent.getOutput$()).subscribe(function () {
        // Make sure this panel hasn't been removed immediately after it was added, but before it finished loading.
        if (!parent.getInput().panels[_this.id]) return;
        var newInput = parent.getInputForChild(_this.id);
        _this.onResetInput(newInput);
      });
    }
    this.getOutput$().pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["map"])(function (_ref) {
      var title = _ref.title;
      return title || '';
    }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["distinctUntilChanged"])()).subscribe(function (title) {
      _this.renderComplete.setTitle(title);
    }, function () {});
  }
  _createClass(Embeddable, [{
    key: "getIsContainer",
    value: function getIsContainer() {
      return this.isContainer === true;
    }

    /**
     * Reload will be called when there is a request to refresh the data or view, even if the
     * input data did not change.
     */
  }, {
    key: "getInput$",
    value: function getInput$() {
      return this.input$.asObservable();
    }
  }, {
    key: "getOutput$",
    value: function getOutput$() {
      return this.output$.asObservable();
    }
  }, {
    key: "getOutput",
    value: function getOutput() {
      return this.output;
    }
  }, {
    key: "getInput",
    value: function getInput() {
      return this.input;
    }
  }, {
    key: "getTitle",
    value: function getTitle() {
      return this.output.title || '';
    }

    /**
     * Returns the top most parent embeddable, or itself if this embeddable
     * is not within a parent.
     */
  }, {
    key: "getRoot",
    value: function getRoot() {
      var root = this;
      while (root.parent) {
        root = root.parent;
      }
      return root;
    }
  }, {
    key: "updateInput",
    value: function updateInput(changes) {
      if (this.destroyed) {
        throw new Error('Embeddable has been destroyed');
      }
      if (this.parent) {
        // Ensures state changes flow from container downward.
        this.parent.updateInputForChild(this.id, changes);
      } else {
        this.onInputChanged(changes);
      }
    }
  }, {
    key: "render",
    value: function render(el) {
      this.renderComplete.setEl(el);
      this.renderComplete.setTitle(this.output.title || '');
      if (this.destroyed) {
        throw new Error('Embeddable has been destroyed');
      }
      return;
    }

    /**
     * An embeddable can return inspector adapters if it want the inspector to be
     * available via the context menu of that panel.
     * @return Inspector adapters that will be used to open an inspector for.
     */
  }, {
    key: "getInspectorAdapters",
    value: function getInspectorAdapters() {
      return undefined;
    }

    /**
     * Called when this embeddable is no longer used, this should be the place for
     * implementors to add any additional clean up tasks, like unmounting and unsubscribing.
     */
  }, {
    key: "destroy",
    value: function destroy() {
      this.destroyed = true;
      this.input$.complete();
      this.output$.complete();
      if (this.parentSubscription) {
        this.parentSubscription.unsubscribe();
      }
      return;
    }
  }, {
    key: "updateOutput",
    value: function updateOutput(outputChanges) {
      var newOutput = _objectSpread(_objectSpread({}, this.output), outputChanges);
      if (!Object(lodash__WEBPACK_IMPORTED_MODULE_0__["isEqual"])(this.output, newOutput)) {
        this.output = newOutput;
        this.output$.next(this.output);
      }
    }
  }, {
    key: "onFatalError",
    value: function onFatalError(e) {
      this.fatalError = e;
      this.output$.error(e);
    }
  }, {
    key: "onResetInput",
    value: function onResetInput(newInput) {
      if (!Object(lodash__WEBPACK_IMPORTED_MODULE_0__["isEqual"])(this.input, newInput)) {
        if (this.input.lastReloadRequestTime !== newInput.lastReloadRequestTime) {
          this.reload();
        }
        this.input = newInput;
        this.input$.next(newInput);
        this.updateOutput({
          title: getPanelTitle(this.input, this.output)
        });
      }
    }
  }, {
    key: "onInputChanged",
    value: function onInputChanged(changes) {
      var newInput = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["cloneDeep"])(_objectSpread(_objectSpread({}, this.input), changes));
      this.onResetInput(newInput);
    }
  }, {
    key: "supportedTriggers",
    value: function supportedTriggers() {
      return [];
    }
  }]);
  return Embeddable;
}();
_defineProperty(Embeddable, "runtimeId", 0);

/***/ }),

/***/ "./public/lib/embeddables/embeddable_factory.ts":
/*!******************************************************!*\
  !*** ./public/lib/embeddables/embeddable_factory.ts ***!
  \******************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./public/lib/embeddables/embeddable_factory_definition.ts":
/*!*****************************************************************!*\
  !*** ./public/lib/embeddables/embeddable_factory_definition.ts ***!
  \*****************************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./public/lib/embeddables/embeddable_renderer.tsx":
/*!********************************************************!*\
  !*** ./public/lib/embeddables/embeddable_renderer.tsx ***!
  \********************************************************/
/*! exports provided: EmbeddableRenderer */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EmbeddableRenderer", function() { return EmbeddableRenderer; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _embeddable_root__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./embeddable_root */ "./public/lib/embeddables/embeddable_root.tsx");
/* harmony import */ var _error_embeddable__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./error_embeddable */ "./public/lib/embeddables/error_embeddable.tsx");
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





/**
 * This type is a publicly exposed props of {@link EmbeddableRenderer}
 * Union is used to validate that or factory or embeddable is passed in, but it can't be both simultaneously
 * In case when embeddable is passed in, input is optional, because there is already an input inside of embeddable object
 * In case when factory is used, then input is required, because it will be used as initial input to create an embeddable object
 */

function isWithEmbeddable(props) {
  return 'embeddable' in props;
}
function isWithFactory(props) {
  return 'factory' in props;
}

/**
 * Helper react component to render an embeddable
 * Can be used if you have an embeddable object or an embeddable factory
 * Supports updating input by passing `input` prop
 *
 * @remarks
 * This component shouldn't be used inside an embeddable container to render embeddable children
 * because children may lose inherited input, here is why:
 *
 * When passing `input` inside a prop, internally there is a call:
 *
 * ```ts
 * embeddable.updateInput(input);
 * ```
 * If you are simply rendering an embeddable, it's no problem.
 *
 * However when you are dealing with containers,
 * you want to be sure to only pass into updateInput the actual state that changed.
 * This is because calling child.updateInput({ foo }) will make foo explicit state.
 * It cannot be inherited from it's parent.
 *
 * For example, on a dashboard, the time range is inherited by all children,
 * unless they had their time range set explicitly.
 * This is how "per panel time range" works.
 * That action calls embeddable.updateInput({ timeRange }),
 * and the time range will no longer be inherited from the container.
 *
 * see: https://github.com/elastic/kibana/pull/67783#discussion_r435447657 for more details.
 * refer to: examples/embeddable_explorer for examples with correct usage of this component.
 *
 * @public
 * @param props - {@link EmbeddableRendererProps}
 */
var EmbeddableRenderer = function EmbeddableRenderer(props) {
  var input = props.input,
    onInputUpdated = props.onInputUpdated;
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(isWithEmbeddable(props) ? props.embeddable : undefined),
    _useState2 = _slicedToArray(_useState, 2),
    embeddable = _useState2[0],
    setEmbeddable = _useState2[1];
  var _useState3 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(!isWithEmbeddable(props)),
    _useState4 = _slicedToArray(_useState3, 2),
    loading = _useState4[0],
    setLoading = _useState4[1];
  var _useState5 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(),
    _useState6 = _slicedToArray(_useState5, 2),
    error = _useState6[0],
    setError = _useState6[1];
  var latestInput = react__WEBPACK_IMPORTED_MODULE_0___default.a.useRef(props.input);
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(function () {
    latestInput.current = input;
  }, [input]);
  var factoryFromProps = isWithFactory(props) ? props.factory : undefined;
  var embeddableFromProps = isWithEmbeddable(props) ? props.embeddable : undefined;
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(function () {
    var canceled = false;
    if (embeddableFromProps) {
      setEmbeddable(embeddableFromProps);
      return;
    }

    // keeping track of embeddables created by this component to be able to destroy them
    var createdEmbeddableRef;
    if (factoryFromProps) {
      setEmbeddable(undefined);
      setLoading(true);
      factoryFromProps.create(latestInput.current).then(function (createdEmbeddable) {
        if (canceled) {
          if (createdEmbeddable) {
            createdEmbeddable.destroy();
          }
        } else {
          createdEmbeddableRef = createdEmbeddable;
          setEmbeddable(createdEmbeddable);
        }
      })["catch"](function (err) {
        if (canceled) return;
        setError(err === null || err === void 0 ? void 0 : err.message);
      })["finally"](function () {
        if (canceled) return;
        setLoading(false);
      });
    }
    return function () {
      canceled = true;
      if (createdEmbeddableRef) {
        createdEmbeddableRef.destroy();
      }
    };
  }, [factoryFromProps, embeddableFromProps]);
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(function () {
    if (!embeddable) return;
    if (Object(_error_embeddable__WEBPACK_IMPORTED_MODULE_2__["isErrorEmbeddable"])(embeddable)) return;
    if (!onInputUpdated) return;
    var sub = embeddable.getInput$().subscribe(function (newInput) {
      onInputUpdated(newInput);
    });
    return function () {
      sub.unsubscribe();
    };
  }, [embeddable, onInputUpdated]);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_embeddable_root__WEBPACK_IMPORTED_MODULE_1__["EmbeddableRoot"], {
    embeddable: embeddable,
    loading: loading,
    error: error,
    input: input
  });
};

/***/ }),

/***/ "./public/lib/embeddables/embeddable_root.tsx":
/*!****************************************************!*\
  !*** ./public/lib/embeddables/embeddable_root.tsx ***!
  \****************************************************/
/*! exports provided: EmbeddableRoot */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EmbeddableRoot", function() { return EmbeddableRoot; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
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




var EmbeddableRoot = /*#__PURE__*/function (_React$Component) {
  _inherits(EmbeddableRoot, _React$Component);
  var _super = _createSuper(EmbeddableRoot);
  function EmbeddableRoot(props) {
    var _this;
    _classCallCheck(this, EmbeddableRoot);
    _this = _super.call(this, props);
    _defineProperty(_assertThisInitialized(_this), "root", void 0);
    _defineProperty(_assertThisInitialized(_this), "alreadyMounted", false);
    _this.root = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createRef();
    return _this;
  }
  _createClass(EmbeddableRoot, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      if (this.root && this.root.current && this.props.embeddable) {
        this.alreadyMounted = true;
        this.props.embeddable.render(this.root.current);
      }
    }
  }, {
    key: "componentDidUpdate",
    value: function componentDidUpdate(prevProps) {
      var justRendered = false;
      if (this.root && this.root.current && this.props.embeddable && !this.alreadyMounted) {
        this.alreadyMounted = true;
        this.props.embeddable.render(this.root.current);
        justRendered = true;
      }
      if (!justRendered && this.root && this.root.current && this.props.embeddable && this.alreadyMounted && this.props.input && (prevProps === null || prevProps === void 0 ? void 0 : prevProps.input) !== this.props.input) {
        this.props.embeddable.updateInput(this.props.input);
      }
    }
  }, {
    key: "shouldComponentUpdate",
    value: function shouldComponentUpdate(newProps) {
      return Boolean(newProps.error !== this.props.error || newProps.loading !== this.props.loading || newProps.embeddable !== this.props.embeddable || this.root && this.root.current && newProps.embeddable && !this.alreadyMounted || newProps.input !== this.props.input);
    }
  }, {
    key: "render",
    value: function render() {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
        ref: this.root
      }), this.props.loading && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiLoadingSpinner"], {
        "data-test-subj": "embedSpinner"
      }), this.props.error && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
        "data-test-subj": "embedError"
      }, this.props.error));
    }
  }]);
  return EmbeddableRoot;
}(react__WEBPACK_IMPORTED_MODULE_0___default.a.Component);

/***/ }),

/***/ "./public/lib/embeddables/error_embeddable.tsx":
/*!*****************************************************!*\
  !*** ./public/lib/embeddables/error_embeddable.tsx ***!
  \*****************************************************/
/*! exports provided: ERROR_EMBEDDABLE_TYPE, isErrorEmbeddable, ErrorEmbeddable */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ERROR_EMBEDDABLE_TYPE", function() { return ERROR_EMBEDDABLE_TYPE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isErrorEmbeddable", function() { return isErrorEmbeddable; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ErrorEmbeddable", function() { return ErrorEmbeddable; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _embeddable__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./embeddable */ "./public/lib/embeddables/embeddable.tsx");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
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






var ERROR_EMBEDDABLE_TYPE = 'error';
function isErrorEmbeddable(embeddable) {
  return Boolean(embeddable.fatalError || embeddable.error !== undefined);
}
var ErrorEmbeddable = /*#__PURE__*/function (_Embeddable) {
  _inherits(ErrorEmbeddable, _Embeddable);
  var _super = _createSuper(ErrorEmbeddable);
  function ErrorEmbeddable(error, input, parent) {
    var _this;
    _classCallCheck(this, ErrorEmbeddable);
    _this = _super.call(this, input, {}, parent);
    _defineProperty(_assertThisInitialized(_this), "type", ERROR_EMBEDDABLE_TYPE);
    _defineProperty(_assertThisInitialized(_this), "error", void 0);
    _defineProperty(_assertThisInitialized(_this), "dom", void 0);
    _this.error = error;
    return _this;
  }
  _createClass(ErrorEmbeddable, [{
    key: "reload",
    value: function reload() {}
  }, {
    key: "render",
    value: function render(dom) {
      var title = typeof this.error === 'string' ? this.error : this.error.message;
      this.dom = dom;
      react_dom__WEBPACK_IMPORTED_MODULE_2___default.a.render(
      /*#__PURE__*/
      // @ts-ignore
      react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "embPanel__error embPanel__content",
        "data-test-subj": "embeddableStackError"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiText"], {
        color: "subdued",
        size: "xs"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiIcon"], {
        type: "alert",
        color: "danger"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiSpacer"], {
        size: "s"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_3__["Markdown"], {
        markdown: title,
        openLinksInNewTab: true,
        "data-test-subj": "errorMessageMarkdown"
      }))), dom);
    }
  }, {
    key: "destroy",
    value: function destroy() {
      if (this.dom) {
        react_dom__WEBPACK_IMPORTED_MODULE_2___default.a.unmountComponentAtNode(this.dom);
      }
    }
  }]);
  return ErrorEmbeddable;
}(_embeddable__WEBPACK_IMPORTED_MODULE_4__["Embeddable"]);

/***/ }),

/***/ "./public/lib/embeddables/i_embeddable.ts":
/*!************************************************!*\
  !*** ./public/lib/embeddables/i_embeddable.ts ***!
  \************************************************/
/*! exports provided: EmbeddableInput */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _common_types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../common/types */ "./common/types.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableInput", function() { return _common_types__WEBPACK_IMPORTED_MODULE_0__["EmbeddableInput"]; });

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

/***/ "./public/lib/embeddables/index.ts":
/*!*****************************************!*\
  !*** ./public/lib/embeddables/index.ts ***!
  \*****************************************/
/*! exports provided: EmbeddableOutput, EmbeddableInput, IEmbeddable, Embeddable, defaultEmbeddableFactoryProvider, ErrorEmbeddable, isErrorEmbeddable, withEmbeddableSubscription, EmbeddableRoot, isSavedObjectEmbeddableInput, EmbeddableRenderer, EmbeddableRendererProps */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _i_embeddable__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./i_embeddable */ "./public/lib/embeddables/i_embeddable.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableOutput", function() { return _i_embeddable__WEBPACK_IMPORTED_MODULE_0__["EmbeddableOutput"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableInput", function() { return _i_embeddable__WEBPACK_IMPORTED_MODULE_0__["EmbeddableInput"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "IEmbeddable", function() { return _i_embeddable__WEBPACK_IMPORTED_MODULE_0__["IEmbeddable"]; });

/* harmony import */ var _embeddable__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./embeddable */ "./public/lib/embeddables/embeddable.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Embeddable", function() { return _embeddable__WEBPACK_IMPORTED_MODULE_1__["Embeddable"]; });

/* harmony import */ var _embeddable_factory__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./embeddable_factory */ "./public/lib/embeddables/embeddable_factory.ts");
/* empty/unused harmony star reexport *//* harmony import */ var _embeddable_factory_definition__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./embeddable_factory_definition */ "./public/lib/embeddables/embeddable_factory_definition.ts");
/* empty/unused harmony star reexport *//* harmony import */ var _default_embeddable_factory_provider__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./default_embeddable_factory_provider */ "./public/lib/embeddables/default_embeddable_factory_provider.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "defaultEmbeddableFactoryProvider", function() { return _default_embeddable_factory_provider__WEBPACK_IMPORTED_MODULE_4__["defaultEmbeddableFactoryProvider"]; });

/* harmony import */ var _error_embeddable__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./error_embeddable */ "./public/lib/embeddables/error_embeddable.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ErrorEmbeddable", function() { return _error_embeddable__WEBPACK_IMPORTED_MODULE_5__["ErrorEmbeddable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isErrorEmbeddable", function() { return _error_embeddable__WEBPACK_IMPORTED_MODULE_5__["isErrorEmbeddable"]; });

/* harmony import */ var _with_subscription__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./with_subscription */ "./public/lib/embeddables/with_subscription.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "withEmbeddableSubscription", function() { return _with_subscription__WEBPACK_IMPORTED_MODULE_6__["withEmbeddableSubscription"]; });

/* harmony import */ var _embeddable_root__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./embeddable_root */ "./public/lib/embeddables/embeddable_root.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableRoot", function() { return _embeddable_root__WEBPACK_IMPORTED_MODULE_7__["EmbeddableRoot"]; });

/* harmony import */ var _saved_object_embeddable__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./saved_object_embeddable */ "./public/lib/embeddables/saved_object_embeddable.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isSavedObjectEmbeddableInput", function() { return _saved_object_embeddable__WEBPACK_IMPORTED_MODULE_8__["isSavedObjectEmbeddableInput"]; });

/* harmony import */ var _embeddable_renderer__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./embeddable_renderer */ "./public/lib/embeddables/embeddable_renderer.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableRenderer", function() { return _embeddable_renderer__WEBPACK_IMPORTED_MODULE_9__["EmbeddableRenderer"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableRendererProps", function() { return _embeddable_renderer__WEBPACK_IMPORTED_MODULE_9__["EmbeddableRendererProps"]; });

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

/***/ "./public/lib/embeddables/saved_object_embeddable.ts":
/*!***********************************************************!*\
  !*** ./public/lib/embeddables/saved_object_embeddable.ts ***!
  \***********************************************************/
/*! exports provided: isSavedObjectEmbeddableInput */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isSavedObjectEmbeddableInput", function() { return isSavedObjectEmbeddableInput; });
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

function isSavedObjectEmbeddableInput(input) {
  return Boolean(input.savedObjectId);
}

/***/ }),

/***/ "./public/lib/embeddables/with_subscription.tsx":
/*!******************************************************!*\
  !*** ./public/lib/embeddables/with_subscription.tsx ***!
  \******************************************************/
/*! exports provided: withEmbeddableSubscription */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "withEmbeddableSubscription", function() { return withEmbeddableSubscription; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ "rxjs");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(rxjs__WEBPACK_IMPORTED_MODULE_1__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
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



var withEmbeddableSubscription = function withEmbeddableSubscription(WrappedComponent) {
  return /*#__PURE__*/function (_React$Component) {
    _inherits(WithEmbeddableSubscription, _React$Component);
    var _super = _createSuper(WithEmbeddableSubscription);
    function WithEmbeddableSubscription(props) {
      var _this;
      _classCallCheck(this, WithEmbeddableSubscription);
      _this = _super.call(this, props);
      _defineProperty(_assertThisInitialized(_this), "subscription", void 0);
      _defineProperty(_assertThisInitialized(_this), "mounted", false);
      _this.state = {
        input: _this.props.embeddable.getInput(),
        output: _this.props.embeddable.getOutput()
      };
      return _this;
    }
    _createClass(WithEmbeddableSubscription, [{
      key: "componentDidMount",
      value: function componentDidMount() {
        var _this2 = this;
        this.mounted = true;
        this.subscription = rxjs__WEBPACK_IMPORTED_MODULE_1__["merge"](this.props.embeddable.getOutput$(), this.props.embeddable.getInput$()).subscribe(function () {
          if (_this2.mounted) {
            _this2.setState({
              input: _this2.props.embeddable.getInput(),
              output: _this2.props.embeddable.getOutput()
            });
          }
        });
      }
    }, {
      key: "componentWillUnmount",
      value: function componentWillUnmount() {
        this.mounted = false;
        if (this.subscription) {
          this.subscription.unsubscribe();
        }
      }
    }, {
      key: "render",
      value: function render() {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(WrappedComponent, _extends({
          input: this.state.input,
          output: this.state.output
        }, this.props));
      }
    }]);
    return WithEmbeddableSubscription;
  }(react__WEBPACK_IMPORTED_MODULE_0___default.a.Component);
};

/***/ }),

/***/ "./public/lib/errors.ts":
/*!******************************!*\
  !*** ./public/lib/errors.ts ***!
  \******************************/
/*! exports provided: PanelNotFoundError, EmbeddableFactoryNotFoundError */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PanelNotFoundError", function() { return PanelNotFoundError; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EmbeddableFactoryNotFoundError", function() { return EmbeddableFactoryNotFoundError; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); Object.defineProperty(subClass, "prototype", { writable: false }); if (superClass) _setPrototypeOf(subClass, superClass); }
function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }
function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }
function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
function _wrapNativeSuper(Class) { var _cache = typeof Map === "function" ? new Map() : undefined; _wrapNativeSuper = function _wrapNativeSuper(Class) { if (Class === null || !_isNativeFunction(Class)) return Class; if (typeof Class !== "function") { throw new TypeError("Super expression must either be null or a function"); } if (typeof _cache !== "undefined") { if (_cache.has(Class)) return _cache.get(Class); _cache.set(Class, Wrapper); } function Wrapper() { return _construct(Class, arguments, _getPrototypeOf(this).constructor); } Wrapper.prototype = Object.create(Class.prototype, { constructor: { value: Wrapper, enumerable: false, writable: true, configurable: true } }); return _setPrototypeOf(Wrapper, Class); }; return _wrapNativeSuper(Class); }
function _construct(Parent, args, Class) { if (_isNativeReflectConstruct()) { _construct = Reflect.construct.bind(); } else { _construct = function _construct(Parent, args, Class) { var a = [null]; a.push.apply(a, args); var Constructor = Function.bind.apply(Parent, a); var instance = new Constructor(); if (Class) _setPrototypeOf(instance, Class.prototype); return instance; }; } return _construct.apply(null, arguments); }
function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
function _isNativeFunction(fn) { try { return Function.toString.call(fn).indexOf("[native code]") !== -1; } catch (e) { return typeof fn === "function"; } }
function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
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

/* eslint-disable max-classes-per-file */

var PanelNotFoundError = /*#__PURE__*/function (_Error) {
  _inherits(PanelNotFoundError, _Error);
  var _super = _createSuper(PanelNotFoundError);
  function PanelNotFoundError() {
    var _this;
    _classCallCheck(this, PanelNotFoundError);
    _this = _super.call(this, _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('embeddableApi.errors.paneldoesNotExist', {
      defaultMessage: 'Panel not found'
    }));
    _defineProperty(_assertThisInitialized(_this), "code", 'PANEL_NOT_FOUND');
    return _this;
  }
  return _createClass(PanelNotFoundError);
}( /*#__PURE__*/_wrapNativeSuper(Error));
var EmbeddableFactoryNotFoundError = /*#__PURE__*/function (_Error2) {
  _inherits(EmbeddableFactoryNotFoundError, _Error2);
  var _super2 = _createSuper(EmbeddableFactoryNotFoundError);
  function EmbeddableFactoryNotFoundError(type) {
    var _this2;
    _classCallCheck(this, EmbeddableFactoryNotFoundError);
    _this2 = _super2.call(this, _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('embeddableApi.errors.embeddableFactoryNotFound', {
      defaultMessage: "OpenSearch Dashboards can't load \"{type}\" visualizations. Check for a missing plugin or an incompatible visualization type.",
      values: {
        type: type
      }
    }));
    _defineProperty(_assertThisInitialized(_this2), "code", 'EMBEDDABLE_FACTORY_NOT_FOUND');
    return _this2;
  }
  return _createClass(EmbeddableFactoryNotFoundError);
}( /*#__PURE__*/_wrapNativeSuper(Error));

/***/ }),

/***/ "./public/lib/index.ts":
/*!*****************************!*\
  !*** ./public/lib/index.ts ***!
  \*****************************/
/*! exports provided: PanelNotFoundError, EmbeddableFactoryNotFoundError, EmbeddableOutput, EmbeddableInput, IEmbeddable, Embeddable, defaultEmbeddableFactoryProvider, ErrorEmbeddable, isErrorEmbeddable, withEmbeddableSubscription, EmbeddableRoot, isSavedObjectEmbeddableInput, EmbeddableRenderer, EmbeddableRendererProps, ViewMode, Adapters, ACTION_EDIT_PANEL, EditPanelAction, isValueClickTriggerContext, isRangeSelectTriggerContext, CONTEXT_MENU_TRIGGER, contextMenuTrigger, PANEL_BADGE_TRIGGER, panelBadgeTrigger, PANEL_NOTIFICATION_TRIGGER, panelNotificationTrigger, IContainer, PanelState, ContainerInput, ContainerOutput, Container, EmbeddableChildPanel, EmbeddablePanel, ACTION_INSPECT_PANEL, InspectPanelAction, ACTION_ADD_PANEL, AddPanelAction, openAddPanelFlyout, REMOVE_PANEL_ACTION, RemovePanelAction, ACTION_CUSTOMIZE_PANEL, CustomizePanelTitleAction, EmbeddableStateTransfer, EmbeddableEditorState, EmbeddablePackageState, ReferenceOrValueEmbeddable, isReferenceOrValueEmbeddable */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _errors__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./errors */ "./public/lib/errors.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PanelNotFoundError", function() { return _errors__WEBPACK_IMPORTED_MODULE_0__["PanelNotFoundError"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableFactoryNotFoundError", function() { return _errors__WEBPACK_IMPORTED_MODULE_0__["EmbeddableFactoryNotFoundError"]; });

/* harmony import */ var _embeddables__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./embeddables */ "./public/lib/embeddables/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableOutput", function() { return _embeddables__WEBPACK_IMPORTED_MODULE_1__["EmbeddableOutput"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableInput", function() { return _embeddables__WEBPACK_IMPORTED_MODULE_1__["EmbeddableInput"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "IEmbeddable", function() { return _embeddables__WEBPACK_IMPORTED_MODULE_1__["IEmbeddable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Embeddable", function() { return _embeddables__WEBPACK_IMPORTED_MODULE_1__["Embeddable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "defaultEmbeddableFactoryProvider", function() { return _embeddables__WEBPACK_IMPORTED_MODULE_1__["defaultEmbeddableFactoryProvider"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ErrorEmbeddable", function() { return _embeddables__WEBPACK_IMPORTED_MODULE_1__["ErrorEmbeddable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isErrorEmbeddable", function() { return _embeddables__WEBPACK_IMPORTED_MODULE_1__["isErrorEmbeddable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "withEmbeddableSubscription", function() { return _embeddables__WEBPACK_IMPORTED_MODULE_1__["withEmbeddableSubscription"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableRoot", function() { return _embeddables__WEBPACK_IMPORTED_MODULE_1__["EmbeddableRoot"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isSavedObjectEmbeddableInput", function() { return _embeddables__WEBPACK_IMPORTED_MODULE_1__["isSavedObjectEmbeddableInput"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableRenderer", function() { return _embeddables__WEBPACK_IMPORTED_MODULE_1__["EmbeddableRenderer"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableRendererProps", function() { return _embeddables__WEBPACK_IMPORTED_MODULE_1__["EmbeddableRendererProps"]; });

/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./types */ "./public/lib/types.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ViewMode", function() { return _types__WEBPACK_IMPORTED_MODULE_2__["ViewMode"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Adapters", function() { return _types__WEBPACK_IMPORTED_MODULE_2__["Adapters"]; });

/* harmony import */ var _actions__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./actions */ "./public/lib/actions/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_EDIT_PANEL", function() { return _actions__WEBPACK_IMPORTED_MODULE_3__["ACTION_EDIT_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EditPanelAction", function() { return _actions__WEBPACK_IMPORTED_MODULE_3__["EditPanelAction"]; });

/* harmony import */ var _triggers__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./triggers */ "./public/lib/triggers/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isValueClickTriggerContext", function() { return _triggers__WEBPACK_IMPORTED_MODULE_4__["isValueClickTriggerContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isRangeSelectTriggerContext", function() { return _triggers__WEBPACK_IMPORTED_MODULE_4__["isRangeSelectTriggerContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "CONTEXT_MENU_TRIGGER", function() { return _triggers__WEBPACK_IMPORTED_MODULE_4__["CONTEXT_MENU_TRIGGER"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "contextMenuTrigger", function() { return _triggers__WEBPACK_IMPORTED_MODULE_4__["contextMenuTrigger"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PANEL_BADGE_TRIGGER", function() { return _triggers__WEBPACK_IMPORTED_MODULE_4__["PANEL_BADGE_TRIGGER"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "panelBadgeTrigger", function() { return _triggers__WEBPACK_IMPORTED_MODULE_4__["panelBadgeTrigger"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PANEL_NOTIFICATION_TRIGGER", function() { return _triggers__WEBPACK_IMPORTED_MODULE_4__["PANEL_NOTIFICATION_TRIGGER"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "panelNotificationTrigger", function() { return _triggers__WEBPACK_IMPORTED_MODULE_4__["panelNotificationTrigger"]; });

/* harmony import */ var _containers__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./containers */ "./public/lib/containers/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "IContainer", function() { return _containers__WEBPACK_IMPORTED_MODULE_5__["IContainer"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PanelState", function() { return _containers__WEBPACK_IMPORTED_MODULE_5__["PanelState"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ContainerInput", function() { return _containers__WEBPACK_IMPORTED_MODULE_5__["ContainerInput"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ContainerOutput", function() { return _containers__WEBPACK_IMPORTED_MODULE_5__["ContainerOutput"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Container", function() { return _containers__WEBPACK_IMPORTED_MODULE_5__["Container"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableChildPanel", function() { return _containers__WEBPACK_IMPORTED_MODULE_5__["EmbeddableChildPanel"]; });

/* harmony import */ var _panel__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./panel */ "./public/lib/panel/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddablePanel", function() { return _panel__WEBPACK_IMPORTED_MODULE_6__["EmbeddablePanel"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_INSPECT_PANEL", function() { return _panel__WEBPACK_IMPORTED_MODULE_6__["ACTION_INSPECT_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "InspectPanelAction", function() { return _panel__WEBPACK_IMPORTED_MODULE_6__["InspectPanelAction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_ADD_PANEL", function() { return _panel__WEBPACK_IMPORTED_MODULE_6__["ACTION_ADD_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "AddPanelAction", function() { return _panel__WEBPACK_IMPORTED_MODULE_6__["AddPanelAction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "openAddPanelFlyout", function() { return _panel__WEBPACK_IMPORTED_MODULE_6__["openAddPanelFlyout"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "REMOVE_PANEL_ACTION", function() { return _panel__WEBPACK_IMPORTED_MODULE_6__["REMOVE_PANEL_ACTION"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "RemovePanelAction", function() { return _panel__WEBPACK_IMPORTED_MODULE_6__["RemovePanelAction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_CUSTOMIZE_PANEL", function() { return _panel__WEBPACK_IMPORTED_MODULE_6__["ACTION_CUSTOMIZE_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "CustomizePanelTitleAction", function() { return _panel__WEBPACK_IMPORTED_MODULE_6__["CustomizePanelTitleAction"]; });

/* harmony import */ var _state_transfer__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./state_transfer */ "./public/lib/state_transfer/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableStateTransfer", function() { return _state_transfer__WEBPACK_IMPORTED_MODULE_7__["EmbeddableStateTransfer"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableEditorState", function() { return _state_transfer__WEBPACK_IMPORTED_MODULE_7__["EmbeddableEditorState"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddablePackageState", function() { return _state_transfer__WEBPACK_IMPORTED_MODULE_7__["EmbeddablePackageState"]; });

/* harmony import */ var _reference_or_value_embeddable__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./reference_or_value_embeddable */ "./public/lib/reference_or_value_embeddable/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ReferenceOrValueEmbeddable", function() { return _reference_or_value_embeddable__WEBPACK_IMPORTED_MODULE_8__["ReferenceOrValueEmbeddable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isReferenceOrValueEmbeddable", function() { return _reference_or_value_embeddable__WEBPACK_IMPORTED_MODULE_8__["isReferenceOrValueEmbeddable"]; });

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

/***/ "./public/lib/inspector.ts":
/*!*********************************!*\
  !*** ./public/lib/inspector.ts ***!
  \*********************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _inspector_public__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../inspector/public */ "plugin/inspector/public");
/* harmony import */ var _inspector_public__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_inspector_public__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _inspector_public__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _inspector_public__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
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

/***/ "./public/lib/panel/embeddable_error_label.tsx":
/*!*****************************************************!*\
  !*** ./public/lib/panel/embeddable_error_label.tsx ***!
  \*****************************************************/
/*! exports provided: EmbeddableErrorLabel */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EmbeddableErrorLabel", function() { return EmbeddableErrorLabel; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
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




function EmbeddableErrorLabel(props) {
  if (!props.error) return null;
  var labelText = props.error.name === 'AbortError' ? _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('embeddableApi.panel.labelAborted', {
    defaultMessage: 'Aborted'
  }) : _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('embeddableApi.panel.labelError', {
    defaultMessage: 'Error'
  });
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "embPanel__labelWrapper"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "embPanel__label"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiToolTip"], {
    "data-test-subj": "embeddableErrorMessage",
    content: props.error.message
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiBadge"], {
    "data-test-subj": "embeddableErrorLabel",
    color: "danger"
  }, labelText))));
}

/***/ }),

/***/ "./public/lib/panel/embeddable_panel.tsx":
/*!***********************************************!*\
  !*** ./public/lib/panel/embeddable_panel.tsx ***!
  \***********************************************/
/*! exports provided: EmbeddablePanel */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EmbeddablePanel", function() { return EmbeddablePanel; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ "rxjs");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(rxjs__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _ui_actions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../ui_actions */ "./public/lib/ui_actions.ts");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _triggers__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../triggers */ "./public/lib/triggers/index.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../types */ "./public/lib/types.ts");
/* harmony import */ var _panel_header_panel_actions__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./panel_header/panel_actions */ "./public/lib/panel/panel_header/panel_actions/index.ts");
/* harmony import */ var _panel_header_panel_actions_add_panel_add_panel_action__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./panel_header/panel_actions/add_panel/add_panel_action */ "./public/lib/panel/panel_header/panel_actions/add_panel/add_panel_action.ts");
/* harmony import */ var _panel_header_panel_actions_customize_title_customize_panel_action__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./panel_header/panel_actions/customize_title/customize_panel_action */ "./public/lib/panel/panel_header/panel_actions/customize_title/customize_panel_action.ts");
/* harmony import */ var _panel_header_panel_header__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./panel_header/panel_header */ "./public/lib/panel/panel_header/panel_header.tsx");
/* harmony import */ var _panel_header_panel_actions_inspect_panel_action__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./panel_header/panel_actions/inspect_panel_action */ "./public/lib/panel/panel_header/panel_actions/inspect_panel_action.ts");
/* harmony import */ var _actions__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../actions */ "./public/lib/actions/index.ts");
/* harmony import */ var _panel_header_panel_actions_customize_title_customize_panel_modal__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./panel_header/panel_actions/customize_title/customize_panel_modal */ "./public/lib/panel/panel_header/panel_actions/customize_title/customize_panel_modal.tsx");
/* harmony import */ var _embeddable_error_label__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./embeddable_error_label */ "./public/lib/panel/embeddable_error_label.tsx");
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! .. */ "./public/lib/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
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


















var sortByOrderField = function sortByOrderField(_ref, _ref2) {
  var orderA = _ref.order;
  var orderB = _ref2.order;
  return (orderB || 0) - (orderA || 0);
};
var removeById = function removeById(disabledActions) {
  return function (_ref3) {
    var id = _ref3.id;
    return disabledActions.indexOf(id) === -1;
  };
};
var EmbeddablePanel = /*#__PURE__*/function (_React$Component) {
  _inherits(EmbeddablePanel, _React$Component);
  var _super = _createSuper(EmbeddablePanel);
  function EmbeddablePanel(props) {
    var _embeddable$getInput$, _embeddable$parent, _embeddable$getInput;
    var _this;
    _classCallCheck(this, EmbeddablePanel);
    _this = _super.call(this, props);
    _defineProperty(_assertThisInitialized(_this), "embeddableRoot", void 0);
    _defineProperty(_assertThisInitialized(_this), "parentSubscription", void 0);
    _defineProperty(_assertThisInitialized(_this), "subscription", new rxjs__WEBPACK_IMPORTED_MODULE_3__["Subscription"]());
    _defineProperty(_assertThisInitialized(_this), "mounted", false);
    _defineProperty(_assertThisInitialized(_this), "generateId", Object(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["htmlIdGenerator"])());
    _defineProperty(_assertThisInitialized(_this), "onFocus", function (focusedPanelIndex) {
      _this.setState({
        focusedPanelIndex: focusedPanelIndex
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onBlur", function (blurredPanelIndex) {
      if (_this.state.focusedPanelIndex === blurredPanelIndex) {
        _this.setState({
          focusedPanelIndex: undefined
        });
      }
    });
    _defineProperty(_assertThisInitialized(_this), "closeMyContextMenuPanel", function () {
      if (_this.mounted) {
        _this.setState({
          closeContextMenu: true
        }, function () {
          if (_this.mounted) {
            _this.setState({
              closeContextMenu: false
            });
          }
        });
      }
    });
    _defineProperty(_assertThisInitialized(_this), "getActionContextMenuPanel", /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
      var regularActions, _this$props$embeddabl, disabledActions, removeDisabledActions, createGetUserData, extraActions, sortedActions;
      return _regeneratorRuntime().wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            _context2.next = 2;
            return _this.props.getActions(_triggers__WEBPACK_IMPORTED_MODULE_6__["CONTEXT_MENU_TRIGGER"], {
              embeddable: _this.props.embeddable
            });
          case 2:
            regularActions = _context2.sent;
            _this$props$embeddabl = _this.props.embeddable.getInput(), disabledActions = _this$props$embeddabl.disabledActions;
            if (disabledActions) {
              removeDisabledActions = removeById(disabledActions);
              regularActions = regularActions.filter(removeDisabledActions);
            }
            createGetUserData = function createGetUserData(overlays) {
              return /*#__PURE__*/function () {
                var _getUserData = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(context) {
                  return _regeneratorRuntime().wrap(function _callee$(_context) {
                    while (1) switch (_context.prev = _context.next) {
                      case 0:
                        return _context.abrupt("return", new Promise(function (resolve) {
                          var session = overlays.openModal(Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_5__["toMountPoint"])( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_panel_header_panel_actions_customize_title_customize_panel_modal__WEBPACK_IMPORTED_MODULE_14__["CustomizePanelModal"], {
                            embeddable: context.embeddable,
                            updateTitle: function updateTitle(title, hideTitle) {
                              session.close();
                              resolve({
                                title: title,
                                hideTitle: hideTitle
                              });
                            },
                            cancel: function cancel() {
                              return session.close();
                            }
                          })), {
                            'data-test-subj': 'customizePanel'
                          });
                        }));
                      case 1:
                      case "end":
                        return _context.stop();
                    }
                  }, _callee);
                }));
                function getUserData(_x) {
                  return _getUserData.apply(this, arguments);
                }
                return getUserData;
              }();
            }; // These actions are exposed on the context menu for every embeddable, they bypass the trigger
            // registry.
            extraActions = [new _panel_header_panel_actions_customize_title_customize_panel_action__WEBPACK_IMPORTED_MODULE_10__["CustomizePanelTitleAction"](createGetUserData(_this.props.overlays)), new _panel_header_panel_actions_add_panel_add_panel_action__WEBPACK_IMPORTED_MODULE_9__["AddPanelAction"](_this.props.getEmbeddableFactory, _this.props.getAllEmbeddableFactories, _this.props.overlays, _this.props.notifications, _this.props.SavedObjectFinder), new _panel_header_panel_actions_inspect_panel_action__WEBPACK_IMPORTED_MODULE_12__["InspectPanelAction"](_this.props.inspector), new _panel_header_panel_actions__WEBPACK_IMPORTED_MODULE_8__["RemovePanelAction"](), new _actions__WEBPACK_IMPORTED_MODULE_13__["EditPanelAction"](_this.props.getEmbeddableFactory, _this.props.application, _this.props.stateTransfer)];
            sortedActions = [].concat(_toConsumableArray(regularActions), extraActions).sort(sortByOrderField);
            _context2.next = 10;
            return Object(_ui_actions__WEBPACK_IMPORTED_MODULE_4__["buildContextMenuForActions"])({
              actions: sortedActions.map(function (action) {
                return {
                  action: action,
                  context: {
                    embeddable: _this.props.embeddable
                  },
                  trigger: _triggers__WEBPACK_IMPORTED_MODULE_6__["contextMenuTrigger"]
                };
              }),
              closeMenu: _this.closeMyContextMenuPanel
            });
          case 10:
            return _context2.abrupt("return", _context2.sent);
          case 11:
          case "end":
            return _context2.stop();
        }
      }, _callee2);
    })));
    var embeddable = _this.props.embeddable;
    var viewMode = (_embeddable$getInput$ = embeddable.getInput().viewMode) !== null && _embeddable$getInput$ !== void 0 ? _embeddable$getInput$ : _types__WEBPACK_IMPORTED_MODULE_7__["ViewMode"].EDIT;
    var hidePanelTitle = Boolean((_embeddable$parent = embeddable.parent) === null || _embeddable$parent === void 0 || (_embeddable$parent = _embeddable$parent.getInput()) === null || _embeddable$parent === void 0 ? void 0 : _embeddable$parent.hidePanelTitles) || Boolean((_embeddable$getInput = embeddable.getInput()) === null || _embeddable$getInput === void 0 ? void 0 : _embeddable$getInput.hidePanelTitles);
    _this.state = {
      panels: [],
      viewMode: viewMode,
      hidePanelTitle: hidePanelTitle,
      closeContextMenu: false,
      badges: [],
      notifications: []
    };
    _this.embeddableRoot = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createRef();
    return _this;
  }
  _createClass(EmbeddablePanel, [{
    key: "refreshBadges",
    value: function () {
      var _refreshBadges = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
        var badges, _this$props$embeddabl2, disabledActions;
        return _regeneratorRuntime().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              _context3.next = 2;
              return this.props.getActions(_triggers__WEBPACK_IMPORTED_MODULE_6__["PANEL_BADGE_TRIGGER"], {
                embeddable: this.props.embeddable
              });
            case 2:
              badges = _context3.sent;
              if (this.mounted) {
                _context3.next = 5;
                break;
              }
              return _context3.abrupt("return");
            case 5:
              _this$props$embeddabl2 = this.props.embeddable.getInput(), disabledActions = _this$props$embeddabl2.disabledActions;
              if (disabledActions) {
                badges = badges.filter(function (badge) {
                  return disabledActions.indexOf(badge.id) === -1;
                });
              }
              this.setState({
                badges: badges
              });
            case 8:
            case "end":
              return _context3.stop();
          }
        }, _callee3, this);
      }));
      function refreshBadges() {
        return _refreshBadges.apply(this, arguments);
      }
      return refreshBadges;
    }()
  }, {
    key: "refreshNotifications",
    value: function () {
      var _refreshNotifications = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee4() {
        var notifications, _this$props$embeddabl3, disabledActions;
        return _regeneratorRuntime().wrap(function _callee4$(_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              _context4.next = 2;
              return this.props.getActions(_triggers__WEBPACK_IMPORTED_MODULE_6__["PANEL_NOTIFICATION_TRIGGER"], {
                embeddable: this.props.embeddable
              });
            case 2:
              notifications = _context4.sent;
              if (this.mounted) {
                _context4.next = 5;
                break;
              }
              return _context4.abrupt("return");
            case 5:
              _this$props$embeddabl3 = this.props.embeddable.getInput(), disabledActions = _this$props$embeddabl3.disabledActions;
              if (disabledActions) {
                notifications = notifications.filter(function (badge) {
                  return disabledActions.indexOf(badge.id) === -1;
                });
              }
              this.setState({
                notifications: notifications
              });
            case 8:
            case "end":
              return _context4.stop();
          }
        }, _callee4, this);
      }));
      function refreshNotifications() {
        return _refreshNotifications.apply(this, arguments);
      }
      return refreshNotifications;
    }()
  }, {
    key: "UNSAFE_componentWillMount",
    value: function UNSAFE_componentWillMount() {
      var _this2 = this;
      this.mounted = true;
      var embeddable = this.props.embeddable;
      var parent = embeddable.parent;
      this.subscription.add(embeddable.getInput$().subscribe( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee5() {
        var _embeddable$getInput$2;
        return _regeneratorRuntime().wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              if (_this2.mounted) {
                _this2.setState({
                  viewMode: (_embeddable$getInput$2 = embeddable.getInput().viewMode) !== null && _embeddable$getInput$2 !== void 0 ? _embeddable$getInput$2 : _types__WEBPACK_IMPORTED_MODULE_7__["ViewMode"].EDIT
                });
                _this2.refreshBadges();
                _this2.refreshNotifications();
              }
            case 1:
            case "end":
              return _context5.stop();
          }
        }, _callee5);
      }))));
      if (parent) {
        this.parentSubscription = parent.getInput$().subscribe( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee6() {
          var _embeddable$parent2, _embeddable$getInput2;
          return _regeneratorRuntime().wrap(function _callee6$(_context6) {
            while (1) switch (_context6.prev = _context6.next) {
              case 0:
                if (_this2.mounted && parent) {
                  _this2.setState({
                    hidePanelTitle: Boolean((_embeddable$parent2 = embeddable.parent) === null || _embeddable$parent2 === void 0 || (_embeddable$parent2 = _embeddable$parent2.getInput()) === null || _embeddable$parent2 === void 0 ? void 0 : _embeddable$parent2.hidePanelTitles) || Boolean((_embeddable$getInput2 = embeddable.getInput()) === null || _embeddable$getInput2 === void 0 ? void 0 : _embeddable$getInput2.hidePanelTitles)
                  });
                  _this2.refreshBadges();
                  _this2.refreshNotifications();
                }
              case 1:
              case "end":
                return _context6.stop();
            }
          }, _callee6);
        })));
      }
    }
  }, {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      this.mounted = false;
      this.subscription.unsubscribe();
      if (this.parentSubscription) {
        this.parentSubscription.unsubscribe();
      }
      if (this.state.errorEmbeddable) {
        this.state.errorEmbeddable.destroy();
      }
      this.props.embeddable.destroy();
    }
  }, {
    key: "render",
    value: function render() {
      var viewOnlyMode = this.state.viewMode === _types__WEBPACK_IMPORTED_MODULE_7__["ViewMode"].VIEW;
      var classes = classnames__WEBPACK_IMPORTED_MODULE_1___default()('embPanel', {
        'embPanel--editing': !viewOnlyMode,
        'embPanel--loading': this.state.loading
      });
      var contentAttrs = {};
      if (this.state.loading) contentAttrs['data-loading'] = true;
      if (this.state.error) contentAttrs['data-error'] = true;
      var title = this.props.embeddable.getTitle();
      var headerId = this.generateId();
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiPanel"], {
        className: classes,
        "data-test-subj": "embeddablePanel",
        "data-test-embeddable-id": this.props.embeddable.id,
        paddingSize: "none",
        role: "figure",
        "aria-labelledby": headerId,
        hasBorder: this.props.hasBorder,
        hasShadow: this.props.hasShadow
      }, !this.props.hideHeader && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_panel_header_panel_header__WEBPACK_IMPORTED_MODULE_11__["PanelHeader"], {
        getActionContextMenuPanel: this.getActionContextMenuPanel,
        hidePanelTitle: this.state.hidePanelTitle,
        isViewMode: viewOnlyMode,
        closeContextMenu: this.state.closeContextMenu,
        title: title,
        badges: this.state.badges,
        notifications: this.state.notifications,
        embeddable: this.props.embeddable,
        headerId: headerId
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_embeddable_error_label__WEBPACK_IMPORTED_MODULE_15__["EmbeddableErrorLabel"], {
        error: this.state.error
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", _extends({
        className: "embPanel__content",
        ref: this.embeddableRoot
      }, contentAttrs)));
    }
  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this3 = this;
      if (this.embeddableRoot.current) {
        this.subscription.add(this.props.embeddable.getOutput$().subscribe(function (output) {
          _this3.setState({
            error: output.error,
            loading: output.loading
          });
        }, function (error) {
          if (_this3.embeddableRoot.current) {
            var errorEmbeddable = new ___WEBPACK_IMPORTED_MODULE_16__["ErrorEmbeddable"](error, {
              id: _this3.props.embeddable.id
            });
            errorEmbeddable.render(_this3.embeddableRoot.current);
            _this3.setState({
              errorEmbeddable: errorEmbeddable
            });
          }
        }));
        this.props.embeddable.render(this.embeddableRoot.current);
      }
    }
  }]);
  return EmbeddablePanel;
}(react__WEBPACK_IMPORTED_MODULE_2___default.a.Component);

/***/ }),

/***/ "./public/lib/panel/index.ts":
/*!***********************************!*\
  !*** ./public/lib/panel/index.ts ***!
  \***********************************/
/*! exports provided: EmbeddablePanel, ACTION_INSPECT_PANEL, InspectPanelAction, ACTION_ADD_PANEL, AddPanelAction, openAddPanelFlyout, REMOVE_PANEL_ACTION, RemovePanelAction, ACTION_CUSTOMIZE_PANEL, CustomizePanelTitleAction */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _embeddable_panel__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./embeddable_panel */ "./public/lib/panel/embeddable_panel.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddablePanel", function() { return _embeddable_panel__WEBPACK_IMPORTED_MODULE_0__["EmbeddablePanel"]; });

/* harmony import */ var _panel_header__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./panel_header */ "./public/lib/panel/panel_header/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_INSPECT_PANEL", function() { return _panel_header__WEBPACK_IMPORTED_MODULE_1__["ACTION_INSPECT_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "InspectPanelAction", function() { return _panel_header__WEBPACK_IMPORTED_MODULE_1__["InspectPanelAction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_ADD_PANEL", function() { return _panel_header__WEBPACK_IMPORTED_MODULE_1__["ACTION_ADD_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "AddPanelAction", function() { return _panel_header__WEBPACK_IMPORTED_MODULE_1__["AddPanelAction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "openAddPanelFlyout", function() { return _panel_header__WEBPACK_IMPORTED_MODULE_1__["openAddPanelFlyout"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "REMOVE_PANEL_ACTION", function() { return _panel_header__WEBPACK_IMPORTED_MODULE_1__["REMOVE_PANEL_ACTION"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "RemovePanelAction", function() { return _panel_header__WEBPACK_IMPORTED_MODULE_1__["RemovePanelAction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_CUSTOMIZE_PANEL", function() { return _panel_header__WEBPACK_IMPORTED_MODULE_1__["ACTION_CUSTOMIZE_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "CustomizePanelTitleAction", function() { return _panel_header__WEBPACK_IMPORTED_MODULE_1__["CustomizePanelTitleAction"]; });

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

/***/ "./public/lib/panel/panel_header/index.ts":
/*!************************************************!*\
  !*** ./public/lib/panel/panel_header/index.ts ***!
  \************************************************/
/*! exports provided: ACTION_INSPECT_PANEL, InspectPanelAction, ACTION_ADD_PANEL, AddPanelAction, openAddPanelFlyout, REMOVE_PANEL_ACTION, RemovePanelAction, ACTION_CUSTOMIZE_PANEL, CustomizePanelTitleAction */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _panel_actions__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./panel_actions */ "./public/lib/panel/panel_header/panel_actions/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_INSPECT_PANEL", function() { return _panel_actions__WEBPACK_IMPORTED_MODULE_0__["ACTION_INSPECT_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "InspectPanelAction", function() { return _panel_actions__WEBPACK_IMPORTED_MODULE_0__["InspectPanelAction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_ADD_PANEL", function() { return _panel_actions__WEBPACK_IMPORTED_MODULE_0__["ACTION_ADD_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "AddPanelAction", function() { return _panel_actions__WEBPACK_IMPORTED_MODULE_0__["AddPanelAction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "openAddPanelFlyout", function() { return _panel_actions__WEBPACK_IMPORTED_MODULE_0__["openAddPanelFlyout"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "REMOVE_PANEL_ACTION", function() { return _panel_actions__WEBPACK_IMPORTED_MODULE_0__["REMOVE_PANEL_ACTION"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "RemovePanelAction", function() { return _panel_actions__WEBPACK_IMPORTED_MODULE_0__["RemovePanelAction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_CUSTOMIZE_PANEL", function() { return _panel_actions__WEBPACK_IMPORTED_MODULE_0__["ACTION_CUSTOMIZE_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "CustomizePanelTitleAction", function() { return _panel_actions__WEBPACK_IMPORTED_MODULE_0__["CustomizePanelTitleAction"]; });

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

/***/ "./public/lib/panel/panel_header/panel_actions/add_panel/add_panel_action.ts":
/*!***********************************************************************************!*\
  !*** ./public/lib/panel/panel_header/panel_actions/add_panel/add_panel_action.ts ***!
  \***********************************************************************************/
/*! exports provided: ACTION_ADD_PANEL, AddPanelAction */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ACTION_ADD_PANEL", function() { return ACTION_ADD_PANEL; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AddPanelAction", function() { return AddPanelAction; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../types */ "./public/lib/types.ts");
/* harmony import */ var _open_add_panel_flyout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./open_add_panel_flyout */ "./public/lib/panel/panel_header/panel_actions/add_panel/open_add_panel_flyout.tsx");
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




var ACTION_ADD_PANEL = 'ACTION_ADD_PANEL';
var AddPanelAction = /*#__PURE__*/function () {
  function AddPanelAction(getFactory, getAllFactories, overlays, notifications, SavedObjectFinder) {
    _classCallCheck(this, AddPanelAction);
    this.getFactory = getFactory;
    this.getAllFactories = getAllFactories;
    this.overlays = overlays;
    this.notifications = notifications;
    this.SavedObjectFinder = SavedObjectFinder;
    _defineProperty(this, "type", ACTION_ADD_PANEL);
    _defineProperty(this, "id", ACTION_ADD_PANEL);
  }
  _createClass(AddPanelAction, [{
    key: "getDisplayName",
    value: function getDisplayName() {
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('embeddableApi.addPanel.displayName', {
        defaultMessage: 'Add panel'
      });
    }
  }, {
    key: "getIconType",
    value: function getIconType() {
      return 'plusInCircleFilled';
    }
  }, {
    key: "isCompatible",
    value: function () {
      var _isCompatible = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(context) {
        var embeddable;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              embeddable = context.embeddable;
              return _context.abrupt("return", embeddable.getIsContainer() && embeddable.getInput().viewMode === _types__WEBPACK_IMPORTED_MODULE_1__["ViewMode"].EDIT);
            case 2:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      function isCompatible(_x) {
        return _isCompatible.apply(this, arguments);
      }
      return isCompatible;
    }()
  }, {
    key: "execute",
    value: function () {
      var _execute = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(context) {
        var embeddable;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              embeddable = context.embeddable;
              _context2.t0 = !embeddable.getIsContainer();
              if (_context2.t0) {
                _context2.next = 6;
                break;
              }
              _context2.next = 5;
              return this.isCompatible(context);
            case 5:
              _context2.t0 = !_context2.sent;
            case 6:
              if (!_context2.t0) {
                _context2.next = 8;
                break;
              }
              throw new Error('Context is incompatible');
            case 8:
              Object(_open_add_panel_flyout__WEBPACK_IMPORTED_MODULE_2__["openAddPanelFlyout"])({
                embeddable: embeddable,
                getFactory: this.getFactory,
                getAllFactories: this.getAllFactories,
                overlays: this.overlays,
                notifications: this.notifications,
                SavedObjectFinder: this.SavedObjectFinder
              });
            case 9:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));
      function execute(_x2) {
        return _execute.apply(this, arguments);
      }
      return execute;
    }()
  }]);
  return AddPanelAction;
}();

/***/ }),

/***/ "./public/lib/panel/panel_header/panel_actions/add_panel/add_panel_flyout.tsx":
/*!************************************************************************************!*\
  !*** ./public/lib/panel/panel_header/panel_actions/add_panel/add_panel_flyout.tsx ***!
  \************************************************************************************/
/*! exports provided: AddPanelFlyout */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AddPanelFlyout", function() { return AddPanelFlyout; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _errors__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../errors */ "./public/lib/errors.ts");
/* harmony import */ var _saved_object_finder_create_new__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./saved_object_finder_create_new */ "./public/lib/panel/panel_header/panel_actions/add_panel/saved_object_finder_create_new.tsx");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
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
function _toArray(arr) { return _arrayWithHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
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







function capitalize(_ref) {
  var _ref2 = _toArray(_ref),
    first = _ref2[0],
    letters = _ref2.slice(1);
  return "".concat(first.toUpperCase()).concat(letters.join(''));
}
var AddPanelFlyout = /*#__PURE__*/function (_React$Component) {
  _inherits(AddPanelFlyout, _React$Component);
  var _super = _createSuper(AddPanelFlyout);
  function AddPanelFlyout(props) {
    var _this;
    _classCallCheck(this, AddPanelFlyout);
    _this = _super.call(this, props);
    _defineProperty(_assertThisInitialized(_this), "lastToast", void 0);
    _defineProperty(_assertThisInitialized(_this), "state", {
      isCreateMenuOpen: false
    });
    _defineProperty(_assertThisInitialized(_this), "showToast", function (name) {
      // To avoid the clutter of having toast messages cover flyout
      // close previous toast message before creating a new one
      if (_this.lastToast) {
        _this.props.notifications.toasts.remove(_this.lastToast);
      }
      _this.lastToast = _this.props.notifications.toasts.addSuccess({
        title: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('embeddableApi.addPanel.savedObjectAddedToContainerSuccessMessageTitle', {
          defaultMessage: '{savedObjectName} was added',
          values: {
            savedObjectName: name
          }
        }),
        'data-test-subj': 'addObjectToContainerSuccess'
      });
    });
    _defineProperty(_assertThisInitialized(_this), "createNewEmbeddable", /*#__PURE__*/function () {
      var _ref3 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(type) {
        var factory, explicitInput, embeddable;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _this.props.onClose();
              factory = _this.props.getFactory(type);
              if (factory) {
                _context.next = 4;
                break;
              }
              throw new _errors__WEBPACK_IMPORTED_MODULE_4__["EmbeddableFactoryNotFoundError"](type);
            case 4:
              _context.next = 6;
              return factory.getExplicitInput();
            case 6:
              explicitInput = _context.sent;
              _context.next = 9;
              return _this.props.container.addNewEmbeddable(type, explicitInput);
            case 9:
              embeddable = _context.sent;
              if (embeddable) {
                _this.showToast(embeddable.getInput().title || '');
              }
            case 11:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      return function (_x) {
        return _ref3.apply(this, arguments);
      };
    }());
    _defineProperty(_assertThisInitialized(_this), "onAddPanel", /*#__PURE__*/function () {
      var _ref4 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(savedObjectId, savedObjectType, name) {
        var factoryForSavedObjectType;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              factoryForSavedObjectType = _toConsumableArray(_this.props.getAllFactories()).find(function (factory) {
                return factory.savedObjectMetaData && factory.savedObjectMetaData.type === savedObjectType;
              });
              if (factoryForSavedObjectType) {
                _context2.next = 3;
                break;
              }
              throw new _errors__WEBPACK_IMPORTED_MODULE_4__["EmbeddableFactoryNotFoundError"](savedObjectType);
            case 3:
              _this.props.container.addNewEmbeddable(factoryForSavedObjectType.type, {
                savedObjectId: savedObjectId
              });
              _this.showToast(name);
            case 5:
            case "end":
              return _context2.stop();
          }
        }, _callee2);
      }));
      return function (_x2, _x3, _x4) {
        return _ref4.apply(this, arguments);
      };
    }());
    return _this;
  }
  _createClass(AddPanelFlyout, [{
    key: "getCreateMenuItems",
    value: function getCreateMenuItems() {
      var _this2 = this;
      return _toConsumableArray(this.props.getAllFactories()).filter(function (factory) {
        return factory.isEditable() && !factory.isContainerType && factory.canCreateNew();
      }).map(function (factory) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiContextMenuItem"], {
          key: factory.type,
          "data-test-subj": "createNew-".concat(factory.type),
          onClick: function onClick() {
            return _this2.createNewEmbeddable(factory.type);
          },
          className: "embPanel__addItem"
        }, capitalize(factory.getDisplayName()));
      });
    }
  }, {
    key: "render",
    value: function render() {
      var SavedObjectFinder = this.props.SavedObjectFinder;
      var metaData = _toConsumableArray(this.props.getAllFactories()).filter(function (embeddableFactory) {
        return Boolean(embeddableFactory.savedObjectMetaData) && !embeddableFactory.isContainerType;
      }).map(function (_ref5) {
        var savedObjectMetaData = _ref5.savedObjectMetaData;
        return savedObjectMetaData;
      });
      var savedObjectsFinder = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(SavedObjectFinder, {
        onChoose: this.onAddPanel,
        savedObjectMetaData: metaData,
        showFilter: true,
        noItemsMessage: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('embeddableApi.addPanel.noMatchingObjectsMessage', {
          defaultMessage: 'No matching objects found.'
        })
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_saved_object_finder_create_new__WEBPACK_IMPORTED_MODULE_5__["SavedObjectFinderCreateNew"], {
        menuItems: this.getCreateMenuItems()
      }));
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_2___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiFlyoutHeader"], {
        hasBorder: true
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiTitle"], {
        size: "m"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
        id: "embeddableApi.addPanel.Title",
        defaultMessage: "Add panels"
      })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_3__["EuiFlyoutBody"], null, savedObjectsFinder));
    }
  }]);
  return AddPanelFlyout;
}(react__WEBPACK_IMPORTED_MODULE_2___default.a.Component);

/***/ }),

/***/ "./public/lib/panel/panel_header/panel_actions/add_panel/index.ts":
/*!************************************************************************!*\
  !*** ./public/lib/panel/panel_header/panel_actions/add_panel/index.ts ***!
  \************************************************************************/
/*! exports provided: ACTION_ADD_PANEL, AddPanelAction, openAddPanelFlyout */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _add_panel_action__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./add_panel_action */ "./public/lib/panel/panel_header/panel_actions/add_panel/add_panel_action.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_ADD_PANEL", function() { return _add_panel_action__WEBPACK_IMPORTED_MODULE_0__["ACTION_ADD_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "AddPanelAction", function() { return _add_panel_action__WEBPACK_IMPORTED_MODULE_0__["AddPanelAction"]; });

/* harmony import */ var _open_add_panel_flyout__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./open_add_panel_flyout */ "./public/lib/panel/panel_header/panel_actions/add_panel/open_add_panel_flyout.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "openAddPanelFlyout", function() { return _open_add_panel_flyout__WEBPACK_IMPORTED_MODULE_1__["openAddPanelFlyout"]; });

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

/***/ "./public/lib/panel/panel_header/panel_actions/add_panel/open_add_panel_flyout.tsx":
/*!*****************************************************************************************!*\
  !*** ./public/lib/panel/panel_header/panel_actions/add_panel/open_add_panel_flyout.tsx ***!
  \*****************************************************************************************/
/*! exports provided: openAddPanelFlyout */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "openAddPanelFlyout", function() { return openAddPanelFlyout; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _add_panel_flyout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./add_panel_flyout */ "./public/lib/panel/panel_header/panel_actions/add_panel/add_panel_flyout.tsx");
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




function openAddPanelFlyout(_x) {
  return _openAddPanelFlyout.apply(this, arguments);
}
function _openAddPanelFlyout() {
  _openAddPanelFlyout = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(options) {
    var embeddable, getFactory, getAllFactories, overlays, notifications, SavedObjectFinder, flyoutSession;
    return _regeneratorRuntime().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          embeddable = options.embeddable, getFactory = options.getFactory, getAllFactories = options.getAllFactories, overlays = options.overlays, notifications = options.notifications, SavedObjectFinder = options.SavedObjectFinder;
          flyoutSession = overlays.openFlyout(Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_1__["toMountPoint"])( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_add_panel_flyout__WEBPACK_IMPORTED_MODULE_2__["AddPanelFlyout"], {
            container: embeddable,
            onClose: function onClose() {
              if (flyoutSession) {
                flyoutSession.close();
              }
            },
            getFactory: getFactory,
            getAllFactories: getAllFactories,
            notifications: notifications,
            SavedObjectFinder: SavedObjectFinder
          })), {
            'data-test-subj': 'dashboardAddPanel',
            ownFocus: true
          });
        case 2:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return _openAddPanelFlyout.apply(this, arguments);
}

/***/ }),

/***/ "./public/lib/panel/panel_header/panel_actions/add_panel/saved_object_finder_create_new.tsx":
/*!**************************************************************************************************!*\
  !*** ./public/lib/panel/panel_header/panel_actions/add_panel/saved_object_finder_create_new.tsx ***!
  \**************************************************************************************************/
/*! exports provided: SavedObjectFinderCreateNew */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SavedObjectFinderCreateNew", function() { return SavedObjectFinderCreateNew; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__);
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






function SavedObjectFinderCreateNew(_ref) {
  var menuItems = _ref.menuItems;
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(false),
    _useState2 = _slicedToArray(_useState, 2),
    isCreateMenuOpen = _useState2[0],
    setCreateMenuOpen = _useState2[1];
  var toggleCreateMenu = function toggleCreateMenu() {
    setCreateMenuOpen(!isCreateMenuOpen);
  };
  var closeCreateMenu = function closeCreateMenu() {
    setCreateMenuOpen(false);
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiPopover"], {
    id: "createNew",
    button: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
      "data-test-subj": "createNew",
      iconType: "plusInCircle",
      iconSide: "left",
      onClick: toggleCreateMenu,
      fill: true
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
      id: "embeddableApi.addPanel.createNewDefaultOption",
      defaultMessage: "Create new"
    })),
    isOpen: isCreateMenuOpen,
    closePopover: closeCreateMenu,
    panelPaddingSize: "none",
    anchorPosition: "downRight"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiContextMenuPanel"], {
    items: menuItems
  }));
}

/***/ }),

/***/ "./public/lib/panel/panel_header/panel_actions/customize_title/customize_panel_action.ts":
/*!***********************************************************************************************!*\
  !*** ./public/lib/panel/panel_header/panel_actions/customize_title/customize_panel_action.ts ***!
  \***********************************************************************************************/
/*! exports provided: ACTION_CUSTOMIZE_PANEL, CustomizePanelTitleAction */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ACTION_CUSTOMIZE_PANEL", function() { return ACTION_CUSTOMIZE_PANEL; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CustomizePanelTitleAction", function() { return CustomizePanelTitleAction; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../types */ "./public/lib/types.ts");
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



var ACTION_CUSTOMIZE_PANEL = 'ACTION_CUSTOMIZE_PANEL';
var CustomizePanelTitleAction = /*#__PURE__*/function () {
  function CustomizePanelTitleAction(getDataFromUser) {
    _classCallCheck(this, CustomizePanelTitleAction);
    this.getDataFromUser = getDataFromUser;
    _defineProperty(this, "type", ACTION_CUSTOMIZE_PANEL);
    _defineProperty(this, "id", ACTION_CUSTOMIZE_PANEL);
    _defineProperty(this, "order", 40);
  }
  _createClass(CustomizePanelTitleAction, [{
    key: "getDisplayName",
    value: function getDisplayName() {
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('embeddableApi.customizePanel.action.displayName', {
        defaultMessage: 'Edit panel title'
      });
    }
  }, {
    key: "getIconType",
    value: function getIconType() {
      return 'pencil';
    }
  }, {
    key: "isCompatible",
    value: function () {
      var _isCompatible = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(_ref) {
        var embeddable;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              embeddable = _ref.embeddable;
              return _context.abrupt("return", embeddable.getInput().viewMode === _types__WEBPACK_IMPORTED_MODULE_1__["ViewMode"].EDIT ? true : false);
            case 2:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      function isCompatible(_x) {
        return _isCompatible.apply(this, arguments);
      }
      return isCompatible;
    }()
  }, {
    key: "execute",
    value: function () {
      var _execute = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(_ref2) {
        var embeddable, data, title, hideTitle;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              embeddable = _ref2.embeddable;
              _context2.next = 3;
              return this.getDataFromUser({
                embeddable: embeddable
              });
            case 3:
              data = _context2.sent;
              title = data.title, hideTitle = data.hideTitle;
              embeddable.updateInput({
                title: title,
                hidePanelTitles: hideTitle
              });
            case 6:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));
      function execute(_x2) {
        return _execute.apply(this, arguments);
      }
      return execute;
    }()
  }]);
  return CustomizePanelTitleAction;
}();

/***/ }),

/***/ "./public/lib/panel/panel_header/panel_actions/customize_title/customize_panel_modal.tsx":
/*!***********************************************************************************************!*\
  !*** ./public/lib/panel/panel_header/panel_actions/customize_title/customize_panel_modal.tsx ***!
  \***********************************************************************************************/
/*! exports provided: CustomizePanelModal */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CustomizePanelModal", function() { return CustomizePanelModal; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_3__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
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





var CustomizePanelModal = /*#__PURE__*/function (_Component) {
  _inherits(CustomizePanelModal, _Component);
  var _super = _createSuper(CustomizePanelModal);
  function CustomizePanelModal(props) {
    var _props$embeddable$get;
    var _this;
    _classCallCheck(this, CustomizePanelModal);
    _this = _super.call(this, props);
    _defineProperty(_assertThisInitialized(_this), "reset", function () {
      _this.setState({
        title: _this.props.embeddable.getOutput().defaultTitle
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onHideTitleToggle", function () {
      _this.setState(function (prevState) {
        return {
          hideTitle: !prevState.hideTitle
        };
      });
    });
    _defineProperty(_assertThisInitialized(_this), "save", function () {
      var newTitle = _this.state.title === _this.props.embeddable.getOutput().defaultTitle ? undefined : _this.state.title;
      _this.props.updateTitle(newTitle, _this.state.hideTitle);
    });
    _this.state = {
      hideTitle: props.embeddable.getInput().hidePanelTitles,
      title: (_props$embeddable$get = props.embeddable.getInput().title) !== null && _props$embeddable$get !== void 0 ? _props$embeddable$get : _this.props.embeddable.getOutput().defaultTitle
    };
    return _this;
  }
  _createClass(CustomizePanelModal, [{
    key: "render",
    value: function render() {
      var _this2 = this;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModalHeader"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModalHeaderTitle"], {
        "data-test-subj": "customizePanelTitle"
      }, "Customize panel")), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModalBody"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSwitch"], {
        checked: !this.state.hideTitle,
        "data-test-subj": "customizePanelHideTitle",
        id: "hideTitle",
        label: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
          defaultMessage: "Show panel title",
          id: "embeddableApi.customizePanel.modal.showTitle"
        }),
        onChange: this.onHideTitleToggle
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('embeddableApi.customizePanel.modal.optionsMenuForm.panelTitleFormRowLabel', {
          defaultMessage: 'Panel title'
        })
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
        id: "panelTitleInput",
        "data-test-subj": "customEmbeddablePanelTitleInput",
        name: "min",
        type: "text",
        disabled: this.state.hideTitle,
        value: this.state.title || '',
        onChange: function onChange(e) {
          return _this2.setState({
            title: e.target.value
          });
        },
        "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('embeddableApi.customizePanel.modal.optionsMenuForm.panelTitleInputAriaLabel', {
          defaultMessage: 'Enter a custom title for your panel'
        }),
        append: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonEmpty"], {
          "data-test-subj": "resetCustomEmbeddablePanelTitle",
          onClick: this.reset,
          disabled: this.state.hideTitle
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
          id: "embeddableApi.customizePanel.modal.optionsMenuForm.resetCustomDashboardButtonLabel",
          defaultMessage: "Reset"
        }))
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModalFooter"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonEmpty"], {
        onClick: function onClick() {
          return _this2.props.cancel();
        }
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
        id: "embeddableApi.customizePanel.modal.cancel",
        defaultMessage: "Cancel"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
        "data-test-subj": "saveNewTitleButton",
        onClick: this.save,
        fill: true
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
        id: "embeddableApi.customizePanel.modal.saveButtonTitle",
        defaultMessage: "Save"
      }))));
    }
  }]);
  return CustomizePanelModal;
}(react__WEBPACK_IMPORTED_MODULE_0__["Component"]);

/***/ }),

/***/ "./public/lib/panel/panel_header/panel_actions/customize_title/index.ts":
/*!******************************************************************************!*\
  !*** ./public/lib/panel/panel_header/panel_actions/customize_title/index.ts ***!
  \******************************************************************************/
/*! exports provided: ACTION_CUSTOMIZE_PANEL, CustomizePanelTitleAction */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _customize_panel_action__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./customize_panel_action */ "./public/lib/panel/panel_header/panel_actions/customize_title/customize_panel_action.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_CUSTOMIZE_PANEL", function() { return _customize_panel_action__WEBPACK_IMPORTED_MODULE_0__["ACTION_CUSTOMIZE_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "CustomizePanelTitleAction", function() { return _customize_panel_action__WEBPACK_IMPORTED_MODULE_0__["CustomizePanelTitleAction"]; });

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

/***/ "./public/lib/panel/panel_header/panel_actions/index.ts":
/*!**************************************************************!*\
  !*** ./public/lib/panel/panel_header/panel_actions/index.ts ***!
  \**************************************************************/
/*! exports provided: ACTION_INSPECT_PANEL, InspectPanelAction, ACTION_ADD_PANEL, AddPanelAction, openAddPanelFlyout, REMOVE_PANEL_ACTION, RemovePanelAction, ACTION_CUSTOMIZE_PANEL, CustomizePanelTitleAction */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _inspect_panel_action__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./inspect_panel_action */ "./public/lib/panel/panel_header/panel_actions/inspect_panel_action.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_INSPECT_PANEL", function() { return _inspect_panel_action__WEBPACK_IMPORTED_MODULE_0__["ACTION_INSPECT_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "InspectPanelAction", function() { return _inspect_panel_action__WEBPACK_IMPORTED_MODULE_0__["InspectPanelAction"]; });

/* harmony import */ var _add_panel__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./add_panel */ "./public/lib/panel/panel_header/panel_actions/add_panel/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_ADD_PANEL", function() { return _add_panel__WEBPACK_IMPORTED_MODULE_1__["ACTION_ADD_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "AddPanelAction", function() { return _add_panel__WEBPACK_IMPORTED_MODULE_1__["AddPanelAction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "openAddPanelFlyout", function() { return _add_panel__WEBPACK_IMPORTED_MODULE_1__["openAddPanelFlyout"]; });

/* harmony import */ var _remove_panel_action__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./remove_panel_action */ "./public/lib/panel/panel_header/panel_actions/remove_panel_action.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "REMOVE_PANEL_ACTION", function() { return _remove_panel_action__WEBPACK_IMPORTED_MODULE_2__["REMOVE_PANEL_ACTION"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "RemovePanelAction", function() { return _remove_panel_action__WEBPACK_IMPORTED_MODULE_2__["RemovePanelAction"]; });

/* harmony import */ var _customize_title__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./customize_title */ "./public/lib/panel/panel_header/panel_actions/customize_title/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ACTION_CUSTOMIZE_PANEL", function() { return _customize_title__WEBPACK_IMPORTED_MODULE_3__["ACTION_CUSTOMIZE_PANEL"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "CustomizePanelTitleAction", function() { return _customize_title__WEBPACK_IMPORTED_MODULE_3__["CustomizePanelTitleAction"]; });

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

/***/ "./public/lib/panel/panel_header/panel_actions/inspect_panel_action.ts":
/*!*****************************************************************************!*\
  !*** ./public/lib/panel/panel_header/panel_actions/inspect_panel_action.ts ***!
  \*****************************************************************************/
/*! exports provided: ACTION_INSPECT_PANEL, InspectPanelAction */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ACTION_INSPECT_PANEL", function() { return ACTION_INSPECT_PANEL; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "InspectPanelAction", function() { return InspectPanelAction; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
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


var ACTION_INSPECT_PANEL = 'openInspector';
var InspectPanelAction = /*#__PURE__*/function () {
  function InspectPanelAction(inspector) {
    _classCallCheck(this, InspectPanelAction);
    this.inspector = inspector;
    _defineProperty(this, "type", ACTION_INSPECT_PANEL);
    _defineProperty(this, "id", ACTION_INSPECT_PANEL);
    _defineProperty(this, "order", 20);
  }
  _createClass(InspectPanelAction, [{
    key: "getDisplayName",
    value: function getDisplayName() {
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('embeddableApi.panel.inspectPanel.displayName', {
        defaultMessage: 'Inspect'
      });
    }
  }, {
    key: "getIconType",
    value: function getIconType() {
      return 'inspect';
    }
  }, {
    key: "isCompatible",
    value: function () {
      var _isCompatible = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(_ref) {
        var embeddable;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              embeddable = _ref.embeddable;
              return _context.abrupt("return", this.inspector.isAvailable(embeddable.getInspectorAdapters()));
            case 2:
            case "end":
              return _context.stop();
          }
        }, _callee, this);
      }));
      function isCompatible(_x) {
        return _isCompatible.apply(this, arguments);
      }
      return isCompatible;
    }()
  }, {
    key: "execute",
    value: function () {
      var _execute = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(_ref2) {
        var embeddable, adapters, session, originalDestroy;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              embeddable = _ref2.embeddable;
              adapters = embeddable.getInspectorAdapters();
              _context2.next = 4;
              return this.isCompatible({
                embeddable: embeddable
              });
            case 4:
              _context2.t0 = !_context2.sent;
              if (_context2.t0) {
                _context2.next = 7;
                break;
              }
              _context2.t0 = adapters === undefined;
            case 7:
              if (!_context2.t0) {
                _context2.next = 9;
                break;
              }
              throw new Error('Action not compatible with context');
            case 9:
              session = this.inspector.open(adapters, {
                title: embeddable.getTitle()
              }); // Overwrite the embeddables.destroy() function to close the inspector
              // before calling the original destroy method
              originalDestroy = embeddable.destroy;
              embeddable.destroy = function () {
                session.close();
                if (originalDestroy) {
                  originalDestroy.call(embeddable);
                }
              };
              // In case the inspector gets closed (otherwise), restore the original destroy function
              session.onClose["finally"](function () {
                embeddable.destroy = originalDestroy;
              });
            case 13:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));
      function execute(_x2) {
        return _execute.apply(this, arguments);
      }
      return execute;
    }()
  }]);
  return InspectPanelAction;
}();

/***/ }),

/***/ "./public/lib/panel/panel_header/panel_actions/remove_panel_action.ts":
/*!****************************************************************************!*\
  !*** ./public/lib/panel/panel_header/panel_actions/remove_panel_action.ts ***!
  \****************************************************************************/
/*! exports provided: REMOVE_PANEL_ACTION, RemovePanelAction */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "REMOVE_PANEL_ACTION", function() { return REMOVE_PANEL_ACTION; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RemovePanelAction", function() { return RemovePanelAction; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _ui_actions__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../ui_actions */ "./public/lib/ui_actions.ts");
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../types */ "./public/lib/types.ts");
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




var REMOVE_PANEL_ACTION = 'deletePanel';
function hasExpandedPanelInput(container) {
  return container.getInput().expandedPanelId !== undefined;
}
var RemovePanelAction = /*#__PURE__*/function () {
  function RemovePanelAction() {
    _classCallCheck(this, RemovePanelAction);
    _defineProperty(this, "type", REMOVE_PANEL_ACTION);
    _defineProperty(this, "id", REMOVE_PANEL_ACTION);
    _defineProperty(this, "order", 1);
  }
  _createClass(RemovePanelAction, [{
    key: "getDisplayName",
    value: function getDisplayName() {
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('embeddableApi.panel.removePanel.displayName', {
        defaultMessage: 'Delete from dashboard'
      });
    }
  }, {
    key: "getIconType",
    value: function getIconType() {
      return 'trash';
    }
  }, {
    key: "isCompatible",
    value: function () {
      var _isCompatible = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(_ref) {
        var embeddable, isPanelExpanded;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              embeddable = _ref.embeddable;
              isPanelExpanded = embeddable.parent && hasExpandedPanelInput(embeddable.parent) && embeddable.parent.getInput().expandedPanelId === embeddable.id;
              return _context.abrupt("return", Boolean(embeddable.parent && embeddable.getInput().viewMode === _types__WEBPACK_IMPORTED_MODULE_2__["ViewMode"].EDIT && !isPanelExpanded));
            case 3:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      function isCompatible(_x) {
        return _isCompatible.apply(this, arguments);
      }
      return isCompatible;
    }()
  }, {
    key: "execute",
    value: function () {
      var _execute = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(_ref2) {
        var embeddable;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              embeddable = _ref2.embeddable;
              _context2.t0 = !embeddable.parent;
              if (_context2.t0) {
                _context2.next = 6;
                break;
              }
              _context2.next = 5;
              return this.isCompatible({
                embeddable: embeddable
              });
            case 5:
              _context2.t0 = !_context2.sent;
            case 6:
              if (!_context2.t0) {
                _context2.next = 8;
                break;
              }
              throw new _ui_actions__WEBPACK_IMPORTED_MODULE_1__["IncompatibleActionError"]();
            case 8:
              embeddable.parent.removeEmbeddable(embeddable.id);
            case 9:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));
      function execute(_x2) {
        return _execute.apply(this, arguments);
      }
      return execute;
    }()
  }]);
  return RemovePanelAction;
}();

/***/ }),

/***/ "./public/lib/panel/panel_header/panel_header.tsx":
/*!********************************************************!*\
  !*** ./public/lib/panel/panel_header/panel_header.tsx ***!
  \********************************************************/
/*! exports provided: PanelHeader */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PanelHeader", function() { return PanelHeader; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _panel_options_menu__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./panel_options_menu */ "./public/lib/panel/panel_header/panel_options_menu.tsx");
/* harmony import */ var _triggers__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../triggers */ "./public/lib/triggers/index.ts");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__);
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








function renderBadges(badges, embeddable) {
  return badges.map(function (badge) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiBadge"], {
      key: badge.id,
      className: "embPanel__headerBadge",
      iconType: badge.getIconType({
        embeddable: embeddable,
        trigger: _triggers__WEBPACK_IMPORTED_MODULE_5__["panelBadgeTrigger"]
      }),
      onClick: function onClick() {
        return badge.execute({
          embeddable: embeddable,
          trigger: _triggers__WEBPACK_IMPORTED_MODULE_5__["panelBadgeTrigger"]
        });
      },
      onClickAriaLabel: badge.getDisplayName({
        embeddable: embeddable,
        trigger: _triggers__WEBPACK_IMPORTED_MODULE_5__["panelBadgeTrigger"]
      })
    }, badge.getDisplayName({
      embeddable: embeddable,
      trigger: _triggers__WEBPACK_IMPORTED_MODULE_5__["panelBadgeTrigger"]
    }));
  });
}
function renderNotifications(notifications, embeddable) {
  return notifications.map(function (notification) {
    var context = {
      embeddable: embeddable
    };
    var badge = notification.MenuItem ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__["uiToReactComponent"])(notification.MenuItem)) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiNotificationBadge"], {
      "data-test-subj": "embeddablePanelNotification-".concat(notification.id),
      key: notification.id,
      style: {
        marginTop: '4px',
        marginRight: '4px'
      },
      onClick: function onClick() {
        return notification.execute(_objectSpread(_objectSpread({}, context), {}, {
          trigger: _triggers__WEBPACK_IMPORTED_MODULE_5__["panelNotificationTrigger"]
        }));
      }
    }, notification.getDisplayName(_objectSpread(_objectSpread({}, context), {}, {
      trigger: _triggers__WEBPACK_IMPORTED_MODULE_5__["panelNotificationTrigger"]
    })));
    if (notification.getDisplayNameTooltip) {
      var tooltip = notification.getDisplayNameTooltip(_objectSpread(_objectSpread({}, context), {}, {
        trigger: _triggers__WEBPACK_IMPORTED_MODULE_5__["panelNotificationTrigger"]
      }));
      if (tooltip) {
        badge = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiToolTip"], {
          position: "top",
          delay: "regular",
          content: tooltip,
          key: notification.id
        }, badge);
      }
    }
    return badge;
  });
}
function getViewDescription(embeddable) {
  if ('getDescription' in embeddable) {
    var description = embeddable.getDescription();
    if (description) {
      return description;
    }
  }
  return '';
}
function PanelHeader(_ref) {
  var title = _ref.title,
    isViewMode = _ref.isViewMode,
    hidePanelTitle = _ref.hidePanelTitle,
    getActionContextMenuPanel = _ref.getActionContextMenuPanel,
    closeContextMenu = _ref.closeContextMenu,
    badges = _ref.badges,
    notifications = _ref.notifications,
    embeddable = _ref.embeddable,
    headerId = _ref.headerId;
  var description = getViewDescription(embeddable);
  var showTitle = !hidePanelTitle && (!isViewMode || title);
  var showPanelBar = !isViewMode || badges.length > 0 || notifications.length > 0 || showTitle || description;
  var classes = classnames__WEBPACK_IMPORTED_MODULE_2___default()('embPanel__header', {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    'embPanel__header--floater': !showPanelBar
  });
  var placeholderTitle = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('embeddableApi.panel.placeholderTitle', {
    defaultMessage: '[No Title]'
  });
  var getAriaLabel = function getAriaLabel() {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement("span", {
      id: headerId
    }, showPanelBar && title ? _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('embeddableApi.panel.enhancedDashboardPanelAriaLabel', {
      defaultMessage: 'Dashboard panel: {title}',
      values: {
        title: title || placeholderTitle
      }
    }) : _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('embeddableApi.panel.dashboardPanelAriaLabel', {
      defaultMessage: 'Dashboard panel'
    }));
  };
  if (!showPanelBar) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement("div", {
      className: classes
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_panel_options_menu__WEBPACK_IMPORTED_MODULE_4__["PanelOptionsMenu"], {
      getActionContextMenuPanel: getActionContextMenuPanel,
      isViewMode: isViewMode,
      closeContextMenu: closeContextMenu,
      title: title
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiScreenReaderOnly"], null, getAriaLabel()));
  }
  var renderTitle = function renderTitle() {
    var titleComponent = showTitle ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement("span", {
      className: title ? 'embPanel__titleText' : 'embPanel__placeholderTitleText'
    }, title || placeholderTitle) : undefined;
    return description ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiToolTip"], {
      content: description,
      delay: "regular",
      position: "top",
      anchorClassName: "embPanel__titleTooltipAnchor"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement("span", {
      className: "embPanel__titleInner"
    }, titleComponent, " ", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiIcon"], {
      type: "iInCircle",
      color: "subdued"
    }))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement("span", {
      className: "embPanel__titleInner"
    }, titleComponent);
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement("figcaption", {
    className: classes,
    "data-test-subj": "embeddablePanelHeading-".concat((title || '').replace(/\s/g, ''))
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement("h2", {
    "data-test-subj": "dashboardPanelTitle",
    className: "embPanel__title embPanel__dragger"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiScreenReaderOnly"], null, getAriaLabel()), renderTitle(), renderBadges(badges, embeddable)), renderNotifications(notifications, embeddable), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_panel_options_menu__WEBPACK_IMPORTED_MODULE_4__["PanelOptionsMenu"], {
    isViewMode: isViewMode,
    getActionContextMenuPanel: getActionContextMenuPanel,
    closeContextMenu: closeContextMenu,
    title: title
  }));
}

/***/ }),

/***/ "./public/lib/panel/panel_header/panel_options_menu.tsx":
/*!**************************************************************!*\
  !*** ./public/lib/panel/panel_header/panel_options_menu.tsx ***!
  \**************************************************************/
/*! exports provided: PanelOptionsMenu */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PanelOptionsMenu", function() { return PanelOptionsMenu; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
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




var PanelOptionsMenu = /*#__PURE__*/function (_React$Component) {
  _inherits(PanelOptionsMenu, _React$Component);
  var _super = _createSuper(PanelOptionsMenu);
  function PanelOptionsMenu(props) {
    var _this;
    _classCallCheck(this, PanelOptionsMenu);
    _this = _super.call(this, props);
    _defineProperty(_assertThisInitialized(_this), "mounted", false);
    _defineProperty(_assertThisInitialized(_this), "closePopover", function () {
      if (_this.mounted) {
        _this.setState({
          isPopoverOpen: false
        });
      }
    });
    _defineProperty(_assertThisInitialized(_this), "toggleContextMenu", function () {
      if (!_this.mounted) return;
      var after = function after() {
        if (!_this.state.isPopoverOpen) return;
        _this.setState({
          actionContextMenuPanel: undefined
        });
        _this.props.getActionContextMenuPanel().then(function (actionContextMenuPanel) {
          if (!_this.mounted) return;
          _this.setState({
            actionContextMenuPanel: actionContextMenuPanel
          });
        })["catch"](function (error) {
          return console.error(error);
        }); // eslint-disable-line no-console
      };

      _this.setState(function (_ref) {
        var isPopoverOpen = _ref.isPopoverOpen;
        return {
          isPopoverOpen: !isPopoverOpen
        };
      }, after);
    });
    _this.state = {
      actionContextMenuPanel: undefined,
      isPopoverOpen: false
    };
    return _this;
  }
  _createClass(PanelOptionsMenu, [{
    key: "componentDidMount",
    value: function () {
      var _componentDidMount = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
        var actionContextMenuPanel;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              this.mounted = true;
              this.setState({
                actionContextMenuPanel: undefined
              });
              _context.next = 4;
              return this.props.getActionContextMenuPanel();
            case 4:
              actionContextMenuPanel = _context.sent;
              if (this.mounted) {
                this.setState({
                  actionContextMenuPanel: actionContextMenuPanel
                });
              }
            case 6:
            case "end":
              return _context.stop();
          }
        }, _callee, this);
      }));
      function componentDidMount() {
        return _componentDidMount.apply(this, arguments);
      }
      return componentDidMount;
    }()
  }, {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      this.mounted = false;
    }
  }, {
    key: "render",
    value: function render() {
      var _this$props = this.props,
        isViewMode = _this$props.isViewMode,
        title = _this$props.title;
      var enhancedAriaLabel = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('embeddableApi.panel.optionsMenu.panelOptionsButtonEnhancedAriaLabel', {
        defaultMessage: 'Panel options for {title}',
        values: {
          title: title
        }
      });
      var ariaLabelWithoutTitle = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('embeddableApi.panel.optionsMenu.panelOptionsButtonAriaLabel', {
        defaultMessage: 'Panel options'
      });
      var button = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiButtonIcon"], {
        iconType: isViewMode ? 'boxesHorizontal' : 'gear',
        color: "text",
        className: "embPanel__optionsMenuButton",
        "aria-label": title ? enhancedAriaLabel : ariaLabelWithoutTitle,
        "data-test-subj": "embeddablePanelToggleMenuIcon",
        onClick: this.toggleContextMenu
      });
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiPopover"], {
        className: "embPanel__optionsMenuPopover",
        button: button,
        isOpen: this.state.isPopoverOpen,
        closePopover: this.closePopover,
        panelPaddingSize: "none",
        anchorPosition: "downRight",
        "data-test-subj": this.state.isPopoverOpen ? 'embeddablePanelContextMenuOpen' : 'embeddablePanelContextMenuClosed'
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiContextMenu"], {
        initialPanelId: "mainMenu",
        panels: this.state.actionContextMenuPanel || []
      }));
    }
  }], [{
    key: "getDerivedStateFromProps",
    value: function getDerivedStateFromProps(props, state) {
      if (props.closeContextMenu) {
        return _objectSpread(_objectSpread({}, state), {}, {
          isPopoverOpen: false
        });
      } else {
        return state;
      }
    }
  }]);
  return PanelOptionsMenu;
}(react__WEBPACK_IMPORTED_MODULE_1___default.a.Component);

/***/ }),

/***/ "./public/lib/reference_or_value_embeddable/index.ts":
/*!***********************************************************!*\
  !*** ./public/lib/reference_or_value_embeddable/index.ts ***!
  \***********************************************************/
/*! exports provided: ReferenceOrValueEmbeddable, isReferenceOrValueEmbeddable */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./types */ "./public/lib/reference_or_value_embeddable/types.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ReferenceOrValueEmbeddable", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["ReferenceOrValueEmbeddable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isReferenceOrValueEmbeddable", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["isReferenceOrValueEmbeddable"]; });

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

/***/ "./public/lib/reference_or_value_embeddable/types.ts":
/*!***********************************************************!*\
  !*** ./public/lib/reference_or_value_embeddable/types.ts ***!
  \***********************************************************/
/*! exports provided: isReferenceOrValueEmbeddable */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isReferenceOrValueEmbeddable", function() { return isReferenceOrValueEmbeddable; });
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
 * Any embeddable that implements this interface will be able to use input that is
 * either by reference (backed by a saved object) OR by value, (provided
 * by the container).
 * @public
 */

function isReferenceOrValueEmbeddable(incoming) {
  return !!incoming.inputIsRefType && !!incoming.getInputAsValueType && !!incoming.getInputAsRefType;
}

/***/ }),

/***/ "./public/lib/state_transfer/embeddable_state_transfer.ts":
/*!****************************************************************!*\
  !*** ./public/lib/state_transfer/embeddable_state_transfer.ts ***!
  \****************************************************************/
/*! exports provided: EmbeddableStateTransfer */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EmbeddableStateTransfer", function() { return EmbeddableStateTransfer; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./types */ "./public/lib/state_transfer/types.ts");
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




/**
 * A wrapper around the state object in {@link ScopedHistory | core scoped history} which provides
 * strongly typed helper methods for common incoming and outgoing states used by the embeddable infrastructure.
 *
 * @public
 */
var EmbeddableStateTransfer = /*#__PURE__*/function () {
  function EmbeddableStateTransfer(navigateToApp, scopedHistory, appList) {
    var _this = this;
    _classCallCheck(this, EmbeddableStateTransfer);
    this.navigateToApp = navigateToApp;
    this.scopedHistory = scopedHistory;
    this.appList = appList;
    /**
     * Fetches an internationalized app title when given an appId.
     * @param appId - The id of the app to fetch the title for
     */
    _defineProperty(this, "getAppNameFromId", function (appId) {
      var _this$appList;
      return (_this$appList = _this.appList) === null || _this$appList === void 0 || (_this$appList = _this$appList.get(appId)) === null || _this$appList === void 0 ? void 0 : _this$appList.title;
    });
  }
  _createClass(EmbeddableStateTransfer, [{
    key: "getIncomingEditorState",
    value:
    /**
     * Fetches an {@link EmbeddableEditorState | originating app} argument from the scoped
     * history's location state.
     *
     * @param history - the scoped history to fetch from
     * @param options.keysToRemoveAfterFetch - an array of keys to be removed from the state after they are retrieved
     */
    function getIncomingEditorState(options) {
      return this.getIncomingState(_types__WEBPACK_IMPORTED_MODULE_1__["isEmbeddableEditorState"], {
        keysToRemoveAfterFetch: options === null || options === void 0 ? void 0 : options.keysToRemoveAfterFetch
      });
    }

    /**
     * Fetches an {@link EmbeddablePackageState | embeddable package} argument from the scoped
     * history's location state.
     *
     * @param history - the scoped history to fetch from
     * @param options.keysToRemoveAfterFetch - an array of keys to be removed from the state after they are retrieved
     */
  }, {
    key: "getIncomingEmbeddablePackage",
    value: function getIncomingEmbeddablePackage(options) {
      return this.getIncomingState(_types__WEBPACK_IMPORTED_MODULE_1__["isEmbeddablePackageState"], {
        keysToRemoveAfterFetch: options === null || options === void 0 ? void 0 : options.keysToRemoveAfterFetch
      });
    }

    /**
     * A wrapper around the {@link ApplicationStart.navigateToApp} method which navigates to the specified appId
     * with {@link EmbeddableEditorState | embeddable editor state}
     */
  }, {
    key: "navigateToEditor",
    value: function () {
      var _navigateToEditor = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(appId, options) {
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _context.next = 2;
              return this.navigateToWithState(appId, options);
            case 2:
            case "end":
              return _context.stop();
          }
        }, _callee, this);
      }));
      function navigateToEditor(_x, _x2) {
        return _navigateToEditor.apply(this, arguments);
      }
      return navigateToEditor;
    }()
    /**
     * A wrapper around the {@link ApplicationStart.navigateToApp} method which navigates to the specified appId
     * with {@link EmbeddablePackageState | embeddable package state}
     */
  }, {
    key: "navigateToWithEmbeddablePackage",
    value: function () {
      var _navigateToWithEmbeddablePackage = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(appId, options) {
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              _context2.next = 2;
              return this.navigateToWithState(appId, options);
            case 2:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));
      function navigateToWithEmbeddablePackage(_x3, _x4) {
        return _navigateToWithEmbeddablePackage.apply(this, arguments);
      }
      return navigateToWithEmbeddablePackage;
    }()
  }, {
    key: "getIncomingState",
    value: function getIncomingState(guard, options) {
      var _this$scopedHistory$l;
      if (!this.scopedHistory) {
        throw new TypeError('ScopedHistory is required to fetch incoming state');
      }
      var incomingState = (_this$scopedHistory$l = this.scopedHistory.location) === null || _this$scopedHistory$l === void 0 ? void 0 : _this$scopedHistory$l.state;
      var castState = !guard || guard(incomingState) ? Object(lodash__WEBPACK_IMPORTED_MODULE_0__["cloneDeep"])(incomingState) : undefined;
      if (castState && options !== null && options !== void 0 && options.keysToRemoveAfterFetch) {
        var stateReplace = _objectSpread({}, this.scopedHistory.location.state);
        options.keysToRemoveAfterFetch.forEach(function (key) {
          delete stateReplace[key];
        });
        this.scopedHistory.replace(_objectSpread(_objectSpread({}, this.scopedHistory.location), {}, {
          state: stateReplace
        }));
      }
      return castState;
    }
  }, {
    key: "navigateToWithState",
    value: function () {
      var _navigateToWithState = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3(appId, options) {
        var _this$scopedHistory;
        var stateObject;
        return _regeneratorRuntime().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              stateObject = options !== null && options !== void 0 && options.appendToExistingState && this.scopedHistory ? _objectSpread(_objectSpread({}, (_this$scopedHistory = this.scopedHistory) === null || _this$scopedHistory === void 0 ? void 0 : _this$scopedHistory.location.state), options.state) : options === null || options === void 0 ? void 0 : options.state;
              _context3.next = 3;
              return this.navigateToApp(appId, {
                path: options === null || options === void 0 ? void 0 : options.path,
                state: stateObject
              });
            case 3:
            case "end":
              return _context3.stop();
          }
        }, _callee3, this);
      }));
      function navigateToWithState(_x5, _x6) {
        return _navigateToWithState.apply(this, arguments);
      }
      return navigateToWithState;
    }()
  }]);
  return EmbeddableStateTransfer;
}();

/***/ }),

/***/ "./public/lib/state_transfer/index.ts":
/*!********************************************!*\
  !*** ./public/lib/state_transfer/index.ts ***!
  \********************************************/
/*! exports provided: EmbeddableStateTransfer, EmbeddableEditorState, EmbeddablePackageState */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _embeddable_state_transfer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./embeddable_state_transfer */ "./public/lib/state_transfer/embeddable_state_transfer.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableStateTransfer", function() { return _embeddable_state_transfer__WEBPACK_IMPORTED_MODULE_0__["EmbeddableStateTransfer"]; });

/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./types */ "./public/lib/state_transfer/types.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddableEditorState", function() { return _types__WEBPACK_IMPORTED_MODULE_1__["EmbeddableEditorState"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EmbeddablePackageState", function() { return _types__WEBPACK_IMPORTED_MODULE_1__["EmbeddablePackageState"]; });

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

/***/ "./public/lib/state_transfer/types.ts":
/*!********************************************!*\
  !*** ./public/lib/state_transfer/types.ts ***!
  \********************************************/
/*! exports provided: isEmbeddableEditorState, isEmbeddablePackageState */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isEmbeddableEditorState", function() { return isEmbeddableEditorState; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isEmbeddablePackageState", function() { return isEmbeddablePackageState; });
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
 * A state package that contains information an editor will need to create or edit an embeddable then redirect back.
 * @public
 */

function isEmbeddableEditorState(state) {
  return ensureFieldOfTypeExists('originatingApp', state, 'string');
}

/**
 * A state package that contains all fields necessary to create or update an embeddable by reference or by value in a container.
 * @public
 */

function isEmbeddablePackageState(state) {
  return ensureFieldOfTypeExists('type', state, 'string') && ensureFieldOfTypeExists('input', state, 'object');
}
function ensureFieldOfTypeExists(key, obj, type) {
  return obj && key in obj && (!type || _typeof(obj[key]) === type);
}

/***/ }),

/***/ "./public/lib/triggers/index.ts":
/*!**************************************!*\
  !*** ./public/lib/triggers/index.ts ***!
  \**************************************/
/*! exports provided: isValueClickTriggerContext, isRangeSelectTriggerContext, CONTEXT_MENU_TRIGGER, contextMenuTrigger, PANEL_BADGE_TRIGGER, panelBadgeTrigger, PANEL_NOTIFICATION_TRIGGER, panelNotificationTrigger */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _triggers__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./triggers */ "./public/lib/triggers/triggers.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isValueClickTriggerContext", function() { return _triggers__WEBPACK_IMPORTED_MODULE_0__["isValueClickTriggerContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "isRangeSelectTriggerContext", function() { return _triggers__WEBPACK_IMPORTED_MODULE_0__["isRangeSelectTriggerContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "CONTEXT_MENU_TRIGGER", function() { return _triggers__WEBPACK_IMPORTED_MODULE_0__["CONTEXT_MENU_TRIGGER"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "contextMenuTrigger", function() { return _triggers__WEBPACK_IMPORTED_MODULE_0__["contextMenuTrigger"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PANEL_BADGE_TRIGGER", function() { return _triggers__WEBPACK_IMPORTED_MODULE_0__["PANEL_BADGE_TRIGGER"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "panelBadgeTrigger", function() { return _triggers__WEBPACK_IMPORTED_MODULE_0__["panelBadgeTrigger"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PANEL_NOTIFICATION_TRIGGER", function() { return _triggers__WEBPACK_IMPORTED_MODULE_0__["PANEL_NOTIFICATION_TRIGGER"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "panelNotificationTrigger", function() { return _triggers__WEBPACK_IMPORTED_MODULE_0__["panelNotificationTrigger"]; });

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

/***/ "./public/lib/triggers/triggers.ts":
/*!*****************************************!*\
  !*** ./public/lib/triggers/triggers.ts ***!
  \*****************************************/
/*! exports provided: isValueClickTriggerContext, isRangeSelectTriggerContext, CONTEXT_MENU_TRIGGER, contextMenuTrigger, PANEL_BADGE_TRIGGER, panelBadgeTrigger, PANEL_NOTIFICATION_TRIGGER, panelNotificationTrigger */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isValueClickTriggerContext", function() { return isValueClickTriggerContext; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isRangeSelectTriggerContext", function() { return isRangeSelectTriggerContext; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CONTEXT_MENU_TRIGGER", function() { return CONTEXT_MENU_TRIGGER; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "contextMenuTrigger", function() { return contextMenuTrigger; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PANEL_BADGE_TRIGGER", function() { return PANEL_BADGE_TRIGGER; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "panelBadgeTrigger", function() { return panelBadgeTrigger; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PANEL_NOTIFICATION_TRIGGER", function() { return PANEL_NOTIFICATION_TRIGGER; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "panelNotificationTrigger", function() { return panelNotificationTrigger; });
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

var isValueClickTriggerContext = function isValueClickTriggerContext(context) {
  return context.data && 'data' in context.data;
};
var isRangeSelectTriggerContext = function isRangeSelectTriggerContext(context) {
  return context.data && 'range' in context.data;
};
var CONTEXT_MENU_TRIGGER = 'CONTEXT_MENU_TRIGGER';
var contextMenuTrigger = {
  id: CONTEXT_MENU_TRIGGER,
  title: 'Context menu',
  description: 'Triggered on top-right corner context-menu select.'
};
var PANEL_BADGE_TRIGGER = 'PANEL_BADGE_TRIGGER';
var panelBadgeTrigger = {
  id: PANEL_BADGE_TRIGGER,
  title: 'Panel badges',
  description: 'Actions appear in title bar when an embeddable loads in a panel.'
};
var PANEL_NOTIFICATION_TRIGGER = 'PANEL_NOTIFICATION_TRIGGER';
var panelNotificationTrigger = {
  id: PANEL_NOTIFICATION_TRIGGER,
  title: 'Panel notifications',
  description: 'Actions appear in top-right corner of a panel.'
};

/***/ }),

/***/ "./public/lib/types.ts":
/*!*****************************!*\
  !*** ./public/lib/types.ts ***!
  \*****************************/
/*! exports provided: ViewMode, Adapters */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _inspector__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./inspector */ "./public/lib/inspector.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Adapters", function() { return _inspector__WEBPACK_IMPORTED_MODULE_0__["Adapters"]; });

/* harmony import */ var _common_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../common/types */ "./common/types.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ViewMode", function() { return _common_types__WEBPACK_IMPORTED_MODULE_1__["ViewMode"]; });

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

/***/ "./public/lib/ui_actions.ts":
/*!**********************************!*\
  !*** ./public/lib/ui_actions.ts ***!
  \**********************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../ui_actions/public */ "plugin/uiActions/public");
/* harmony import */ var _ui_actions_public__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_ui_actions_public__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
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

/***/ "./public/plugin.tsx":
/*!***************************!*\
  !*** ./public/plugin.tsx ***!
  \***************************/
/*! exports provided: EmbeddablePublicPlugin */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EmbeddablePublicPlugin", function() { return EmbeddablePublicPlugin; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _saved_objects_public__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../saved_objects/public */ "plugin/savedObjects/public");
/* harmony import */ var _saved_objects_public__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_saved_objects_public__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _bootstrap__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./bootstrap */ "./public/bootstrap.ts");
/* harmony import */ var _lib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./lib */ "./public/lib/index.ts");
/* harmony import */ var _lib_state_transfer__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./lib/state_transfer */ "./public/lib/state_transfer/index.ts");
/* harmony import */ var _common_lib_migrate_base_input__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../common/lib/migrate_base_input */ "./common/lib/migrate_base_input.ts");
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








var EmbeddablePublicPlugin = /*#__PURE__*/function () {
  function EmbeddablePublicPlugin(initializerContext) {
    var _this = this;
    _classCallCheck(this, EmbeddablePublicPlugin);
    _defineProperty(this, "embeddableFactoryDefinitions", new Map());
    _defineProperty(this, "embeddableFactories", new Map());
    _defineProperty(this, "enhancements", new Map());
    _defineProperty(this, "customEmbeddableFactoryProvider", void 0);
    _defineProperty(this, "outgoingOnlyStateTransfer", {});
    _defineProperty(this, "isRegistryReady", false);
    _defineProperty(this, "appList", void 0);
    _defineProperty(this, "appListSubscription", void 0);
    _defineProperty(this, "telemetry", function (state) {
      var telemetryData = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var enhancements = state.enhancements || {};
      var factory = _this.getEmbeddableFactory(state.id);
      var telemetry = Object(_common_lib_migrate_base_input__WEBPACK_IMPORTED_MODULE_6__["telemetryBaseEmbeddableInput"])(state, telemetryData);
      if (factory) {
        telemetry = factory.telemetry(state, telemetry);
      }
      Object.keys(enhancements).map(function (key) {
        if (!enhancements[key]) return;
        telemetry = _this.getEnhancement(key).telemetry(enhancements[key], telemetry);
      });
      return telemetry;
    });
    _defineProperty(this, "extract", function (state) {
      var enhancements = state.enhancements || {};
      var factory = _this.getEmbeddableFactory(state.id);
      var baseResponse = Object(_common_lib_migrate_base_input__WEBPACK_IMPORTED_MODULE_6__["extractBaseEmbeddableInput"])(state);
      var updatedInput = baseResponse.state;
      var refs = baseResponse.references;
      if (factory) {
        var factoryResponse = factory.extract(state);
        updatedInput = factoryResponse.state;
        refs.push.apply(refs, _toConsumableArray(factoryResponse.references));
      }
      updatedInput.enhancements = {};
      Object.keys(enhancements).forEach(function (key) {
        if (!enhancements[key]) return;
        var enhancementResult = _this.getEnhancement(key).extract(enhancements[key]);
        refs.push.apply(refs, _toConsumableArray(enhancementResult.references));
        updatedInput.enhancements[key] = enhancementResult.state;
      });
      return {
        state: updatedInput,
        references: refs
      };
    });
    _defineProperty(this, "inject", function (state, references) {
      var enhancements = state.enhancements || {};
      var factory = _this.getEmbeddableFactory(state.id);
      var updatedInput = Object(_common_lib_migrate_base_input__WEBPACK_IMPORTED_MODULE_6__["injectBaseEmbeddableInput"])(state, references);
      if (factory) {
        updatedInput = factory.inject(updatedInput, references);
      }
      updatedInput.enhancements = {};
      Object.keys(enhancements).forEach(function (key) {
        if (!enhancements[key]) return;
        updatedInput.enhancements[key] = _this.getEnhancement(key).inject(enhancements[key], references);
      });
      return updatedInput;
    });
    _defineProperty(this, "registerEnhancement", function (enhancement) {
      if (_this.enhancements.has(enhancement.id)) {
        throw new Error("enhancement with id ".concat(enhancement.id, " already exists in the registry"));
      }
      _this.enhancements.set(enhancement.id, {
        id: enhancement.id,
        telemetry: enhancement.telemetry || function () {
          return {};
        },
        inject: enhancement.inject || lodash__WEBPACK_IMPORTED_MODULE_1__["identity"],
        extract: enhancement.extract || function (state) {
          return {
            state: state,
            references: []
          };
        }
      });
    });
    _defineProperty(this, "getEnhancement", function (id) {
      return _this.enhancements.get(id) || {
        id: 'unknown',
        telemetry: function telemetry() {
          return {};
        },
        inject: lodash__WEBPACK_IMPORTED_MODULE_1__["identity"],
        extract: function extract(state) {
          return {
            state: state,
            references: []
          };
        }
      };
    });
    _defineProperty(this, "getEmbeddableFactories", function () {
      _this.ensureFactoriesExist();
      return _this.embeddableFactories.values();
    });
    _defineProperty(this, "registerEmbeddableFactory", function (embeddableFactoryId, factory) {
      if (_this.embeddableFactoryDefinitions.has(embeddableFactoryId)) {
        throw new Error("Embeddable factory [embeddableFactoryId = ".concat(embeddableFactoryId, "] already registered in Embeddables API."));
      }
      _this.embeddableFactoryDefinitions.set(embeddableFactoryId, factory);
      return function () {
        return _this.getEmbeddableFactory(embeddableFactoryId);
      };
    });
    _defineProperty(this, "getEmbeddableFactory", function (embeddableFactoryId) {
      if (!_this.isRegistryReady) {
        throw new Error('Embeddable factories can only be retrieved after setup lifecycle.');
      }
      _this.ensureFactoryExists(embeddableFactoryId);
      var factory = _this.embeddableFactories.get(embeddableFactoryId);
      return factory;
    });
    // These two functions are only to support legacy plugins registering factories after the start lifecycle.
    _defineProperty(this, "ensureFactoriesExist", function () {
      _this.embeddableFactoryDefinitions.forEach(function (def) {
        return _this.ensureFactoryExists(def.type);
      });
    });
    _defineProperty(this, "ensureFactoryExists", function (type) {
      if (!_this.embeddableFactories.get(type)) {
        var def = _this.embeddableFactoryDefinitions.get(type);
        if (!def) return;
        _this.embeddableFactories.set(type, _this.customEmbeddableFactoryProvider ? _this.customEmbeddableFactoryProvider(def) : Object(_lib__WEBPACK_IMPORTED_MODULE_4__["defaultEmbeddableFactoryProvider"])(def));
      }
    });
  }
  _createClass(EmbeddablePublicPlugin, [{
    key: "setup",
    value: function setup(core, _ref) {
      var _this2 = this;
      var uiActions = _ref.uiActions;
      Object(_bootstrap__WEBPACK_IMPORTED_MODULE_3__["bootstrap"])(uiActions);
      return {
        registerEmbeddableFactory: this.registerEmbeddableFactory,
        registerEnhancement: this.registerEnhancement,
        setCustomEmbeddableFactoryProvider: function setCustomEmbeddableFactoryProvider(provider) {
          if (_this2.customEmbeddableFactoryProvider) {
            throw new Error('Custom embeddable factory provider is already set, and can only be set once');
          }
          _this2.customEmbeddableFactoryProvider = provider;
        }
      };
    }
  }, {
    key: "start",
    value: function start(core, _ref2) {
      var _this3 = this;
      var data = _ref2.data,
        uiActions = _ref2.uiActions,
        inspector = _ref2.inspector;
      this.embeddableFactoryDefinitions.forEach(function (def) {
        _this3.embeddableFactories.set(def.type, _this3.customEmbeddableFactoryProvider ? _this3.customEmbeddableFactoryProvider(def) : Object(_lib__WEBPACK_IMPORTED_MODULE_4__["defaultEmbeddableFactoryProvider"])(def));
      });
      this.appListSubscription = core.application.applications$.subscribe(function (appList) {
        _this3.appList = appList;
      });
      this.outgoingOnlyStateTransfer = new _lib_state_transfer__WEBPACK_IMPORTED_MODULE_5__["EmbeddableStateTransfer"](core.application.navigateToApp, undefined, this.appList);
      this.isRegistryReady = true;
      var getEmbeddablePanelHoc = function getEmbeddablePanelHoc(stateTransfer) {
        return function (_ref3) {
          var embeddable = _ref3.embeddable,
            hideHeader = _ref3.hideHeader,
            hasBorder = _ref3.hasBorder,
            hasShadow = _ref3.hasShadow;
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_lib__WEBPACK_IMPORTED_MODULE_4__["EmbeddablePanel"], {
            hideHeader: hideHeader,
            hasBorder: hasBorder,
            hasShadow: hasShadow,
            embeddable: embeddable,
            stateTransfer: stateTransfer ? stateTransfer : _this3.outgoingOnlyStateTransfer,
            getActions: uiActions.getTriggerCompatibleActions,
            getEmbeddableFactory: _this3.getEmbeddableFactory,
            getAllEmbeddableFactories: _this3.getEmbeddableFactories,
            overlays: core.overlays,
            notifications: core.notifications,
            application: core.application,
            inspector: inspector,
            SavedObjectFinder: Object(_saved_objects_public__WEBPACK_IMPORTED_MODULE_2__["getSavedObjectFinder"])(core.savedObjects, core.uiSettings)
          });
        };
      };
      return {
        getEmbeddableFactory: this.getEmbeddableFactory,
        getEmbeddableFactories: this.getEmbeddableFactories,
        getStateTransfer: function getStateTransfer(history) {
          return history ? new _lib_state_transfer__WEBPACK_IMPORTED_MODULE_5__["EmbeddableStateTransfer"](core.application.navigateToApp, history, _this3.appList) : _this3.outgoingOnlyStateTransfer;
        },
        EmbeddablePanel: getEmbeddablePanelHoc(),
        getEmbeddablePanel: getEmbeddablePanelHoc,
        telemetry: this.telemetry,
        extract: this.extract,
        inject: this.inject
      };
    }
  }, {
    key: "stop",
    value: function stop() {
      if (this.appListSubscription) {
        this.appListSubscription.unsubscribe();
      }
    }
  }]);
  return EmbeddablePublicPlugin;
}();

/***/ }),

/***/ "./public/types.ts":
/*!*************************!*\
  !*** ./public/types.ts ***!
  \*************************/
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

/***/ "@osd/i18n/react":
/*!*************************************************!*\
  !*** external "__osdSharedDeps__.OsdI18nReact" ***!
  \*************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.OsdI18nReact;

/***/ }),

/***/ "lodash":
/*!*******************************************!*\
  !*** external "__osdSharedDeps__.Lodash" ***!
  \*******************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.Lodash;

/***/ }),

/***/ "plugin/inspector/public":
/*!************************************************!*\
  !*** @osd/bundleRef "plugin/inspector/public" ***!
  \************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/inspector/public');
      Object.defineProperties(__webpack_exports__, Object.getOwnPropertyDescriptors(ns))
    

/***/ }),

/***/ "plugin/opensearchDashboardsReact/public":
/*!****************************************************************!*\
  !*** @osd/bundleRef "plugin/opensearchDashboardsReact/public" ***!
  \****************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/opensearchDashboardsReact/public');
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

/***/ "plugin/savedObjects/public":
/*!***************************************************!*\
  !*** @osd/bundleRef "plugin/savedObjects/public" ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/savedObjects/public');
      Object.defineProperties(__webpack_exports__, Object.getOwnPropertyDescriptors(ns))
    

/***/ }),

/***/ "plugin/uiActions/public":
/*!************************************************!*\
  !*** @osd/bundleRef "plugin/uiActions/public" ***!
  \************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/uiActions/public');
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

/***/ "react-dom":
/*!*********************************************!*\
  !*** external "__osdSharedDeps__.ReactDom" ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.ReactDom;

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

/***/ })

/******/ });
//# sourceMappingURL=embeddable.plugin.js.map