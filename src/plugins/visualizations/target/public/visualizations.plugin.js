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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.visNewVisDialog{max-width:100vw;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='313' height='461' viewBox='0 0 313 461'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath fill='%2318191E' d='M294.009,184.137 C456.386,184.137 588.018,315.77 588.018,478.146 C588.018,640.523 456.386,772.156 294.009,772.156 C131.632,772.156 0,640.523 0,478.146 C0,315.77 131.632,184.137 294.009,184.137 Z M294.009,384.552 C242.318,384.552 200.415,426.456 200.415,478.146 C200.415,529.837 242.318,571.741 294.009,571.741 C345.7,571.741 387.604,529.837 387.604,478.146 C387.604,426.456 345.7,384.552 294.009,384.552 Z'/%3E%3Cpath fill='%2315161B' d='M202.958,365.731 L202.958,380.991 L187.698,380.991 L187.698,365.731 L202.958,365.731 Z M202.958,327.073 L202.958,342.333 L187.698,342.333 L187.698,327.073 L202.958,327.073 Z M243.651,325.038 L243.651,340.298 L228.391,340.298 L228.391,325.038 L243.651,325.038 Z M243.651,286.379 L243.651,301.639 L228.391,301.639 L228.391,286.379 L243.651,286.379 Z M202.958,285.362 L202.958,300.622 L187.698,300.622 L187.698,285.362 L202.958,285.362 Z M284.345,284.345 L284.345,299.605 L269.085,299.605 L269.085,284.345 L284.345,284.345 Z M284.345,245.686 L284.345,260.946 L269.085,260.946 L269.085,245.686 L284.345,245.686 Z M243.651,244.669 L243.651,259.929 L228.391,259.929 L228.391,244.669 L243.651,244.669 Z M202.958,243.651 L202.958,258.911 L187.698,258.911 L187.698,243.651 L202.958,243.651 Z M284.345,203.975 L284.345,219.235 L269.085,219.235 L269.085,203.975 L284.345,203.975 Z M202.958,203.975 L202.958,219.235 L187.698,219.235 L187.698,203.975 L202.958,203.975 Z M243.651,202.958 L243.651,218.218 L228.391,218.218 L228.391,202.958 L243.651,202.958 Z M243.651,163.282 L243.651,178.542 L228.391,178.542 L228.391,163.282 L243.651,163.282 Z M202.958,163.282 L202.958,178.542 L187.698,178.542 L187.698,163.282 L202.958,163.282 Z M284.345,162.265 L284.345,177.525 L269.085,177.525 L269.085,162.265 L284.345,162.265 Z M284.345,122.589 L284.345,137.849 L269.085,137.849 L269.085,122.589 L284.345,122.589 Z M243.651,122.589 L243.651,137.849 L228.391,137.849 L228.391,122.589 L243.651,122.589 Z M202.958,122.589 L202.958,137.849 L187.698,137.849 L187.698,122.589 L202.958,122.589 Z M284.345,81.8954 L284.345,97.1554 L269.085,97.1554 L269.085,81.8954 L284.345,81.8954 Z M243.651,81.8954 L243.651,97.1554 L228.391,97.1554 L228.391,81.8954 L243.651,81.8954 Z M202.958,81.8954 L202.958,97.1554 L187.698,97.1554 L187.698,81.8954 L202.958,81.8954 Z M284.345,41.202 L284.345,56.462 L269.085,56.462 L269.085,41.202 L284.345,41.202 Z M243.651,41.202 L243.651,56.462 L228.391,56.462 L228.391,41.202 L243.651,41.202 Z M284.345,0.508789 L284.345,15.7688 L269.085,15.7688 L269.085,0.508789 L284.345,0.508789 Z'/%3E%3C/g%3E%3C/svg%3E\");background-repeat:no-repeat;background-position:calc(100% + 1px) calc(100% + 1px);background-size:30%}.visNewVisSearchDialog{width:720px;min-height:600px}.visNewVisDialog__body{display:flex;padding:12px 24px 0;min-height:0}.visNewVisDialog__list{min-height:0}.visNewVisDialog__searchWrapper{flex-shrink:0}.visNewVisDialog__typesWrapper{mask-image:linear-gradient(to bottom, rgba(255, 0, 0, 0.1) 0%, red 7.5px, red calc(100% - 7.5px), rgba(255, 0, 0, 0.1) 100%);max-width:400px;min-height:0;margin-top:2px;overflow:hidden}.visNewVisDialog__types{scrollbar-width:thin;width:auto;overflow-y:auto;padding-top:16px;justify-content:center;padding-bottom:16px}.visNewVisDialog__types::-webkit-scrollbar{width:16px;height:16px}.visNewVisDialog__types::-webkit-scrollbar-thumb{background-color:rgba(152,162,179,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.visNewVisDialog__types::-webkit-scrollbar-corner,.visNewVisDialog__types::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}.visNewVisDialog__description{width:320px}.visNewVisDialog__type:disabled{opacity:.2;pointer-events:none}.visNewVisDialog__typeImage{width:24px;height:24px}@media only screen and (max-width: 574px){.visNewVisDialog{background-image:none}.visNewVisDialog__typesWrapper{max-width:none}.visNewVisDialog__types{justify-content:flex-start}.visNewVisDialog__description{display:none}}@media only screen and (min-width: 575px)and (max-width: 767px){.visNewVisDialog{background-image:none}.visNewVisDialog__typesWrapper{max-width:none}.visNewVisDialog__types{justify-content:flex-start}.visNewVisDialog__description{display:none}}@media screen and (-ms-high-contrast: active),screen and (-ms-high-contrast: none){.visNewVisDialog{width:820px}.visNewVisDialog__body{flex-basis:800px}}.visDisabledLabVisualization{width:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}.visDisabledLabVisualization__icon{font-size:28px}.embPanel .visualization{scrollbar-width:thin}.embPanel .visualization::-webkit-scrollbar{width:16px;height:16px}.embPanel .visualization::-webkit-scrollbar-thumb{background-color:rgba(152,162,179,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.embPanel .visualization::-webkit-scrollbar-corner,.embPanel .visualization::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}.embPanel .visualization .visChart__container{overflow:visible}.embPanel .visLegend__toggle{border-bottom-right-radius:0;border-top-left-radius:0}.embPanel_optionsMenuPopover[class*=-isOpen] .visLegend__toggle,.embPanel:hover .visLegend__toggle{opacity:1}.embPanel .visLegend__toggle{opacity:0}.embPanel .visLegend__toggle:focus{opacity:1}.embPanel--editing .visLegend__toggle{opacity:1}.visualize{display:flex;flex:1 1 100%;overflow:hidden}.visualization{display:flex;flex-direction:column;width:100%;height:100%;overflow:auto;position:relative;padding:8px;flex:1 1 100%}.visualization .visChart__container{scrollbar-width:thin;min-height:0;flex:1 1 0;display:flex;flex-direction:row;overflow:auto;transition:opacity .01s}.visualization .visChart__container::-webkit-scrollbar{width:16px;height:16px}.visualization .visChart__container::-webkit-scrollbar-thumb{background-color:rgba(152,162,179,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.visualization .visChart__container::-webkit-scrollbar-corner,.visualization .visChart__container::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}@media screen and (-ms-high-contrast: active),screen and (-ms-high-contrast: none){.visualization .visChart__container{flex:1 0}}.visualization .visChart__container:focus{box-shadow:none}.visualization .loading{opacity:.5}.visualization .spinner{position:absolute;top:40%;left:0;right:0;z-index:20;opacity:.5}.visChart{display:flex;flex:1 1 auto;min-height:0;min-width:0}.visChart--vertical{flex-direction:column}.visChart__spinner{display:flex;flex:1 1 auto;justify-content:center;align-items:center}\n", "",{"version":3,"sources":["webpack://./public/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,iBAAiB,eAAe,CAAC,srFAAsrF,CAAC,2BAA2B,CAAC,qDAAqD,CAAC,mBAAmB,CAAC,uBAAuB,WAAW,CAAC,gBAAgB,CAAC,uBAAuB,YAAY,CAAC,mBAAmB,CAAC,YAAY,CAAC,uBAAuB,YAAY,CAAC,gCAAgC,aAAa,CAAC,+BAA+B,4HAA4H,CAAC,eAAe,CAAC,YAAY,CAAC,cAAc,CAAC,eAAe,CAAC,wBAAwB,oBAAoB,CAAC,UAAU,CAAC,eAAe,CAAC,gBAAgB,CAAC,sBAAsB,CAAC,mBAAmB,CAAC,2CAA2C,UAAU,CAAC,WAAW,CAAC,iDAAiD,qCAAqC,CAAC,8BAA8B,CAAC,2BAA2B,CAAC,mGAAmG,8BAA8B,CAAC,8BAA8B,WAAW,CAAC,gCAAgC,UAAU,CAAC,mBAAmB,CAAC,4BAA4B,UAAU,CAAC,WAAW,CAAC,0CAA0C,iBAAiB,qBAAqB,CAAC,+BAA+B,cAAc,CAAC,wBAAwB,0BAA0B,CAAC,8BAA8B,YAAY,CAAC,CAAC,gEAAgE,iBAAiB,qBAAqB,CAAC,+BAA+B,cAAc,CAAC,wBAAwB,0BAA0B,CAAC,8BAA8B,YAAY,CAAC,CAAC,mFAAmF,iBAAiB,WAAW,CAAC,uBAAuB,gBAAgB,CAAC,CAAC,6BAA6B,UAAU,CAAC,YAAY,CAAC,qBAAqB,CAAC,sBAAsB,CAAC,kBAAkB,CAAC,iBAAiB,CAAC,mCAAmC,cAAc,CAAC,yBAAyB,oBAAoB,CAAC,4CAA4C,UAAU,CAAC,WAAW,CAAC,kDAAkD,qCAAqC,CAAC,8BAA8B,CAAC,2BAA2B,CAAC,qGAAqG,8BAA8B,CAAC,8CAA8C,gBAAgB,CAAC,6BAA6B,4BAA4B,CAAC,wBAAwB,CAAC,mGAAmG,SAAS,CAAC,6BAA6B,SAAS,CAAC,mCAAmC,SAAS,CAAC,sCAAsC,SAAS,CAAC,WAAW,YAAY,CAAC,aAAa,CAAC,eAAe,CAAC,eAAe,YAAY,CAAC,qBAAqB,CAAC,UAAU,CAAC,WAAW,CAAC,aAAa,CAAC,iBAAiB,CAAC,WAAW,CAAC,aAAa,CAAC,oCAAoC,oBAAoB,CAAC,YAAY,CAAC,UAAU,CAAC,YAAY,CAAC,kBAAkB,CAAC,aAAa,CAAC,uBAAuB,CAAC,uDAAuD,UAAU,CAAC,WAAW,CAAC,6DAA6D,qCAAqC,CAAC,8BAA8B,CAAC,2BAA2B,CAAC,2HAA2H,8BAA8B,CAAC,mFAAmF,oCAAoC,QAAQ,CAAC,CAAC,0CAA0C,eAAe,CAAC,wBAAwB,UAAU,CAAC,wBAAwB,iBAAiB,CAAC,OAAO,CAAC,MAAM,CAAC,OAAO,CAAC,UAAU,CAAC,UAAU,CAAC,UAAU,YAAY,CAAC,aAAa,CAAC,YAAY,CAAC,WAAW,CAAC,oBAAoB,qBAAqB,CAAC,mBAAmB,YAAY,CAAC,aAAa,CAAC,sBAAsB,CAAC,kBAAkB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.visNewVisDialog{max-width:100vw;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='313' height='461' viewBox='0 0 313 461'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath fill='%2318191E' d='M294.009,184.137 C456.386,184.137 588.018,315.77 588.018,478.146 C588.018,640.523 456.386,772.156 294.009,772.156 C131.632,772.156 0,640.523 0,478.146 C0,315.77 131.632,184.137 294.009,184.137 Z M294.009,384.552 C242.318,384.552 200.415,426.456 200.415,478.146 C200.415,529.837 242.318,571.741 294.009,571.741 C345.7,571.741 387.604,529.837 387.604,478.146 C387.604,426.456 345.7,384.552 294.009,384.552 Z'/%3E%3Cpath fill='%2315161B' d='M202.958,365.731 L202.958,380.991 L187.698,380.991 L187.698,365.731 L202.958,365.731 Z M202.958,327.073 L202.958,342.333 L187.698,342.333 L187.698,327.073 L202.958,327.073 Z M243.651,325.038 L243.651,340.298 L228.391,340.298 L228.391,325.038 L243.651,325.038 Z M243.651,286.379 L243.651,301.639 L228.391,301.639 L228.391,286.379 L243.651,286.379 Z M202.958,285.362 L202.958,300.622 L187.698,300.622 L187.698,285.362 L202.958,285.362 Z M284.345,284.345 L284.345,299.605 L269.085,299.605 L269.085,284.345 L284.345,284.345 Z M284.345,245.686 L284.345,260.946 L269.085,260.946 L269.085,245.686 L284.345,245.686 Z M243.651,244.669 L243.651,259.929 L228.391,259.929 L228.391,244.669 L243.651,244.669 Z M202.958,243.651 L202.958,258.911 L187.698,258.911 L187.698,243.651 L202.958,243.651 Z M284.345,203.975 L284.345,219.235 L269.085,219.235 L269.085,203.975 L284.345,203.975 Z M202.958,203.975 L202.958,219.235 L187.698,219.235 L187.698,203.975 L202.958,203.975 Z M243.651,202.958 L243.651,218.218 L228.391,218.218 L228.391,202.958 L243.651,202.958 Z M243.651,163.282 L243.651,178.542 L228.391,178.542 L228.391,163.282 L243.651,163.282 Z M202.958,163.282 L202.958,178.542 L187.698,178.542 L187.698,163.282 L202.958,163.282 Z M284.345,162.265 L284.345,177.525 L269.085,177.525 L269.085,162.265 L284.345,162.265 Z M284.345,122.589 L284.345,137.849 L269.085,137.849 L269.085,122.589 L284.345,122.589 Z M243.651,122.589 L243.651,137.849 L228.391,137.849 L228.391,122.589 L243.651,122.589 Z M202.958,122.589 L202.958,137.849 L187.698,137.849 L187.698,122.589 L202.958,122.589 Z M284.345,81.8954 L284.345,97.1554 L269.085,97.1554 L269.085,81.8954 L284.345,81.8954 Z M243.651,81.8954 L243.651,97.1554 L228.391,97.1554 L228.391,81.8954 L243.651,81.8954 Z M202.958,81.8954 L202.958,97.1554 L187.698,97.1554 L187.698,81.8954 L202.958,81.8954 Z M284.345,41.202 L284.345,56.462 L269.085,56.462 L269.085,41.202 L284.345,41.202 Z M243.651,41.202 L243.651,56.462 L228.391,56.462 L228.391,41.202 L243.651,41.202 Z M284.345,0.508789 L284.345,15.7688 L269.085,15.7688 L269.085,0.508789 L284.345,0.508789 Z'/%3E%3C/g%3E%3C/svg%3E\");background-repeat:no-repeat;background-position:calc(100% + 1px) calc(100% + 1px);background-size:30%}.visNewVisSearchDialog{width:720px;min-height:600px}.visNewVisDialog__body{display:flex;padding:12px 24px 0;min-height:0}.visNewVisDialog__list{min-height:0}.visNewVisDialog__searchWrapper{flex-shrink:0}.visNewVisDialog__typesWrapper{mask-image:linear-gradient(to bottom, rgba(255, 0, 0, 0.1) 0%, red 7.5px, red calc(100% - 7.5px), rgba(255, 0, 0, 0.1) 100%);max-width:400px;min-height:0;margin-top:2px;overflow:hidden}.visNewVisDialog__types{scrollbar-width:thin;width:auto;overflow-y:auto;padding-top:16px;justify-content:center;padding-bottom:16px}.visNewVisDialog__types::-webkit-scrollbar{width:16px;height:16px}.visNewVisDialog__types::-webkit-scrollbar-thumb{background-color:rgba(152,162,179,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.visNewVisDialog__types::-webkit-scrollbar-corner,.visNewVisDialog__types::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}.visNewVisDialog__description{width:320px}.visNewVisDialog__type:disabled{opacity:.2;pointer-events:none}.visNewVisDialog__typeImage{width:24px;height:24px}@media only screen and (max-width: 574px){.visNewVisDialog{background-image:none}.visNewVisDialog__typesWrapper{max-width:none}.visNewVisDialog__types{justify-content:flex-start}.visNewVisDialog__description{display:none}}@media only screen and (min-width: 575px)and (max-width: 767px){.visNewVisDialog{background-image:none}.visNewVisDialog__typesWrapper{max-width:none}.visNewVisDialog__types{justify-content:flex-start}.visNewVisDialog__description{display:none}}@media screen and (-ms-high-contrast: active),screen and (-ms-high-contrast: none){.visNewVisDialog{width:820px}.visNewVisDialog__body{flex-basis:800px}}.visDisabledLabVisualization{width:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}.visDisabledLabVisualization__icon{font-size:28px}.embPanel .visualization{scrollbar-width:thin}.embPanel .visualization::-webkit-scrollbar{width:16px;height:16px}.embPanel .visualization::-webkit-scrollbar-thumb{background-color:rgba(152,162,179,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.embPanel .visualization::-webkit-scrollbar-corner,.embPanel .visualization::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}.embPanel .visualization .visChart__container{overflow:visible}.embPanel .visLegend__toggle{border-bottom-right-radius:0;border-top-left-radius:0}.embPanel_optionsMenuPopover[class*=-isOpen] .visLegend__toggle,.embPanel:hover .visLegend__toggle{opacity:1}.embPanel .visLegend__toggle{opacity:0}.embPanel .visLegend__toggle:focus{opacity:1}.embPanel--editing .visLegend__toggle{opacity:1}.visualize{display:flex;flex:1 1 100%;overflow:hidden}.visualization{display:flex;flex-direction:column;width:100%;height:100%;overflow:auto;position:relative;padding:8px;flex:1 1 100%}.visualization .visChart__container{scrollbar-width:thin;min-height:0;flex:1 1 0;display:flex;flex-direction:row;overflow:auto;transition:opacity .01s}.visualization .visChart__container::-webkit-scrollbar{width:16px;height:16px}.visualization .visChart__container::-webkit-scrollbar-thumb{background-color:rgba(152,162,179,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.visualization .visChart__container::-webkit-scrollbar-corner,.visualization .visChart__container::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}@media screen and (-ms-high-contrast: active),screen and (-ms-high-contrast: none){.visualization .visChart__container{flex:1 0}}.visualization .visChart__container:focus{box-shadow:none}.visualization .loading{opacity:.5}.visualization .spinner{position:absolute;top:40%;left:0;right:0;z-index:20;opacity:.5}.visChart{display:flex;flex:1 1 auto;min-height:0;min-width:0}.visChart--vertical{flex-direction:column}.visChart__spinner{display:flex;flex:1 1 auto;justify-content:center;align-items:center}\n"],"sourceRoot":""}]);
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.visNewVisDialog{max-width:100vw;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='313' height='461' viewBox='0 0 313 461'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath fill='%23F5F7FA' d='M294.009,184.137 C456.386,184.137 588.018,315.77 588.018,478.146 C588.018,640.523 456.386,772.156 294.009,772.156 C131.632,772.156 0,640.523 0,478.146 C0,315.77 131.632,184.137 294.009,184.137 Z M294.009,384.552 C242.318,384.552 200.415,426.456 200.415,478.146 C200.415,529.837 242.318,571.741 294.009,571.741 C345.7,571.741 387.604,529.837 387.604,478.146 C387.604,426.456 345.7,384.552 294.009,384.552 Z'/%3E%3Cpath fill='%23E6EBF2' d='M202.958,365.731 L202.958,380.991 L187.698,380.991 L187.698,365.731 L202.958,365.731 Z M202.958,327.073 L202.958,342.333 L187.698,342.333 L187.698,327.073 L202.958,327.073 Z M243.651,325.038 L243.651,340.298 L228.391,340.298 L228.391,325.038 L243.651,325.038 Z M243.651,286.379 L243.651,301.639 L228.391,301.639 L228.391,286.379 L243.651,286.379 Z M202.958,285.362 L202.958,300.622 L187.698,300.622 L187.698,285.362 L202.958,285.362 Z M284.345,284.345 L284.345,299.605 L269.085,299.605 L269.085,284.345 L284.345,284.345 Z M284.345,245.686 L284.345,260.946 L269.085,260.946 L269.085,245.686 L284.345,245.686 Z M243.651,244.669 L243.651,259.929 L228.391,259.929 L228.391,244.669 L243.651,244.669 Z M202.958,243.651 L202.958,258.911 L187.698,258.911 L187.698,243.651 L202.958,243.651 Z M284.345,203.975 L284.345,219.235 L269.085,219.235 L269.085,203.975 L284.345,203.975 Z M202.958,203.975 L202.958,219.235 L187.698,219.235 L187.698,203.975 L202.958,203.975 Z M243.651,202.958 L243.651,218.218 L228.391,218.218 L228.391,202.958 L243.651,202.958 Z M243.651,163.282 L243.651,178.542 L228.391,178.542 L228.391,163.282 L243.651,163.282 Z M202.958,163.282 L202.958,178.542 L187.698,178.542 L187.698,163.282 L202.958,163.282 Z M284.345,162.265 L284.345,177.525 L269.085,177.525 L269.085,162.265 L284.345,162.265 Z M284.345,122.589 L284.345,137.849 L269.085,137.849 L269.085,122.589 L284.345,122.589 Z M243.651,122.589 L243.651,137.849 L228.391,137.849 L228.391,122.589 L243.651,122.589 Z M202.958,122.589 L202.958,137.849 L187.698,137.849 L187.698,122.589 L202.958,122.589 Z M284.345,81.8954 L284.345,97.1554 L269.085,97.1554 L269.085,81.8954 L284.345,81.8954 Z M243.651,81.8954 L243.651,97.1554 L228.391,97.1554 L228.391,81.8954 L243.651,81.8954 Z M202.958,81.8954 L202.958,97.1554 L187.698,97.1554 L187.698,81.8954 L202.958,81.8954 Z M284.345,41.202 L284.345,56.462 L269.085,56.462 L269.085,41.202 L284.345,41.202 Z M243.651,41.202 L243.651,56.462 L228.391,56.462 L228.391,41.202 L243.651,41.202 Z M284.345,0.508789 L284.345,15.7688 L269.085,15.7688 L269.085,0.508789 L284.345,0.508789 Z'/%3E%3C/g%3E%3C/svg%3E\");background-repeat:no-repeat;background-position:calc(100% + 1px) calc(100% + 1px);background-size:30%}.visNewVisSearchDialog{width:720px;min-height:600px}.visNewVisDialog__body{display:flex;padding:12px 24px 0;min-height:0}.visNewVisDialog__list{min-height:0}.visNewVisDialog__searchWrapper{flex-shrink:0}.visNewVisDialog__typesWrapper{mask-image:linear-gradient(to bottom, rgba(255, 0, 0, 0.1) 0%, red 7.5px, red calc(100% - 7.5px), rgba(255, 0, 0, 0.1) 100%);max-width:400px;min-height:0;margin-top:2px;overflow:hidden}.visNewVisDialog__types{scrollbar-width:thin;width:auto;overflow-y:auto;padding-top:16px;justify-content:center;padding-bottom:16px}.visNewVisDialog__types::-webkit-scrollbar{width:16px;height:16px}.visNewVisDialog__types::-webkit-scrollbar-thumb{background-color:rgba(105,112,125,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.visNewVisDialog__types::-webkit-scrollbar-corner,.visNewVisDialog__types::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}.visNewVisDialog__description{width:320px}.visNewVisDialog__type:disabled{opacity:.2;pointer-events:none}.visNewVisDialog__typeImage{width:24px;height:24px}@media only screen and (max-width: 574px){.visNewVisDialog{background-image:none}.visNewVisDialog__typesWrapper{max-width:none}.visNewVisDialog__types{justify-content:flex-start}.visNewVisDialog__description{display:none}}@media only screen and (min-width: 575px)and (max-width: 767px){.visNewVisDialog{background-image:none}.visNewVisDialog__typesWrapper{max-width:none}.visNewVisDialog__types{justify-content:flex-start}.visNewVisDialog__description{display:none}}@media screen and (-ms-high-contrast: active),screen and (-ms-high-contrast: none){.visNewVisDialog{width:820px}.visNewVisDialog__body{flex-basis:800px}}.visDisabledLabVisualization{width:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}.visDisabledLabVisualization__icon{font-size:28px}.embPanel .visualization{scrollbar-width:thin}.embPanel .visualization::-webkit-scrollbar{width:16px;height:16px}.embPanel .visualization::-webkit-scrollbar-thumb{background-color:rgba(105,112,125,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.embPanel .visualization::-webkit-scrollbar-corner,.embPanel .visualization::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}.embPanel .visualization .visChart__container{overflow:visible}.embPanel .visLegend__toggle{border-bottom-right-radius:0;border-top-left-radius:0}.embPanel_optionsMenuPopover[class*=-isOpen] .visLegend__toggle,.embPanel:hover .visLegend__toggle{opacity:1}.embPanel .visLegend__toggle{opacity:0}.embPanel .visLegend__toggle:focus{opacity:1}.embPanel--editing .visLegend__toggle{opacity:1}.visualize{display:flex;flex:1 1 100%;overflow:hidden}.visualization{display:flex;flex-direction:column;width:100%;height:100%;overflow:auto;position:relative;padding:8px;flex:1 1 100%}.visualization .visChart__container{scrollbar-width:thin;min-height:0;flex:1 1 0;display:flex;flex-direction:row;overflow:auto;transition:opacity .01s}.visualization .visChart__container::-webkit-scrollbar{width:16px;height:16px}.visualization .visChart__container::-webkit-scrollbar-thumb{background-color:rgba(105,112,125,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.visualization .visChart__container::-webkit-scrollbar-corner,.visualization .visChart__container::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}@media screen and (-ms-high-contrast: active),screen and (-ms-high-contrast: none){.visualization .visChart__container{flex:1 0}}.visualization .visChart__container:focus{box-shadow:none}.visualization .loading{opacity:.5}.visualization .spinner{position:absolute;top:40%;left:0;right:0;z-index:20;opacity:.5}.visChart{display:flex;flex:1 1 auto;min-height:0;min-width:0}.visChart--vertical{flex-direction:column}.visChart__spinner{display:flex;flex:1 1 auto;justify-content:center;align-items:center}\n", "",{"version":3,"sources":["webpack://./public/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,iBAAiB,eAAe,CAAC,srFAAsrF,CAAC,2BAA2B,CAAC,qDAAqD,CAAC,mBAAmB,CAAC,uBAAuB,WAAW,CAAC,gBAAgB,CAAC,uBAAuB,YAAY,CAAC,mBAAmB,CAAC,YAAY,CAAC,uBAAuB,YAAY,CAAC,gCAAgC,aAAa,CAAC,+BAA+B,4HAA4H,CAAC,eAAe,CAAC,YAAY,CAAC,cAAc,CAAC,eAAe,CAAC,wBAAwB,oBAAoB,CAAC,UAAU,CAAC,eAAe,CAAC,gBAAgB,CAAC,sBAAsB,CAAC,mBAAmB,CAAC,2CAA2C,UAAU,CAAC,WAAW,CAAC,iDAAiD,qCAAqC,CAAC,8BAA8B,CAAC,2BAA2B,CAAC,mGAAmG,8BAA8B,CAAC,8BAA8B,WAAW,CAAC,gCAAgC,UAAU,CAAC,mBAAmB,CAAC,4BAA4B,UAAU,CAAC,WAAW,CAAC,0CAA0C,iBAAiB,qBAAqB,CAAC,+BAA+B,cAAc,CAAC,wBAAwB,0BAA0B,CAAC,8BAA8B,YAAY,CAAC,CAAC,gEAAgE,iBAAiB,qBAAqB,CAAC,+BAA+B,cAAc,CAAC,wBAAwB,0BAA0B,CAAC,8BAA8B,YAAY,CAAC,CAAC,mFAAmF,iBAAiB,WAAW,CAAC,uBAAuB,gBAAgB,CAAC,CAAC,6BAA6B,UAAU,CAAC,YAAY,CAAC,qBAAqB,CAAC,sBAAsB,CAAC,kBAAkB,CAAC,iBAAiB,CAAC,mCAAmC,cAAc,CAAC,yBAAyB,oBAAoB,CAAC,4CAA4C,UAAU,CAAC,WAAW,CAAC,kDAAkD,qCAAqC,CAAC,8BAA8B,CAAC,2BAA2B,CAAC,qGAAqG,8BAA8B,CAAC,8CAA8C,gBAAgB,CAAC,6BAA6B,4BAA4B,CAAC,wBAAwB,CAAC,mGAAmG,SAAS,CAAC,6BAA6B,SAAS,CAAC,mCAAmC,SAAS,CAAC,sCAAsC,SAAS,CAAC,WAAW,YAAY,CAAC,aAAa,CAAC,eAAe,CAAC,eAAe,YAAY,CAAC,qBAAqB,CAAC,UAAU,CAAC,WAAW,CAAC,aAAa,CAAC,iBAAiB,CAAC,WAAW,CAAC,aAAa,CAAC,oCAAoC,oBAAoB,CAAC,YAAY,CAAC,UAAU,CAAC,YAAY,CAAC,kBAAkB,CAAC,aAAa,CAAC,uBAAuB,CAAC,uDAAuD,UAAU,CAAC,WAAW,CAAC,6DAA6D,qCAAqC,CAAC,8BAA8B,CAAC,2BAA2B,CAAC,2HAA2H,8BAA8B,CAAC,mFAAmF,oCAAoC,QAAQ,CAAC,CAAC,0CAA0C,eAAe,CAAC,wBAAwB,UAAU,CAAC,wBAAwB,iBAAiB,CAAC,OAAO,CAAC,MAAM,CAAC,OAAO,CAAC,UAAU,CAAC,UAAU,CAAC,UAAU,YAAY,CAAC,aAAa,CAAC,YAAY,CAAC,WAAW,CAAC,oBAAoB,qBAAqB,CAAC,mBAAmB,YAAY,CAAC,aAAa,CAAC,sBAAsB,CAAC,kBAAkB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.visNewVisDialog{max-width:100vw;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='313' height='461' viewBox='0 0 313 461'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath fill='%23F5F7FA' d='M294.009,184.137 C456.386,184.137 588.018,315.77 588.018,478.146 C588.018,640.523 456.386,772.156 294.009,772.156 C131.632,772.156 0,640.523 0,478.146 C0,315.77 131.632,184.137 294.009,184.137 Z M294.009,384.552 C242.318,384.552 200.415,426.456 200.415,478.146 C200.415,529.837 242.318,571.741 294.009,571.741 C345.7,571.741 387.604,529.837 387.604,478.146 C387.604,426.456 345.7,384.552 294.009,384.552 Z'/%3E%3Cpath fill='%23E6EBF2' d='M202.958,365.731 L202.958,380.991 L187.698,380.991 L187.698,365.731 L202.958,365.731 Z M202.958,327.073 L202.958,342.333 L187.698,342.333 L187.698,327.073 L202.958,327.073 Z M243.651,325.038 L243.651,340.298 L228.391,340.298 L228.391,325.038 L243.651,325.038 Z M243.651,286.379 L243.651,301.639 L228.391,301.639 L228.391,286.379 L243.651,286.379 Z M202.958,285.362 L202.958,300.622 L187.698,300.622 L187.698,285.362 L202.958,285.362 Z M284.345,284.345 L284.345,299.605 L269.085,299.605 L269.085,284.345 L284.345,284.345 Z M284.345,245.686 L284.345,260.946 L269.085,260.946 L269.085,245.686 L284.345,245.686 Z M243.651,244.669 L243.651,259.929 L228.391,259.929 L228.391,244.669 L243.651,244.669 Z M202.958,243.651 L202.958,258.911 L187.698,258.911 L187.698,243.651 L202.958,243.651 Z M284.345,203.975 L284.345,219.235 L269.085,219.235 L269.085,203.975 L284.345,203.975 Z M202.958,203.975 L202.958,219.235 L187.698,219.235 L187.698,203.975 L202.958,203.975 Z M243.651,202.958 L243.651,218.218 L228.391,218.218 L228.391,202.958 L243.651,202.958 Z M243.651,163.282 L243.651,178.542 L228.391,178.542 L228.391,163.282 L243.651,163.282 Z M202.958,163.282 L202.958,178.542 L187.698,178.542 L187.698,163.282 L202.958,163.282 Z M284.345,162.265 L284.345,177.525 L269.085,177.525 L269.085,162.265 L284.345,162.265 Z M284.345,122.589 L284.345,137.849 L269.085,137.849 L269.085,122.589 L284.345,122.589 Z M243.651,122.589 L243.651,137.849 L228.391,137.849 L228.391,122.589 L243.651,122.589 Z M202.958,122.589 L202.958,137.849 L187.698,137.849 L187.698,122.589 L202.958,122.589 Z M284.345,81.8954 L284.345,97.1554 L269.085,97.1554 L269.085,81.8954 L284.345,81.8954 Z M243.651,81.8954 L243.651,97.1554 L228.391,97.1554 L228.391,81.8954 L243.651,81.8954 Z M202.958,81.8954 L202.958,97.1554 L187.698,97.1554 L187.698,81.8954 L202.958,81.8954 Z M284.345,41.202 L284.345,56.462 L269.085,56.462 L269.085,41.202 L284.345,41.202 Z M243.651,41.202 L243.651,56.462 L228.391,56.462 L228.391,41.202 L243.651,41.202 Z M284.345,0.508789 L284.345,15.7688 L269.085,15.7688 L269.085,0.508789 L284.345,0.508789 Z'/%3E%3C/g%3E%3C/svg%3E\");background-repeat:no-repeat;background-position:calc(100% + 1px) calc(100% + 1px);background-size:30%}.visNewVisSearchDialog{width:720px;min-height:600px}.visNewVisDialog__body{display:flex;padding:12px 24px 0;min-height:0}.visNewVisDialog__list{min-height:0}.visNewVisDialog__searchWrapper{flex-shrink:0}.visNewVisDialog__typesWrapper{mask-image:linear-gradient(to bottom, rgba(255, 0, 0, 0.1) 0%, red 7.5px, red calc(100% - 7.5px), rgba(255, 0, 0, 0.1) 100%);max-width:400px;min-height:0;margin-top:2px;overflow:hidden}.visNewVisDialog__types{scrollbar-width:thin;width:auto;overflow-y:auto;padding-top:16px;justify-content:center;padding-bottom:16px}.visNewVisDialog__types::-webkit-scrollbar{width:16px;height:16px}.visNewVisDialog__types::-webkit-scrollbar-thumb{background-color:rgba(105,112,125,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.visNewVisDialog__types::-webkit-scrollbar-corner,.visNewVisDialog__types::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}.visNewVisDialog__description{width:320px}.visNewVisDialog__type:disabled{opacity:.2;pointer-events:none}.visNewVisDialog__typeImage{width:24px;height:24px}@media only screen and (max-width: 574px){.visNewVisDialog{background-image:none}.visNewVisDialog__typesWrapper{max-width:none}.visNewVisDialog__types{justify-content:flex-start}.visNewVisDialog__description{display:none}}@media only screen and (min-width: 575px)and (max-width: 767px){.visNewVisDialog{background-image:none}.visNewVisDialog__typesWrapper{max-width:none}.visNewVisDialog__types{justify-content:flex-start}.visNewVisDialog__description{display:none}}@media screen and (-ms-high-contrast: active),screen and (-ms-high-contrast: none){.visNewVisDialog{width:820px}.visNewVisDialog__body{flex-basis:800px}}.visDisabledLabVisualization{width:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}.visDisabledLabVisualization__icon{font-size:28px}.embPanel .visualization{scrollbar-width:thin}.embPanel .visualization::-webkit-scrollbar{width:16px;height:16px}.embPanel .visualization::-webkit-scrollbar-thumb{background-color:rgba(105,112,125,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.embPanel .visualization::-webkit-scrollbar-corner,.embPanel .visualization::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}.embPanel .visualization .visChart__container{overflow:visible}.embPanel .visLegend__toggle{border-bottom-right-radius:0;border-top-left-radius:0}.embPanel_optionsMenuPopover[class*=-isOpen] .visLegend__toggle,.embPanel:hover .visLegend__toggle{opacity:1}.embPanel .visLegend__toggle{opacity:0}.embPanel .visLegend__toggle:focus{opacity:1}.embPanel--editing .visLegend__toggle{opacity:1}.visualize{display:flex;flex:1 1 100%;overflow:hidden}.visualization{display:flex;flex-direction:column;width:100%;height:100%;overflow:auto;position:relative;padding:8px;flex:1 1 100%}.visualization .visChart__container{scrollbar-width:thin;min-height:0;flex:1 1 0;display:flex;flex-direction:row;overflow:auto;transition:opacity .01s}.visualization .visChart__container::-webkit-scrollbar{width:16px;height:16px}.visualization .visChart__container::-webkit-scrollbar-thumb{background-color:rgba(105,112,125,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.visualization .visChart__container::-webkit-scrollbar-corner,.visualization .visChart__container::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}@media screen and (-ms-high-contrast: active),screen and (-ms-high-contrast: none){.visualization .visChart__container{flex:1 0}}.visualization .visChart__container:focus{box-shadow:none}.visualization .loading{opacity:.5}.visualization .spinner{position:absolute;top:40%;left:0;right:0;z-index:20;opacity:.5}.visChart{display:flex;flex:1 1 auto;min-height:0;min-width:0}.visChart--vertical{flex-direction:column}.visChart__spinner{display:flex;flex:1 1 auto;justify-content:center;align-items:center}\n"],"sourceRoot":""}]);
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.visNewVisDialog{max-width:100vw;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='313' height='461' viewBox='0 0 313 461'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath fill='%2318191E' d='M294.009,184.137 C456.386,184.137 588.018,315.77 588.018,478.146 C588.018,640.523 456.386,772.156 294.009,772.156 C131.632,772.156 0,640.523 0,478.146 C0,315.77 131.632,184.137 294.009,184.137 Z M294.009,384.552 C242.318,384.552 200.415,426.456 200.415,478.146 C200.415,529.837 242.318,571.741 294.009,571.741 C345.7,571.741 387.604,529.837 387.604,478.146 C387.604,426.456 345.7,384.552 294.009,384.552 Z'/%3E%3Cpath fill='%2315161B' d='M202.958,365.731 L202.958,380.991 L187.698,380.991 L187.698,365.731 L202.958,365.731 Z M202.958,327.073 L202.958,342.333 L187.698,342.333 L187.698,327.073 L202.958,327.073 Z M243.651,325.038 L243.651,340.298 L228.391,340.298 L228.391,325.038 L243.651,325.038 Z M243.651,286.379 L243.651,301.639 L228.391,301.639 L228.391,286.379 L243.651,286.379 Z M202.958,285.362 L202.958,300.622 L187.698,300.622 L187.698,285.362 L202.958,285.362 Z M284.345,284.345 L284.345,299.605 L269.085,299.605 L269.085,284.345 L284.345,284.345 Z M284.345,245.686 L284.345,260.946 L269.085,260.946 L269.085,245.686 L284.345,245.686 Z M243.651,244.669 L243.651,259.929 L228.391,259.929 L228.391,244.669 L243.651,244.669 Z M202.958,243.651 L202.958,258.911 L187.698,258.911 L187.698,243.651 L202.958,243.651 Z M284.345,203.975 L284.345,219.235 L269.085,219.235 L269.085,203.975 L284.345,203.975 Z M202.958,203.975 L202.958,219.235 L187.698,219.235 L187.698,203.975 L202.958,203.975 Z M243.651,202.958 L243.651,218.218 L228.391,218.218 L228.391,202.958 L243.651,202.958 Z M243.651,163.282 L243.651,178.542 L228.391,178.542 L228.391,163.282 L243.651,163.282 Z M202.958,163.282 L202.958,178.542 L187.698,178.542 L187.698,163.282 L202.958,163.282 Z M284.345,162.265 L284.345,177.525 L269.085,177.525 L269.085,162.265 L284.345,162.265 Z M284.345,122.589 L284.345,137.849 L269.085,137.849 L269.085,122.589 L284.345,122.589 Z M243.651,122.589 L243.651,137.849 L228.391,137.849 L228.391,122.589 L243.651,122.589 Z M202.958,122.589 L202.958,137.849 L187.698,137.849 L187.698,122.589 L202.958,122.589 Z M284.345,81.8954 L284.345,97.1554 L269.085,97.1554 L269.085,81.8954 L284.345,81.8954 Z M243.651,81.8954 L243.651,97.1554 L228.391,97.1554 L228.391,81.8954 L243.651,81.8954 Z M202.958,81.8954 L202.958,97.1554 L187.698,97.1554 L187.698,81.8954 L202.958,81.8954 Z M284.345,41.202 L284.345,56.462 L269.085,56.462 L269.085,41.202 L284.345,41.202 Z M243.651,41.202 L243.651,56.462 L228.391,56.462 L228.391,41.202 L243.651,41.202 Z M284.345,0.508789 L284.345,15.7688 L269.085,15.7688 L269.085,0.508789 L284.345,0.508789 Z'/%3E%3C/g%3E%3C/svg%3E\");background-repeat:no-repeat;background-position:calc(100% + 1px) calc(100% + 1px);background-size:30%}.visNewVisSearchDialog{width:720px;min-height:600px}.visNewVisDialog__body{display:flex;padding:12px 24px 0;min-height:0}.visNewVisDialog__list{min-height:0}.visNewVisDialog__searchWrapper{flex-shrink:0}.visNewVisDialog__typesWrapper{mask-image:linear-gradient(to bottom, rgba(255, 0, 0, 0.1) 0%, red 7.5px, red calc(100% - 7.5px), rgba(255, 0, 0, 0.1) 100%);max-width:400px;min-height:0;margin-top:2px;overflow:hidden}.visNewVisDialog__types{scrollbar-width:thin;width:auto;overflow-y:auto;padding-top:16px;justify-content:center;padding-bottom:16px}.visNewVisDialog__types::-webkit-scrollbar{width:16px;height:16px}.visNewVisDialog__types::-webkit-scrollbar-thumb{background-color:rgba(141,152,163,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.visNewVisDialog__types::-webkit-scrollbar-corner,.visNewVisDialog__types::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}.visNewVisDialog__description{width:320px}.visNewVisDialog__type:disabled{opacity:.2;pointer-events:none}.visNewVisDialog__typeImage{width:24px;height:24px}@media only screen and (max-width: 574px){.visNewVisDialog{background-image:none}.visNewVisDialog__typesWrapper{max-width:none}.visNewVisDialog__types{justify-content:flex-start}.visNewVisDialog__description{display:none}}@media only screen and (min-width: 575px)and (max-width: 767px){.visNewVisDialog{background-image:none}.visNewVisDialog__typesWrapper{max-width:none}.visNewVisDialog__types{justify-content:flex-start}.visNewVisDialog__description{display:none}}@media screen and (-ms-high-contrast: active),screen and (-ms-high-contrast: none){.visNewVisDialog{width:820px}.visNewVisDialog__body{flex-basis:800px}}.visDisabledLabVisualization{width:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}.visDisabledLabVisualization__icon{font-size:31.5px}.embPanel .visualization{scrollbar-width:thin}.embPanel .visualization::-webkit-scrollbar{width:16px;height:16px}.embPanel .visualization::-webkit-scrollbar-thumb{background-color:rgba(141,152,163,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.embPanel .visualization::-webkit-scrollbar-corner,.embPanel .visualization::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}.embPanel .visualization .visChart__container{overflow:visible}.embPanel .visLegend__toggle{border-bottom-right-radius:0;border-top-left-radius:0}.embPanel_optionsMenuPopover[class*=-isOpen] .visLegend__toggle,.embPanel:hover .visLegend__toggle{opacity:1}.embPanel .visLegend__toggle{opacity:0}.embPanel .visLegend__toggle:focus{opacity:1}.embPanel--editing .visLegend__toggle{opacity:1}.visualize{display:flex;flex:1 1 100%;overflow:hidden}.visualization{display:flex;flex-direction:column;width:100%;height:100%;overflow:auto;position:relative;padding:8px;flex:1 1 100%}.visualization .visChart__container{scrollbar-width:thin;min-height:0;flex:1 1 0;display:flex;flex-direction:row;overflow:auto;transition:opacity .01s}.visualization .visChart__container::-webkit-scrollbar{width:16px;height:16px}.visualization .visChart__container::-webkit-scrollbar-thumb{background-color:rgba(141,152,163,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.visualization .visChart__container::-webkit-scrollbar-corner,.visualization .visChart__container::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}@media screen and (-ms-high-contrast: active),screen and (-ms-high-contrast: none){.visualization .visChart__container{flex:1 0}}.visualization .visChart__container:focus{box-shadow:none}.visualization .loading{opacity:.5}.visualization .spinner{position:absolute;top:40%;left:0;right:0;z-index:20;opacity:.5}.visChart{display:flex;flex:1 1 auto;min-height:0;min-width:0}.visChart--vertical{flex-direction:column}.visChart__spinner{display:flex;flex:1 1 auto;justify-content:center;align-items:center}\n", "",{"version":3,"sources":["webpack://./public/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,iBAAiB,eAAe,CAAC,srFAAsrF,CAAC,2BAA2B,CAAC,qDAAqD,CAAC,mBAAmB,CAAC,uBAAuB,WAAW,CAAC,gBAAgB,CAAC,uBAAuB,YAAY,CAAC,mBAAmB,CAAC,YAAY,CAAC,uBAAuB,YAAY,CAAC,gCAAgC,aAAa,CAAC,+BAA+B,4HAA4H,CAAC,eAAe,CAAC,YAAY,CAAC,cAAc,CAAC,eAAe,CAAC,wBAAwB,oBAAoB,CAAC,UAAU,CAAC,eAAe,CAAC,gBAAgB,CAAC,sBAAsB,CAAC,mBAAmB,CAAC,2CAA2C,UAAU,CAAC,WAAW,CAAC,iDAAiD,qCAAqC,CAAC,8BAA8B,CAAC,2BAA2B,CAAC,mGAAmG,8BAA8B,CAAC,8BAA8B,WAAW,CAAC,gCAAgC,UAAU,CAAC,mBAAmB,CAAC,4BAA4B,UAAU,CAAC,WAAW,CAAC,0CAA0C,iBAAiB,qBAAqB,CAAC,+BAA+B,cAAc,CAAC,wBAAwB,0BAA0B,CAAC,8BAA8B,YAAY,CAAC,CAAC,gEAAgE,iBAAiB,qBAAqB,CAAC,+BAA+B,cAAc,CAAC,wBAAwB,0BAA0B,CAAC,8BAA8B,YAAY,CAAC,CAAC,mFAAmF,iBAAiB,WAAW,CAAC,uBAAuB,gBAAgB,CAAC,CAAC,6BAA6B,UAAU,CAAC,YAAY,CAAC,qBAAqB,CAAC,sBAAsB,CAAC,kBAAkB,CAAC,iBAAiB,CAAC,mCAAmC,gBAAgB,CAAC,yBAAyB,oBAAoB,CAAC,4CAA4C,UAAU,CAAC,WAAW,CAAC,kDAAkD,qCAAqC,CAAC,8BAA8B,CAAC,2BAA2B,CAAC,qGAAqG,8BAA8B,CAAC,8CAA8C,gBAAgB,CAAC,6BAA6B,4BAA4B,CAAC,wBAAwB,CAAC,mGAAmG,SAAS,CAAC,6BAA6B,SAAS,CAAC,mCAAmC,SAAS,CAAC,sCAAsC,SAAS,CAAC,WAAW,YAAY,CAAC,aAAa,CAAC,eAAe,CAAC,eAAe,YAAY,CAAC,qBAAqB,CAAC,UAAU,CAAC,WAAW,CAAC,aAAa,CAAC,iBAAiB,CAAC,WAAW,CAAC,aAAa,CAAC,oCAAoC,oBAAoB,CAAC,YAAY,CAAC,UAAU,CAAC,YAAY,CAAC,kBAAkB,CAAC,aAAa,CAAC,uBAAuB,CAAC,uDAAuD,UAAU,CAAC,WAAW,CAAC,6DAA6D,qCAAqC,CAAC,8BAA8B,CAAC,2BAA2B,CAAC,2HAA2H,8BAA8B,CAAC,mFAAmF,oCAAoC,QAAQ,CAAC,CAAC,0CAA0C,eAAe,CAAC,wBAAwB,UAAU,CAAC,wBAAwB,iBAAiB,CAAC,OAAO,CAAC,MAAM,CAAC,OAAO,CAAC,UAAU,CAAC,UAAU,CAAC,UAAU,YAAY,CAAC,aAAa,CAAC,YAAY,CAAC,WAAW,CAAC,oBAAoB,qBAAqB,CAAC,mBAAmB,YAAY,CAAC,aAAa,CAAC,sBAAsB,CAAC,kBAAkB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.visNewVisDialog{max-width:100vw;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='313' height='461' viewBox='0 0 313 461'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath fill='%2318191E' d='M294.009,184.137 C456.386,184.137 588.018,315.77 588.018,478.146 C588.018,640.523 456.386,772.156 294.009,772.156 C131.632,772.156 0,640.523 0,478.146 C0,315.77 131.632,184.137 294.009,184.137 Z M294.009,384.552 C242.318,384.552 200.415,426.456 200.415,478.146 C200.415,529.837 242.318,571.741 294.009,571.741 C345.7,571.741 387.604,529.837 387.604,478.146 C387.604,426.456 345.7,384.552 294.009,384.552 Z'/%3E%3Cpath fill='%2315161B' d='M202.958,365.731 L202.958,380.991 L187.698,380.991 L187.698,365.731 L202.958,365.731 Z M202.958,327.073 L202.958,342.333 L187.698,342.333 L187.698,327.073 L202.958,327.073 Z M243.651,325.038 L243.651,340.298 L228.391,340.298 L228.391,325.038 L243.651,325.038 Z M243.651,286.379 L243.651,301.639 L228.391,301.639 L228.391,286.379 L243.651,286.379 Z M202.958,285.362 L202.958,300.622 L187.698,300.622 L187.698,285.362 L202.958,285.362 Z M284.345,284.345 L284.345,299.605 L269.085,299.605 L269.085,284.345 L284.345,284.345 Z M284.345,245.686 L284.345,260.946 L269.085,260.946 L269.085,245.686 L284.345,245.686 Z M243.651,244.669 L243.651,259.929 L228.391,259.929 L228.391,244.669 L243.651,244.669 Z M202.958,243.651 L202.958,258.911 L187.698,258.911 L187.698,243.651 L202.958,243.651 Z M284.345,203.975 L284.345,219.235 L269.085,219.235 L269.085,203.975 L284.345,203.975 Z M202.958,203.975 L202.958,219.235 L187.698,219.235 L187.698,203.975 L202.958,203.975 Z M243.651,202.958 L243.651,218.218 L228.391,218.218 L228.391,202.958 L243.651,202.958 Z M243.651,163.282 L243.651,178.542 L228.391,178.542 L228.391,163.282 L243.651,163.282 Z M202.958,163.282 L202.958,178.542 L187.698,178.542 L187.698,163.282 L202.958,163.282 Z M284.345,162.265 L284.345,177.525 L269.085,177.525 L269.085,162.265 L284.345,162.265 Z M284.345,122.589 L284.345,137.849 L269.085,137.849 L269.085,122.589 L284.345,122.589 Z M243.651,122.589 L243.651,137.849 L228.391,137.849 L228.391,122.589 L243.651,122.589 Z M202.958,122.589 L202.958,137.849 L187.698,137.849 L187.698,122.589 L202.958,122.589 Z M284.345,81.8954 L284.345,97.1554 L269.085,97.1554 L269.085,81.8954 L284.345,81.8954 Z M243.651,81.8954 L243.651,97.1554 L228.391,97.1554 L228.391,81.8954 L243.651,81.8954 Z M202.958,81.8954 L202.958,97.1554 L187.698,97.1554 L187.698,81.8954 L202.958,81.8954 Z M284.345,41.202 L284.345,56.462 L269.085,56.462 L269.085,41.202 L284.345,41.202 Z M243.651,41.202 L243.651,56.462 L228.391,56.462 L228.391,41.202 L243.651,41.202 Z M284.345,0.508789 L284.345,15.7688 L269.085,15.7688 L269.085,0.508789 L284.345,0.508789 Z'/%3E%3C/g%3E%3C/svg%3E\");background-repeat:no-repeat;background-position:calc(100% + 1px) calc(100% + 1px);background-size:30%}.visNewVisSearchDialog{width:720px;min-height:600px}.visNewVisDialog__body{display:flex;padding:12px 24px 0;min-height:0}.visNewVisDialog__list{min-height:0}.visNewVisDialog__searchWrapper{flex-shrink:0}.visNewVisDialog__typesWrapper{mask-image:linear-gradient(to bottom, rgba(255, 0, 0, 0.1) 0%, red 7.5px, red calc(100% - 7.5px), rgba(255, 0, 0, 0.1) 100%);max-width:400px;min-height:0;margin-top:2px;overflow:hidden}.visNewVisDialog__types{scrollbar-width:thin;width:auto;overflow-y:auto;padding-top:16px;justify-content:center;padding-bottom:16px}.visNewVisDialog__types::-webkit-scrollbar{width:16px;height:16px}.visNewVisDialog__types::-webkit-scrollbar-thumb{background-color:rgba(141,152,163,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.visNewVisDialog__types::-webkit-scrollbar-corner,.visNewVisDialog__types::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}.visNewVisDialog__description{width:320px}.visNewVisDialog__type:disabled{opacity:.2;pointer-events:none}.visNewVisDialog__typeImage{width:24px;height:24px}@media only screen and (max-width: 574px){.visNewVisDialog{background-image:none}.visNewVisDialog__typesWrapper{max-width:none}.visNewVisDialog__types{justify-content:flex-start}.visNewVisDialog__description{display:none}}@media only screen and (min-width: 575px)and (max-width: 767px){.visNewVisDialog{background-image:none}.visNewVisDialog__typesWrapper{max-width:none}.visNewVisDialog__types{justify-content:flex-start}.visNewVisDialog__description{display:none}}@media screen and (-ms-high-contrast: active),screen and (-ms-high-contrast: none){.visNewVisDialog{width:820px}.visNewVisDialog__body{flex-basis:800px}}.visDisabledLabVisualization{width:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}.visDisabledLabVisualization__icon{font-size:31.5px}.embPanel .visualization{scrollbar-width:thin}.embPanel .visualization::-webkit-scrollbar{width:16px;height:16px}.embPanel .visualization::-webkit-scrollbar-thumb{background-color:rgba(141,152,163,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.embPanel .visualization::-webkit-scrollbar-corner,.embPanel .visualization::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}.embPanel .visualization .visChart__container{overflow:visible}.embPanel .visLegend__toggle{border-bottom-right-radius:0;border-top-left-radius:0}.embPanel_optionsMenuPopover[class*=-isOpen] .visLegend__toggle,.embPanel:hover .visLegend__toggle{opacity:1}.embPanel .visLegend__toggle{opacity:0}.embPanel .visLegend__toggle:focus{opacity:1}.embPanel--editing .visLegend__toggle{opacity:1}.visualize{display:flex;flex:1 1 100%;overflow:hidden}.visualization{display:flex;flex-direction:column;width:100%;height:100%;overflow:auto;position:relative;padding:8px;flex:1 1 100%}.visualization .visChart__container{scrollbar-width:thin;min-height:0;flex:1 1 0;display:flex;flex-direction:row;overflow:auto;transition:opacity .01s}.visualization .visChart__container::-webkit-scrollbar{width:16px;height:16px}.visualization .visChart__container::-webkit-scrollbar-thumb{background-color:rgba(141,152,163,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.visualization .visChart__container::-webkit-scrollbar-corner,.visualization .visChart__container::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}@media screen and (-ms-high-contrast: active),screen and (-ms-high-contrast: none){.visualization .visChart__container{flex:1 0}}.visualization .visChart__container:focus{box-shadow:none}.visualization .loading{opacity:.5}.visualization .spinner{position:absolute;top:40%;left:0;right:0;z-index:20;opacity:.5}.visChart{display:flex;flex:1 1 auto;min-height:0;min-width:0}.visChart--vertical{flex-direction:column}.visChart__spinner{display:flex;flex:1 1 auto;justify-content:center;align-items:center}\n"],"sourceRoot":""}]);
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
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.visNewVisDialog{max-width:100vw;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='313' height='461' viewBox='0 0 313 461'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath fill='%23F5F7FA' d='M294.009,184.137 C456.386,184.137 588.018,315.77 588.018,478.146 C588.018,640.523 456.386,772.156 294.009,772.156 C131.632,772.156 0,640.523 0,478.146 C0,315.77 131.632,184.137 294.009,184.137 Z M294.009,384.552 C242.318,384.552 200.415,426.456 200.415,478.146 C200.415,529.837 242.318,571.741 294.009,571.741 C345.7,571.741 387.604,529.837 387.604,478.146 C387.604,426.456 345.7,384.552 294.009,384.552 Z'/%3E%3Cpath fill='%23E6EBF2' d='M202.958,365.731 L202.958,380.991 L187.698,380.991 L187.698,365.731 L202.958,365.731 Z M202.958,327.073 L202.958,342.333 L187.698,342.333 L187.698,327.073 L202.958,327.073 Z M243.651,325.038 L243.651,340.298 L228.391,340.298 L228.391,325.038 L243.651,325.038 Z M243.651,286.379 L243.651,301.639 L228.391,301.639 L228.391,286.379 L243.651,286.379 Z M202.958,285.362 L202.958,300.622 L187.698,300.622 L187.698,285.362 L202.958,285.362 Z M284.345,284.345 L284.345,299.605 L269.085,299.605 L269.085,284.345 L284.345,284.345 Z M284.345,245.686 L284.345,260.946 L269.085,260.946 L269.085,245.686 L284.345,245.686 Z M243.651,244.669 L243.651,259.929 L228.391,259.929 L228.391,244.669 L243.651,244.669 Z M202.958,243.651 L202.958,258.911 L187.698,258.911 L187.698,243.651 L202.958,243.651 Z M284.345,203.975 L284.345,219.235 L269.085,219.235 L269.085,203.975 L284.345,203.975 Z M202.958,203.975 L202.958,219.235 L187.698,219.235 L187.698,203.975 L202.958,203.975 Z M243.651,202.958 L243.651,218.218 L228.391,218.218 L228.391,202.958 L243.651,202.958 Z M243.651,163.282 L243.651,178.542 L228.391,178.542 L228.391,163.282 L243.651,163.282 Z M202.958,163.282 L202.958,178.542 L187.698,178.542 L187.698,163.282 L202.958,163.282 Z M284.345,162.265 L284.345,177.525 L269.085,177.525 L269.085,162.265 L284.345,162.265 Z M284.345,122.589 L284.345,137.849 L269.085,137.849 L269.085,122.589 L284.345,122.589 Z M243.651,122.589 L243.651,137.849 L228.391,137.849 L228.391,122.589 L243.651,122.589 Z M202.958,122.589 L202.958,137.849 L187.698,137.849 L187.698,122.589 L202.958,122.589 Z M284.345,81.8954 L284.345,97.1554 L269.085,97.1554 L269.085,81.8954 L284.345,81.8954 Z M243.651,81.8954 L243.651,97.1554 L228.391,97.1554 L228.391,81.8954 L243.651,81.8954 Z M202.958,81.8954 L202.958,97.1554 L187.698,97.1554 L187.698,81.8954 L202.958,81.8954 Z M284.345,41.202 L284.345,56.462 L269.085,56.462 L269.085,41.202 L284.345,41.202 Z M243.651,41.202 L243.651,56.462 L228.391,56.462 L228.391,41.202 L243.651,41.202 Z M284.345,0.508789 L284.345,15.7688 L269.085,15.7688 L269.085,0.508789 L284.345,0.508789 Z'/%3E%3C/g%3E%3C/svg%3E\");background-repeat:no-repeat;background-position:calc(100% + 1px) calc(100% + 1px);background-size:30%}.visNewVisSearchDialog{width:720px;min-height:600px}.visNewVisDialog__body{display:flex;padding:12px 24px 0;min-height:0}.visNewVisDialog__list{min-height:0}.visNewVisDialog__searchWrapper{flex-shrink:0}.visNewVisDialog__typesWrapper{mask-image:linear-gradient(to bottom, rgba(255, 0, 0, 0.1) 0%, red 7.5px, red calc(100% - 7.5px), rgba(255, 0, 0, 0.1) 100%);max-width:400px;min-height:0;margin-top:2px;overflow:hidden}.visNewVisDialog__types{scrollbar-width:thin;width:auto;overflow-y:auto;padding-top:16px;justify-content:center;padding-bottom:16px}.visNewVisDialog__types::-webkit-scrollbar{width:16px;height:16px}.visNewVisDialog__types::-webkit-scrollbar-thumb{background-color:rgba(90,104,117,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.visNewVisDialog__types::-webkit-scrollbar-corner,.visNewVisDialog__types::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}.visNewVisDialog__description{width:320px}.visNewVisDialog__type:disabled{opacity:.2;pointer-events:none}.visNewVisDialog__typeImage{width:24px;height:24px}@media only screen and (max-width: 574px){.visNewVisDialog{background-image:none}.visNewVisDialog__typesWrapper{max-width:none}.visNewVisDialog__types{justify-content:flex-start}.visNewVisDialog__description{display:none}}@media only screen and (min-width: 575px)and (max-width: 767px){.visNewVisDialog{background-image:none}.visNewVisDialog__typesWrapper{max-width:none}.visNewVisDialog__types{justify-content:flex-start}.visNewVisDialog__description{display:none}}@media screen and (-ms-high-contrast: active),screen and (-ms-high-contrast: none){.visNewVisDialog{width:820px}.visNewVisDialog__body{flex-basis:800px}}.visDisabledLabVisualization{width:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}.visDisabledLabVisualization__icon{font-size:31.5px}.embPanel .visualization{scrollbar-width:thin}.embPanel .visualization::-webkit-scrollbar{width:16px;height:16px}.embPanel .visualization::-webkit-scrollbar-thumb{background-color:rgba(90,104,117,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.embPanel .visualization::-webkit-scrollbar-corner,.embPanel .visualization::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}.embPanel .visualization .visChart__container{overflow:visible}.embPanel .visLegend__toggle{border-bottom-right-radius:0;border-top-left-radius:0}.embPanel_optionsMenuPopover[class*=-isOpen] .visLegend__toggle,.embPanel:hover .visLegend__toggle{opacity:1}.embPanel .visLegend__toggle{opacity:0}.embPanel .visLegend__toggle:focus{opacity:1}.embPanel--editing .visLegend__toggle{opacity:1}.visualize{display:flex;flex:1 1 100%;overflow:hidden}.visualization{display:flex;flex-direction:column;width:100%;height:100%;overflow:auto;position:relative;padding:8px;flex:1 1 100%}.visualization .visChart__container{scrollbar-width:thin;min-height:0;flex:1 1 0;display:flex;flex-direction:row;overflow:auto;transition:opacity .01s}.visualization .visChart__container::-webkit-scrollbar{width:16px;height:16px}.visualization .visChart__container::-webkit-scrollbar-thumb{background-color:rgba(90,104,117,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.visualization .visChart__container::-webkit-scrollbar-corner,.visualization .visChart__container::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}@media screen and (-ms-high-contrast: active),screen and (-ms-high-contrast: none){.visualization .visChart__container{flex:1 0}}.visualization .visChart__container:focus{box-shadow:none}.visualization .loading{opacity:.5}.visualization .spinner{position:absolute;top:40%;left:0;right:0;z-index:20;opacity:.5}.visChart{display:flex;flex:1 1 auto;min-height:0;min-width:0}.visChart--vertical{flex-direction:column}.visChart__spinner{display:flex;flex:1 1 auto;justify-content:center;align-items:center}\n", "",{"version":3,"sources":["webpack://./public/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,iBAAiB,eAAe,CAAC,srFAAsrF,CAAC,2BAA2B,CAAC,qDAAqD,CAAC,mBAAmB,CAAC,uBAAuB,WAAW,CAAC,gBAAgB,CAAC,uBAAuB,YAAY,CAAC,mBAAmB,CAAC,YAAY,CAAC,uBAAuB,YAAY,CAAC,gCAAgC,aAAa,CAAC,+BAA+B,4HAA4H,CAAC,eAAe,CAAC,YAAY,CAAC,cAAc,CAAC,eAAe,CAAC,wBAAwB,oBAAoB,CAAC,UAAU,CAAC,eAAe,CAAC,gBAAgB,CAAC,sBAAsB,CAAC,mBAAmB,CAAC,2CAA2C,UAAU,CAAC,WAAW,CAAC,iDAAiD,oCAAoC,CAAC,8BAA8B,CAAC,2BAA2B,CAAC,mGAAmG,8BAA8B,CAAC,8BAA8B,WAAW,CAAC,gCAAgC,UAAU,CAAC,mBAAmB,CAAC,4BAA4B,UAAU,CAAC,WAAW,CAAC,0CAA0C,iBAAiB,qBAAqB,CAAC,+BAA+B,cAAc,CAAC,wBAAwB,0BAA0B,CAAC,8BAA8B,YAAY,CAAC,CAAC,gEAAgE,iBAAiB,qBAAqB,CAAC,+BAA+B,cAAc,CAAC,wBAAwB,0BAA0B,CAAC,8BAA8B,YAAY,CAAC,CAAC,mFAAmF,iBAAiB,WAAW,CAAC,uBAAuB,gBAAgB,CAAC,CAAC,6BAA6B,UAAU,CAAC,YAAY,CAAC,qBAAqB,CAAC,sBAAsB,CAAC,kBAAkB,CAAC,iBAAiB,CAAC,mCAAmC,gBAAgB,CAAC,yBAAyB,oBAAoB,CAAC,4CAA4C,UAAU,CAAC,WAAW,CAAC,kDAAkD,oCAAoC,CAAC,8BAA8B,CAAC,2BAA2B,CAAC,qGAAqG,8BAA8B,CAAC,8CAA8C,gBAAgB,CAAC,6BAA6B,4BAA4B,CAAC,wBAAwB,CAAC,mGAAmG,SAAS,CAAC,6BAA6B,SAAS,CAAC,mCAAmC,SAAS,CAAC,sCAAsC,SAAS,CAAC,WAAW,YAAY,CAAC,aAAa,CAAC,eAAe,CAAC,eAAe,YAAY,CAAC,qBAAqB,CAAC,UAAU,CAAC,WAAW,CAAC,aAAa,CAAC,iBAAiB,CAAC,WAAW,CAAC,aAAa,CAAC,oCAAoC,oBAAoB,CAAC,YAAY,CAAC,UAAU,CAAC,YAAY,CAAC,kBAAkB,CAAC,aAAa,CAAC,uBAAuB,CAAC,uDAAuD,UAAU,CAAC,WAAW,CAAC,6DAA6D,oCAAoC,CAAC,8BAA8B,CAAC,2BAA2B,CAAC,2HAA2H,8BAA8B,CAAC,mFAAmF,oCAAoC,QAAQ,CAAC,CAAC,0CAA0C,eAAe,CAAC,wBAAwB,UAAU,CAAC,wBAAwB,iBAAiB,CAAC,OAAO,CAAC,MAAM,CAAC,OAAO,CAAC,UAAU,CAAC,UAAU,CAAC,UAAU,YAAY,CAAC,aAAa,CAAC,YAAY,CAAC,WAAW,CAAC,oBAAoB,qBAAqB,CAAC,mBAAmB,YAAY,CAAC,aAAa,CAAC,sBAAsB,CAAC,kBAAkB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.visNewVisDialog{max-width:100vw;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='313' height='461' viewBox='0 0 313 461'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cpath fill='%23F5F7FA' d='M294.009,184.137 C456.386,184.137 588.018,315.77 588.018,478.146 C588.018,640.523 456.386,772.156 294.009,772.156 C131.632,772.156 0,640.523 0,478.146 C0,315.77 131.632,184.137 294.009,184.137 Z M294.009,384.552 C242.318,384.552 200.415,426.456 200.415,478.146 C200.415,529.837 242.318,571.741 294.009,571.741 C345.7,571.741 387.604,529.837 387.604,478.146 C387.604,426.456 345.7,384.552 294.009,384.552 Z'/%3E%3Cpath fill='%23E6EBF2' d='M202.958,365.731 L202.958,380.991 L187.698,380.991 L187.698,365.731 L202.958,365.731 Z M202.958,327.073 L202.958,342.333 L187.698,342.333 L187.698,327.073 L202.958,327.073 Z M243.651,325.038 L243.651,340.298 L228.391,340.298 L228.391,325.038 L243.651,325.038 Z M243.651,286.379 L243.651,301.639 L228.391,301.639 L228.391,286.379 L243.651,286.379 Z M202.958,285.362 L202.958,300.622 L187.698,300.622 L187.698,285.362 L202.958,285.362 Z M284.345,284.345 L284.345,299.605 L269.085,299.605 L269.085,284.345 L284.345,284.345 Z M284.345,245.686 L284.345,260.946 L269.085,260.946 L269.085,245.686 L284.345,245.686 Z M243.651,244.669 L243.651,259.929 L228.391,259.929 L228.391,244.669 L243.651,244.669 Z M202.958,243.651 L202.958,258.911 L187.698,258.911 L187.698,243.651 L202.958,243.651 Z M284.345,203.975 L284.345,219.235 L269.085,219.235 L269.085,203.975 L284.345,203.975 Z M202.958,203.975 L202.958,219.235 L187.698,219.235 L187.698,203.975 L202.958,203.975 Z M243.651,202.958 L243.651,218.218 L228.391,218.218 L228.391,202.958 L243.651,202.958 Z M243.651,163.282 L243.651,178.542 L228.391,178.542 L228.391,163.282 L243.651,163.282 Z M202.958,163.282 L202.958,178.542 L187.698,178.542 L187.698,163.282 L202.958,163.282 Z M284.345,162.265 L284.345,177.525 L269.085,177.525 L269.085,162.265 L284.345,162.265 Z M284.345,122.589 L284.345,137.849 L269.085,137.849 L269.085,122.589 L284.345,122.589 Z M243.651,122.589 L243.651,137.849 L228.391,137.849 L228.391,122.589 L243.651,122.589 Z M202.958,122.589 L202.958,137.849 L187.698,137.849 L187.698,122.589 L202.958,122.589 Z M284.345,81.8954 L284.345,97.1554 L269.085,97.1554 L269.085,81.8954 L284.345,81.8954 Z M243.651,81.8954 L243.651,97.1554 L228.391,97.1554 L228.391,81.8954 L243.651,81.8954 Z M202.958,81.8954 L202.958,97.1554 L187.698,97.1554 L187.698,81.8954 L202.958,81.8954 Z M284.345,41.202 L284.345,56.462 L269.085,56.462 L269.085,41.202 L284.345,41.202 Z M243.651,41.202 L243.651,56.462 L228.391,56.462 L228.391,41.202 L243.651,41.202 Z M284.345,0.508789 L284.345,15.7688 L269.085,15.7688 L269.085,0.508789 L284.345,0.508789 Z'/%3E%3C/g%3E%3C/svg%3E\");background-repeat:no-repeat;background-position:calc(100% + 1px) calc(100% + 1px);background-size:30%}.visNewVisSearchDialog{width:720px;min-height:600px}.visNewVisDialog__body{display:flex;padding:12px 24px 0;min-height:0}.visNewVisDialog__list{min-height:0}.visNewVisDialog__searchWrapper{flex-shrink:0}.visNewVisDialog__typesWrapper{mask-image:linear-gradient(to bottom, rgba(255, 0, 0, 0.1) 0%, red 7.5px, red calc(100% - 7.5px), rgba(255, 0, 0, 0.1) 100%);max-width:400px;min-height:0;margin-top:2px;overflow:hidden}.visNewVisDialog__types{scrollbar-width:thin;width:auto;overflow-y:auto;padding-top:16px;justify-content:center;padding-bottom:16px}.visNewVisDialog__types::-webkit-scrollbar{width:16px;height:16px}.visNewVisDialog__types::-webkit-scrollbar-thumb{background-color:rgba(90,104,117,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.visNewVisDialog__types::-webkit-scrollbar-corner,.visNewVisDialog__types::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}.visNewVisDialog__description{width:320px}.visNewVisDialog__type:disabled{opacity:.2;pointer-events:none}.visNewVisDialog__typeImage{width:24px;height:24px}@media only screen and (max-width: 574px){.visNewVisDialog{background-image:none}.visNewVisDialog__typesWrapper{max-width:none}.visNewVisDialog__types{justify-content:flex-start}.visNewVisDialog__description{display:none}}@media only screen and (min-width: 575px)and (max-width: 767px){.visNewVisDialog{background-image:none}.visNewVisDialog__typesWrapper{max-width:none}.visNewVisDialog__types{justify-content:flex-start}.visNewVisDialog__description{display:none}}@media screen and (-ms-high-contrast: active),screen and (-ms-high-contrast: none){.visNewVisDialog{width:820px}.visNewVisDialog__body{flex-basis:800px}}.visDisabledLabVisualization{width:100%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center}.visDisabledLabVisualization__icon{font-size:31.5px}.embPanel .visualization{scrollbar-width:thin}.embPanel .visualization::-webkit-scrollbar{width:16px;height:16px}.embPanel .visualization::-webkit-scrollbar-thumb{background-color:rgba(90,104,117,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.embPanel .visualization::-webkit-scrollbar-corner,.embPanel .visualization::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}.embPanel .visualization .visChart__container{overflow:visible}.embPanel .visLegend__toggle{border-bottom-right-radius:0;border-top-left-radius:0}.embPanel_optionsMenuPopover[class*=-isOpen] .visLegend__toggle,.embPanel:hover .visLegend__toggle{opacity:1}.embPanel .visLegend__toggle{opacity:0}.embPanel .visLegend__toggle:focus{opacity:1}.embPanel--editing .visLegend__toggle{opacity:1}.visualize{display:flex;flex:1 1 100%;overflow:hidden}.visualization{display:flex;flex-direction:column;width:100%;height:100%;overflow:auto;position:relative;padding:8px;flex:1 1 100%}.visualization .visChart__container{scrollbar-width:thin;min-height:0;flex:1 1 0;display:flex;flex-direction:row;overflow:auto;transition:opacity .01s}.visualization .visChart__container::-webkit-scrollbar{width:16px;height:16px}.visualization .visChart__container::-webkit-scrollbar-thumb{background-color:rgba(90,104,117,.5);border:6px solid rgba(0,0,0,0);background-clip:content-box}.visualization .visChart__container::-webkit-scrollbar-corner,.visualization .visChart__container::-webkit-scrollbar-track{background-color:rgba(0,0,0,0)}@media screen and (-ms-high-contrast: active),screen and (-ms-high-contrast: none){.visualization .visChart__container{flex:1 0}}.visualization .visChart__container:focus{box-shadow:none}.visualization .loading{opacity:.5}.visualization .spinner{position:absolute;top:40%;left:0;right:0;z-index:20;opacity:.5}.visChart{display:flex;flex:1 1 auto;min-height:0;min-width:0}.visChart--vertical{flex-direction:column}.visChart__spinner{display:flex;flex:1 1 auto;justify-content:center;align-items:center}\n"],"sourceRoot":""}]);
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

/***/ "../../../node_modules/lodash/_Hash.js":
/*!***********************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_Hash.js ***!
  \***********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var hashClear = __webpack_require__(/*! ./_hashClear */ "../../../node_modules/lodash/_hashClear.js"),
    hashDelete = __webpack_require__(/*! ./_hashDelete */ "../../../node_modules/lodash/_hashDelete.js"),
    hashGet = __webpack_require__(/*! ./_hashGet */ "../../../node_modules/lodash/_hashGet.js"),
    hashHas = __webpack_require__(/*! ./_hashHas */ "../../../node_modules/lodash/_hashHas.js"),
    hashSet = __webpack_require__(/*! ./_hashSet */ "../../../node_modules/lodash/_hashSet.js");

/**
 * Creates a hash object.
 *
 * @private
 * @constructor
 * @param {Array} [entries] The key-value pairs to cache.
 */
function Hash(entries) {
  var index = -1,
      length = entries == null ? 0 : entries.length;

  this.clear();
  while (++index < length) {
    var entry = entries[index];
    this.set(entry[0], entry[1]);
  }
}

// Add methods to `Hash`.
Hash.prototype.clear = hashClear;
Hash.prototype['delete'] = hashDelete;
Hash.prototype.get = hashGet;
Hash.prototype.has = hashHas;
Hash.prototype.set = hashSet;

module.exports = Hash;


/***/ }),

/***/ "../../../node_modules/lodash/_ListCache.js":
/*!****************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_ListCache.js ***!
  \****************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var listCacheClear = __webpack_require__(/*! ./_listCacheClear */ "../../../node_modules/lodash/_listCacheClear.js"),
    listCacheDelete = __webpack_require__(/*! ./_listCacheDelete */ "../../../node_modules/lodash/_listCacheDelete.js"),
    listCacheGet = __webpack_require__(/*! ./_listCacheGet */ "../../../node_modules/lodash/_listCacheGet.js"),
    listCacheHas = __webpack_require__(/*! ./_listCacheHas */ "../../../node_modules/lodash/_listCacheHas.js"),
    listCacheSet = __webpack_require__(/*! ./_listCacheSet */ "../../../node_modules/lodash/_listCacheSet.js");

/**
 * Creates an list cache object.
 *
 * @private
 * @constructor
 * @param {Array} [entries] The key-value pairs to cache.
 */
function ListCache(entries) {
  var index = -1,
      length = entries == null ? 0 : entries.length;

  this.clear();
  while (++index < length) {
    var entry = entries[index];
    this.set(entry[0], entry[1]);
  }
}

// Add methods to `ListCache`.
ListCache.prototype.clear = listCacheClear;
ListCache.prototype['delete'] = listCacheDelete;
ListCache.prototype.get = listCacheGet;
ListCache.prototype.has = listCacheHas;
ListCache.prototype.set = listCacheSet;

module.exports = ListCache;


/***/ }),

/***/ "../../../node_modules/lodash/_Map.js":
/*!**********************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_Map.js ***!
  \**********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var getNative = __webpack_require__(/*! ./_getNative */ "../../../node_modules/lodash/_getNative.js"),
    root = __webpack_require__(/*! ./_root */ "../../../node_modules/lodash/_root.js");

/* Built-in method references that are verified to be native. */
var Map = getNative(root, 'Map');

module.exports = Map;


/***/ }),

/***/ "../../../node_modules/lodash/_MapCache.js":
/*!***************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_MapCache.js ***!
  \***************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var mapCacheClear = __webpack_require__(/*! ./_mapCacheClear */ "../../../node_modules/lodash/_mapCacheClear.js"),
    mapCacheDelete = __webpack_require__(/*! ./_mapCacheDelete */ "../../../node_modules/lodash/_mapCacheDelete.js"),
    mapCacheGet = __webpack_require__(/*! ./_mapCacheGet */ "../../../node_modules/lodash/_mapCacheGet.js"),
    mapCacheHas = __webpack_require__(/*! ./_mapCacheHas */ "../../../node_modules/lodash/_mapCacheHas.js"),
    mapCacheSet = __webpack_require__(/*! ./_mapCacheSet */ "../../../node_modules/lodash/_mapCacheSet.js");

/**
 * Creates a map cache object to store key-value pairs.
 *
 * @private
 * @constructor
 * @param {Array} [entries] The key-value pairs to cache.
 */
function MapCache(entries) {
  var index = -1,
      length = entries == null ? 0 : entries.length;

  this.clear();
  while (++index < length) {
    var entry = entries[index];
    this.set(entry[0], entry[1]);
  }
}

// Add methods to `MapCache`.
MapCache.prototype.clear = mapCacheClear;
MapCache.prototype['delete'] = mapCacheDelete;
MapCache.prototype.get = mapCacheGet;
MapCache.prototype.has = mapCacheHas;
MapCache.prototype.set = mapCacheSet;

module.exports = MapCache;


/***/ }),

/***/ "../../../node_modules/lodash/_Symbol.js":
/*!*************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_Symbol.js ***!
  \*************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var root = __webpack_require__(/*! ./_root */ "../../../node_modules/lodash/_root.js");

/** Built-in value references. */
var Symbol = root.Symbol;

module.exports = Symbol;


/***/ }),

/***/ "../../../node_modules/lodash/_arrayMap.js":
/*!***************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_arrayMap.js ***!
  \***************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

/**
 * A specialized version of `_.map` for arrays without support for iteratee
 * shorthands.
 *
 * @private
 * @param {Array} [array] The array to iterate over.
 * @param {Function} iteratee The function invoked per iteration.
 * @returns {Array} Returns the new mapped array.
 */
function arrayMap(array, iteratee) {
  var index = -1,
      length = array == null ? 0 : array.length,
      result = Array(length);

  while (++index < length) {
    result[index] = iteratee(array[index], index, array);
  }
  return result;
}

module.exports = arrayMap;


/***/ }),

/***/ "../../../node_modules/lodash/_assignValue.js":
/*!******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_assignValue.js ***!
  \******************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var baseAssignValue = __webpack_require__(/*! ./_baseAssignValue */ "../../../node_modules/lodash/_baseAssignValue.js"),
    eq = __webpack_require__(/*! ./eq */ "../../../node_modules/lodash/eq.js");

/** Used for built-in method references. */
var objectProto = Object.prototype;

/** Used to check objects for own properties. */
var hasOwnProperty = objectProto.hasOwnProperty;

/**
 * Assigns `value` to `key` of `object` if the existing value is not equivalent
 * using [`SameValueZero`](http://ecma-international.org/ecma-262/7.0/#sec-samevaluezero)
 * for equality comparisons.
 *
 * @private
 * @param {Object} object The object to modify.
 * @param {string} key The key of the property to assign.
 * @param {*} value The value to assign.
 */
function assignValue(object, key, value) {
  var objValue = object[key];
  if (!(hasOwnProperty.call(object, key) && eq(objValue, value)) ||
      (value === undefined && !(key in object))) {
    baseAssignValue(object, key, value);
  }
}

module.exports = assignValue;


/***/ }),

/***/ "../../../node_modules/lodash/_assocIndexOf.js":
/*!*******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_assocIndexOf.js ***!
  \*******************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var eq = __webpack_require__(/*! ./eq */ "../../../node_modules/lodash/eq.js");

/**
 * Gets the index at which the `key` is found in `array` of key-value pairs.
 *
 * @private
 * @param {Array} array The array to inspect.
 * @param {*} key The key to search for.
 * @returns {number} Returns the index of the matched value, else `-1`.
 */
function assocIndexOf(array, key) {
  var length = array.length;
  while (length--) {
    if (eq(array[length][0], key)) {
      return length;
    }
  }
  return -1;
}

module.exports = assocIndexOf;


/***/ }),

/***/ "../../../node_modules/lodash/_baseAssignValue.js":
/*!**********************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_baseAssignValue.js ***!
  \**********************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var defineProperty = __webpack_require__(/*! ./_defineProperty */ "../../../node_modules/lodash/_defineProperty.js");

/**
 * The base implementation of `assignValue` and `assignMergeValue` without
 * value checks.
 *
 * @private
 * @param {Object} object The object to modify.
 * @param {string} key The key of the property to assign.
 * @param {*} value The value to assign.
 */
function baseAssignValue(object, key, value) {
  if (key == '__proto__' && defineProperty) {
    defineProperty(object, key, {
      'configurable': true,
      'enumerable': true,
      'value': value,
      'writable': true
    });
  } else {
    object[key] = value;
  }
}

module.exports = baseAssignValue;


/***/ }),

/***/ "../../../node_modules/lodash/_baseGetTag.js":
/*!*****************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_baseGetTag.js ***!
  \*****************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var Symbol = __webpack_require__(/*! ./_Symbol */ "../../../node_modules/lodash/_Symbol.js"),
    getRawTag = __webpack_require__(/*! ./_getRawTag */ "../../../node_modules/lodash/_getRawTag.js"),
    objectToString = __webpack_require__(/*! ./_objectToString */ "../../../node_modules/lodash/_objectToString.js");

/** `Object#toString` result references. */
var nullTag = '[object Null]',
    undefinedTag = '[object Undefined]';

/** Built-in value references. */
var symToStringTag = Symbol ? Symbol.toStringTag : undefined;

/**
 * The base implementation of `getTag` without fallbacks for buggy environments.
 *
 * @private
 * @param {*} value The value to query.
 * @returns {string} Returns the `toStringTag`.
 */
function baseGetTag(value) {
  if (value == null) {
    return value === undefined ? undefinedTag : nullTag;
  }
  return (symToStringTag && symToStringTag in Object(value))
    ? getRawTag(value)
    : objectToString(value);
}

module.exports = baseGetTag;


/***/ }),

/***/ "../../../node_modules/lodash/_baseIsNative.js":
/*!*******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_baseIsNative.js ***!
  \*******************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var isFunction = __webpack_require__(/*! ./isFunction */ "../../../node_modules/lodash/isFunction.js"),
    isMasked = __webpack_require__(/*! ./_isMasked */ "../../../node_modules/lodash/_isMasked.js"),
    isObject = __webpack_require__(/*! ./isObject */ "../../../node_modules/lodash/isObject.js"),
    toSource = __webpack_require__(/*! ./_toSource */ "../../../node_modules/lodash/_toSource.js");

/**
 * Used to match `RegExp`
 * [syntax characters](http://ecma-international.org/ecma-262/7.0/#sec-patterns).
 */
var reRegExpChar = /[\\^$.*+?()[\]{}|]/g;

/** Used to detect host constructors (Safari). */
var reIsHostCtor = /^\[object .+?Constructor\]$/;

/** Used for built-in method references. */
var funcProto = Function.prototype,
    objectProto = Object.prototype;

/** Used to resolve the decompiled source of functions. */
var funcToString = funcProto.toString;

/** Used to check objects for own properties. */
var hasOwnProperty = objectProto.hasOwnProperty;

/** Used to detect if a method is native. */
var reIsNative = RegExp('^' +
  funcToString.call(hasOwnProperty).replace(reRegExpChar, '\\$&')
  .replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, '$1.*?') + '$'
);

/**
 * The base implementation of `_.isNative` without bad shim checks.
 *
 * @private
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is a native function,
 *  else `false`.
 */
function baseIsNative(value) {
  if (!isObject(value) || isMasked(value)) {
    return false;
  }
  var pattern = isFunction(value) ? reIsNative : reIsHostCtor;
  return pattern.test(toSource(value));
}

module.exports = baseIsNative;


/***/ }),

/***/ "../../../node_modules/lodash/_baseToString.js":
/*!*******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_baseToString.js ***!
  \*******************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var Symbol = __webpack_require__(/*! ./_Symbol */ "../../../node_modules/lodash/_Symbol.js"),
    arrayMap = __webpack_require__(/*! ./_arrayMap */ "../../../node_modules/lodash/_arrayMap.js"),
    isArray = __webpack_require__(/*! ./isArray */ "../../../node_modules/lodash/isArray.js"),
    isSymbol = __webpack_require__(/*! ./isSymbol */ "../../../node_modules/lodash/isSymbol.js");

/** Used as references for various `Number` constants. */
var INFINITY = 1 / 0;

/** Used to convert symbols to primitives and strings. */
var symbolProto = Symbol ? Symbol.prototype : undefined,
    symbolToString = symbolProto ? symbolProto.toString : undefined;

/**
 * The base implementation of `_.toString` which doesn't convert nullish
 * values to empty strings.
 *
 * @private
 * @param {*} value The value to process.
 * @returns {string} Returns the string.
 */
function baseToString(value) {
  // Exit early for strings to avoid a performance hit in some environments.
  if (typeof value == 'string') {
    return value;
  }
  if (isArray(value)) {
    // Recursively convert values (susceptible to call stack limits).
    return arrayMap(value, baseToString) + '';
  }
  if (isSymbol(value)) {
    return symbolToString ? symbolToString.call(value) : '';
  }
  var result = (value + '');
  return (result == '0' && (1 / value) == -INFINITY) ? '-0' : result;
}

module.exports = baseToString;


/***/ }),

/***/ "../../../node_modules/lodash/_castPath.js":
/*!***************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_castPath.js ***!
  \***************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var isArray = __webpack_require__(/*! ./isArray */ "../../../node_modules/lodash/isArray.js"),
    isKey = __webpack_require__(/*! ./_isKey */ "../../../node_modules/lodash/_isKey.js"),
    stringToPath = __webpack_require__(/*! ./_stringToPath */ "../../../node_modules/lodash/_stringToPath.js"),
    toString = __webpack_require__(/*! ./toString */ "../../../node_modules/lodash/toString.js");

/**
 * Casts `value` to a path array if it's not one.
 *
 * @private
 * @param {*} value The value to inspect.
 * @param {Object} [object] The object to query keys on.
 * @returns {Array} Returns the cast property path array.
 */
function castPath(value, object) {
  if (isArray(value)) {
    return value;
  }
  return isKey(value, object) ? [value] : stringToPath(toString(value));
}

module.exports = castPath;


/***/ }),

/***/ "../../../node_modules/lodash/_coreJsData.js":
/*!*****************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_coreJsData.js ***!
  \*****************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var root = __webpack_require__(/*! ./_root */ "../../../node_modules/lodash/_root.js");

/** Used to detect overreaching core-js shims. */
var coreJsData = root['__core-js_shared__'];

module.exports = coreJsData;


/***/ }),

/***/ "../../../node_modules/lodash/_defineProperty.js":
/*!*********************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_defineProperty.js ***!
  \*********************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var getNative = __webpack_require__(/*! ./_getNative */ "../../../node_modules/lodash/_getNative.js");

var defineProperty = (function() {
  try {
    var func = getNative(Object, 'defineProperty');
    func({}, '', {});
    return func;
  } catch (e) {}
}());

module.exports = defineProperty;


/***/ }),

/***/ "../../../node_modules/lodash/_freeGlobal.js":
/*!*****************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_freeGlobal.js ***!
  \*****************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

/* WEBPACK VAR INJECTION */(function(global) {/** Detect free variable `global` from Node.js. */
var freeGlobal = typeof global == 'object' && global && global.Object === Object && global;

module.exports = freeGlobal;

/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./../webpack/buildin/global.js */ "../../../node_modules/webpack/buildin/global.js")))

/***/ }),

/***/ "../../../node_modules/lodash/_getMapData.js":
/*!*****************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_getMapData.js ***!
  \*****************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var isKeyable = __webpack_require__(/*! ./_isKeyable */ "../../../node_modules/lodash/_isKeyable.js");

/**
 * Gets the data for `map`.
 *
 * @private
 * @param {Object} map The map to query.
 * @param {string} key The reference key.
 * @returns {*} Returns the map data.
 */
function getMapData(map, key) {
  var data = map.__data__;
  return isKeyable(key)
    ? data[typeof key == 'string' ? 'string' : 'hash']
    : data.map;
}

module.exports = getMapData;


/***/ }),

/***/ "../../../node_modules/lodash/_getNative.js":
/*!****************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_getNative.js ***!
  \****************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var baseIsNative = __webpack_require__(/*! ./_baseIsNative */ "../../../node_modules/lodash/_baseIsNative.js"),
    getValue = __webpack_require__(/*! ./_getValue */ "../../../node_modules/lodash/_getValue.js");

/**
 * Gets the native function at `key` of `object`.
 *
 * @private
 * @param {Object} object The object to query.
 * @param {string} key The key of the method to get.
 * @returns {*} Returns the function if it's native, else `undefined`.
 */
function getNative(object, key) {
  var value = getValue(object, key);
  return baseIsNative(value) ? value : undefined;
}

module.exports = getNative;


/***/ }),

/***/ "../../../node_modules/lodash/_getRawTag.js":
/*!****************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_getRawTag.js ***!
  \****************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var Symbol = __webpack_require__(/*! ./_Symbol */ "../../../node_modules/lodash/_Symbol.js");

/** Used for built-in method references. */
var objectProto = Object.prototype;

/** Used to check objects for own properties. */
var hasOwnProperty = objectProto.hasOwnProperty;

/**
 * Used to resolve the
 * [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
 * of values.
 */
var nativeObjectToString = objectProto.toString;

/** Built-in value references. */
var symToStringTag = Symbol ? Symbol.toStringTag : undefined;

/**
 * A specialized version of `baseGetTag` which ignores `Symbol.toStringTag` values.
 *
 * @private
 * @param {*} value The value to query.
 * @returns {string} Returns the raw `toStringTag`.
 */
function getRawTag(value) {
  var isOwn = hasOwnProperty.call(value, symToStringTag),
      tag = value[symToStringTag];

  try {
    value[symToStringTag] = undefined;
    var unmasked = true;
  } catch (e) {}

  var result = nativeObjectToString.call(value);
  if (unmasked) {
    if (isOwn) {
      value[symToStringTag] = tag;
    } else {
      delete value[symToStringTag];
    }
  }
  return result;
}

module.exports = getRawTag;


/***/ }),

/***/ "../../../node_modules/lodash/_getValue.js":
/*!***************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_getValue.js ***!
  \***************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

/**
 * Gets the value at `key` of `object`.
 *
 * @private
 * @param {Object} [object] The object to query.
 * @param {string} key The key of the property to get.
 * @returns {*} Returns the property value.
 */
function getValue(object, key) {
  return object == null ? undefined : object[key];
}

module.exports = getValue;


/***/ }),

/***/ "../../../node_modules/lodash/_hashClear.js":
/*!****************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_hashClear.js ***!
  \****************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var nativeCreate = __webpack_require__(/*! ./_nativeCreate */ "../../../node_modules/lodash/_nativeCreate.js");

/**
 * Removes all key-value entries from the hash.
 *
 * @private
 * @name clear
 * @memberOf Hash
 */
function hashClear() {
  this.__data__ = nativeCreate ? nativeCreate(null) : {};
  this.size = 0;
}

module.exports = hashClear;


/***/ }),

/***/ "../../../node_modules/lodash/_hashDelete.js":
/*!*****************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_hashDelete.js ***!
  \*****************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

/**
 * Removes `key` and its value from the hash.
 *
 * @private
 * @name delete
 * @memberOf Hash
 * @param {Object} hash The hash to modify.
 * @param {string} key The key of the value to remove.
 * @returns {boolean} Returns `true` if the entry was removed, else `false`.
 */
function hashDelete(key) {
  var result = this.has(key) && delete this.__data__[key];
  this.size -= result ? 1 : 0;
  return result;
}

module.exports = hashDelete;


/***/ }),

/***/ "../../../node_modules/lodash/_hashGet.js":
/*!**************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_hashGet.js ***!
  \**************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var nativeCreate = __webpack_require__(/*! ./_nativeCreate */ "../../../node_modules/lodash/_nativeCreate.js");

/** Used to stand-in for `undefined` hash values. */
var HASH_UNDEFINED = '__lodash_hash_undefined__';

/** Used for built-in method references. */
var objectProto = Object.prototype;

/** Used to check objects for own properties. */
var hasOwnProperty = objectProto.hasOwnProperty;

/**
 * Gets the hash value for `key`.
 *
 * @private
 * @name get
 * @memberOf Hash
 * @param {string} key The key of the value to get.
 * @returns {*} Returns the entry value.
 */
function hashGet(key) {
  var data = this.__data__;
  if (nativeCreate) {
    var result = data[key];
    return result === HASH_UNDEFINED ? undefined : result;
  }
  return hasOwnProperty.call(data, key) ? data[key] : undefined;
}

module.exports = hashGet;


/***/ }),

/***/ "../../../node_modules/lodash/_hashHas.js":
/*!**************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_hashHas.js ***!
  \**************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var nativeCreate = __webpack_require__(/*! ./_nativeCreate */ "../../../node_modules/lodash/_nativeCreate.js");

/** Used for built-in method references. */
var objectProto = Object.prototype;

/** Used to check objects for own properties. */
var hasOwnProperty = objectProto.hasOwnProperty;

/**
 * Checks if a hash value for `key` exists.
 *
 * @private
 * @name has
 * @memberOf Hash
 * @param {string} key The key of the entry to check.
 * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
 */
function hashHas(key) {
  var data = this.__data__;
  return nativeCreate ? (data[key] !== undefined) : hasOwnProperty.call(data, key);
}

module.exports = hashHas;


/***/ }),

/***/ "../../../node_modules/lodash/_hashSet.js":
/*!**************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_hashSet.js ***!
  \**************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var nativeCreate = __webpack_require__(/*! ./_nativeCreate */ "../../../node_modules/lodash/_nativeCreate.js");

/** Used to stand-in for `undefined` hash values. */
var HASH_UNDEFINED = '__lodash_hash_undefined__';

/**
 * Sets the hash `key` to `value`.
 *
 * @private
 * @name set
 * @memberOf Hash
 * @param {string} key The key of the value to set.
 * @param {*} value The value to set.
 * @returns {Object} Returns the hash instance.
 */
function hashSet(key, value) {
  var data = this.__data__;
  this.size += this.has(key) ? 0 : 1;
  data[key] = (nativeCreate && value === undefined) ? HASH_UNDEFINED : value;
  return this;
}

module.exports = hashSet;


/***/ }),

/***/ "../../../node_modules/lodash/_isIndex.js":
/*!**************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_isIndex.js ***!
  \**************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

/** Used as references for various `Number` constants. */
var MAX_SAFE_INTEGER = 9007199254740991;

/** Used to detect unsigned integer values. */
var reIsUint = /^(?:0|[1-9]\d*)$/;

/**
 * Checks if `value` is a valid array-like index.
 *
 * @private
 * @param {*} value The value to check.
 * @param {number} [length=MAX_SAFE_INTEGER] The upper bounds of a valid index.
 * @returns {boolean} Returns `true` if `value` is a valid index, else `false`.
 */
function isIndex(value, length) {
  var type = typeof value;
  length = length == null ? MAX_SAFE_INTEGER : length;

  return !!length &&
    (type == 'number' ||
      (type != 'symbol' && reIsUint.test(value))) &&
        (value > -1 && value % 1 == 0 && value < length);
}

module.exports = isIndex;


/***/ }),

/***/ "../../../node_modules/lodash/_isKey.js":
/*!************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_isKey.js ***!
  \************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var isArray = __webpack_require__(/*! ./isArray */ "../../../node_modules/lodash/isArray.js"),
    isSymbol = __webpack_require__(/*! ./isSymbol */ "../../../node_modules/lodash/isSymbol.js");

/** Used to match property names within property paths. */
var reIsDeepProp = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
    reIsPlainProp = /^\w*$/;

/**
 * Checks if `value` is a property name and not a property path.
 *
 * @private
 * @param {*} value The value to check.
 * @param {Object} [object] The object to query keys on.
 * @returns {boolean} Returns `true` if `value` is a property name, else `false`.
 */
function isKey(value, object) {
  if (isArray(value)) {
    return false;
  }
  var type = typeof value;
  if (type == 'number' || type == 'symbol' || type == 'boolean' ||
      value == null || isSymbol(value)) {
    return true;
  }
  return reIsPlainProp.test(value) || !reIsDeepProp.test(value) ||
    (object != null && value in Object(object));
}

module.exports = isKey;


/***/ }),

/***/ "../../../node_modules/lodash/_isKeyable.js":
/*!****************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_isKeyable.js ***!
  \****************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

/**
 * Checks if `value` is suitable for use as unique object key.
 *
 * @private
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is suitable, else `false`.
 */
function isKeyable(value) {
  var type = typeof value;
  return (type == 'string' || type == 'number' || type == 'symbol' || type == 'boolean')
    ? (value !== '__proto__')
    : (value === null);
}

module.exports = isKeyable;


/***/ }),

/***/ "../../../node_modules/lodash/_isMasked.js":
/*!***************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_isMasked.js ***!
  \***************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var coreJsData = __webpack_require__(/*! ./_coreJsData */ "../../../node_modules/lodash/_coreJsData.js");

/** Used to detect methods masquerading as native. */
var maskSrcKey = (function() {
  var uid = /[^.]+$/.exec(coreJsData && coreJsData.keys && coreJsData.keys.IE_PROTO || '');
  return uid ? ('Symbol(src)_1.' + uid) : '';
}());

/**
 * Checks if `func` has its source masked.
 *
 * @private
 * @param {Function} func The function to check.
 * @returns {boolean} Returns `true` if `func` is masked, else `false`.
 */
function isMasked(func) {
  return !!maskSrcKey && (maskSrcKey in func);
}

module.exports = isMasked;


/***/ }),

/***/ "../../../node_modules/lodash/_listCacheClear.js":
/*!*********************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_listCacheClear.js ***!
  \*********************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

/**
 * Removes all key-value entries from the list cache.
 *
 * @private
 * @name clear
 * @memberOf ListCache
 */
function listCacheClear() {
  this.__data__ = [];
  this.size = 0;
}

module.exports = listCacheClear;


/***/ }),

/***/ "../../../node_modules/lodash/_listCacheDelete.js":
/*!**********************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_listCacheDelete.js ***!
  \**********************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var assocIndexOf = __webpack_require__(/*! ./_assocIndexOf */ "../../../node_modules/lodash/_assocIndexOf.js");

/** Used for built-in method references. */
var arrayProto = Array.prototype;

/** Built-in value references. */
var splice = arrayProto.splice;

/**
 * Removes `key` and its value from the list cache.
 *
 * @private
 * @name delete
 * @memberOf ListCache
 * @param {string} key The key of the value to remove.
 * @returns {boolean} Returns `true` if the entry was removed, else `false`.
 */
function listCacheDelete(key) {
  var data = this.__data__,
      index = assocIndexOf(data, key);

  if (index < 0) {
    return false;
  }
  var lastIndex = data.length - 1;
  if (index == lastIndex) {
    data.pop();
  } else {
    splice.call(data, index, 1);
  }
  --this.size;
  return true;
}

module.exports = listCacheDelete;


/***/ }),

/***/ "../../../node_modules/lodash/_listCacheGet.js":
/*!*******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_listCacheGet.js ***!
  \*******************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var assocIndexOf = __webpack_require__(/*! ./_assocIndexOf */ "../../../node_modules/lodash/_assocIndexOf.js");

/**
 * Gets the list cache value for `key`.
 *
 * @private
 * @name get
 * @memberOf ListCache
 * @param {string} key The key of the value to get.
 * @returns {*} Returns the entry value.
 */
function listCacheGet(key) {
  var data = this.__data__,
      index = assocIndexOf(data, key);

  return index < 0 ? undefined : data[index][1];
}

module.exports = listCacheGet;


/***/ }),

/***/ "../../../node_modules/lodash/_listCacheHas.js":
/*!*******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_listCacheHas.js ***!
  \*******************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var assocIndexOf = __webpack_require__(/*! ./_assocIndexOf */ "../../../node_modules/lodash/_assocIndexOf.js");

/**
 * Checks if a list cache value for `key` exists.
 *
 * @private
 * @name has
 * @memberOf ListCache
 * @param {string} key The key of the entry to check.
 * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
 */
function listCacheHas(key) {
  return assocIndexOf(this.__data__, key) > -1;
}

module.exports = listCacheHas;


/***/ }),

/***/ "../../../node_modules/lodash/_listCacheSet.js":
/*!*******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_listCacheSet.js ***!
  \*******************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var assocIndexOf = __webpack_require__(/*! ./_assocIndexOf */ "../../../node_modules/lodash/_assocIndexOf.js");

/**
 * Sets the list cache `key` to `value`.
 *
 * @private
 * @name set
 * @memberOf ListCache
 * @param {string} key The key of the value to set.
 * @param {*} value The value to set.
 * @returns {Object} Returns the list cache instance.
 */
function listCacheSet(key, value) {
  var data = this.__data__,
      index = assocIndexOf(data, key);

  if (index < 0) {
    ++this.size;
    data.push([key, value]);
  } else {
    data[index][1] = value;
  }
  return this;
}

module.exports = listCacheSet;


/***/ }),

/***/ "../../../node_modules/lodash/_mapCacheClear.js":
/*!********************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_mapCacheClear.js ***!
  \********************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var Hash = __webpack_require__(/*! ./_Hash */ "../../../node_modules/lodash/_Hash.js"),
    ListCache = __webpack_require__(/*! ./_ListCache */ "../../../node_modules/lodash/_ListCache.js"),
    Map = __webpack_require__(/*! ./_Map */ "../../../node_modules/lodash/_Map.js");

/**
 * Removes all key-value entries from the map.
 *
 * @private
 * @name clear
 * @memberOf MapCache
 */
function mapCacheClear() {
  this.size = 0;
  this.__data__ = {
    'hash': new Hash,
    'map': new (Map || ListCache),
    'string': new Hash
  };
}

module.exports = mapCacheClear;


/***/ }),

/***/ "../../../node_modules/lodash/_mapCacheDelete.js":
/*!*********************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_mapCacheDelete.js ***!
  \*********************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var getMapData = __webpack_require__(/*! ./_getMapData */ "../../../node_modules/lodash/_getMapData.js");

/**
 * Removes `key` and its value from the map.
 *
 * @private
 * @name delete
 * @memberOf MapCache
 * @param {string} key The key of the value to remove.
 * @returns {boolean} Returns `true` if the entry was removed, else `false`.
 */
function mapCacheDelete(key) {
  var result = getMapData(this, key)['delete'](key);
  this.size -= result ? 1 : 0;
  return result;
}

module.exports = mapCacheDelete;


/***/ }),

/***/ "../../../node_modules/lodash/_mapCacheGet.js":
/*!******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_mapCacheGet.js ***!
  \******************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var getMapData = __webpack_require__(/*! ./_getMapData */ "../../../node_modules/lodash/_getMapData.js");

/**
 * Gets the map value for `key`.
 *
 * @private
 * @name get
 * @memberOf MapCache
 * @param {string} key The key of the value to get.
 * @returns {*} Returns the entry value.
 */
function mapCacheGet(key) {
  return getMapData(this, key).get(key);
}

module.exports = mapCacheGet;


/***/ }),

/***/ "../../../node_modules/lodash/_mapCacheHas.js":
/*!******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_mapCacheHas.js ***!
  \******************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var getMapData = __webpack_require__(/*! ./_getMapData */ "../../../node_modules/lodash/_getMapData.js");

/**
 * Checks if a map value for `key` exists.
 *
 * @private
 * @name has
 * @memberOf MapCache
 * @param {string} key The key of the entry to check.
 * @returns {boolean} Returns `true` if an entry for `key` exists, else `false`.
 */
function mapCacheHas(key) {
  return getMapData(this, key).has(key);
}

module.exports = mapCacheHas;


/***/ }),

/***/ "../../../node_modules/lodash/_mapCacheSet.js":
/*!******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_mapCacheSet.js ***!
  \******************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var getMapData = __webpack_require__(/*! ./_getMapData */ "../../../node_modules/lodash/_getMapData.js");

/**
 * Sets the map `key` to `value`.
 *
 * @private
 * @name set
 * @memberOf MapCache
 * @param {string} key The key of the value to set.
 * @param {*} value The value to set.
 * @returns {Object} Returns the map cache instance.
 */
function mapCacheSet(key, value) {
  var data = getMapData(this, key),
      size = data.size;

  data.set(key, value);
  this.size += data.size == size ? 0 : 1;
  return this;
}

module.exports = mapCacheSet;


/***/ }),

/***/ "../../../node_modules/lodash/_memoizeCapped.js":
/*!********************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_memoizeCapped.js ***!
  \********************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var memoize = __webpack_require__(/*! ./memoize */ "../../../node_modules/lodash/memoize.js");

/** Used as the maximum memoize cache size. */
var MAX_MEMOIZE_SIZE = 500;

/**
 * A specialized version of `_.memoize` which clears the memoized function's
 * cache when it exceeds `MAX_MEMOIZE_SIZE`.
 *
 * @private
 * @param {Function} func The function to have its output memoized.
 * @returns {Function} Returns the new memoized function.
 */
function memoizeCapped(func) {
  var result = memoize(func, function(key) {
    if (cache.size === MAX_MEMOIZE_SIZE) {
      cache.clear();
    }
    return key;
  });

  var cache = result.cache;
  return result;
}

module.exports = memoizeCapped;


/***/ }),

/***/ "../../../node_modules/lodash/_nativeCreate.js":
/*!*******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_nativeCreate.js ***!
  \*******************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var getNative = __webpack_require__(/*! ./_getNative */ "../../../node_modules/lodash/_getNative.js");

/* Built-in method references that are verified to be native. */
var nativeCreate = getNative(Object, 'create');

module.exports = nativeCreate;


/***/ }),

/***/ "../../../node_modules/lodash/_objectToString.js":
/*!*********************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_objectToString.js ***!
  \*********************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

/** Used for built-in method references. */
var objectProto = Object.prototype;

/**
 * Used to resolve the
 * [`toStringTag`](http://ecma-international.org/ecma-262/7.0/#sec-object.prototype.tostring)
 * of values.
 */
var nativeObjectToString = objectProto.toString;

/**
 * Converts `value` to a string using `Object.prototype.toString`.
 *
 * @private
 * @param {*} value The value to convert.
 * @returns {string} Returns the converted string.
 */
function objectToString(value) {
  return nativeObjectToString.call(value);
}

module.exports = objectToString;


/***/ }),

/***/ "../../../node_modules/lodash/_root.js":
/*!***********************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_root.js ***!
  \***********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var freeGlobal = __webpack_require__(/*! ./_freeGlobal */ "../../../node_modules/lodash/_freeGlobal.js");

/** Detect free variable `self`. */
var freeSelf = typeof self == 'object' && self && self.Object === Object && self;

/** Used as a reference to the global object. */
var root = freeGlobal || freeSelf || Function('return this')();

module.exports = root;


/***/ }),

/***/ "../../../node_modules/lodash/_stringToPath.js":
/*!*******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_stringToPath.js ***!
  \*******************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var memoizeCapped = __webpack_require__(/*! ./_memoizeCapped */ "../../../node_modules/lodash/_memoizeCapped.js");

/** Used to match property names within property paths. */
var rePropName = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g;

/** Used to match backslashes in property paths. */
var reEscapeChar = /\\(\\)?/g;

/**
 * Converts `string` to a property path array.
 *
 * @private
 * @param {string} string The string to convert.
 * @returns {Array} Returns the property path array.
 */
var stringToPath = memoizeCapped(function(string) {
  var result = [];
  if (string.charCodeAt(0) === 46 /* . */) {
    result.push('');
  }
  string.replace(rePropName, function(match, number, quote, subString) {
    result.push(quote ? subString.replace(reEscapeChar, '$1') : (number || match));
  });
  return result;
});

module.exports = stringToPath;


/***/ }),

/***/ "../../../node_modules/lodash/_toKey.js":
/*!************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_toKey.js ***!
  \************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var isSymbol = __webpack_require__(/*! ./isSymbol */ "../../../node_modules/lodash/isSymbol.js");

/** Used as references for various `Number` constants. */
var INFINITY = 1 / 0;

/**
 * Converts `value` to a string key if it's not a string or symbol.
 *
 * @private
 * @param {*} value The value to inspect.
 * @returns {string|symbol} Returns the key.
 */
function toKey(value) {
  if (typeof value == 'string' || isSymbol(value)) {
    return value;
  }
  var result = (value + '');
  return (result == '0' && (1 / value) == -INFINITY) ? '-0' : result;
}

module.exports = toKey;


/***/ }),

/***/ "../../../node_modules/lodash/_toSource.js":
/*!***************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/_toSource.js ***!
  \***************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

/** Used for built-in method references. */
var funcProto = Function.prototype;

/** Used to resolve the decompiled source of functions. */
var funcToString = funcProto.toString;

/**
 * Converts `func` to its source code.
 *
 * @private
 * @param {Function} func The function to convert.
 * @returns {string} Returns the source code.
 */
function toSource(func) {
  if (func != null) {
    try {
      return funcToString.call(func);
    } catch (e) {}
    try {
      return (func + '');
    } catch (e) {}
  }
  return '';
}

module.exports = toSource;


/***/ }),

/***/ "../../../node_modules/lodash/eq.js":
/*!********************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/eq.js ***!
  \********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

/**
 * Performs a
 * [`SameValueZero`](http://ecma-international.org/ecma-262/7.0/#sec-samevaluezero)
 * comparison between two values to determine if they are equivalent.
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Lang
 * @param {*} value The value to compare.
 * @param {*} other The other value to compare.
 * @returns {boolean} Returns `true` if the values are equivalent, else `false`.
 * @example
 *
 * var object = { 'a': 1 };
 * var other = { 'a': 1 };
 *
 * _.eq(object, object);
 * // => true
 *
 * _.eq(object, other);
 * // => false
 *
 * _.eq('a', 'a');
 * // => true
 *
 * _.eq('a', Object('a'));
 * // => false
 *
 * _.eq(NaN, NaN);
 * // => true
 */
function eq(value, other) {
  return value === other || (value !== value && other !== other);
}

module.exports = eq;


/***/ }),

/***/ "../../../node_modules/lodash/isArray.js":
/*!*************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/isArray.js ***!
  \*************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

/**
 * Checks if `value` is classified as an `Array` object.
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is an array, else `false`.
 * @example
 *
 * _.isArray([1, 2, 3]);
 * // => true
 *
 * _.isArray(document.body.children);
 * // => false
 *
 * _.isArray('abc');
 * // => false
 *
 * _.isArray(_.noop);
 * // => false
 */
var isArray = Array.isArray;

module.exports = isArray;


/***/ }),

/***/ "../../../node_modules/lodash/isFunction.js":
/*!****************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/isFunction.js ***!
  \****************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var baseGetTag = __webpack_require__(/*! ./_baseGetTag */ "../../../node_modules/lodash/_baseGetTag.js"),
    isObject = __webpack_require__(/*! ./isObject */ "../../../node_modules/lodash/isObject.js");

/** `Object#toString` result references. */
var asyncTag = '[object AsyncFunction]',
    funcTag = '[object Function]',
    genTag = '[object GeneratorFunction]',
    proxyTag = '[object Proxy]';

/**
 * Checks if `value` is classified as a `Function` object.
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is a function, else `false`.
 * @example
 *
 * _.isFunction(_);
 * // => true
 *
 * _.isFunction(/abc/);
 * // => false
 */
function isFunction(value) {
  if (!isObject(value)) {
    return false;
  }
  // The use of `Object#toString` avoids issues with the `typeof` operator
  // in Safari 9 which returns 'object' for typed arrays and other constructors.
  var tag = baseGetTag(value);
  return tag == funcTag || tag == genTag || tag == asyncTag || tag == proxyTag;
}

module.exports = isFunction;


/***/ }),

/***/ "../../../node_modules/lodash/isObject.js":
/*!**************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/isObject.js ***!
  \**************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

/**
 * Checks if `value` is the
 * [language type](http://www.ecma-international.org/ecma-262/7.0/#sec-ecmascript-language-types)
 * of `Object`. (e.g. arrays, functions, objects, regexes, `new Number(0)`, and `new String('')`)
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is an object, else `false`.
 * @example
 *
 * _.isObject({});
 * // => true
 *
 * _.isObject([1, 2, 3]);
 * // => true
 *
 * _.isObject(_.noop);
 * // => true
 *
 * _.isObject(null);
 * // => false
 */
function isObject(value) {
  var type = typeof value;
  return value != null && (type == 'object' || type == 'function');
}

module.exports = isObject;


/***/ }),

/***/ "../../../node_modules/lodash/isObjectLike.js":
/*!******************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/isObjectLike.js ***!
  \******************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

/**
 * Checks if `value` is object-like. A value is object-like if it's not `null`
 * and has a `typeof` result of "object".
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is object-like, else `false`.
 * @example
 *
 * _.isObjectLike({});
 * // => true
 *
 * _.isObjectLike([1, 2, 3]);
 * // => true
 *
 * _.isObjectLike(_.noop);
 * // => false
 *
 * _.isObjectLike(null);
 * // => false
 */
function isObjectLike(value) {
  return value != null && typeof value == 'object';
}

module.exports = isObjectLike;


/***/ }),

/***/ "../../../node_modules/lodash/isSymbol.js":
/*!**************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/isSymbol.js ***!
  \**************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var baseGetTag = __webpack_require__(/*! ./_baseGetTag */ "../../../node_modules/lodash/_baseGetTag.js"),
    isObjectLike = __webpack_require__(/*! ./isObjectLike */ "../../../node_modules/lodash/isObjectLike.js");

/** `Object#toString` result references. */
var symbolTag = '[object Symbol]';

/**
 * Checks if `value` is classified as a `Symbol` primitive or object.
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Lang
 * @param {*} value The value to check.
 * @returns {boolean} Returns `true` if `value` is a symbol, else `false`.
 * @example
 *
 * _.isSymbol(Symbol.iterator);
 * // => true
 *
 * _.isSymbol('abc');
 * // => false
 */
function isSymbol(value) {
  return typeof value == 'symbol' ||
    (isObjectLike(value) && baseGetTag(value) == symbolTag);
}

module.exports = isSymbol;


/***/ }),

/***/ "../../../node_modules/lodash/memoize.js":
/*!*************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/memoize.js ***!
  \*************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var MapCache = __webpack_require__(/*! ./_MapCache */ "../../../node_modules/lodash/_MapCache.js");

/** Error message constants. */
var FUNC_ERROR_TEXT = 'Expected a function';

/**
 * Creates a function that memoizes the result of `func`. If `resolver` is
 * provided, it determines the cache key for storing the result based on the
 * arguments provided to the memoized function. By default, the first argument
 * provided to the memoized function is used as the map cache key. The `func`
 * is invoked with the `this` binding of the memoized function.
 *
 * **Note:** The cache is exposed as the `cache` property on the memoized
 * function. Its creation may be customized by replacing the `_.memoize.Cache`
 * constructor with one whose instances implement the
 * [`Map`](http://ecma-international.org/ecma-262/7.0/#sec-properties-of-the-map-prototype-object)
 * method interface of `clear`, `delete`, `get`, `has`, and `set`.
 *
 * @static
 * @memberOf _
 * @since 0.1.0
 * @category Function
 * @param {Function} func The function to have its output memoized.
 * @param {Function} [resolver] The function to resolve the cache key.
 * @returns {Function} Returns the new memoized function.
 * @example
 *
 * var object = { 'a': 1, 'b': 2 };
 * var other = { 'c': 3, 'd': 4 };
 *
 * var values = _.memoize(_.values);
 * values(object);
 * // => [1, 2]
 *
 * values(other);
 * // => [3, 4]
 *
 * object.a = 2;
 * values(object);
 * // => [1, 2]
 *
 * // Modify the result cache.
 * values.cache.set(object, ['a', 'b']);
 * values(object);
 * // => ['a', 'b']
 *
 * // Replace `_.memoize.Cache`.
 * _.memoize.Cache = WeakMap;
 */
function memoize(func, resolver) {
  if (typeof func != 'function' || (resolver != null && typeof resolver != 'function')) {
    throw new TypeError(FUNC_ERROR_TEXT);
  }
  var memoized = function() {
    var args = arguments,
        key = resolver ? resolver.apply(this, args) : args[0],
        cache = memoized.cache;

    if (cache.has(key)) {
      return cache.get(key);
    }
    var result = func.apply(this, args);
    memoized.cache = cache.set(key, result) || cache;
    return result;
  };
  memoized.cache = new (memoize.Cache || MapCache);
  return memoized;
}

// Expose `MapCache`.
memoize.Cache = MapCache;

module.exports = memoize;


/***/ }),

/***/ "../../../node_modules/lodash/toString.js":
/*!**************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/lodash/toString.js ***!
  \**************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var baseToString = __webpack_require__(/*! ./_baseToString */ "../../../node_modules/lodash/_baseToString.js");

/**
 * Converts `value` to a string. An empty string is returned for `null`
 * and `undefined` values. The sign of `-0` is preserved.
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Lang
 * @param {*} value The value to convert.
 * @returns {string} Returns the converted string.
 * @example
 *
 * _.toString(null);
 * // => ''
 *
 * _.toString(-0);
 * // => '-0'
 *
 * _.toString([1, 2, 3]);
 * // => '1,2,3'
 */
function toString(value) {
  return value == null ? '' : baseToString(value);
}

module.exports = toString;


/***/ }),

/***/ "../../../node_modules/node-libs-browser/node_modules/events/events.js":
/*!*******************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/node-libs-browser/node_modules/events/events.js ***!
  \*******************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
// Copyright Joyent, Inc. and other Node contributors.
//
// Permission is hereby granted, free of charge, to any person obtaining a
// copy of this software and associated documentation files (the
// "Software"), to deal in the Software without restriction, including
// without limitation the rights to use, copy, modify, merge, publish,
// distribute, sublicense, and/or sell copies of the Software, and to permit
// persons to whom the Software is furnished to do so, subject to the
// following conditions:
//
// The above copyright notice and this permission notice shall be included
// in all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
// OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
// NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
// DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
// OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
// USE OR OTHER DEALINGS IN THE SOFTWARE.



var R = typeof Reflect === 'object' ? Reflect : null
var ReflectApply = R && typeof R.apply === 'function'
  ? R.apply
  : function ReflectApply(target, receiver, args) {
    return Function.prototype.apply.call(target, receiver, args);
  }

var ReflectOwnKeys
if (R && typeof R.ownKeys === 'function') {
  ReflectOwnKeys = R.ownKeys
} else if (Object.getOwnPropertySymbols) {
  ReflectOwnKeys = function ReflectOwnKeys(target) {
    return Object.getOwnPropertyNames(target)
      .concat(Object.getOwnPropertySymbols(target));
  };
} else {
  ReflectOwnKeys = function ReflectOwnKeys(target) {
    return Object.getOwnPropertyNames(target);
  };
}

function ProcessEmitWarning(warning) {
  if (console && console.warn) console.warn(warning);
}

var NumberIsNaN = Number.isNaN || function NumberIsNaN(value) {
  return value !== value;
}

function EventEmitter() {
  EventEmitter.init.call(this);
}
module.exports = EventEmitter;
module.exports.once = once;

// Backwards-compat with node 0.10.x
EventEmitter.EventEmitter = EventEmitter;

EventEmitter.prototype._events = undefined;
EventEmitter.prototype._eventsCount = 0;
EventEmitter.prototype._maxListeners = undefined;

// By default EventEmitters will print a warning if more than 10 listeners are
// added to it. This is a useful default which helps finding memory leaks.
var defaultMaxListeners = 10;

function checkListener(listener) {
  if (typeof listener !== 'function') {
    throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof listener);
  }
}

Object.defineProperty(EventEmitter, 'defaultMaxListeners', {
  enumerable: true,
  get: function() {
    return defaultMaxListeners;
  },
  set: function(arg) {
    if (typeof arg !== 'number' || arg < 0 || NumberIsNaN(arg)) {
      throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + arg + '.');
    }
    defaultMaxListeners = arg;
  }
});

EventEmitter.init = function() {

  if (this._events === undefined ||
      this._events === Object.getPrototypeOf(this)._events) {
    this._events = Object.create(null);
    this._eventsCount = 0;
  }

  this._maxListeners = this._maxListeners || undefined;
};

// Obviously not all Emitters should be limited to 10. This function allows
// that to be increased. Set to zero for unlimited.
EventEmitter.prototype.setMaxListeners = function setMaxListeners(n) {
  if (typeof n !== 'number' || n < 0 || NumberIsNaN(n)) {
    throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + n + '.');
  }
  this._maxListeners = n;
  return this;
};

function _getMaxListeners(that) {
  if (that._maxListeners === undefined)
    return EventEmitter.defaultMaxListeners;
  return that._maxListeners;
}

EventEmitter.prototype.getMaxListeners = function getMaxListeners() {
  return _getMaxListeners(this);
};

EventEmitter.prototype.emit = function emit(type) {
  var args = [];
  for (var i = 1; i < arguments.length; i++) args.push(arguments[i]);
  var doError = (type === 'error');

  var events = this._events;
  if (events !== undefined)
    doError = (doError && events.error === undefined);
  else if (!doError)
    return false;

  // If there is no 'error' event listener then throw.
  if (doError) {
    var er;
    if (args.length > 0)
      er = args[0];
    if (er instanceof Error) {
      // Note: The comments on the `throw` lines are intentional, they show
      // up in Node's output if this results in an unhandled exception.
      throw er; // Unhandled 'error' event
    }
    // At least give some kind of context to the user
    var err = new Error('Unhandled error.' + (er ? ' (' + er.message + ')' : ''));
    err.context = er;
    throw err; // Unhandled 'error' event
  }

  var handler = events[type];

  if (handler === undefined)
    return false;

  if (typeof handler === 'function') {
    ReflectApply(handler, this, args);
  } else {
    var len = handler.length;
    var listeners = arrayClone(handler, len);
    for (var i = 0; i < len; ++i)
      ReflectApply(listeners[i], this, args);
  }

  return true;
};

function _addListener(target, type, listener, prepend) {
  var m;
  var events;
  var existing;

  checkListener(listener);

  events = target._events;
  if (events === undefined) {
    events = target._events = Object.create(null);
    target._eventsCount = 0;
  } else {
    // To avoid recursion in the case that type === "newListener"! Before
    // adding it to the listeners, first emit "newListener".
    if (events.newListener !== undefined) {
      target.emit('newListener', type,
                  listener.listener ? listener.listener : listener);

      // Re-assign `events` because a newListener handler could have caused the
      // this._events to be assigned to a new object
      events = target._events;
    }
    existing = events[type];
  }

  if (existing === undefined) {
    // Optimize the case of one listener. Don't need the extra array object.
    existing = events[type] = listener;
    ++target._eventsCount;
  } else {
    if (typeof existing === 'function') {
      // Adding the second element, need to change to array.
      existing = events[type] =
        prepend ? [listener, existing] : [existing, listener];
      // If we've already got an array, just append.
    } else if (prepend) {
      existing.unshift(listener);
    } else {
      existing.push(listener);
    }

    // Check for listener leak
    m = _getMaxListeners(target);
    if (m > 0 && existing.length > m && !existing.warned) {
      existing.warned = true;
      // No error code for this since it is a Warning
      // eslint-disable-next-line no-restricted-syntax
      var w = new Error('Possible EventEmitter memory leak detected. ' +
                          existing.length + ' ' + String(type) + ' listeners ' +
                          'added. Use emitter.setMaxListeners() to ' +
                          'increase limit');
      w.name = 'MaxListenersExceededWarning';
      w.emitter = target;
      w.type = type;
      w.count = existing.length;
      ProcessEmitWarning(w);
    }
  }

  return target;
}

EventEmitter.prototype.addListener = function addListener(type, listener) {
  return _addListener(this, type, listener, false);
};

EventEmitter.prototype.on = EventEmitter.prototype.addListener;

EventEmitter.prototype.prependListener =
    function prependListener(type, listener) {
      return _addListener(this, type, listener, true);
    };

function onceWrapper() {
  if (!this.fired) {
    this.target.removeListener(this.type, this.wrapFn);
    this.fired = true;
    if (arguments.length === 0)
      return this.listener.call(this.target);
    return this.listener.apply(this.target, arguments);
  }
}

function _onceWrap(target, type, listener) {
  var state = { fired: false, wrapFn: undefined, target: target, type: type, listener: listener };
  var wrapped = onceWrapper.bind(state);
  wrapped.listener = listener;
  state.wrapFn = wrapped;
  return wrapped;
}

EventEmitter.prototype.once = function once(type, listener) {
  checkListener(listener);
  this.on(type, _onceWrap(this, type, listener));
  return this;
};

EventEmitter.prototype.prependOnceListener =
    function prependOnceListener(type, listener) {
      checkListener(listener);
      this.prependListener(type, _onceWrap(this, type, listener));
      return this;
    };

// Emits a 'removeListener' event if and only if the listener was removed.
EventEmitter.prototype.removeListener =
    function removeListener(type, listener) {
      var list, events, position, i, originalListener;

      checkListener(listener);

      events = this._events;
      if (events === undefined)
        return this;

      list = events[type];
      if (list === undefined)
        return this;

      if (list === listener || list.listener === listener) {
        if (--this._eventsCount === 0)
          this._events = Object.create(null);
        else {
          delete events[type];
          if (events.removeListener)
            this.emit('removeListener', type, list.listener || listener);
        }
      } else if (typeof list !== 'function') {
        position = -1;

        for (i = list.length - 1; i >= 0; i--) {
          if (list[i] === listener || list[i].listener === listener) {
            originalListener = list[i].listener;
            position = i;
            break;
          }
        }

        if (position < 0)
          return this;

        if (position === 0)
          list.shift();
        else {
          spliceOne(list, position);
        }

        if (list.length === 1)
          events[type] = list[0];

        if (events.removeListener !== undefined)
          this.emit('removeListener', type, originalListener || listener);
      }

      return this;
    };

EventEmitter.prototype.off = EventEmitter.prototype.removeListener;

EventEmitter.prototype.removeAllListeners =
    function removeAllListeners(type) {
      var listeners, events, i;

      events = this._events;
      if (events === undefined)
        return this;

      // not listening for removeListener, no need to emit
      if (events.removeListener === undefined) {
        if (arguments.length === 0) {
          this._events = Object.create(null);
          this._eventsCount = 0;
        } else if (events[type] !== undefined) {
          if (--this._eventsCount === 0)
            this._events = Object.create(null);
          else
            delete events[type];
        }
        return this;
      }

      // emit removeListener for all listeners on all events
      if (arguments.length === 0) {
        var keys = Object.keys(events);
        var key;
        for (i = 0; i < keys.length; ++i) {
          key = keys[i];
          if (key === 'removeListener') continue;
          this.removeAllListeners(key);
        }
        this.removeAllListeners('removeListener');
        this._events = Object.create(null);
        this._eventsCount = 0;
        return this;
      }

      listeners = events[type];

      if (typeof listeners === 'function') {
        this.removeListener(type, listeners);
      } else if (listeners !== undefined) {
        // LIFO order
        for (i = listeners.length - 1; i >= 0; i--) {
          this.removeListener(type, listeners[i]);
        }
      }

      return this;
    };

function _listeners(target, type, unwrap) {
  var events = target._events;

  if (events === undefined)
    return [];

  var evlistener = events[type];
  if (evlistener === undefined)
    return [];

  if (typeof evlistener === 'function')
    return unwrap ? [evlistener.listener || evlistener] : [evlistener];

  return unwrap ?
    unwrapListeners(evlistener) : arrayClone(evlistener, evlistener.length);
}

EventEmitter.prototype.listeners = function listeners(type) {
  return _listeners(this, type, true);
};

EventEmitter.prototype.rawListeners = function rawListeners(type) {
  return _listeners(this, type, false);
};

EventEmitter.listenerCount = function(emitter, type) {
  if (typeof emitter.listenerCount === 'function') {
    return emitter.listenerCount(type);
  } else {
    return listenerCount.call(emitter, type);
  }
};

EventEmitter.prototype.listenerCount = listenerCount;
function listenerCount(type) {
  var events = this._events;

  if (events !== undefined) {
    var evlistener = events[type];

    if (typeof evlistener === 'function') {
      return 1;
    } else if (evlistener !== undefined) {
      return evlistener.length;
    }
  }

  return 0;
}

EventEmitter.prototype.eventNames = function eventNames() {
  return this._eventsCount > 0 ? ReflectOwnKeys(this._events) : [];
};

function arrayClone(arr, n) {
  var copy = new Array(n);
  for (var i = 0; i < n; ++i)
    copy[i] = arr[i];
  return copy;
}

function spliceOne(list, index) {
  for (; index + 1 < list.length; index++)
    list[index] = list[index + 1];
  list.pop();
}

function unwrapListeners(arr) {
  var ret = new Array(arr.length);
  for (var i = 0; i < ret.length; ++i) {
    ret[i] = arr[i].listener || arr[i];
  }
  return ret;
}

function once(emitter, name) {
  return new Promise(function (resolve, reject) {
    function errorListener(err) {
      emitter.removeListener(name, resolver);
      reject(err);
    }

    function resolver() {
      if (typeof emitter.removeListener === 'function') {
        emitter.removeListener('error', errorListener);
      }
      resolve([].slice.call(arguments));
    };

    eventTargetAgnosticAddListener(emitter, name, resolver, { once: true });
    if (name !== 'error') {
      addErrorHandlerIfEventEmitter(emitter, errorListener, { once: true });
    }
  });
}

function addErrorHandlerIfEventEmitter(emitter, handler, flags) {
  if (typeof emitter.on === 'function') {
    eventTargetAgnosticAddListener(emitter, 'error', handler, flags);
  }
}

function eventTargetAgnosticAddListener(emitter, name, listener, flags) {
  if (typeof emitter.on === 'function') {
    if (flags.once) {
      emitter.once(name, listener);
    } else {
      emitter.on(name, listener);
    }
  } else if (typeof emitter.addEventListener === 'function') {
    // EventTarget does not have `error` event semantics like Node
    // EventEmitters, we do not listen for `error` events here.
    emitter.addEventListener(name, function wrapListener(arg) {
      // IE does not have builtin `{ once: true }` support so we
      // have to do it manually.
      if (flags.once) {
        emitter.removeEventListener(name, wrapListener);
      }
      listener(arg);
    });
  } else {
    throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof emitter);
  }
}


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

/***/ "../../../node_modules/val-loader/dist/cjs.js?key=visualizations!../../../packages/osd-ui-shared-deps/public_path_module_creator.js":
/*!**********************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/val-loader/dist/cjs.js?key=visualizations!/home/openserach-123/Documents/wazuh-dashboard/packages/osd-ui-shared-deps/public_path_module_creator.js ***!
  \**********************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

__webpack_require__.p = window.__osdPublicPath__['visualizations']

/***/ }),

/***/ "../../../node_modules/webpack/buildin/global.js":
/*!***********************************!*\
  !*** (webpack)/buildin/global.js ***!
  \***********************************/
/*! no static exports found */
/***/ (function(module, exports) {

var g;

// This works in non-strict mode
g = (function() {
	return this;
})();

try {
	// This works if eval is allowed (see CSP)
	g = g || new Function("return this")();
} catch (e) {
	// This works if the window reference is available
	if (typeof window === "object") g = window;
}

// g can still be undefined, but nothing to do about it...
// We return undefined, instead of nothing here, so it's
// easier to handle this case. if(!global) { ...}

module.exports = g;


/***/ }),

/***/ "../../../packages/opensearch-safer-lodash-set/index.js":
/*!****************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/opensearch-safer-lodash-set/index.js ***!
  \****************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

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

exports.set = __webpack_require__(/*! ./lodash/set */ "../../../packages/opensearch-safer-lodash-set/lodash/set.js");
exports.setWith = __webpack_require__(/*! ./lodash/setWith */ "../../../packages/opensearch-safer-lodash-set/lodash/setWith.js");

/***/ }),

/***/ "../../../packages/opensearch-safer-lodash-set/lodash/_baseSet.js":
/*!**************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/opensearch-safer-lodash-set/lodash/_baseSet.js ***!
  \**************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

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

/* eslint-disable */

var assignValue = __webpack_require__(/*! lodash/_assignValue */ "../../../node_modules/lodash/_assignValue.js"),
  castPath = __webpack_require__(/*! lodash/_castPath */ "../../../node_modules/lodash/_castPath.js"),
  isFunction = __webpack_require__(/*! lodash/isFunction */ "../../../node_modules/lodash/isFunction.js"),
  isIndex = __webpack_require__(/*! lodash/_isIndex */ "../../../node_modules/lodash/_isIndex.js"),
  isObject = __webpack_require__(/*! lodash/isObject */ "../../../node_modules/lodash/isObject.js"),
  toKey = __webpack_require__(/*! lodash/_toKey */ "../../../node_modules/lodash/_toKey.js");

/**
 * The base implementation of `_.set`.
 *
 * @private
 * @param {Object} object The object to modify.
 * @param {Array|string} path The path of the property to set.
 * @param {*} value The value to set.
 * @param {Function} [customizer] The function to customize path creation.
 * @returns {Object} Returns `object`.
 */
function baseSet(object, path, value, customizer) {
  if (!isObject(object)) {
    return object;
  }
  path = castPath(path, object);
  var index = -1,
    length = path.length,
    lastIndex = length - 1,
    nested = object;
  while (nested != null && ++index < length) {
    var key = toKey(path[index]),
      newValue = value;
    if (key == 'prototype' && isFunction(nested)) {
      throw new Error('Illegal access of function prototype');
    }
    if (index != lastIndex) {
      var objValue = hasOwnProperty.call(nested, key) ? nested[key] : undefined;
      newValue = customizer ? customizer(objValue, key, nested) : undefined;
      if (newValue === undefined) {
        newValue = isObject(objValue) ? objValue : isIndex(path[index + 1]) ? [] : {};
      }
    }
    assignValue(nested, key, newValue);
    nested = nested[key];
  }
  return object;
}
module.exports = baseSet;

/***/ }),

/***/ "../../../packages/opensearch-safer-lodash-set/lodash/set.js":
/*!*********************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/opensearch-safer-lodash-set/lodash/set.js ***!
  \*********************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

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

/* eslint-disable */

var baseSet = __webpack_require__(/*! ./_baseSet */ "../../../packages/opensearch-safer-lodash-set/lodash/_baseSet.js");

/**
 * Sets the value at `path` of `object`. If a portion of `path` doesn't exist,
 * it's created. Arrays are created for missing index properties while objects
 * are created for all other missing properties. Use `_.setWith` to customize
 * `path` creation.
 *
 * **Note:** This method mutates `object`.
 *
 * @static
 * @memberOf _
 * @since 3.7.0
 * @category Object
 * @param {Object} object The object to modify.
 * @param {Array|string} path The path of the property to set.
 * @param {*} value The value to set.
 * @returns {Object} Returns `object`.
 * @example
 *
 * var object = { 'a': [{ 'b': { 'c': 3 } }] };
 *
 * _.set(object, 'a[0].b.c', 4);
 * console.log(object.a[0].b.c);
 * // => 4
 *
 * _.set(object, ['x', '0', 'y', 'z'], 5);
 * console.log(object.x[0].y.z);
 * // => 5
 */
function set(object, path, value) {
  return object == null ? object : baseSet(object, path, value);
}
module.exports = set;

/***/ }),

/***/ "../../../packages/opensearch-safer-lodash-set/lodash/setWith.js":
/*!*************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/opensearch-safer-lodash-set/lodash/setWith.js ***!
  \*************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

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

/* eslint-disable */

var baseSet = __webpack_require__(/*! ./_baseSet */ "../../../packages/opensearch-safer-lodash-set/lodash/_baseSet.js");

/**
 * This method is like `_.set` except that it accepts `customizer` which is
 * invoked to produce the objects of `path`.  If `customizer` returns `undefined`
 * path creation is handled by the method instead. The `customizer` is invoked
 * with three arguments: (nsValue, key, nsObject).
 *
 * **Note:** This method mutates `object`.
 *
 * @static
 * @memberOf _
 * @since 4.0.0
 * @category Object
 * @param {Object} object The object to modify.
 * @param {Array|string} path The path of the property to set.
 * @param {*} value The value to set.
 * @param {Function} [customizer] The function to customize assigned values.
 * @returns {Object} Returns `object`.
 * @example
 *
 * var object = {};
 *
 * _.setWith(object, '[0][1]', 'a', Object);
 * // => { '0': { '1': 'a' } }
 */
function setWith(object, path, value, customizer) {
  customizer = typeof customizer == 'function' ? customizer : undefined;
  return object == null ? object : baseSet(object, path, value, customizer);
}
module.exports = setWith;

/***/ }),

/***/ "../../../packages/osd-analytics/target/web/index.js":
/*!*************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-analytics/target/web/index.js ***!
  \*************************************************************************************************/
/*! exports provided: ReportHTTP, Reporter, ReporterConfig, UiStatsMetricType, METRIC_TYPE, Report, ReportManager, Storage */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _reporter__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./reporter */ "../../../packages/osd-analytics/target/web/reporter.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ReportHTTP", function() { return _reporter__WEBPACK_IMPORTED_MODULE_0__["ReportHTTP"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Reporter", function() { return _reporter__WEBPACK_IMPORTED_MODULE_0__["Reporter"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ReporterConfig", function() { return _reporter__WEBPACK_IMPORTED_MODULE_0__["ReporterConfig"]; });

/* harmony import */ var _metrics__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./metrics */ "../../../packages/osd-analytics/target/web/metrics/index.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "UiStatsMetricType", function() { return _metrics__WEBPACK_IMPORTED_MODULE_1__["UiStatsMetricType"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "METRIC_TYPE", function() { return _metrics__WEBPACK_IMPORTED_MODULE_1__["METRIC_TYPE"]; });

/* harmony import */ var _report__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./report */ "../../../packages/osd-analytics/target/web/report.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Report", function() { return _report__WEBPACK_IMPORTED_MODULE_2__["Report"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ReportManager", function() { return _report__WEBPACK_IMPORTED_MODULE_2__["ReportManager"]; });

/* harmony import */ var _storage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./storage */ "../../../packages/osd-analytics/target/web/storage.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Storage", function() { return _storage__WEBPACK_IMPORTED_MODULE_3__["Storage"]; });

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

/***/ "../../../packages/osd-analytics/target/web/metrics/application_usage.js":
/*!*********************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-analytics/target/web/metrics/application_usage.js ***!
  \*********************************************************************************************************************/
/*! exports provided: ApplicationUsage */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ApplicationUsage", function() { return ApplicationUsage; });
/* harmony import */ var moment_timezone__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! moment-timezone */ "moment-timezone");
/* harmony import */ var moment_timezone__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(moment_timezone__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ */ "../../../packages/osd-analytics/target/web/metrics/index.js");
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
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
function _defineProperty(obj, key, value) {
  key = _toPropertyKey(key);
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
function _toPropertyKey(arg) {
  var key = _toPrimitive(arg, "string");
  return _typeof(key) === "symbol" ? key : String(key);
}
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



var ApplicationUsage = /*#__PURE__*/function () {
  function ApplicationUsage() {
    _classCallCheck(this, ApplicationUsage);
    _defineProperty(this, "currentUsage", void 0);
  }
  _createClass(ApplicationUsage, [{
    key: "start",
    value: function start() {
      var _this = this;
      // Count any clicks and assign it to the current app
      if (window) window.addEventListener('click', function () {
        return _this.currentUsage && _this.currentUsage.numberOfClicks++;
      });
    }
  }, {
    key: "appChanged",
    value: function appChanged(appId) {
      var currentUsage = this.currentUsage;
      if (appId) {
        this.currentUsage = {
          type: ___WEBPACK_IMPORTED_MODULE_1__["METRIC_TYPE"].APPLICATION_USAGE,
          appId: appId,
          startTime: moment_timezone__WEBPACK_IMPORTED_MODULE_0___default()(),
          numberOfClicks: 0
        };
      } else {
        this.currentUsage = void 0;
      }
      return currentUsage;
    }
  }]);
  return ApplicationUsage;
}();

/***/ }),

/***/ "../../../packages/osd-analytics/target/web/metrics/index.js":
/*!*********************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-analytics/target/web/metrics/index.js ***!
  \*********************************************************************************************************/
/*! exports provided: UiStatsMetric, createUiStatsMetric, UiStatsMetricType, Stats, trackUsageAgent, ApplicationUsage, ApplicationUsageCurrent, METRIC_TYPE */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "METRIC_TYPE", function() { return METRIC_TYPE; });
/* harmony import */ var _ui_stats__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ui_stats */ "../../../packages/osd-analytics/target/web/metrics/ui_stats.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "UiStatsMetric", function() { return _ui_stats__WEBPACK_IMPORTED_MODULE_0__["UiStatsMetric"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createUiStatsMetric", function() { return _ui_stats__WEBPACK_IMPORTED_MODULE_0__["createUiStatsMetric"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "UiStatsMetricType", function() { return _ui_stats__WEBPACK_IMPORTED_MODULE_0__["UiStatsMetricType"]; });

/* harmony import */ var _stats__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./stats */ "../../../packages/osd-analytics/target/web/metrics/stats.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Stats", function() { return _stats__WEBPACK_IMPORTED_MODULE_1__["Stats"]; });

/* harmony import */ var _user_agent__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./user_agent */ "../../../packages/osd-analytics/target/web/metrics/user_agent.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "trackUsageAgent", function() { return _user_agent__WEBPACK_IMPORTED_MODULE_2__["trackUsageAgent"]; });

/* harmony import */ var _application_usage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./application_usage */ "../../../packages/osd-analytics/target/web/metrics/application_usage.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ApplicationUsage", function() { return _application_usage__WEBPACK_IMPORTED_MODULE_3__["ApplicationUsage"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ApplicationUsageCurrent", function() { return _application_usage__WEBPACK_IMPORTED_MODULE_3__["ApplicationUsageCurrent"]; });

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





var METRIC_TYPE = /*#__PURE__*/function (METRIC_TYPE) {
  METRIC_TYPE["COUNT"] = "count";
  METRIC_TYPE["LOADED"] = "loaded";
  METRIC_TYPE["CLICK"] = "click";
  METRIC_TYPE["USER_AGENT"] = "user_agent";
  METRIC_TYPE["APPLICATION_USAGE"] = "application_usage";
  return METRIC_TYPE;
}({});

/***/ }),

/***/ "../../../packages/osd-analytics/target/web/metrics/stats.js":
/*!*********************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-analytics/target/web/metrics/stats.js ***!
  \*********************************************************************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "../../../packages/osd-analytics/target/web/metrics/ui_stats.js":
/*!************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-analytics/target/web/metrics/ui_stats.js ***!
  \************************************************************************************************************/
/*! exports provided: createUiStatsMetric */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createUiStatsMetric", function() { return createUiStatsMetric; });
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

function createUiStatsMetric(_ref) {
  var type = _ref.type,
    appName = _ref.appName,
    eventName = _ref.eventName,
    _ref$count = _ref.count,
    count = _ref$count === void 0 ? 1 : _ref$count;
  return {
    type: type,
    appName: appName,
    eventName: eventName,
    count: count
  };
}

/***/ }),

/***/ "../../../packages/osd-analytics/target/web/metrics/user_agent.js":
/*!**************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-analytics/target/web/metrics/user_agent.js ***!
  \**************************************************************************************************************/
/*! exports provided: trackUsageAgent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "trackUsageAgent", function() { return trackUsageAgent; });
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ */ "../../../packages/osd-analytics/target/web/metrics/index.js");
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


function trackUsageAgent(appName) {
  var userAgent = window && window.navigator && window.navigator.userAgent || '';
  return {
    type: ___WEBPACK_IMPORTED_MODULE_0__["METRIC_TYPE"].USER_AGENT,
    appName: appName,
    userAgent: userAgent
  };
}

/***/ }),

/***/ "../../../packages/osd-analytics/target/web/report.js":
/*!**************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-analytics/target/web/report.js ***!
  \**************************************************************************************************/
/*! exports provided: ReportManager */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ReportManager", function() { return ReportManager; });
/* harmony import */ var moment_timezone__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! moment-timezone */ "moment-timezone");
/* harmony import */ var moment_timezone__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(moment_timezone__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _util__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./util */ "../../../packages/osd-analytics/target/web/util.js");
/* harmony import */ var _metrics__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./metrics */ "../../../packages/osd-analytics/target/web/metrics/index.js");
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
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
function _defineProperty(obj, key, value) {
  key = _toPropertyKey(key);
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
function _toPropertyKey(arg) {
  var key = _toPrimitive(arg, "string");
  return _typeof(key) === "symbol" ? key : String(key);
}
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




var REPORT_VERSION = 1;
var ReportManager = /*#__PURE__*/function () {
  function ReportManager(report) {
    _classCallCheck(this, ReportManager);
    _defineProperty(this, "report", void 0);
    this.report = report || ReportManager.createReport();
  }
  _createClass(ReportManager, [{
    key: "clearReport",
    value: function clearReport() {
      this.report = ReportManager.createReport();
    }
  }, {
    key: "isReportEmpty",
    value: function isReportEmpty() {
      var _this$report = this.report,
        uiStatsMetrics = _this$report.uiStatsMetrics,
        userAgent = _this$report.userAgent,
        appUsage = _this$report.application_usage;
      var noUiStats = !uiStatsMetrics || Object.keys(uiStatsMetrics).length === 0;
      var noUserAgent = !userAgent || Object.keys(userAgent).length === 0;
      var noAppUsage = !appUsage || Object.keys(appUsage).length === 0;
      return noUiStats && noUserAgent && noAppUsage;
    }
  }, {
    key: "incrementStats",
    value: function incrementStats(count, stats) {
      var _ref = stats || {},
        _ref$min = _ref.min,
        min = _ref$min === void 0 ? 0 : _ref$min,
        _ref$max = _ref.max,
        max = _ref$max === void 0 ? 0 : _ref$max,
        _ref$sum = _ref.sum,
        sum = _ref$sum === void 0 ? 0 : _ref$sum;
      var newMin = Math.min(min, count);
      var newMax = Math.max(max, count);
      var newAvg = newMin + newMax / 2;
      var newSum = sum + count;
      return {
        min: newMin,
        max: newMax,
        avg: newAvg,
        sum: newSum
      };
    }
  }, {
    key: "assignReports",
    value: function assignReports(newMetrics) {
      var _this = this;
      Object(_util__WEBPACK_IMPORTED_MODULE_1__["wrapArray"])(newMetrics).forEach(function (newMetric) {
        return _this.assignReport(_this.report, newMetric);
      });
      return {
        report: this.report
      };
    }
  }, {
    key: "assignReport",
    value: function assignReport(report, metric) {
      var key = ReportManager.createMetricKey(metric);
      switch (metric.type) {
        case _metrics__WEBPACK_IMPORTED_MODULE_2__["METRIC_TYPE"].USER_AGENT:
          {
            var appName = metric.appName,
              type = metric.type,
              userAgent = metric.userAgent;
            if (userAgent) {
              report.userAgent = _defineProperty({}, key, {
                key: key,
                appName: appName,
                type: type,
                userAgent: metric.userAgent
              });
            }
            return;
          }
        case _metrics__WEBPACK_IMPORTED_MODULE_2__["METRIC_TYPE"].CLICK:
        case _metrics__WEBPACK_IMPORTED_MODULE_2__["METRIC_TYPE"].LOADED:
        case _metrics__WEBPACK_IMPORTED_MODULE_2__["METRIC_TYPE"].COUNT:
          {
            var _appName = metric.appName,
              _type = metric.type,
              eventName = metric.eventName,
              count = metric.count;
            report.uiStatsMetrics = report.uiStatsMetrics || {};
            var existingStats = (report.uiStatsMetrics[key] || {}).stats;
            report.uiStatsMetrics[key] = {
              key: key,
              appName: _appName,
              eventName: eventName,
              type: _type,
              stats: this.incrementStats(count, existingStats)
            };
            return;
          }
        case _metrics__WEBPACK_IMPORTED_MODULE_2__["METRIC_TYPE"].APPLICATION_USAGE:
          var numberOfClicks = metric.numberOfClicks,
            startTime = metric.startTime;
          var minutesOnScreen = moment_timezone__WEBPACK_IMPORTED_MODULE_0___default()().diff(startTime, 'minutes', true);
          report.application_usage = report.application_usage || {};
          var appExistingData = report.application_usage[key] || {
            minutesOnScreen: 0,
            numberOfClicks: 0
          };
          report.application_usage[key] = {
            minutesOnScreen: appExistingData.minutesOnScreen + minutesOnScreen,
            numberOfClicks: appExistingData.numberOfClicks + numberOfClicks
          };
          break;
        default:
          throw new _util__WEBPACK_IMPORTED_MODULE_1__["UnreachableCaseError"](metric);
      }
    }
  }], [{
    key: "createReport",
    value: function createReport() {
      return {
        reportVersion: REPORT_VERSION
      };
    }
  }, {
    key: "createMetricKey",
    value: function createMetricKey(metric) {
      switch (metric.type) {
        case _metrics__WEBPACK_IMPORTED_MODULE_2__["METRIC_TYPE"].USER_AGENT:
          {
            var appName = metric.appName,
              type = metric.type;
            return "".concat(appName, "-").concat(type);
          }
        case _metrics__WEBPACK_IMPORTED_MODULE_2__["METRIC_TYPE"].CLICK:
        case _metrics__WEBPACK_IMPORTED_MODULE_2__["METRIC_TYPE"].LOADED:
        case _metrics__WEBPACK_IMPORTED_MODULE_2__["METRIC_TYPE"].COUNT:
          {
            var _appName2 = metric.appName,
              eventName = metric.eventName,
              _type2 = metric.type;
            return "".concat(_appName2, "-").concat(_type2, "-").concat(eventName);
          }
        case _metrics__WEBPACK_IMPORTED_MODULE_2__["METRIC_TYPE"].APPLICATION_USAGE:
          return metric.appId;
        default:
          throw new _util__WEBPACK_IMPORTED_MODULE_1__["UnreachableCaseError"](metric);
      }
    }
  }]);
  return ReportManager;
}();
_defineProperty(ReportManager, "REPORT_VERSION", REPORT_VERSION);

/***/ }),

/***/ "../../../packages/osd-analytics/target/web/reporter.js":
/*!****************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-analytics/target/web/reporter.js ***!
  \****************************************************************************************************/
/*! exports provided: Reporter */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Reporter", function() { return Reporter; });
/* harmony import */ var _util__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./util */ "../../../packages/osd-analytics/target/web/util.js");
/* harmony import */ var _metrics__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./metrics */ "../../../packages/osd-analytics/target/web/metrics/index.js");
/* harmony import */ var _storage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./storage */ "../../../packages/osd-analytics/target/web/storage.js");
/* harmony import */ var _report__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./report */ "../../../packages/osd-analytics/target/web/report.js");
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
function _regeneratorRuntime() {
  "use strict";

  /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */
  _regeneratorRuntime = function _regeneratorRuntime() {
    return e;
  };
  var t,
    e = {},
    r = Object.prototype,
    n = r.hasOwnProperty,
    o = Object.defineProperty || function (t, e, r) {
      t[e] = r.value;
    },
    i = "function" == typeof Symbol ? Symbol : {},
    a = i.iterator || "@@iterator",
    c = i.asyncIterator || "@@asyncIterator",
    u = i.toStringTag || "@@toStringTag";
  function define(t, e, r) {
    return Object.defineProperty(t, e, {
      value: r,
      enumerable: !0,
      configurable: !0,
      writable: !0
    }), t[e];
  }
  try {
    define({}, "");
  } catch (t) {
    define = function define(t, e, r) {
      return t[e] = r;
    };
  }
  function wrap(t, e, r, n) {
    var i = e && e.prototype instanceof Generator ? e : Generator,
      a = Object.create(i.prototype),
      c = new Context(n || []);
    return o(a, "_invoke", {
      value: makeInvokeMethod(t, r, c)
    }), a;
  }
  function tryCatch(t, e, r) {
    try {
      return {
        type: "normal",
        arg: t.call(e, r)
      };
    } catch (t) {
      return {
        type: "throw",
        arg: t
      };
    }
  }
  e.wrap = wrap;
  var h = "suspendedStart",
    l = "suspendedYield",
    f = "executing",
    s = "completed",
    y = {};
  function Generator() {}
  function GeneratorFunction() {}
  function GeneratorFunctionPrototype() {}
  var p = {};
  define(p, a, function () {
    return this;
  });
  var d = Object.getPrototypeOf,
    v = d && d(d(values([])));
  v && v !== r && n.call(v, a) && (p = v);
  var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p);
  function defineIteratorMethods(t) {
    ["next", "throw", "return"].forEach(function (e) {
      define(t, e, function (t) {
        return this._invoke(e, t);
      });
    });
  }
  function AsyncIterator(t, e) {
    function invoke(r, o, i, a) {
      var c = tryCatch(t[r], t, o);
      if ("throw" !== c.type) {
        var u = c.arg,
          h = u.value;
        return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) {
          invoke("next", t, i, a);
        }, function (t) {
          invoke("throw", t, i, a);
        }) : e.resolve(h).then(function (t) {
          u.value = t, i(u);
        }, function (t) {
          return invoke("throw", t, i, a);
        });
      }
      a(c.arg);
    }
    var r;
    o(this, "_invoke", {
      value: function value(t, n) {
        function callInvokeWithMethodAndArg() {
          return new e(function (e, r) {
            invoke(t, n, e, r);
          });
        }
        return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg();
      }
    });
  }
  function makeInvokeMethod(e, r, n) {
    var o = h;
    return function (i, a) {
      if (o === f) throw new Error("Generator is already running");
      if (o === s) {
        if ("throw" === i) throw a;
        return {
          value: t,
          done: !0
        };
      }
      for (n.method = i, n.arg = a;;) {
        var c = n.delegate;
        if (c) {
          var u = maybeInvokeDelegate(c, n);
          if (u) {
            if (u === y) continue;
            return u;
          }
        }
        if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) {
          if (o === h) throw o = s, n.arg;
          n.dispatchException(n.arg);
        } else "return" === n.method && n.abrupt("return", n.arg);
        o = f;
        var p = tryCatch(e, r, n);
        if ("normal" === p.type) {
          if (o = n.done ? s : l, p.arg === y) continue;
          return {
            value: p.arg,
            done: n.done
          };
        }
        "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg);
      }
    };
  }
  function maybeInvokeDelegate(e, r) {
    var n = r.method,
      o = e.iterator[n];
    if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y;
    var i = tryCatch(o, e.iterator, r.arg);
    if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y;
    var a = i.arg;
    return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y);
  }
  function pushTryEntry(t) {
    var e = {
      tryLoc: t[0]
    };
    1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e);
  }
  function resetTryEntry(t) {
    var e = t.completion || {};
    e.type = "normal", delete e.arg, t.completion = e;
  }
  function Context(t) {
    this.tryEntries = [{
      tryLoc: "root"
    }], t.forEach(pushTryEntry, this), this.reset(!0);
  }
  function values(e) {
    if (e || "" === e) {
      var r = e[a];
      if (r) return r.call(e);
      if ("function" == typeof e.next) return e;
      if (!isNaN(e.length)) {
        var o = -1,
          i = function next() {
            for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next;
            return next.value = t, next.done = !0, next;
          };
        return i.next = i;
      }
    }
    throw new TypeError(_typeof(e) + " is not iterable");
  }
  return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", {
    value: GeneratorFunctionPrototype,
    configurable: !0
  }), o(GeneratorFunctionPrototype, "constructor", {
    value: GeneratorFunction,
    configurable: !0
  }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) {
    var e = "function" == typeof t && t.constructor;
    return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name));
  }, e.mark = function (t) {
    return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t;
  }, e.awrap = function (t) {
    return {
      __await: t
    };
  }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () {
    return this;
  }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) {
    void 0 === i && (i = Promise);
    var a = new AsyncIterator(wrap(t, r, n, o), i);
    return e.isGeneratorFunction(r) ? a : a.next().then(function (t) {
      return t.done ? t.value : a.next();
    });
  }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () {
    return this;
  }), define(g, "toString", function () {
    return "[object Generator]";
  }), e.keys = function (t) {
    var e = Object(t),
      r = [];
    for (var n in e) r.push(n);
    return r.reverse(), function next() {
      for (; r.length;) {
        var t = r.pop();
        if (t in e) return next.value = t, next.done = !1, next;
      }
      return next.done = !0, next;
    };
  }, e.values = values, Context.prototype = {
    constructor: Context,
    reset: function reset(e) {
      if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t);
    },
    stop: function stop() {
      this.done = !0;
      var t = this.tryEntries[0].completion;
      if ("throw" === t.type) throw t.arg;
      return this.rval;
    },
    dispatchException: function dispatchException(e) {
      if (this.done) throw e;
      var r = this;
      function handle(n, o) {
        return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o;
      }
      for (var o = this.tryEntries.length - 1; o >= 0; --o) {
        var i = this.tryEntries[o],
          a = i.completion;
        if ("root" === i.tryLoc) return handle("end");
        if (i.tryLoc <= this.prev) {
          var c = n.call(i, "catchLoc"),
            u = n.call(i, "finallyLoc");
          if (c && u) {
            if (this.prev < i.catchLoc) return handle(i.catchLoc, !0);
            if (this.prev < i.finallyLoc) return handle(i.finallyLoc);
          } else if (c) {
            if (this.prev < i.catchLoc) return handle(i.catchLoc, !0);
          } else {
            if (!u) throw new Error("try statement without catch or finally");
            if (this.prev < i.finallyLoc) return handle(i.finallyLoc);
          }
        }
      }
    },
    abrupt: function abrupt(t, e) {
      for (var r = this.tryEntries.length - 1; r >= 0; --r) {
        var o = this.tryEntries[r];
        if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) {
          var i = o;
          break;
        }
      }
      i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null);
      var a = i ? i.completion : {};
      return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a);
    },
    complete: function complete(t, e) {
      if ("throw" === t.type) throw t.arg;
      return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y;
    },
    finish: function finish(t) {
      for (var e = this.tryEntries.length - 1; e >= 0; --e) {
        var r = this.tryEntries[e];
        if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y;
      }
    },
    "catch": function _catch(t) {
      for (var e = this.tryEntries.length - 1; e >= 0; --e) {
        var r = this.tryEntries[e];
        if (r.tryLoc === t) {
          var n = r.completion;
          if ("throw" === n.type) {
            var o = n.arg;
            resetTryEntry(r);
          }
          return o;
        }
      }
      throw new Error("illegal catch attempt");
    },
    delegateYield: function delegateYield(e, r, n) {
      return this.delegate = {
        iterator: values(e),
        resultName: r,
        nextLoc: n
      }, "next" === this.method && (this.arg = t), y;
    }
  }, e;
}
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) {
  try {
    var info = gen[key](arg);
    var value = info.value;
  } catch (error) {
    reject(error);
    return;
  }
  if (info.done) {
    resolve(value);
  } else {
    Promise.resolve(value).then(_next, _throw);
  }
}
function _asyncToGenerator(fn) {
  return function () {
    var self = this,
      args = arguments;
    return new Promise(function (resolve, reject) {
      var gen = fn.apply(self, args);
      function _next(value) {
        asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value);
      }
      function _throw(err) {
        asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err);
      }
      _next(undefined);
    });
  };
}
function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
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
function _defineProperty(obj, key, value) {
  key = _toPropertyKey(key);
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
function _toPropertyKey(arg) {
  var key = _toPrimitive(arg, "string");
  return _typeof(key) === "symbol" ? key : String(key);
}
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






var Reporter = /*#__PURE__*/function () {
  function Reporter(config) {
    var _this = this;
    _classCallCheck(this, Reporter);
    _defineProperty(this, "checkInterval", void 0);
    _defineProperty(this, "interval", void 0);
    _defineProperty(this, "lastAppId", void 0);
    // private http: ReportHTTP;
    _defineProperty(this, "reportManager", void 0);
    _defineProperty(this, "storageManager", void 0);
    _defineProperty(this, "applicationUsage", void 0);
    _defineProperty(this, "debug", void 0);
    _defineProperty(this, "retryCount", 0);
    _defineProperty(this, "maxRetries", 3);
    _defineProperty(this, "started", false);
    _defineProperty(this, "start", function () {
      if (!_this.interval) {
        _this.interval = setTimeout(function () {
          _this.interval = undefined;
          _this.sendReports();
        }, _this.checkInterval);
      }
      if (_this.started) {
        return;
      }
      if (window && document) {
        // Before leaving the page, make sure we store the current usage
        window.addEventListener('beforeunload', function () {
          return _this.reportApplicationUsage();
        });

        // Monitoring dashboards might be open in background and we are fine with that
        // but we don't want to report hours if the user goes to another tab and OpenSearch Dashboards is not shown
        document.addEventListener('visibilitychange', function () {
          if (document.visibilityState === 'visible' && _this.lastAppId) {
            _this.reportApplicationUsage(_this.lastAppId);
          } else if (document.visibilityState === 'hidden') {
            _this.reportApplicationUsage();

            // We also want to send the report now because intervals and timeouts be stalled when too long in the "hidden" state
            _this.sendReports();
          }
        });
      }
      _this.started = true;
      _this.applicationUsage.start();
    });
    _defineProperty(this, "reportUiStats", function (appName, type, eventNames, count) {
      var metrics = Object(_util__WEBPACK_IMPORTED_MODULE_0__["wrapArray"])(eventNames).map(function (eventName) {
        _this.log("".concat(type, " Metric -> (").concat(appName, ":").concat(eventName, "):"));
        var report = Object(_metrics__WEBPACK_IMPORTED_MODULE_1__["createUiStatsMetric"])({
          type: type,
          appName: appName,
          eventName: eventName,
          count: count
        });
        _this.log(report);
        return report;
      });
      _this.saveToReport(metrics);
    });
    _defineProperty(this, "reportUserAgent", function (appName) {
      _this.log("Reporting user-agent.");
      var report = Object(_metrics__WEBPACK_IMPORTED_MODULE_1__["trackUsageAgent"])(appName);
      _this.saveToReport([report]);
    });
    _defineProperty(this, "sendReports", /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
      var versionMismatch;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            if (!_this.reportManager.isReportEmpty()) {
              try {
                // await this.http(this.reportManager.report);
                _this.flushReport();
              } catch (err) {
                _this.log("Error Sending Metrics Report ".concat(err));
                _this.retryCount = _this.retryCount + 1;
                versionMismatch = _this.reportManager.report.reportVersion !== _report__WEBPACK_IMPORTED_MODULE_3__["ReportManager"].REPORT_VERSION;
                if (versionMismatch || _this.retryCount > _this.maxRetries) {
                  _this.flushReport();
                }
              }
            }
            _this.start();
          case 2:
          case "end":
            return _context.stop();
        }
      }, _callee);
    })));
    var storage = config.storage,
      debug = config.debug,
      _config$checkInterval = config.checkInterval,
      checkInterval = _config$checkInterval === void 0 ? 90000 : _config$checkInterval,
      _config$storageKey = config.storageKey,
      storageKey = _config$storageKey === void 0 ? 'analytics' : _config$storageKey;
    // this.http = http;
    this.checkInterval = checkInterval;
    this.applicationUsage = new _metrics__WEBPACK_IMPORTED_MODULE_1__["ApplicationUsage"]();
    this.storageManager = new _storage__WEBPACK_IMPORTED_MODULE_2__["ReportStorageManager"](storageKey, storage);
    var storedReport = this.storageManager.get();
    this.reportManager = new _report__WEBPACK_IMPORTED_MODULE_3__["ReportManager"](storedReport);
    this.debug = !!debug;
  }
  _createClass(Reporter, [{
    key: "saveToReport",
    value: function saveToReport(newMetrics) {
      this.reportManager.assignReports(newMetrics);
      this.storageManager.store(this.reportManager.report);
    }
  }, {
    key: "flushReport",
    value: function flushReport() {
      this.retryCount = 0;
      this.reportManager.clearReport();
      this.storageManager.store(this.reportManager.report);
    }
  }, {
    key: "log",
    value: function log(message) {
      if (this.debug) {
        // eslint-disable-next-line
        console.debug(message);
      }
    }
  }, {
    key: "reportApplicationUsage",
    value: function reportApplicationUsage(appId) {
      this.log("Reporting application changed to ".concat(appId));
      this.lastAppId = appId || this.lastAppId;
      // const appChangedReport = this.applicationUsage.appChanged(appId);
      // if (appChangedReport) this.saveToReport([appChangedReport]);
    }
  }]);

  return Reporter;
}();

/***/ }),

/***/ "../../../packages/osd-analytics/target/web/storage.js":
/*!***************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-analytics/target/web/storage.js ***!
  \***************************************************************************************************/
/*! exports provided: ReportStorageManager */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ReportStorageManager", function() { return ReportStorageManager; });
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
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
function _defineProperty(obj, key, value) {
  key = _toPropertyKey(key);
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
function _toPropertyKey(arg) {
  var key = _toPrimitive(arg, "string");
  return _typeof(key) === "symbol" ? key : String(key);
}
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

var ReportStorageManager = /*#__PURE__*/function () {
  function ReportStorageManager(storageKey, storage) {
    _classCallCheck(this, ReportStorageManager);
    _defineProperty(this, "storageKey", void 0);
    _defineProperty(this, "storage", void 0);
    this.storageKey = storageKey;
    this.storage = storage;
  }
  _createClass(ReportStorageManager, [{
    key: "get",
    value: function get() {
      if (!this.storage) return;
      return this.storage.get(this.storageKey);
    }
  }, {
    key: "store",
    value: function store(report) {
      if (!this.storage) return;
      this.storage.set(this.storageKey, report);
    }
  }]);
  return ReportStorageManager;
}();

/***/ }),

/***/ "../../../packages/osd-analytics/target/web/util.js":
/*!************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-analytics/target/web/util.js ***!
  \************************************************************************************************/
/*! exports provided: wrapArray, UnreachableCaseError */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "wrapArray", function() { return wrapArray; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UnreachableCaseError", function() { return UnreachableCaseError; });
function _typeof(o) {
  "@babel/helpers - typeof";

  return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) {
    return typeof o;
  } : function (o) {
    return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
  }, _typeof(o);
}
function _defineProperties(target, props) {
  for (var i = 0; i < props.length; i++) {
    var descriptor = props[i];
    descriptor.enumerable = descriptor.enumerable || false;
    descriptor.configurable = true;
    if ("value" in descriptor) descriptor.writable = true;
    Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor);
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
function _toPropertyKey(arg) {
  var key = _toPrimitive(arg, "string");
  return _typeof(key) === "symbol" ? key : String(key);
}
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
function _classCallCheck(instance, Constructor) {
  if (!(instance instanceof Constructor)) {
    throw new TypeError("Cannot call a class as a function");
  }
}
function _inherits(subClass, superClass) {
  if (typeof superClass !== "function" && superClass !== null) {
    throw new TypeError("Super expression must either be null or a function");
  }
  subClass.prototype = Object.create(superClass && superClass.prototype, {
    constructor: {
      value: subClass,
      writable: true,
      configurable: true
    }
  });
  Object.defineProperty(subClass, "prototype", {
    writable: false
  });
  if (superClass) _setPrototypeOf(subClass, superClass);
}
function _createSuper(Derived) {
  var hasNativeReflectConstruct = _isNativeReflectConstruct();
  return function _createSuperInternal() {
    var Super = _getPrototypeOf(Derived),
      result;
    if (hasNativeReflectConstruct) {
      var NewTarget = _getPrototypeOf(this).constructor;
      result = Reflect.construct(Super, arguments, NewTarget);
    } else {
      result = Super.apply(this, arguments);
    }
    return _possibleConstructorReturn(this, result);
  };
}
function _possibleConstructorReturn(self, call) {
  if (call && (_typeof(call) === "object" || typeof call === "function")) {
    return call;
  } else if (call !== void 0) {
    throw new TypeError("Derived constructors may only return object or undefined");
  }
  return _assertThisInitialized(self);
}
function _assertThisInitialized(self) {
  if (self === void 0) {
    throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  }
  return self;
}
function _wrapNativeSuper(Class) {
  var _cache = typeof Map === "function" ? new Map() : undefined;
  _wrapNativeSuper = function _wrapNativeSuper(Class) {
    if (Class === null || !_isNativeFunction(Class)) return Class;
    if (typeof Class !== "function") {
      throw new TypeError("Super expression must either be null or a function");
    }
    if (typeof _cache !== "undefined") {
      if (_cache.has(Class)) return _cache.get(Class);
      _cache.set(Class, Wrapper);
    }
    function Wrapper() {
      return _construct(Class, arguments, _getPrototypeOf(this).constructor);
    }
    Wrapper.prototype = Object.create(Class.prototype, {
      constructor: {
        value: Wrapper,
        enumerable: false,
        writable: true,
        configurable: true
      }
    });
    return _setPrototypeOf(Wrapper, Class);
  };
  return _wrapNativeSuper(Class);
}
function _construct(Parent, args, Class) {
  if (_isNativeReflectConstruct()) {
    _construct = Reflect.construct.bind();
  } else {
    _construct = function _construct(Parent, args, Class) {
      var a = [null];
      a.push.apply(a, args);
      var Constructor = Function.bind.apply(Parent, a);
      var instance = new Constructor();
      if (Class) _setPrototypeOf(instance, Class.prototype);
      return instance;
    };
  }
  return _construct.apply(null, arguments);
}
function _isNativeReflectConstruct() {
  if (typeof Reflect === "undefined" || !Reflect.construct) return false;
  if (Reflect.construct.sham) return false;
  if (typeof Proxy === "function") return true;
  try {
    Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
    return true;
  } catch (e) {
    return false;
  }
}
function _isNativeFunction(fn) {
  try {
    return Function.toString.call(fn).indexOf("[native code]") !== -1;
  } catch (e) {
    return typeof fn === "function";
  }
}
function _setPrototypeOf(o, p) {
  _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) {
    o.__proto__ = p;
    return o;
  };
  return _setPrototypeOf(o, p);
}
function _getPrototypeOf(o) {
  _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) {
    return o.__proto__ || Object.getPrototypeOf(o);
  };
  return _getPrototypeOf(o);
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

function wrapArray(subj) {
  return Array.isArray(subj) ? subj : [subj];
}
var UnreachableCaseError = /*#__PURE__*/function (_Error) {
  _inherits(UnreachableCaseError, _Error);
  var _super = _createSuper(UnreachableCaseError);
  function UnreachableCaseError(val) {
    _classCallCheck(this, UnreachableCaseError);
    return _super.call(this, "Unreachable case: ".concat(val));
  }
  return _createClass(UnreachableCaseError);
}( /*#__PURE__*/_wrapNativeSuper(Error));

/***/ }),

/***/ "../../../packages/osd-optimizer/target/worker/entry_point_creator.js":
/*!******************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-optimizer/target/worker/entry_point_creator.js ***!
  \******************************************************************************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_val_loader_dist_cjs_js_key_visualizations_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../node_modules/val-loader/dist/cjs.js?key=visualizations!../../../osd-ui-shared-deps/public_path_module_creator.js */ "../../../node_modules/val-loader/dist/cjs.js?key=visualizations!../../../packages/osd-ui-shared-deps/public_path_module_creator.js");
/* harmony import */ var _node_modules_val_loader_dist_cjs_js_key_visualizations_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_val_loader_dist_cjs_js_key_visualizations_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0__);
__osdBundles__.define('plugin/visualizations/public', __webpack_require__, /*require.resolve*/(/*! ../../../../src/plugins/visualizations/public */ "./public/index.ts"))

/***/ }),

/***/ "./common/constants.ts":
/*!*****************************!*\
  !*** ./common/constants.ts ***!
  \*****************************/
/*! exports provided: VISUALIZE_ENABLE_LABS_SETTING, VISUALIZE_DISABLE_BUCKET_AGG_SETTING */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VISUALIZE_ENABLE_LABS_SETTING", function() { return VISUALIZE_ENABLE_LABS_SETTING; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VISUALIZE_DISABLE_BUCKET_AGG_SETTING", function() { return VISUALIZE_DISABLE_BUCKET_AGG_SETTING; });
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

var VISUALIZE_ENABLE_LABS_SETTING = 'visualize:enableLabs';
var VISUALIZE_DISABLE_BUCKET_AGG_SETTING = 'visualize:disableBucketAgg';

/***/ }),

/***/ "./public/components/index.ts":
/*!************************************!*\
  !*** ./public/components/index.ts ***!
  \************************************/
/*! exports provided: Visualization, VisualizationContainer, VisualizationNoResults */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _visualization__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./visualization */ "./public/components/visualization.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Visualization", function() { return _visualization__WEBPACK_IMPORTED_MODULE_0__["Visualization"]; });

/* harmony import */ var _visualization_container__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./visualization_container */ "./public/components/visualization_container.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisualizationContainer", function() { return _visualization_container__WEBPACK_IMPORTED_MODULE_1__["VisualizationContainer"]; });

/* harmony import */ var _visualization_noresults__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./visualization_noresults */ "./public/components/visualization_noresults.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisualizationNoResults", function() { return _visualization_noresults__WEBPACK_IMPORTED_MODULE_2__["VisualizationNoResults"]; });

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

/***/ "./public/components/visualization.tsx":
/*!*********************************************!*\
  !*** ./public/components/visualization.tsx ***!
  \*********************************************/
/*! exports provided: Visualization */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Visualization", function() { return Visualization; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _legacy_memoize__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../legacy/memoize */ "./public/legacy/memoize.ts");
/* harmony import */ var _visualization_chart__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./visualization_chart */ "./public/components/visualization_chart.tsx");
/* harmony import */ var _visualization_noresults__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./visualization_noresults */ "./public/components/visualization_noresults.tsx");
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






function shouldShowNoResultsMessage(vis, visData) {
  var requiresSearch = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(vis, 'type.requiresSearch');
  var rows = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(visData, 'rows');
  var isZeroHits = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(visData, 'hits') === 0 || rows && !rows.length;
  var shouldShowMessage = !Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(vis, 'type.useCustomNoDataScreen');
  return Boolean(requiresSearch && isZeroHits && shouldShowMessage);
}
var Visualization = /*#__PURE__*/function (_React$Component) {
  _inherits(Visualization, _React$Component);
  var _super = _createSuper(Visualization);
  function Visualization(props) {
    var _this;
    _classCallCheck(this, Visualization);
    _this = _super.call(this, props);
    _defineProperty(_assertThisInitialized(_this), "showNoResultsMessage", Object(_legacy_memoize__WEBPACK_IMPORTED_MODULE_2__["memoizeLast"])(shouldShowNoResultsMessage));
    props.vis.setUiState(props.uiState);
    return _this;
  }
  _createClass(Visualization, [{
    key: "render",
    value: function render() {
      var _this$props = this.props,
        vis = _this$props.vis,
        visData = _this$props.visData,
        visParams = _this$props.visParams,
        onInit = _this$props.onInit,
        uiState = _this$props.uiState,
        listenOnChange = _this$props.listenOnChange;
      var noResults = this.showNoResultsMessage(vis, visData);
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: "visualization"
      }, noResults ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_visualization_noresults__WEBPACK_IMPORTED_MODULE_4__["VisualizationNoResults"], {
        onInit: onInit
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_visualization_chart__WEBPACK_IMPORTED_MODULE_3__["VisualizationChart"], {
        vis: vis,
        visData: visData,
        visParams: visParams,
        onInit: onInit,
        uiState: uiState,
        listenOnChange: listenOnChange
      }));
    }
  }, {
    key: "shouldComponentUpdate",
    value: function shouldComponentUpdate(nextProps) {
      if (nextProps.uiState !== this.props.uiState) {
        throw new Error('Changing uiState on <Visualization/> is not supported!');
      }
      return true;
    }
  }]);
  return Visualization;
}(react__WEBPACK_IMPORTED_MODULE_1___default.a.Component);

/***/ }),

/***/ "./public/components/visualization_chart.tsx":
/*!***************************************************!*\
  !*** ./public/components/visualization_chart.tsx ***!
  \***************************************************/
/*! exports provided: VisualizationChart */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VisualizationChart", function() { return VisualizationChart; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ "rxjs");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(rxjs__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ "rxjs/operators");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../opensearch_dashboards_utils/public */ "plugin/opensearchDashboardsUtils/public");
/* harmony import */ var _opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_3__);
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





var VisualizationChart = /*#__PURE__*/function (_React$Component) {
  _inherits(VisualizationChart, _React$Component);
  var _super = _createSuper(VisualizationChart);
  function VisualizationChart(props) {
    var _this;
    _classCallCheck(this, VisualizationChart);
    _this = _super.call(this, props);
    _defineProperty(_assertThisInitialized(_this), "resizeChecker", void 0);
    _defineProperty(_assertThisInitialized(_this), "visualization", void 0);
    _defineProperty(_assertThisInitialized(_this), "chartDiv", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createRef());
    _defineProperty(_assertThisInitialized(_this), "containerDiv", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createRef());
    _defineProperty(_assertThisInitialized(_this), "renderSubject", void 0);
    _defineProperty(_assertThisInitialized(_this), "renderSubscription", void 0);
    _defineProperty(_assertThisInitialized(_this), "onUiStateChanged", function () {
      _this.startRenderVisualization();
    });
    _this.renderSubject = new rxjs__WEBPACK_IMPORTED_MODULE_1__["Subject"]();
    var render$ = _this.renderSubject.asObservable().pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["share"])());
    var success$ = render$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["filter"])(function (_ref) {
      var vis = _ref.vis,
        visData = _ref.visData;
      return vis && (!vis.type.requiresSearch || visData);
    }), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["debounceTime"])(100), Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["switchMap"])( /*#__PURE__*/function () {
      var _ref3 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(_ref2) {
        var vis, visData, visParams;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              vis = _ref2.vis, visData = _ref2.visData, visParams = _ref2.visParams;
              if (_this.visualization) {
                _context.next = 3;
                break;
              }
              throw new Error('Visualization implementation was not initialized on first render.');
            case 3:
              return _context.abrupt("return", _this.visualization.render(visData, visParams));
            case 4:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      return function (_x) {
        return _ref3.apply(this, arguments);
      };
    }()));
    _this.renderSubscription = success$.subscribe(function () {
      if (_this.props.onInit) {
        _this.props.onInit();
      }
    });
    return _this;
  }
  _createClass(VisualizationChart, [{
    key: "render",
    value: function render() {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
        className: "visChart__container osd-resetFocusState",
        tabIndex: 0,
        ref: this.containerDiv
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
        className: "visChart",
        ref: this.chartDiv
      }));
    }
  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      var _this2 = this;
      if (!this.chartDiv.current || !this.containerDiv.current) {
        throw new Error('chartDiv and currentDiv reference should always be present.');
      }
      var vis = this.props.vis;
      var Visualization = vis.type.visualization;
      if (!Visualization) {
        throw new Error('Tried to use VisualizationChart component with a vis without visualization property.');
      }
      this.visualization = new Visualization(this.chartDiv.current, vis);

      // We know that containerDiv.current will never be null, since we will always
      // have rendered and the div is always rendered into the tree (i.e. not
      // inside any condition).
      this.resizeChecker = new _opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_3__["ResizeChecker"](this.containerDiv.current);
      this.resizeChecker.on('resize', function () {
        return _this2.startRenderVisualization();
      });
      if (this.props.listenOnChange) {
        this.props.uiState.on('change', this.onUiStateChanged);
      }
      this.startRenderVisualization();
    }
  }, {
    key: "componentDidUpdate",
    value: function componentDidUpdate() {
      this.startRenderVisualization();
    }
  }, {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      if (this.renderSubscription) {
        this.renderSubscription.unsubscribe();
      }
      if (this.resizeChecker) {
        this.resizeChecker.destroy();
      }
      if (this.visualization) {
        this.visualization.destroy();
      }
    }
  }, {
    key: "startRenderVisualization",
    value: function startRenderVisualization() {
      if (this.containerDiv.current && this.chartDiv.current) {
        this.renderSubject.next({
          vis: this.props.vis,
          visData: this.props.visData,
          visParams: this.props.visParams
        });
      }
    }
  }]);
  return VisualizationChart;
}(react__WEBPACK_IMPORTED_MODULE_0___default.a.Component);


/***/ }),

/***/ "./public/components/visualization_container.tsx":
/*!*******************************************************!*\
  !*** ./public/components/visualization_container.tsx ***!
  \*******************************************************/
/*! exports provided: VisualizationContainer */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VisualizationContainer", function() { return VisualizationContainer; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _visualization_noresults__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./visualization_noresults */ "./public/components/visualization_noresults.tsx");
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





var VisualizationContainer = function VisualizationContainer(_ref) {
  var className = _ref.className,
    children = _ref.children,
    _ref$showNoResult = _ref.showNoResult,
    showNoResult = _ref$showNoResult === void 0 ? false : _ref$showNoResult;
  var classes = classnames__WEBPACK_IMPORTED_MODULE_2___default()('visualization', className);
  var fallBack = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "visChart__spinner"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiLoadingChart"], {
    mono: true,
    size: "l"
  }));
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: classes
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0__["Suspense"], {
    fallback: fallBack
  }, showNoResult ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_visualization_noresults__WEBPACK_IMPORTED_MODULE_3__["VisualizationNoResults"], null) : children));
};

/***/ }),

/***/ "./public/components/visualization_noresults.tsx":
/*!*******************************************************!*\
  !*** ./public/components/visualization_noresults.tsx ***!
  \*******************************************************/
/*! exports provided: VisualizationNoResults */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VisualizationNoResults", function() { return VisualizationNoResults; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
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




var VisualizationNoResults = /*#__PURE__*/function (_React$Component) {
  _inherits(VisualizationNoResults, _React$Component);
  var _super = _createSuper(VisualizationNoResults);
  function VisualizationNoResults() {
    var _this;
    _classCallCheck(this, VisualizationNoResults);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call.apply(_super, [this].concat(args));
    _defineProperty(_assertThisInitialized(_this), "containerDiv", /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createRef());
    return _this;
  }
  _createClass(VisualizationNoResults, [{
    key: "render",
    value: function render() {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", {
        className: "visError",
        ref: this.containerDiv
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", {
        className: "item top"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", {
        className: "item"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiText"], {
        size: "xs",
        color: "subdued"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiIcon"], {
        type: "visualizeApp",
        size: "m",
        color: "subdued"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiSpacer"], {
        size: "s"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("p", null, _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visualizations.noResultsFoundTitle', {
        defaultMessage: 'No results found'
      })))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", {
        className: "item bottom"
      }));
    }
  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      this.afterRender();
    }
  }, {
    key: "componentDidUpdate",
    value: function componentDidUpdate() {
      this.afterRender();
    }
  }, {
    key: "afterRender",
    value: function afterRender() {
      if (this.props.onInit) {
        this.props.onInit();
      }
    }
  }]);
  return VisualizationNoResults;
}(react__WEBPACK_IMPORTED_MODULE_2___default.a.Component);

/***/ }),

/***/ "./public/embeddable/constants.ts":
/*!****************************************!*\
  !*** ./public/embeddable/constants.ts ***!
  \****************************************/
/*! exports provided: VISUALIZE_EMBEDDABLE_TYPE */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VISUALIZE_EMBEDDABLE_TYPE", function() { return VISUALIZE_EMBEDDABLE_TYPE; });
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

var VISUALIZE_EMBEDDABLE_TYPE = 'visualization';

/***/ }),

/***/ "./public/embeddable/create_vis_embeddable_from_object.ts":
/*!****************************************************************!*\
  !*** ./public/embeddable/create_vis_embeddable_from_object.ts ***!
  \****************************************************************/
/*! exports provided: createVisEmbeddableFromObject */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createVisEmbeddableFromObject", function() { return createVisEmbeddableFromObject; });
/* harmony import */ var _visualize_embeddable__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./visualize_embeddable */ "./public/embeddable/visualize_embeddable.ts");
/* harmony import */ var _embeddable_public__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../embeddable/public */ "plugin/embeddable/public");
/* harmony import */ var _embeddable_public__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_embeddable_public__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _disabled_lab_embeddable__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./disabled_lab_embeddable */ "./public/embeddable/disabled_lab_embeddable.tsx");
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services */ "./public/services.ts");
/* harmony import */ var _common_constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../common/constants */ "./common/constants.ts");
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






var createVisEmbeddableFromObject = function createVisEmbeddableFromObject(deps) {
  return /*#__PURE__*/function () {
    var _ref = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(vis, input, savedVisualizationsLoader, attributeService, parent) {
      var savedVisualizations, visId, editPath, editUrl, isLabsEnabled, indexPatterns, editable, savedAugmentVisLoader;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            savedVisualizations = Object(_services__WEBPACK_IMPORTED_MODULE_3__["getSavedVisualizationsLoader"])();
            _context.prev = 1;
            visId = vis.id;
            editPath = visId ? savedVisualizations.urlFor(visId) : '#/edit_by_value';
            editUrl = visId ? Object(_services__WEBPACK_IMPORTED_MODULE_3__["getHttp"])().basePath.prepend("/app/visualize".concat(savedVisualizations.urlFor(visId))) : '';
            isLabsEnabled = Object(_services__WEBPACK_IMPORTED_MODULE_3__["getUISettings"])().get(_common_constants__WEBPACK_IMPORTED_MODULE_4__["VISUALIZE_ENABLE_LABS_SETTING"]);
            if (!(!isLabsEnabled && vis.type.stage === 'experimental')) {
              _context.next = 8;
              break;
            }
            return _context.abrupt("return", new _disabled_lab_embeddable__WEBPACK_IMPORTED_MODULE_2__["DisabledLabEmbeddable"](vis.title, input));
          case 8:
            indexPatterns = [];
            if (!vis.type.getUsedIndexPattern) {
              _context.next = 15;
              break;
            }
            _context.next = 12;
            return vis.type.getUsedIndexPattern(vis.params);
          case 12:
            indexPatterns = _context.sent;
            _context.next = 16;
            break;
          case 15:
            if (vis.data.indexPattern) {
              indexPatterns = [vis.data.indexPattern];
            }
          case 16:
            editable = Object(_services__WEBPACK_IMPORTED_MODULE_3__["getCapabilities"])().visualize.save;
            savedAugmentVisLoader = Object(_services__WEBPACK_IMPORTED_MODULE_3__["getSavedAugmentVisLoader"])();
            return _context.abrupt("return", new _visualize_embeddable__WEBPACK_IMPORTED_MODULE_0__["VisualizeEmbeddable"](Object(_services__WEBPACK_IMPORTED_MODULE_3__["getTimeFilter"])(), {
              vis: vis,
              indexPatterns: indexPatterns,
              editPath: editPath,
              editUrl: editUrl,
              editable: editable,
              deps: deps
            }, input, attributeService, savedVisualizationsLoader, savedAugmentVisLoader, parent));
          case 21:
            _context.prev = 21;
            _context.t0 = _context["catch"](1);
            console.error(_context.t0); // eslint-disable-line no-console
            return _context.abrupt("return", new _embeddable_public__WEBPACK_IMPORTED_MODULE_1__["ErrorEmbeddable"](_context.t0, input, parent));
          case 25:
          case "end":
            return _context.stop();
        }
      }, _callee, null, [[1, 21]]);
    }));
    return function (_x, _x2, _x3, _x4, _x5) {
      return _ref.apply(this, arguments);
    };
  }();
};

/***/ }),

/***/ "./public/embeddable/disabled_lab_embeddable.tsx":
/*!*******************************************************!*\
  !*** ./public/embeddable/disabled_lab_embeddable.tsx ***!
  \*******************************************************/
/*! exports provided: DisabledLabEmbeddable */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DisabledLabEmbeddable", function() { return DisabledLabEmbeddable; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _embeddable_public__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../embeddable/public */ "plugin/embeddable/public");
/* harmony import */ var _embeddable_public__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_embeddable_public__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _disabled_lab_visualization__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./disabled_lab_visualization */ "./public/embeddable/disabled_lab_visualization.tsx");
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./constants */ "./public/embeddable/constants.ts");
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






var DisabledLabEmbeddable = /*#__PURE__*/function (_Embeddable) {
  _inherits(DisabledLabEmbeddable, _Embeddable);
  var _super = _createSuper(DisabledLabEmbeddable);
  function DisabledLabEmbeddable(title, initialInput) {
    var _this;
    _classCallCheck(this, DisabledLabEmbeddable);
    _this = _super.call(this, initialInput, {
      title: title
    });
    _this.title = title;
    _defineProperty(_assertThisInitialized(_this), "domNode", void 0);
    _defineProperty(_assertThisInitialized(_this), "type", _constants__WEBPACK_IMPORTED_MODULE_4__["VISUALIZE_EMBEDDABLE_TYPE"]);
    return _this;
  }
  _createClass(DisabledLabEmbeddable, [{
    key: "reload",
    value: function reload() {}
  }, {
    key: "render",
    value: function render(domNode) {
      if (this.title) {
        this.domNode = domNode;
        react_dom__WEBPACK_IMPORTED_MODULE_1___default.a.render( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_disabled_lab_visualization__WEBPACK_IMPORTED_MODULE_3__["DisabledLabVisualization"], {
          title: this.title
        }), domNode);
      }
    }
  }, {
    key: "destroy",
    value: function destroy() {
      if (this.domNode) {
        react_dom__WEBPACK_IMPORTED_MODULE_1___default.a.unmountComponentAtNode(this.domNode);
      }
    }
  }]);
  return DisabledLabEmbeddable;
}(_embeddable_public__WEBPACK_IMPORTED_MODULE_2__["Embeddable"]);

/***/ }),

/***/ "./public/embeddable/disabled_lab_visualization.tsx":
/*!**********************************************************!*\
  !*** ./public/embeddable/disabled_lab_visualization.tsx ***!
  \**********************************************************/
/*! exports provided: DisabledLabVisualization */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DisabledLabVisualization", function() { return DisabledLabVisualization; });
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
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



function DisabledLabVisualization(_ref) {
  var title = _ref.title;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "visDisabledLabVisualization"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "kuiVerticalRhythm visDisabledLabVisualization__icon kuiIcon fa-flask",
    "aria-hidden": "true"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "kuiVerticalRhythm"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_0__["FormattedMessage"], {
    id: "visualizations.disabledLabVisualizationTitle",
    defaultMessage: "{title} is a lab visualization.",
    values: {
      title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("em", {
        className: "visDisabledLabVisualization__title"
      }, title)
    }
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
    className: "kuiVerticalRhythm"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_0__["FormattedMessage"], {
    id: "visualizations.disabledLabVisualizationMessage",
    defaultMessage: "Please turn on lab-mode in the advanced settings to see lab visualizations."
  })));
}

/***/ }),

/***/ "./public/embeddable/events.ts":
/*!*************************************!*\
  !*** ./public/embeddable/events.ts ***!
  \*************************************/
/*! exports provided: VIS_EVENT_TO_TRIGGER */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VIS_EVENT_TO_TRIGGER", function() { return VIS_EVENT_TO_TRIGGER; });
/* harmony import */ var _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../ui_actions/public */ "plugin/uiActions/public");
/* harmony import */ var _ui_actions_public__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_ui_actions_public__WEBPACK_IMPORTED_MODULE_0__);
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


var VIS_EVENT_TO_TRIGGER = {
  applyFilter: _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__["APPLY_FILTER_TRIGGER"],
  brush: _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__["SELECT_RANGE_TRIGGER"],
  filter: _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__["VALUE_CLICK_TRIGGER"],
  externalAction: _ui_actions_public__WEBPACK_IMPORTED_MODULE_0__["EXTERNAL_ACTION_TRIGGER"]
};

/***/ }),

/***/ "./public/embeddable/index.ts":
/*!************************************!*\
  !*** ./public/embeddable/index.ts ***!
  \************************************/
/*! exports provided: DisabledLabEmbeddable, VisualizeEmbeddable, VisualizeInput, VisualizeEmbeddableFactory, VISUALIZE_EMBEDDABLE_TYPE, VIS_EVENT_TO_TRIGGER, createVisEmbeddableFromObject */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _disabled_lab_embeddable__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./disabled_lab_embeddable */ "./public/embeddable/disabled_lab_embeddable.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "DisabledLabEmbeddable", function() { return _disabled_lab_embeddable__WEBPACK_IMPORTED_MODULE_0__["DisabledLabEmbeddable"]; });

/* harmony import */ var _visualize_embeddable__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./visualize_embeddable */ "./public/embeddable/visualize_embeddable.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisualizeEmbeddable", function() { return _visualize_embeddable__WEBPACK_IMPORTED_MODULE_1__["VisualizeEmbeddable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisualizeInput", function() { return _visualize_embeddable__WEBPACK_IMPORTED_MODULE_1__["VisualizeInput"]; });

/* harmony import */ var _visualize_embeddable_factory__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./visualize_embeddable_factory */ "./public/embeddable/visualize_embeddable_factory.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisualizeEmbeddableFactory", function() { return _visualize_embeddable_factory__WEBPACK_IMPORTED_MODULE_2__["VisualizeEmbeddableFactory"]; });

/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./constants */ "./public/embeddable/constants.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VISUALIZE_EMBEDDABLE_TYPE", function() { return _constants__WEBPACK_IMPORTED_MODULE_3__["VISUALIZE_EMBEDDABLE_TYPE"]; });

/* harmony import */ var _events__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./events */ "./public/embeddable/events.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VIS_EVENT_TO_TRIGGER", function() { return _events__WEBPACK_IMPORTED_MODULE_4__["VIS_EVENT_TO_TRIGGER"]; });

/* harmony import */ var _create_vis_embeddable_from_object__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./create_vis_embeddable_from_object */ "./public/embeddable/create_vis_embeddable_from_object.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createVisEmbeddableFromObject", function() { return _create_vis_embeddable_from_object__WEBPACK_IMPORTED_MODULE_5__["createVisEmbeddableFromObject"]; });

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

/***/ "./public/embeddable/visualize_embeddable.ts":
/*!***************************************************!*\
  !*** ./public/embeddable/visualize_embeddable.ts ***!
  \***************************************************/
/*! exports provided: VisualizeEmbeddable */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VisualizeEmbeddable", function() { return VisualizeEmbeddable; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ "rxjs");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(rxjs__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./constants */ "./public/embeddable/constants.ts");
/* harmony import */ var _plugins_data_public__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../plugins/data/public */ "plugin/data/public");
/* harmony import */ var _plugins_data_public__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_plugins_data_public__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _plugins_embeddable_public__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../plugins/embeddable/public */ "plugin/embeddable/public");
/* harmony import */ var _plugins_embeddable_public__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_plugins_embeddable_public__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _legacy_build_pipeline__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../legacy/build_pipeline */ "./public/legacy/build_pipeline.ts");
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../services */ "./public/services.ts");
/* harmony import */ var _events__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./events */ "./public/embeddable/events.ts");
/* harmony import */ var _dashboard_public__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../dashboard/public */ "plugin/dashboard/public");
/* harmony import */ var _dashboard_public__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(_dashboard_public__WEBPACK_IMPORTED_MODULE_9__);
/* harmony import */ var _vis_augmenter_public__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../vis_augmenter/public */ "plugin/visAugmenter/public");
/* harmony import */ var _vis_augmenter_public__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(_vis_augmenter_public__WEBPACK_IMPORTED_MODULE_10__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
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
var VisualizeEmbeddable = /*#__PURE__*/function (_ref) {
  _inherits(VisualizeEmbeddable, _ref);
  var _super = _createSuper(VisualizeEmbeddable);
  function VisualizeEmbeddable(timefilter, _ref2, initialInput, attributeService, savedVisualizationsLoader, savedAugmentVisLoader, parent) {
    var _this;
    var vis = _ref2.vis,
      editPath = _ref2.editPath,
      editUrl = _ref2.editUrl,
      indexPatterns = _ref2.indexPatterns,
      editable = _ref2.editable,
      deps = _ref2.deps;
    _classCallCheck(this, VisualizeEmbeddable);
    _this = _super.call(this, initialInput, {
      defaultTitle: vis.title,
      editPath: editPath,
      editApp: 'visualize',
      editUrl: editUrl,
      indexPatterns: indexPatterns,
      editable: editable,
      visTypeName: vis.type.name
    }, parent);
    _defineProperty(_assertThisInitialized(_this), "handler", void 0);
    _defineProperty(_assertThisInitialized(_this), "timefilter", void 0);
    _defineProperty(_assertThisInitialized(_this), "timeRange", void 0);
    _defineProperty(_assertThisInitialized(_this), "query", void 0);
    _defineProperty(_assertThisInitialized(_this), "filters", void 0);
    _defineProperty(_assertThisInitialized(_this), "visCustomizations", void 0);
    _defineProperty(_assertThisInitialized(_this), "subscriptions", []);
    _defineProperty(_assertThisInitialized(_this), "expression", '');
    _defineProperty(_assertThisInitialized(_this), "vis", void 0);
    _defineProperty(_assertThisInitialized(_this), "domNode", void 0);
    _defineProperty(_assertThisInitialized(_this), "type", _constants__WEBPACK_IMPORTED_MODULE_3__["VISUALIZE_EMBEDDABLE_TYPE"]);
    _defineProperty(_assertThisInitialized(_this), "autoRefreshFetchSubscription", void 0);
    _defineProperty(_assertThisInitialized(_this), "abortController", void 0);
    _defineProperty(_assertThisInitialized(_this), "deps", void 0);
    _defineProperty(_assertThisInitialized(_this), "inspectorAdapters", void 0);
    _defineProperty(_assertThisInitialized(_this), "attributeService", void 0);
    _defineProperty(_assertThisInitialized(_this), "savedVisualizationsLoader", void 0);
    _defineProperty(_assertThisInitialized(_this), "savedAugmentVisLoader", void 0);
    _defineProperty(_assertThisInitialized(_this), "visLayers", void 0);
    _defineProperty(_assertThisInitialized(_this), "visAugmenterConfig", void 0);
    _defineProperty(_assertThisInitialized(_this), "getInspectorAdapters", function () {
      if (!_this.handler || _this.inspectorAdapters && !Object.keys(_this.inspectorAdapters).length) {
        return undefined;
      }
      return _this.handler.inspect();
    });
    _defineProperty(_assertThisInitialized(_this), "openInspector", function () {
      if (!_this.handler) return;
      var adapters = _this.handler.inspect();
      if (!adapters) return;
      return _this.deps.start().plugins.inspector.open(adapters, {
        title: _this.getTitle()
      });
    });
    // this is a hack to make editor still work, will be removed once we clean up editor
    // @ts-ignore
    _defineProperty(_assertThisInitialized(_this), "hasInspector", function () {
      return Boolean(_this.getInspectorAdapters());
    });
    _defineProperty(_assertThisInitialized(_this), "onContainerLoading", function () {
      _this.renderComplete.dispatchInProgress();
      _this.updateOutput({
        loading: true,
        error: undefined
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onContainerRender", function () {
      _this.renderComplete.dispatchComplete();
      _this.updateOutput({
        loading: false,
        error: undefined
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onContainerError", function (error) {
      if (_this.abortController) {
        _this.abortController.abort();
      }
      _this.renderComplete.dispatchError();
      _this.updateOutput({
        loading: false,
        error: error
      });
    });
    _defineProperty(_assertThisInitialized(_this), "reload", function () {
      _this.handleVisUpdate();
    });
    _defineProperty(_assertThisInitialized(_this), "handleVisUpdate", /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            _this.updateHandler();
          case 1:
          case "end":
            return _context.stop();
        }
      }, _callee);
    })));
    _defineProperty(_assertThisInitialized(_this), "uiStateChangeHandler", function () {
      _this.updateInput(_objectSpread({}, _this.vis.uiState.toJSON()));
    });
    _defineProperty(_assertThisInitialized(_this), "inputIsRefType", function (input) {
      if (!_this.attributeService) {
        throw new Error('AttributeService must be defined for getInputAsRefType');
      }
      return _this.attributeService.inputIsRefType(input);
    });
    _defineProperty(_assertThisInitialized(_this), "getInputAsValueType", /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
      var input;
      return _regeneratorRuntime().wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            input = {
              savedVis: _this.vis.serialize()
            };
            if (_this.getTitle()) {
              input.savedVis.title = _this.getTitle();
            }
            delete input.savedVis.id;
            return _context2.abrupt("return", new Promise(function (resolve) {
              resolve(_objectSpread({}, input));
            }));
          case 4:
          case "end":
            return _context2.stop();
        }
      }, _callee2);
    })));
    _defineProperty(_assertThisInitialized(_this), "getInputAsRefType", /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
      var _this$savedVisualizat;
      var savedVis, saveModalTitle, attributes;
      return _regeneratorRuntime().wrap(function _callee3$(_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            _context3.next = 2;
            return (_this$savedVisualizat = _this.savedVisualizationsLoader) === null || _this$savedVisualizat === void 0 ? void 0 : _this$savedVisualizat.get({});
          case 2:
            savedVis = _context3.sent;
            if (savedVis) {
              _context3.next = 5;
              break;
            }
            throw new Error('Error creating a saved vis object');
          case 5:
            if (_this.attributeService) {
              _context3.next = 7;
              break;
            }
            throw new Error('AttributeService must be defined for getInputAsRefType');
          case 7:
            saveModalTitle = _this.getTitle() ? _this.getTitle() : _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('visualizations.embeddable.placeholderTitle', {
              defaultMessage: 'Placeholder Title'
            }); // @ts-ignore
            attributes = {
              savedVis: savedVis,
              vis: _this.vis,
              title: _this.vis.title
            };
            return _context3.abrupt("return", _this.attributeService.getInputAsRefType({
              id: _this.id,
              attributes: attributes
            }, {
              showSaveModal: true,
              saveModalTitle: saveModalTitle
            }));
          case 10:
          case "end":
            return _context3.stop();
        }
      }, _callee3);
    })));
    /**
     * Collects any VisLayers from plugin expressions functions
     * by fetching all AugmentVisSavedObjects that meets below criteria:
     * - includes a reference to the vis saved object id
     * - includes any of the plugin resource IDs, if specified
     */
    _defineProperty(_assertThisInitialized(_this), "fetchVisLayers", /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee4() {
      var _this$visAugmenterCon, expressionParams, aborted, augmentVisSavedObjs, visLayersPipeline, visLayersPipelineInput, exprVisLayers, visLayers, err, _getNotifications, toasts;
      return _regeneratorRuntime().wrap(function _callee4$(_context4) {
        while (1) switch (_context4.prev = _context4.next) {
          case 0:
            _context4.prev = 0;
            expressionParams = {
              searchContext: {
                timeRange: _this.timeRange,
                query: _this.input.query,
                filters: _this.input.filters
              },
              uiState: _this.vis.uiState,
              inspectorAdapters: _this.inspectorAdapters
            };
            aborted = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(_this.abortController, 'signal.aborted', false);
            _context4.next = 5;
            return Object(_vis_augmenter_public__WEBPACK_IMPORTED_MODULE_10__["getAugmentVisSavedObjs"])(_this.vis.id, _this.savedAugmentVisLoader, undefined, (_this$visAugmenterCon = _this.visAugmenterConfig) === null || _this$visAugmenterCon === void 0 ? void 0 : _this$visAugmenterCon.visLayerResourceIds);
          case 5:
            augmentVisSavedObjs = _context4.sent;
            if (!(!Object(lodash__WEBPACK_IMPORTED_MODULE_0__["isEmpty"])(augmentVisSavedObjs) && !aborted && Object(_vis_augmenter_public__WEBPACK_IMPORTED_MODULE_10__["isEligibleForVisLayers"])(_this.vis))) {
              _context4.next = 17;
              break;
            }
            visLayersPipeline = Object(_vis_augmenter_public__WEBPACK_IMPORTED_MODULE_10__["buildPipelineFromAugmentVisSavedObjs"])(augmentVisSavedObjs); // The initial input for the pipeline will just be an empty arr of VisLayers. As plugin
            // expression functions are ran, they will incrementally append their generated VisLayers to it.
            visLayersPipelineInput = {
              type: 'vis_layers',
              layers: []
            }; // We cannot use this.handler in this case, since it does not support the run() cmd
            // we need here. So, we consume the expressions service to run this directly instead.
            _context4.next = 11;
            return Object(_services__WEBPACK_IMPORTED_MODULE_7__["getExpressions"])().run(visLayersPipeline, visLayersPipelineInput, expressionParams);
          case 11:
            exprVisLayers = _context4.sent;
            visLayers = exprVisLayers.layers;
            /**
             * There may be some stale saved objs if any plugin resources have been deleted since last time
             * data was fetched from them via the expression functions. Execute this trigger so any listening
             * action can perform cleanup.
             *
             * TODO: this should be automatically handled by the saved objects plugin. Tracking issue:
             * https://github.com/opensearch-project/OpenSearch-Dashboards/issues/4499
             */
            Object(_services__WEBPACK_IMPORTED_MODULE_7__["getUiActions"])().getTrigger(_vis_augmenter_public__WEBPACK_IMPORTED_MODULE_10__["PLUGIN_RESOURCE_DELETE_TRIGGER"]).exec({
              savedObjs: augmentVisSavedObjs,
              visLayers: visLayers
            });
            err = Object(_vis_augmenter_public__WEBPACK_IMPORTED_MODULE_10__["getAnyErrors"])(visLayers, _this.vis.title); // This is only true when one or more VisLayers has an error
            if (err !== undefined) {
              _getNotifications = Object(_services__WEBPACK_IMPORTED_MODULE_7__["getNotifications"])(), toasts = _getNotifications.toasts;
              toasts.addError(err, {
                title: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('visualizations.renderVisTitle', {
                  defaultMessage: 'Error loading data on the {visTitle} chart',
                  values: {
                    visTitle: _this.vis.title
                  }
                }),
                toastMessage: ' ',
                id: _this.id
              });
            }
            return _context4.abrupt("return", visLayers);
          case 17:
            _context4.next = 22;
            break;
          case 19:
            _context4.prev = 19;
            _context4.t0 = _context4["catch"](0);
            return _context4.abrupt("return", []);
          case 22:
            return _context4.abrupt("return", []);
          case 23:
          case "end":
            return _context4.stop();
        }
      }, _callee4, null, [[0, 19]]);
    })));
    _this.deps = deps;
    _this.timefilter = timefilter;
    _this.vis = vis;
    _this.vis.uiState.on('change', _this.uiStateChangeHandler);
    _this.vis.uiState.on('reload', _this.reload);
    _this.attributeService = attributeService;
    _this.savedVisualizationsLoader = savedVisualizationsLoader;
    _this.savedAugmentVisLoader = savedAugmentVisLoader;
    _this.visAugmenterConfig = initialInput.visAugmenterConfig;
    _this.autoRefreshFetchSubscription = timefilter.getAutoRefreshFetch$().subscribe(_this.updateHandler.bind(_assertThisInitialized(_this)));
    _this.subscriptions.push(rxjs__WEBPACK_IMPORTED_MODULE_1__["merge"](_this.getOutput$(), _this.getInput$()).subscribe(function () {
      _this.handleChanges();
    }));
    var inspectorAdapters = _this.vis.type.inspectorAdapters;
    if (inspectorAdapters) {
      _this.inspectorAdapters = typeof inspectorAdapters === 'function' ? inspectorAdapters() : inspectorAdapters;
    }
    return _this;
  }
  _createClass(VisualizeEmbeddable, [{
    key: "getDescription",
    value: function getDescription() {
      return this.vis.description;
    }
  }, {
    key: "transferCustomizationsToUiState",
    value:
    /**
     * Transfers all changes in the containerState.customization into
     * the uiState of this visualization.
     */
    function transferCustomizationsToUiState() {
      var _this2 = this;
      // Check for changes that need to be forwarded to the uiState
      // Since the vis has an own listener on the uiState we don't need to
      // pass anything from here to the handler.update method
      var visCustomizations = {
        vis: this.input.vis,
        table: this.input.table
      };
      if (visCustomizations.vis || visCustomizations.table) {
        if (!lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isEqual(visCustomizations, this.visCustomizations)) {
          this.visCustomizations = visCustomizations;
          // Turn this off or the uiStateChangeHandler will fire for every modification.
          this.vis.uiState.off('change', this.uiStateChangeHandler);
          this.vis.uiState.clearAllKeys();
          if (visCustomizations.vis) {
            this.vis.uiState.set('vis', visCustomizations.vis);
            getKeys(visCustomizations).forEach(function (key) {
              _this2.vis.uiState.set(key, visCustomizations[key]);
            });
          }
          if (visCustomizations.table) {
            this.vis.uiState.set('table', visCustomizations.table);
          }
          this.vis.uiState.on('change', this.uiStateChangeHandler);
        }
      } else if (this.parent) {
        this.vis.uiState.clearAllKeys();
      }
    }
  }, {
    key: "handleChanges",
    value: function () {
      var _handleChanges = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee5() {
        var dirty;
        return _regeneratorRuntime().wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              this.transferCustomizationsToUiState();
              dirty = false; // Check if timerange has changed
              if (!lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isEqual(this.input.timeRange, this.timeRange)) {
                this.timeRange = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.cloneDeep(this.input.timeRange);
                dirty = true;
              }

              // Check if filters has changed
              if (!_plugins_data_public__WEBPACK_IMPORTED_MODULE_4__["opensearchFilters"].onlyDisabledFiltersChanged(this.input.filters, this.filters)) {
                this.filters = this.input.filters;
                dirty = true;
              }

              // Check if query has changed
              if (!lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isEqual(this.input.query, this.query)) {
                this.query = this.input.query;
                dirty = true;
              }
              if (this.vis.description && this.domNode) {
                this.domNode.setAttribute('data-description', this.vis.description);
              }
              if (this.handler && dirty) {
                this.updateHandler();
              }
            case 7:
            case "end":
              return _context5.stop();
          }
        }, _callee5, this);
      }));
      function handleChanges() {
        return _handleChanges.apply(this, arguments);
      }
      return handleChanges;
    }()
  }, {
    key: "render",
    value:
    /**
     *
     * @param {Element} domNode
     */
    function () {
      var _render = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee7(domNode) {
        var _this3 = this;
        var div, expressions;
        return _regeneratorRuntime().wrap(function _callee7$(_context7) {
          while (1) switch (_context7.prev = _context7.next) {
            case 0:
              this.timeRange = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.cloneDeep(this.input.timeRange);
              this.transferCustomizationsToUiState();
              div = document.createElement('div');
              div.className = "visualize panel-content panel-content--fullWidth";
              domNode.appendChild(div);
              this.domNode = div;
              _get(_getPrototypeOf(VisualizeEmbeddable.prototype), "render", this).call(this, this.domNode);
              expressions = Object(_services__WEBPACK_IMPORTED_MODULE_7__["getExpressions"])();
              this.handler = new expressions.ExpressionLoader(this.domNode, undefined, {
                onRenderError: function onRenderError(element, error) {
                  _this3.onContainerError(error);
                }
              });
              this.subscriptions.push(this.handler.events$.subscribe( /*#__PURE__*/function () {
                var _ref7 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee6(event) {
                  var agg, triggerId, context, _this3$vis$data$index, _this3$vis$data$index2;
                  return _regeneratorRuntime().wrap(function _callee6$(_context6) {
                    while (1) switch (_context6.prev = _context6.next) {
                      case 0:
                        if (!(event.name === 'bounds')) {
                          _context6.next = 4;
                          break;
                        }
                        agg = _this3.vis.data.aggs.aggs.find(function (a) {
                          return Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(a, 'type.dslName') === 'geohash_grid';
                        });
                        if (agg && agg.params.precision !== event.data.precision || agg && !lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isEqual(agg.params.boundingBox, event.data.boundingBox)) {
                          agg.params.boundingBox = event.data.boundingBox;
                          agg.params.precision = event.data.precision;
                          _this3.reload();
                        }
                        return _context6.abrupt("return");
                      case 4:
                        if (!_this3.input.disableTriggers) {
                          triggerId = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(_events__WEBPACK_IMPORTED_MODULE_8__["VIS_EVENT_TO_TRIGGER"], event.name, _events__WEBPACK_IMPORTED_MODULE_8__["VIS_EVENT_TO_TRIGGER"].filter);
                          if (triggerId === _events__WEBPACK_IMPORTED_MODULE_8__["VIS_EVENT_TO_TRIGGER"].applyFilter) {
                            context = _objectSpread({
                              embeddable: _this3,
                              timeFieldName: (_this3$vis$data$index = _this3.vis.data.indexPattern) === null || _this3$vis$data$index === void 0 ? void 0 : _this3$vis$data$index.timeFieldName
                            }, event.data);
                          } else if (triggerId === _events__WEBPACK_IMPORTED_MODULE_8__["VIS_EVENT_TO_TRIGGER"].externalAction) {
                            context = {
                              savedObjectId: _this3.vis.id
                            };
                          } else {
                            context = {
                              embeddable: _this3,
                              data: _objectSpread({
                                timeFieldName: (_this3$vis$data$index2 = _this3.vis.data.indexPattern) === null || _this3$vis$data$index2 === void 0 ? void 0 : _this3$vis$data$index2.timeFieldName
                              }, event.data)
                            };
                          }
                          Object(_services__WEBPACK_IMPORTED_MODULE_7__["getUiActions"])().getTrigger(triggerId).exec(context);
                        }
                      case 5:
                      case "end":
                        return _context6.stop();
                    }
                  }, _callee6);
                }));
                return function (_x2) {
                  return _ref7.apply(this, arguments);
                };
              }()));
              if (this.vis.description) {
                div.setAttribute('data-description', this.vis.description);
              }
              div.setAttribute('data-test-subj', 'visualizationLoader');
              div.setAttribute('data-shared-item', '');
              this.subscriptions.push(this.handler.loading$.subscribe(this.onContainerLoading));
              this.subscriptions.push(this.handler.render$.subscribe(this.onContainerRender));
              this.updateHandler();
            case 16:
            case "end":
              return _context7.stop();
          }
        }, _callee7, this);
      }));
      function render(_x) {
        return _render.apply(this, arguments);
      }
      return render;
    }()
  }, {
    key: "destroy",
    value: function destroy() {
      _get(_getPrototypeOf(VisualizeEmbeddable.prototype), "destroy", this).call(this);
      this.subscriptions.forEach(function (s) {
        return s.unsubscribe();
      });
      this.vis.uiState.off('change', this.uiStateChangeHandler);
      this.vis.uiState.off('reload', this.reload);
      if (this.handler) {
        this.handler.destroy();
        this.handler.getElement().remove();
      }
      this.autoRefreshFetchSubscription.unsubscribe();
    }
  }, {
    key: "updateHandler",
    value: function () {
      var _updateHandler = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee8() {
        var _this$parent, _this$visAugmenterCon2;
        var expressionParams, abortController, shouldFetchVisLayers;
        return _regeneratorRuntime().wrap(function _callee8$(_context8) {
          while (1) switch (_context8.prev = _context8.next) {
            case 0:
              expressionParams = {
                searchContext: {
                  timeRange: this.timeRange,
                  query: this.input.query,
                  filters: this.input.filters
                },
                uiState: this.vis.uiState,
                inspectorAdapters: this.inspectorAdapters
              };
              if (this.abortController) {
                this.abortController.abort();
              }
              this.abortController = new AbortController();
              abortController = this.abortController; // By waiting for this to complete, this.visLayers will be populated.
              // Note we only fetch when in the context of a dashboard or in the view
              // events flyout - we do not show events or have event functionality when
              // in the vis edit view.
              shouldFetchVisLayers = ((_this$parent = this.parent) === null || _this$parent === void 0 ? void 0 : _this$parent.type) === _dashboard_public__WEBPACK_IMPORTED_MODULE_9__["DASHBOARD_CONTAINER_TYPE"] || ((_this$visAugmenterCon2 = this.visAugmenterConfig) === null || _this$visAugmenterCon2 === void 0 ? void 0 : _this$visAugmenterCon2.inFlyout);
              if (!shouldFetchVisLayers) {
                _context8.next = 8;
                break;
              }
              _context8.next = 8;
              return this.populateVisLayers();
            case 8:
              _context8.next = 10;
              return Object(_legacy_build_pipeline__WEBPACK_IMPORTED_MODULE_6__["buildPipeline"])(this.vis, {
                timefilter: this.timefilter,
                timeRange: this.timeRange,
                abortSignal: this.abortController.signal,
                visLayers: this.visLayers,
                visAugmenterConfig: this.visAugmenterConfig
              });
            case 10:
              this.expression = _context8.sent;
              if (this.handler && !abortController.signal.aborted) {
                this.handler.update(this.expression, expressionParams);
              }
            case 12:
            case "end":
              return _context8.stop();
          }
        }, _callee8, this);
      }));
      function updateHandler() {
        return _updateHandler.apply(this, arguments);
      }
      return updateHandler;
    }()
  }, {
    key: "supportedTriggers",
    value: function supportedTriggers() {
      var _this$vis$type$getSup, _this$vis$type$getSup2, _this$vis$type;
      return (_this$vis$type$getSup = (_this$vis$type$getSup2 = (_this$vis$type = this.vis.type).getSupportedTriggers) === null || _this$vis$type$getSup2 === void 0 ? void 0 : _this$vis$type$getSup2.call(_this$vis$type)) !== null && _this$vis$type$getSup !== void 0 ? _this$vis$type$getSup : [];
    }
  }, {
    key: "populateVisLayers",
    value:
    /**
     * Fetches any VisLayers, and filters out to only include ones in the list of
     * input resource IDs, if specified. Assigns them to this.visLayers.
     * Note this fn is public so we can fetch vislayers on demand when needed,
     * e.g., generating other vis embeddables in the view events flyout.
     */
    function () {
      var _populateVisLayers = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee9() {
        return _regeneratorRuntime().wrap(function _callee9$(_context9) {
          while (1) switch (_context9.prev = _context9.next) {
            case 0:
              _context9.next = 2;
              return this.fetchVisLayers();
            case 2:
              this.visLayers = _context9.sent;
            case 3:
            case "end":
              return _context9.stop();
          }
        }, _callee9, this);
      }));
      function populateVisLayers() {
        return _populateVisLayers.apply(this, arguments);
      }
      return populateVisLayers;
    }()
  }]);
  return VisualizeEmbeddable;
}(_plugins_embeddable_public__WEBPACK_IMPORTED_MODULE_5__["Embeddable"]);

/***/ }),

/***/ "./public/embeddable/visualize_embeddable_factory.tsx":
/*!************************************************************!*\
  !*** ./public/embeddable/visualize_embeddable_factory.tsx ***!
  \************************************************************/
/*! exports provided: VisualizeEmbeddableFactory */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VisualizeEmbeddableFactory", function() { return VisualizeEmbeddableFactory; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs/operators */ "rxjs/operators");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(rxjs_operators__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _embeddable_public__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../embeddable/public */ "plugin/embeddable/public");
/* harmony import */ var _embeddable_public__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_embeddable_public__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./constants */ "./public/embeddable/constants.ts");
/* harmony import */ var _vis__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../vis */ "./public/vis.ts");
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services */ "./public/services.ts");
/* harmony import */ var _wizard__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../wizard */ "./public/wizard/index.ts");
/* harmony import */ var _saved_visualizations_saved_vis__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../saved_visualizations/_saved_vis */ "./public/saved_visualizations/_saved_vis.ts");
/* harmony import */ var _create_vis_embeddable_from_object__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./create_vis_embeddable_from_object */ "./public/embeddable/create_vis_embeddable_from_object.ts");
/* harmony import */ var _common_constants__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../common/constants */ "./common/constants.ts");
/* harmony import */ var _saved_objects_public__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../saved_objects/public */ "plugin/savedObjects/public");
/* harmony import */ var _saved_objects_public__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(_saved_objects_public__WEBPACK_IMPORTED_MODULE_10__);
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












var VisualizeEmbeddableFactory = /*#__PURE__*/function () {
  function VisualizeEmbeddableFactory(deps) {
    _classCallCheck(this, VisualizeEmbeddableFactory);
    this.deps = deps;
    _defineProperty(this, "type", _constants__WEBPACK_IMPORTED_MODULE_3__["VISUALIZE_EMBEDDABLE_TYPE"]);
    _defineProperty(this, "attributeService", void 0);
    _defineProperty(this, "savedObjectMetaData", {
      name: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.savedObjectName', {
        defaultMessage: 'Visualization'
      }),
      includeFields: ['visState'],
      type: 'visualization',
      getIconForSavedObject: function getIconForSavedObject(savedObject) {
        return Object(_services__WEBPACK_IMPORTED_MODULE_5__["getTypes"])().get(JSON.parse(savedObject.attributes.visState).type).icon || 'visualizeApp';
      },
      getTooltipForSavedObject: function getTooltipForSavedObject(savedObject) {
        return "".concat(savedObject.attributes.title, " (").concat(Object(_services__WEBPACK_IMPORTED_MODULE_5__["getTypes"])().get(JSON.parse(savedObject.attributes.visState).type).title, ")");
      },
      showSavedObject: function showSavedObject(savedObject) {
        var typeName = JSON.parse(savedObject.attributes.visState).type;
        var visType = Object(_services__WEBPACK_IMPORTED_MODULE_5__["getTypes"])().get(typeName);
        if (!visType) {
          return false;
        }
        if (Object(_services__WEBPACK_IMPORTED_MODULE_5__["getUISettings"])().get(_common_constants__WEBPACK_IMPORTED_MODULE_9__["VISUALIZE_ENABLE_LABS_SETTING"])) {
          return true;
        }
        return visType.stage !== 'experimental';
      }
    });
  }
  _createClass(VisualizeEmbeddableFactory, [{
    key: "isEditable",
    value: function () {
      var _isEditable = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              return _context.abrupt("return", Object(_services__WEBPACK_IMPORTED_MODULE_5__["getCapabilities"])().visualize.save);
            case 1:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      function isEditable() {
        return _isEditable.apply(this, arguments);
      }
      return isEditable;
    }()
  }, {
    key: "getDisplayName",
    value: function getDisplayName() {
      return _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.displayName', {
        defaultMessage: 'visualization'
      });
    }
  }, {
    key: "getCurrentAppId",
    value: function () {
      var _getCurrentAppId = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              _context2.next = 2;
              return this.deps.start().core.application.currentAppId$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_1__["first"])()).toPromise();
            case 2:
              return _context2.abrupt("return", _context2.sent);
            case 3:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));
      function getCurrentAppId() {
        return _getCurrentAppId.apply(this, arguments);
      }
      return getCurrentAppId;
    }()
  }, {
    key: "getAttributeService",
    value: function () {
      var _getAttributeService = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
        return _regeneratorRuntime().wrap(function _callee3$(_context3) {
          while (1) switch (_context3.prev = _context3.next) {
            case 0:
              if (this.attributeService) {
                _context3.next = 4;
                break;
              }
              _context3.next = 3;
              return this.deps.start().plugins.dashboard.getAttributeService(this.type, {
                saveMethod: this.saveMethod.bind(this),
                checkForDuplicateTitle: this.checkTitle.bind(this)
              });
            case 3:
              this.attributeService = _context3.sent;
            case 4:
              return _context3.abrupt("return", this.attributeService);
            case 5:
            case "end":
              return _context3.stop();
          }
        }, _callee3, this);
      }));
      function getAttributeService() {
        return _getAttributeService.apply(this, arguments);
      }
      return getAttributeService;
    }()
  }, {
    key: "createFromSavedObject",
    value: function () {
      var _createFromSavedObject = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee4(savedObjectId, input, parent) {
        var savedVisualizations, savedObject, visState, vis;
        return _regeneratorRuntime().wrap(function _callee4$(_context4) {
          while (1) switch (_context4.prev = _context4.next) {
            case 0:
              savedVisualizations = Object(_services__WEBPACK_IMPORTED_MODULE_5__["getSavedVisualizationsLoader"])();
              _context4.prev = 1;
              _context4.next = 4;
              return savedVisualizations.get(savedObjectId);
            case 4:
              savedObject = _context4.sent;
              visState = Object(_saved_visualizations_saved_vis__WEBPACK_IMPORTED_MODULE_7__["convertToSerializedVis"])(savedObject);
              vis = new _vis__WEBPACK_IMPORTED_MODULE_4__["Vis"](savedObject.visState.type, visState);
              _context4.next = 9;
              return vis.setState(visState);
            case 9:
              _context4.t0 = Object(_create_vis_embeddable_from_object__WEBPACK_IMPORTED_MODULE_8__["createVisEmbeddableFromObject"])(this.deps);
              _context4.t1 = vis;
              _context4.t2 = input;
              _context4.t3 = savedVisualizations;
              _context4.next = 15;
              return this.getAttributeService();
            case 15:
              _context4.t4 = _context4.sent;
              _context4.t5 = parent;
              return _context4.abrupt("return", (0, _context4.t0)(_context4.t1, _context4.t2, _context4.t3, _context4.t4, _context4.t5));
            case 20:
              _context4.prev = 20;
              _context4.t6 = _context4["catch"](1);
              console.error(_context4.t6); // eslint-disable-line no-console
              return _context4.abrupt("return", new _embeddable_public__WEBPACK_IMPORTED_MODULE_2__["ErrorEmbeddable"](_context4.t6, input, parent));
            case 24:
            case "end":
              return _context4.stop();
          }
        }, _callee4, this, [[1, 20]]);
      }));
      function createFromSavedObject(_x, _x2, _x3) {
        return _createFromSavedObject.apply(this, arguments);
      }
      return createFromSavedObject;
    }()
  }, {
    key: "create",
    value: function () {
      var _create = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee5(input, parent) {
        var visState, vis, savedVisualizations;
        return _regeneratorRuntime().wrap(function _callee5$(_context5) {
          while (1) switch (_context5.prev = _context5.next) {
            case 0:
              if (!input.savedVis) {
                _context5.next = 17;
                break;
              }
              visState = input.savedVis;
              vis = new _vis__WEBPACK_IMPORTED_MODULE_4__["Vis"](visState.type, visState);
              _context5.next = 5;
              return vis.setState(visState);
            case 5:
              savedVisualizations = Object(_services__WEBPACK_IMPORTED_MODULE_5__["getSavedVisualizationsLoader"])();
              _context5.t0 = Object(_create_vis_embeddable_from_object__WEBPACK_IMPORTED_MODULE_8__["createVisEmbeddableFromObject"])(this.deps);
              _context5.t1 = vis;
              _context5.t2 = input;
              _context5.t3 = savedVisualizations;
              _context5.next = 12;
              return this.getAttributeService();
            case 12:
              _context5.t4 = _context5.sent;
              _context5.t5 = parent;
              return _context5.abrupt("return", (0, _context5.t0)(_context5.t1, _context5.t2, _context5.t3, _context5.t4, _context5.t5));
            case 17:
              _context5.t6 = _wizard__WEBPACK_IMPORTED_MODULE_6__["showNewVisModal"];
              _context5.next = 20;
              return this.getCurrentAppId();
            case 20:
              _context5.t7 = _context5.sent;
              _context5.t8 = {
                originatingApp: _context5.t7,
                outsideVisualizeApp: true
              };
              (0, _context5.t6)(_context5.t8);
              return _context5.abrupt("return", undefined);
            case 24:
            case "end":
              return _context5.stop();
          }
        }, _callee5, this);
      }));
      function create(_x4, _x5) {
        return _create.apply(this, arguments);
      }
      return create;
    }()
  }, {
    key: "saveMethod",
    value: function () {
      var _saveMethod = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee6(attributes) {
        var _visObj$data$searchSo, title, savedVis, visObj, saveOptions, serializedVis, params, data, id;
        return _regeneratorRuntime().wrap(function _callee6$(_context6) {
          while (1) switch (_context6.prev = _context6.next) {
            case 0:
              _context6.prev = 0;
              title = attributes.title, savedVis = attributes.savedVis;
              visObj = attributes.vis;
              if (savedVis) {
                _context6.next = 5;
                break;
              }
              throw new Error('No Saved Vis');
            case 5:
              saveOptions = {
                confirmOverwrite: false,
                returnToOrigin: true
              };
              savedVis.title = title;
              savedVis.copyOnSave = false;
              savedVis.description = '';
              savedVis.searchSourceFields = visObj === null || visObj === void 0 || (_visObj$data$searchSo = visObj.data.searchSource) === null || _visObj$data$searchSo === void 0 ? void 0 : _visObj$data$searchSo.getSerializedFields();
              serializedVis = visObj.serialize();
              params = serializedVis.params, data = serializedVis.data;
              savedVis.visState = {
                title: title,
                type: serializedVis.type,
                params: params,
                aggs: data.aggs
              };
              if (visObj) {
                savedVis.uiStateJSON = visObj === null || visObj === void 0 ? void 0 : visObj.uiState.toString();
              }
              _context6.next = 16;
              return savedVis.save(saveOptions);
            case 16:
              id = _context6.sent;
              if (!(!id || id === '')) {
                _context6.next = 19;
                break;
              }
              throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.savingVisualizationFailed.errorMsg', {
                defaultMessage: 'Saving a visualization failed'
              }));
            case 19:
              return _context6.abrupt("return", {
                id: id
              });
            case 22:
              _context6.prev = 22;
              _context6.t0 = _context6["catch"](0);
              throw _context6.t0;
            case 25:
            case "end":
              return _context6.stop();
          }
        }, _callee6, null, [[0, 22]]);
      }));
      function saveMethod(_x6) {
        return _saveMethod.apply(this, arguments);
      }
      return saveMethod;
    }()
  }, {
    key: "checkTitle",
    value: function () {
      var _checkTitle = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee7(props) {
        var _this = this;
        var savedObjectsClient, overlays;
        return _regeneratorRuntime().wrap(function _callee7$(_context7) {
          while (1) switch (_context7.prev = _context7.next) {
            case 0:
              _context7.next = 2;
              return this.deps.start().core.savedObjects.client;
            case 2:
              savedObjectsClient = _context7.sent;
              _context7.next = 5;
              return this.deps.start().core.overlays;
            case 5:
              overlays = _context7.sent;
              return _context7.abrupt("return", Object(_saved_objects_public__WEBPACK_IMPORTED_MODULE_10__["checkForDuplicateTitle"])({
                title: props.newTitle,
                copyOnSave: false,
                lastSavedTitle: '',
                getOpenSearchType: function getOpenSearchType() {
                  return _this.type;
                },
                getDisplayName: this.getDisplayName || function () {
                  return _this.type;
                }
              }, props.isTitleDuplicateConfirmed, props.onTitleDuplicate, {
                savedObjectsClient: savedObjectsClient,
                overlays: overlays
              }));
            case 7:
            case "end":
              return _context7.stop();
          }
        }, _callee7, this);
      }));
      function checkTitle(_x7) {
        return _checkTitle.apply(this, arguments);
      }
      return checkTitle;
    }()
  }]);
  return VisualizeEmbeddableFactory;
}();

/***/ }),

/***/ "./public/expression_functions/range.ts":
/*!**********************************************!*\
  !*** ./public/expression_functions/range.ts ***!
  \**********************************************/
/*! exports provided: range */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "range", function() { return range; });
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


var range = function range() {
  return {
    name: 'range',
    help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.function.range.help', {
      defaultMessage: 'Generates range object'
    }),
    type: 'range',
    args: {
      from: {
        types: ['number'],
        help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.function.range.from.help', {
          defaultMessage: 'Start of range'
        }),
        required: true
      },
      to: {
        types: ['number'],
        help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.function.range.to.help', {
          defaultMessage: 'End of range'
        }),
        required: true
      }
    },
    fn: function fn(context, args) {
      return {
        type: 'range',
        from: args.from,
        to: args.to
      };
    }
  };
};

/***/ }),

/***/ "./public/expression_functions/vis_dimension.ts":
/*!******************************************************!*\
  !*** ./public/expression_functions/vis_dimension.ts ***!
  \******************************************************/
/*! exports provided: visDimension */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "visDimension", function() { return visDimension; });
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


var visDimension = function visDimension() {
  return {
    name: 'visdimension',
    help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.function.visDimension.help', {
      defaultMessage: 'Generates visConfig dimension object'
    }),
    type: 'vis_dimension',
    inputTypes: ['opensearch_dashboards_datatable'],
    args: {
      accessor: {
        types: ['string', 'number'],
        aliases: ['_'],
        help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.function.visDimension.accessor.help', {
          defaultMessage: 'Column in your dataset to use (either column index or column name)'
        })
      },
      format: {
        types: ['string'],
        "default": 'string',
        help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.function.visDimension.format.help', {
          defaultMessage: 'Format'
        })
      },
      formatParams: {
        types: ['string'],
        "default": '"{}"',
        help: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.function.visDimension.formatParams.help', {
          defaultMessage: 'Format params'
        })
      }
    },
    fn: function fn(input, args) {
      var accessor = typeof args.accessor === 'number' ? args.accessor : input.columns.find(function (c) {
        return c.id === args.accessor;
      });
      if (accessor === undefined) {
        throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.function.visDimension.error.accessor', {
          defaultMessage: 'Column name provided is invalid'
        }));
      }
      return {
        type: 'vis_dimension',
        accessor: accessor,
        format: {
          id: args.format,
          params: JSON.parse(args.formatParams)
        }
      };
    }
  };
};

/***/ }),

/***/ "./public/expressions/vis.ts":
/*!***********************************!*\
  !*** ./public/expressions/vis.ts ***!
  \***********************************/
/*! exports provided: ExprVis */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExprVis", function() { return ExprVis; });
/* harmony import */ var events__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! events */ "../../../node_modules/node-libs-browser/node_modules/events/events.js");
/* harmony import */ var events__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(events__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _plugins_visualizations_public__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../plugins/visualizations/public */ "./public/index.ts");
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services */ "./public/services.ts");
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

/**
 * @name Vis
 *
 * @description This class consists of aggs, params, listeners, title, and type.
 *  - Aggs: Instances of AggConfig.
 *  - Params: The settings in the Options tab.
 *
 * Not to be confused with vislib/vis.js.
 */





var ExprVis = /*#__PURE__*/function (_EventEmitter) {
  _inherits(ExprVis, _EventEmitter);
  var _super = _createSuper(ExprVis);
  function ExprVis() {
    var _this;
    var visState = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {
      type: 'histogram'
    };
    _classCallCheck(this, ExprVis);
    _this = _super.call(this);
    _defineProperty(_assertThisInitialized(_this), "title", '');
    _defineProperty(_assertThisInitialized(_this), "type", void 0);
    _defineProperty(_assertThisInitialized(_this), "params", {});
    _defineProperty(_assertThisInitialized(_this), "sessionState", {});
    _defineProperty(_assertThisInitialized(_this), "API", void 0);
    _defineProperty(_assertThisInitialized(_this), "eventsSubject", void 0);
    _defineProperty(_assertThisInitialized(_this), "uiState", void 0);
    _this.type = _this.getType(visState.type);
    _this.uiState = new _plugins_visualizations_public__WEBPACK_IMPORTED_MODULE_2__["PersistedState"]();
    _this.setState(visState);
    _this.API = {
      events: {
        filter: function filter(data) {
          if (!_this.eventsSubject) return;
          _this.eventsSubject.next({
            name: 'filterBucket',
            data: data.data ? {
              data: data.data,
              negate: data.negate
            } : {
              data: [data]
            }
          });
        },
        brush: function brush(data) {
          if (!_this.eventsSubject) return;
          _this.eventsSubject.next({
            name: 'brush',
            data: data
          });
        },
        applyFilter: function applyFilter(data) {
          if (!_this.eventsSubject) return;
          _this.eventsSubject.next({
            name: 'applyFilter',
            data: data
          });
        },
        externalAction: function externalAction(data) {
          if (!_this.eventsSubject) return;
          _this.eventsSubject.next({
            name: 'externalAction',
            data: data
          });
        }
      }
    };
    return _this;
  }
  _createClass(ExprVis, [{
    key: "getType",
    value: function getType(type) {
      if (lodash__WEBPACK_IMPORTED_MODULE_1___default.a.isString(type)) {
        var newType = Object(_services__WEBPACK_IMPORTED_MODULE_3__["getTypes"])().get(type);
        if (!newType) {
          throw new Error("Invalid type \"".concat(type, "\""));
        }
        return newType;
      } else {
        return type;
      }
    }
  }, {
    key: "setState",
    value: function setState(state) {
      this.title = state.title || '';
      if (state.type) {
        this.type = this.getType(state.type);
      }
      this.params = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.defaultsDeep({}, lodash__WEBPACK_IMPORTED_MODULE_1___default.a.cloneDeep(state.params || {}), lodash__WEBPACK_IMPORTED_MODULE_1___default.a.cloneDeep(this.type.visConfig.defaults || {}));
    }
  }, {
    key: "getState",
    value: function getState() {
      return {
        title: this.title,
        type: this.type.name,
        params: lodash__WEBPACK_IMPORTED_MODULE_1___default.a.cloneDeep(this.params)
      };
    }
  }, {
    key: "updateState",
    value: function updateState() {
      this.emit('update');
    }
  }, {
    key: "forceReload",
    value: function forceReload() {
      this.emit('reload');
    }
  }, {
    key: "isHierarchical",
    value: function isHierarchical() {
      if (lodash__WEBPACK_IMPORTED_MODULE_1___default.a.isFunction(this.type.hierarchicalData)) {
        return !!this.type.hierarchicalData(this);
      } else {
        return !!this.type.hierarchicalData;
      }
    }
  }, {
    key: "hasUiState",
    value: function hasUiState() {
      return !!this.uiState;
    }
  }, {
    key: "getUiState",
    value: function getUiState() {
      return this.uiState;
    }
  }, {
    key: "setUiState",
    value: function setUiState(state) {
      this.uiState = state;
    }

    /**
     * Currently this is only used to extract map-specific information
     * (e.g. mapZoom, mapCenter).
     */
  }, {
    key: "uiStateVal",
    value: function uiStateVal(key, val) {
      if (this.hasUiState()) {
        if (lodash__WEBPACK_IMPORTED_MODULE_1___default.a.isUndefined(val)) {
          return this.uiState.get(key);
        }
        return this.uiState.set(key, val);
      }
      return val;
    }
  }]);
  return ExprVis;
}(events__WEBPACK_IMPORTED_MODULE_0__["EventEmitter"]);

/***/ }),

/***/ "./public/expressions/visualization_function.ts":
/*!******************************************************!*\
  !*** ./public/expressions/visualization_function.ts ***!
  \******************************************************/
/*! exports provided: visualization */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "visualization", function() { return visualization; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _plugins_visualizations_public__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../plugins/visualizations/public */ "./public/index.ts");
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services */ "./public/services.ts");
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





var visualization = function visualization() {
  return {
    name: 'visualization',
    type: 'render',
    help: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visualizations.functions.visualization.help', {
      defaultMessage: 'A simple visualization'
    }),
    args: {
      // TODO: Below `help` keys should be internationalized once this function
      // TODO: is moved to visualizations plugin.
      index: {
        types: ['string', 'null'],
        "default": null,
        help: 'Index'
      },
      metricsAtAllLevels: {
        types: ['boolean'],
        "default": false,
        help: 'Metrics levels'
      },
      partialRows: {
        types: ['boolean'],
        "default": false,
        help: 'Partial rows'
      },
      type: {
        types: ['string'],
        "default": '',
        help: 'Type'
      },
      schemas: {
        types: ['string'],
        "default": '"{}"',
        help: 'Schemas'
      },
      visConfig: {
        types: ['string'],
        "default": '"{}"',
        help: 'Visualization configuration'
      },
      uiState: {
        types: ['string'],
        "default": '"{}"',
        help: 'User interface state'
      },
      aggConfigs: {
        types: ['string'],
        "default": '"{}"',
        help: 'Aggregation configurations'
      }
    },
    fn: function fn(input, args, _ref) {
      return _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
        var inspectorAdapters, visConfigParams, schemas, visType, indexPattern, uiStateParams, uiState, aggConfigsState, aggs;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              inspectorAdapters = _ref.inspectorAdapters;
              visConfigParams = args.visConfig ? JSON.parse(args.visConfig) : {};
              schemas = args.schemas ? JSON.parse(args.schemas) : {};
              visType = Object(_services__WEBPACK_IMPORTED_MODULE_3__["getTypes"])().get(args.type || 'histogram');
              if (!args.index) {
                _context.next = 10;
                break;
              }
              _context.next = 7;
              return Object(_services__WEBPACK_IMPORTED_MODULE_3__["getIndexPatterns"])().get(args.index);
            case 7:
              _context.t0 = _context.sent;
              _context.next = 11;
              break;
            case 10:
              _context.t0 = null;
            case 11:
              indexPattern = _context.t0;
              uiStateParams = args.uiState ? JSON.parse(args.uiState) : {};
              uiState = new _plugins_visualizations_public__WEBPACK_IMPORTED_MODULE_2__["PersistedState"](uiStateParams);
              aggConfigsState = args.aggConfigs ? JSON.parse(args.aggConfigs) : [];
              aggs = indexPattern ? Object(_services__WEBPACK_IMPORTED_MODULE_3__["getSearch"])().aggs.createAggConfigs(indexPattern, aggConfigsState) : undefined;
              if (!(typeof visType.requestHandler === 'function')) {
                _context.next = 20;
                break;
              }
              _context.next = 19;
              return visType.requestHandler({
                partialRows: args.partialRows,
                metricsAtAllLevels: args.metricsAtAllLevels,
                index: indexPattern,
                visParams: visConfigParams,
                timeRange: Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(input, 'timeRange', null),
                query: Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(input, 'query', null),
                filters: Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(input, 'filters', null),
                uiState: uiState,
                inspectorAdapters: inspectorAdapters,
                queryFilter: Object(_services__WEBPACK_IMPORTED_MODULE_3__["getFilterManager"])(),
                aggs: aggs
              });
            case 19:
              input = _context.sent;
            case 20:
              if (!(typeof visType.responseHandler === 'function')) {
                _context.next = 25;
                break;
              }
              if (input.columns) {
                // assign schemas to aggConfigs
                input.columns.forEach(function (column) {
                  if (column.aggConfig) {
                    column.aggConfig.aggConfigs.schemas = visType.schemas.all;
                  }
                });
                Object.keys(schemas).forEach(function (key) {
                  schemas[key].forEach(function (i) {
                    if (input.columns[i] && input.columns[i].aggConfig) {
                      input.columns[i].aggConfig.schema = key;
                    }
                  });
                });
              }
              _context.next = 24;
              return visType.responseHandler(input, visConfigParams.dimensions);
            case 24:
              input = _context.sent;
            case 25:
              return _context.abrupt("return", {
                type: 'render',
                as: 'visualization',
                value: {
                  visData: input,
                  visType: args.type || '',
                  visConfig: visConfigParams
                }
              });
            case 26:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }))();
    }
  };
};

/***/ }),

/***/ "./public/expressions/visualization_renderer.tsx":
/*!*******************************************************!*\
  !*** ./public/expressions/visualization_renderer.tsx ***!
  \*******************************************************/
/*! exports provided: visualization */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "visualization", function() { return visualization; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _vis__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./vis */ "./public/expressions/vis.ts");
/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components */ "./public/components/index.ts");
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



// @ts-ignore


var visualization = function visualization() {
  return {
    name: 'visualization',
    displayName: 'visualization',
    reuseDomNode: true,
    render: function () {
      var _render2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(domNode, config, handlers) {
        var visData, visConfig, params, visType, vis, uiState, listenOnChange;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              visData = config.visData, visConfig = config.visConfig, params = config.params;
              visType = config.visType || visConfig.type;
              vis = new _vis__WEBPACK_IMPORTED_MODULE_2__["ExprVis"]({
                title: config.title,
                type: visType,
                params: visConfig
              });
              vis.eventsSubject = {
                next: handlers.event
              };
              uiState = handlers.uiState || vis.getUiState();
              handlers.onDestroy(function () {
                Object(react_dom__WEBPACK_IMPORTED_MODULE_1__["unmountComponentAtNode"])(domNode);
              });
              listenOnChange = params ? params.listenOnChange : false;
              Object(react_dom__WEBPACK_IMPORTED_MODULE_1__["render"])( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_components__WEBPACK_IMPORTED_MODULE_3__["Visualization"], {
                vis: vis,
                visData: visData,
                visParams: vis.params,
                uiState: uiState,
                listenOnChange: listenOnChange,
                onInit: handlers.done
              }), domNode);
            case 8:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      function render(_x, _x2, _x3) {
        return _render2.apply(this, arguments);
      }
      return render;
    }()
  };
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
/*! exports provided: plugin, Vis, TypesService, VISUALIZE_EMBEDDABLE_TYPE, VIS_EVENT_TO_TRIGGER, VisualizeEmbeddable, DisabledLabEmbeddable, VisualizationContainer, VisualizationNoResults, getVisSchemas, buildVislibDimensions, VislibDimensions, VisualizationsSetup, VisualizationsStart, VisTypeAlias, VisType, BaseVisTypeOptions, ReactVisTypeOptions, VisParams, SerializedVis, SerializedVisData, VisData, VisualizeInput, SchemaConfig, BuildPipelineParams, updateOldState, PersistedState, VisualizationController, SavedVisState, ISavedVis, VisSavedObject, VisResponseValue, ExprVisAPIEvents, VisualizationListItem, VISUALIZE_ENABLE_LABS_SETTING, createSavedVisLoader */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "plugin", function() { return plugin; });
/* harmony import */ var _plugin__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./plugin */ "./public/plugin.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisualizationsSetup", function() { return _plugin__WEBPACK_IMPORTED_MODULE_0__["VisualizationsSetup"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisualizationsStart", function() { return _plugin__WEBPACK_IMPORTED_MODULE_0__["VisualizationsStart"]; });

/* harmony import */ var _vis__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./vis */ "./public/vis.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Vis", function() { return _vis__WEBPACK_IMPORTED_MODULE_1__["Vis"]; });

/* harmony import */ var _vis_types_types_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./vis_types/types_service */ "./public/vis_types/types_service.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TypesService", function() { return _vis_types_types_service__WEBPACK_IMPORTED_MODULE_2__["TypesService"]; });

/* harmony import */ var _embeddable__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./embeddable */ "./public/embeddable/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VISUALIZE_EMBEDDABLE_TYPE", function() { return _embeddable__WEBPACK_IMPORTED_MODULE_3__["VISUALIZE_EMBEDDABLE_TYPE"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VIS_EVENT_TO_TRIGGER", function() { return _embeddable__WEBPACK_IMPORTED_MODULE_3__["VIS_EVENT_TO_TRIGGER"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisualizeEmbeddable", function() { return _embeddable__WEBPACK_IMPORTED_MODULE_3__["VisualizeEmbeddable"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "DisabledLabEmbeddable", function() { return _embeddable__WEBPACK_IMPORTED_MODULE_3__["DisabledLabEmbeddable"]; });

/* harmony import */ var _components__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components */ "./public/components/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisualizationContainer", function() { return _components__WEBPACK_IMPORTED_MODULE_4__["VisualizationContainer"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisualizationNoResults", function() { return _components__WEBPACK_IMPORTED_MODULE_4__["VisualizationNoResults"]; });

/* harmony import */ var _legacy_build_pipeline__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./legacy/build_pipeline */ "./public/legacy/build_pipeline.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getVisSchemas", function() { return _legacy_build_pipeline__WEBPACK_IMPORTED_MODULE_5__["getSchemas"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "buildVislibDimensions", function() { return _legacy_build_pipeline__WEBPACK_IMPORTED_MODULE_5__["buildVislibDimensions"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VislibDimensions", function() { return _legacy_build_pipeline__WEBPACK_IMPORTED_MODULE_5__["VislibDimensions"]; });

/* harmony import */ var _vis_types__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./vis_types */ "./public/vis_types/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisTypeAlias", function() { return _vis_types__WEBPACK_IMPORTED_MODULE_6__["VisTypeAlias"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisType", function() { return _vis_types__WEBPACK_IMPORTED_MODULE_6__["VisType"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "BaseVisTypeOptions", function() { return _vis_types__WEBPACK_IMPORTED_MODULE_6__["BaseVisTypeOptions"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ReactVisTypeOptions", function() { return _vis_types__WEBPACK_IMPORTED_MODULE_6__["ReactVisTypeOptions"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisParams", function() { return _vis__WEBPACK_IMPORTED_MODULE_1__["VisParams"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SerializedVis", function() { return _vis__WEBPACK_IMPORTED_MODULE_1__["SerializedVis"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SerializedVisData", function() { return _vis__WEBPACK_IMPORTED_MODULE_1__["SerializedVisData"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisData", function() { return _vis__WEBPACK_IMPORTED_MODULE_1__["VisData"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisualizeInput", function() { return _embeddable__WEBPACK_IMPORTED_MODULE_3__["VisualizeInput"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SchemaConfig", function() { return _legacy_build_pipeline__WEBPACK_IMPORTED_MODULE_5__["SchemaConfig"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "BuildPipelineParams", function() { return _legacy_build_pipeline__WEBPACK_IMPORTED_MODULE_5__["BuildPipelineParams"]; });

/* harmony import */ var _legacy_vis_update_state__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./legacy/vis_update_state */ "./public/legacy/vis_update_state.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "updateOldState", function() { return _legacy_vis_update_state__WEBPACK_IMPORTED_MODULE_7__["updateOldState"]; });

/* harmony import */ var _persisted_state__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./persisted_state */ "./public/persisted_state/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PersistedState", function() { return _persisted_state__WEBPACK_IMPORTED_MODULE_8__["PersistedState"]; });

/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./types */ "./public/types.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisualizationController", function() { return _types__WEBPACK_IMPORTED_MODULE_9__["VisualizationController"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedVisState", function() { return _types__WEBPACK_IMPORTED_MODULE_9__["SavedVisState"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ISavedVis", function() { return _types__WEBPACK_IMPORTED_MODULE_9__["ISavedVis"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisSavedObject", function() { return _types__WEBPACK_IMPORTED_MODULE_9__["VisSavedObject"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisResponseValue", function() { return _types__WEBPACK_IMPORTED_MODULE_9__["VisResponseValue"]; });

/* harmony import */ var _expressions_vis__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./expressions/vis */ "./public/expressions/vis.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExprVisAPIEvents", function() { return _expressions_vis__WEBPACK_IMPORTED_MODULE_10__["ExprVisAPIEvents"]; });

/* harmony import */ var _vis_types_vis_type_alias_registry__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./vis_types/vis_type_alias_registry */ "./public/vis_types/vis_type_alias_registry.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisualizationListItem", function() { return _vis_types_vis_type_alias_registry__WEBPACK_IMPORTED_MODULE_11__["VisualizationListItem"]; });

/* harmony import */ var _common_constants__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../common/constants */ "./common/constants.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VISUALIZE_ENABLE_LABS_SETTING", function() { return _common_constants__WEBPACK_IMPORTED_MODULE_12__["VISUALIZE_ENABLE_LABS_SETTING"]; });

/* harmony import */ var _saved_visualizations__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./saved_visualizations */ "./public/saved_visualizations/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createSavedVisLoader", function() { return _saved_visualizations__WEBPACK_IMPORTED_MODULE_13__["createSavedVisLoader"]; });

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
  return new _plugin__WEBPACK_IMPORTED_MODULE_0__["VisualizationsPlugin"](initializerContext);
}

/** @public static code */






/** @public types */





// @ts-ignore








/***/ }),

/***/ "./public/legacy/build_pipeline.ts":
/*!*****************************************!*\
  !*** ./public/legacy/build_pipeline.ts ***!
  \*****************************************/
/*! exports provided: getSchemas, prepareJson, escapeString, prepareString, prepareValue, prepareDimension, buildPipelineVisFunction, buildVislibDimensions, buildPipeline */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getSchemas", function() { return getSchemas; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "prepareJson", function() { return prepareJson; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "escapeString", function() { return escapeString; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "prepareString", function() { return prepareString; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "prepareValue", function() { return prepareValue; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "prepareDimension", function() { return prepareDimension; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "buildPipelineVisFunction", function() { return buildPipelineVisFunction; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "buildVislibDimensions", function() { return buildVislibDimensions; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "buildPipeline", function() { return buildPipeline; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! moment */ "moment");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _plugins_expressions_public__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../plugins/expressions/public */ "plugin/expressions/public");
/* harmony import */ var _plugins_expressions_public__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_plugins_expressions_public__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _plugins_data_public__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../plugins/data/public */ "plugin/data/public");
/* harmony import */ var _plugins_data_public__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_plugins_data_public__WEBPACK_IMPORTED_MODULE_3__);
var _excluded = ["title"];
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }
function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }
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





var isDateHistogramBucketAggConfig = _plugins_data_public__WEBPACK_IMPORTED_MODULE_3__["search"].aggs.isDateHistogramBucketAggConfig;

// eslint-disable-next-line @typescript-eslint/naming-convention

var vislibCharts = ['area', 'gauge', 'goal', 'heatmap', 'histogram', 'horizontal_bar', 'line'];
var getSchemas = function getSchemas(vis, _ref) {
  var timeRange = _ref.timeRange,
    timefilter = _ref.timefilter;
  var createSchemaConfig = function createSchemaConfig(accessor, agg) {
    if (isDateHistogramBucketAggConfig(agg)) {
      agg.params.timeRange = timeRange;
      var bounds = agg.params.timeRange && agg.fieldIsTimeField() ? timefilter.calculateBounds(agg.params.timeRange) : undefined;
      agg.buckets.setBounds(bounds);
      agg.buckets.setInterval(agg.params.interval);
    }
    var hasSubAgg = ['derivative', 'moving_avg', 'serial_diff', 'cumulative_sum', 'sum_bucket', 'avg_bucket', 'min_bucket', 'max_bucket'].includes(agg.type.name);
    var formatAgg = hasSubAgg ? agg.params.customMetric || agg.aggConfigs.getRequestAggById(agg.params.metricAgg) : agg;
    var params = {};
    if (agg.type.name === 'geohash_grid') {
      params.precision = agg.params.precision;
      params.useGeocentroid = agg.params.useGeocentroid;
    }
    var label = agg.makeLabel && agg.makeLabel();
    return {
      accessor: accessor,
      format: formatAgg.toSerializedFieldFormat(),
      params: params,
      label: label,
      aggType: agg.type.name
    };
  };
  var cnt = 0;
  var schemas = {
    metric: []
  };
  if (!vis.data.aggs) {
    return schemas;
  }
  var responseAggs = vis.data.aggs.getResponseAggs().filter(function (agg) {
    return agg.enabled;
  });
  var isHierarchical = vis.isHierarchical();
  var metrics = responseAggs.filter(function (agg) {
    return agg.type.type === 'metrics';
  });
  responseAggs.forEach(function (agg) {
    var skipMetrics = false;
    var schemaName = agg.schema;
    if (!schemaName) {
      if (agg.type.name === 'geo_centroid') {
        schemaName = 'geo_centroid';
      } else {
        cnt++;
        return;
      }
    }
    if (schemaName === 'split') {
      // TODO: We should check if there's a better way then casting to `any` here
      schemaName = "split_".concat(vis.params.row ? 'row' : 'column');
      skipMetrics = responseAggs.length - metrics.length > 1;
    }
    if (!schemas[schemaName]) {
      schemas[schemaName] = [];
    }
    if (!isHierarchical || agg.type.type !== 'metrics') {
      schemas[schemaName].push(createSchemaConfig(cnt++, agg));
    }
    if (isHierarchical && (agg.type.type !== 'metrics' || metrics.length === responseAggs.length)) {
      metrics.forEach(function (metric) {
        var schemaConfig = createSchemaConfig(cnt++, metric);
        if (!skipMetrics) {
          schemas.metric.push(schemaConfig);
        }
      });
    }
  });
  return schemas;
};
var prepareJson = function prepareJson(variable, data) {
  if (data === undefined) {
    return '';
  }
  return "".concat(variable, "='").concat(JSON.stringify(data).replace(/\\/g, "\\\\").replace(/'/g, "\\'"), "' ");
};
var escapeString = function escapeString(data) {
  return data.replace(/\\/g, "\\\\").replace(/'/g, "\\'");
};
var prepareString = function prepareString(variable, data) {
  if (data === undefined) {
    return '';
  }
  return "".concat(variable, "='").concat(escapeString(data), "' ");
};
var prepareValue = function prepareValue(variable, data) {
  var raw = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
  if (data === undefined) {
    return '';
  }
  if (raw) {
    return "".concat(variable, "=").concat(data, " ");
  }
  switch (_typeof(data)) {
    case 'string':
      return prepareString(variable, data);
    case 'object':
      return prepareJson(variable, data);
    default:
      return "".concat(variable, "=").concat(data, " ");
  }
};
var prepareDimension = function prepareDimension(variable, data) {
  if (data === undefined) {
    return '';
  }
  var expr = "".concat(variable, "={visdimension ").concat(data.accessor, " ");
  if (data.format) {
    expr += prepareValue('format', data.format.id);
    expr += prepareJson('formatParams', data.format.params);
  }
  expr += '} ';
  return expr;
};
var adjustVislibDimensionFormmaters = function adjustVislibDimensionFormmaters(vis, dimensions) {
  var visConfig = vis.params;
  var responseAggs = vis.data.aggs.getResponseAggs().filter(function (agg) {
    return agg.enabled;
  });
  (dimensions.y || []).forEach(function (yDimension) {
    var yAgg = responseAggs[yDimension.accessor];
    var seriesParam = (visConfig.seriesParams || []).find(function (param) {
      return param.data.id === yAgg.id;
    });
    if (seriesParam) {
      var usedValueAxis = (visConfig.valueAxes || []).find(function (valueAxis) {
        return valueAxis.id === seriesParam.valueAxis;
      });
      if (Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(usedValueAxis, 'scale.mode') === 'percentage') {
        yDimension.format = {
          id: 'percent'
        };
      }
    }
    if (Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(visConfig, 'gauge.percentageMode') === true) {
      yDimension.format = {
        id: 'percent'
      };
    }
  });
};
var buildPipelineVisFunction = {
  vega: function vega(params) {
    return "vega ".concat(prepareString('spec', params.spec));
  },
  input_control_vis: function input_control_vis(params) {
    return "input_control_vis ".concat(prepareJson('visConfig', params));
  },
  metrics: function metrics(_ref2, schemas) {
    var title = _ref2.title,
      params = _objectWithoutProperties(_ref2, _excluded);
    var uiState = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    var paramsJson = prepareJson('params', params);
    var uiStateJson = prepareJson('uiState', uiState);
    var paramsArray = [paramsJson, uiStateJson].filter(function (param) {
      return Boolean(param);
    });
    return "tsvb ".concat(paramsArray.join(' '));
  },
  region_map: function region_map(params, schemas) {
    var visConfig = _objectSpread(_objectSpread({}, params), buildVisConfig.region_map(schemas));
    return "regionmap ".concat(prepareJson('visConfig', visConfig));
  },
  tile_map: function tile_map(params, schemas) {
    var visConfig = _objectSpread(_objectSpread({}, params), buildVisConfig.tile_map(schemas));
    return "tilemap ".concat(prepareJson('visConfig', visConfig));
  },
  pie: function pie(params, schemas) {
    var visConfig = _objectSpread(_objectSpread({}, params), buildVisConfig.pie(schemas));
    return "opensearch_dashboards_pie ".concat(prepareJson('visConfig', visConfig));
  }
};
var buildVisConfig = {
  region_map: function region_map(schemas) {
    var visConfig = {};
    visConfig.metric = schemas.metric[0];
    if (schemas.segment) {
      visConfig.bucket = schemas.segment[0];
    }
    return visConfig;
  },
  tile_map: function tile_map(schemas) {
    var visConfig = {};
    visConfig.dimensions = {
      metric: schemas.metric[0],
      geohash: schemas.segment ? schemas.segment[0] : null,
      geocentroid: schemas.geo_centroid ? schemas.geo_centroid[0] : null
    };
    return visConfig;
  },
  pie: function pie(schemas) {
    var visConfig = {};
    visConfig.dimensions = {
      metric: schemas.metric[0],
      buckets: schemas.segment,
      splitRow: schemas.split_row,
      splitColumn: schemas.split_column
    };
    return visConfig;
  }
};
var buildVislibDimensions = /*#__PURE__*/function () {
  var _ref3 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(vis, params) {
    var schemas, dimensions, a, xAgg, _xAgg$buckets$getInte, opensearchUnit, opensearchValue, intervalParam, output;
    return _regeneratorRuntime().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          schemas = getSchemas(vis, {
            timeRange: params.timeRange,
            timefilter: params.timefilter
          });
          dimensions = {
            x: schemas.segment ? schemas.segment[0] : null,
            y: schemas.metric,
            z: schemas.radius,
            width: schemas.width,
            series: schemas.group,
            splitRow: schemas.split_row,
            splitColumn: schemas.split_column
          };
          if (!schemas.segment) {
            _context.next = 22;
            break;
          }
          a = vis.data.aggs.getResponseAggs();
          xAgg = a[dimensions.x.accessor];
          if (!(xAgg.type.name === 'date_histogram')) {
            _context.next = 15;
            break;
          }
          dimensions.x.params.date = true;
          _xAgg$buckets$getInte = xAgg.buckets.getInterval(), opensearchUnit = _xAgg$buckets$getInte.opensearchUnit, opensearchValue = _xAgg$buckets$getInte.opensearchValue;
          dimensions.x.params.interval = moment__WEBPACK_IMPORTED_MODULE_1___default.a.duration(opensearchValue, opensearchUnit);
          dimensions.x.params.intervalESValue = opensearchValue;
          dimensions.x.params.intervalESUnit = opensearchUnit;
          dimensions.x.params.format = xAgg.buckets.getScaledDateFormat();
          dimensions.x.params.bounds = xAgg.buckets.getBounds();
          _context.next = 22;
          break;
        case 15:
          if (!(xAgg.type.name === 'histogram')) {
            _context.next = 22;
            break;
          }
          intervalParam = xAgg.type.paramByName('interval');
          output = {
            params: {}
          };
          _context.next = 20;
          return intervalParam.modifyAggConfigOnSearchRequestStart(xAgg, vis.data.searchSource, {
            abortSignal: params.abortSignal
          });
        case 20:
          intervalParam.write(xAgg, output);
          dimensions.x.params.interval = output.params.interval;
        case 22:
          adjustVislibDimensionFormmaters(vis, dimensions);
          return _context.abrupt("return", dimensions);
        case 24:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return function buildVislibDimensions(_x, _x2) {
    return _ref3.apply(this, arguments);
  };
}();
var buildPipeline = /*#__PURE__*/function () {
  var _ref4 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(vis, params) {
    var _vis$data, indexPattern, searchSource, query, filters, uiState, title, pipeline, visAst, _schemas, visConfig, _visConfig;
    return _regeneratorRuntime().wrap(function _callee2$(_context2) {
      while (1) switch (_context2.prev = _context2.next) {
        case 0:
          _vis$data = vis.data, indexPattern = _vis$data.indexPattern, searchSource = _vis$data.searchSource;
          query = searchSource.getField('query');
          filters = searchSource.getField('filter');
          uiState = vis.uiState, title = vis.title; // context
          pipeline = "opensearchDashboards | opensearch_dashboards_context ";
          if (query) {
            pipeline += prepareJson('query', query);
          }
          if (filters) {
            pipeline += prepareJson('filters', filters);
          }
          if (vis.data.savedSearchId) {
            pipeline += prepareString('savedSearchId', vis.data.savedSearchId);
          }
          pipeline += '| ';
          if (!vis.type.toExpressionAst) {
            _context2.next = 16;
            break;
          }
          _context2.next = 12;
          return vis.type.toExpressionAst(vis, params);
        case 12:
          visAst = _context2.sent;
          pipeline += Object(_plugins_expressions_public__WEBPACK_IMPORTED_MODULE_2__["formatExpression"])(visAst);
          _context2.next = 35;
          break;
        case 16:
          // request handler
          if (vis.type.requestHandler === 'courier') {
            pipeline += "opensearchaggs\n        ".concat(prepareString('index', indexPattern.id), "\n        metricsAtAllLevels=").concat(vis.isHierarchical(), "\n        partialRows=").concat(vis.params.showPartialRows || false, "\n        ").concat(prepareJson('aggConfigs', vis.data.aggs.aggs), " | ");
          }
          _schemas = getSchemas(vis, params);
          if (!buildPipelineVisFunction[vis.type.name]) {
            _context2.next = 22;
            break;
          }
          pipeline += buildPipelineVisFunction[vis.type.name](_objectSpread({
            title: title
          }, vis.params), _schemas, uiState);
          _context2.next = 35;
          break;
        case 22:
          if (!vislibCharts.includes(vis.type.name)) {
            _context2.next = 30;
            break;
          }
          visConfig = _objectSpread({}, vis.params);
          _context2.next = 26;
          return buildVislibDimensions(vis, params);
        case 26:
          visConfig.dimensions = _context2.sent;
          pipeline += "vislib type='".concat(vis.type.name, "' ").concat(prepareJson('visConfig', visConfig));
          _context2.next = 35;
          break;
        case 30:
          _visConfig = _objectSpread({}, vis.params);
          _visConfig.dimensions = _schemas;
          _visConfig.title = title;
          pipeline += "visualization type='".concat(vis.type.name, "'\n    ").concat(prepareJson('visConfig', _visConfig), "\n    ").concat(prepareJson('uiState', uiState), "\n    metricsAtAllLevels=").concat(vis.isHierarchical(), "\n    partialRows=").concat(vis.params.showPartialRows || false, " ");
          if (indexPattern) {
            pipeline += "".concat(prepareString('index', indexPattern.id), " ");
            if (vis.data.aggs) {
              pipeline += "".concat(prepareJson('aggConfigs', vis.data.aggs.aggs));
            }
          }
        case 35:
          return _context2.abrupt("return", pipeline);
        case 36:
        case "end":
          return _context2.stop();
      }
    }, _callee2);
  }));
  return function buildPipeline(_x3, _x4) {
    return _ref4.apply(this, arguments);
  };
}();

/***/ }),

/***/ "./public/legacy/memoize.ts":
/*!**********************************!*\
  !*** ./public/legacy/memoize.ts ***!
  \**********************************/
/*! exports provided: memoizeLast */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "memoizeLast", function() { return memoizeLast; });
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

// A symbol expressing, that the memoized function has never been called
var neverCalled = Symbol();
/**
 * A simple memoize function, that only stores the last returned value
 * and uses the identity of all passed parameters as a cache key.
 */
function memoizeLast(func) {
  var prevCall = neverCalled;

  // We need to use a `function` here for proper this passing.
  var memoizedFunction = function memoizedFunction() {
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    if (prevCall !== neverCalled && prevCall["this"] === this && prevCall.args.length === args.length && prevCall.args.every(function (arg, index) {
      return arg === args[index];
    })) {
      return prevCall.returnValue;
    }
    prevCall = {
      args: args,
      "this": this,
      returnValue: func.apply(this, args)
    };
    return prevCall.returnValue;
  };
  return memoizedFunction;
}


/***/ }),

/***/ "./public/legacy/vis_update_state.js":
/*!*******************************************!*\
  !*** ./public/legacy/vis_update_state.js ***!
  \*******************************************/
/*! exports provided: updateOldState */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "updateOldState", function() { return updateOldState; });
/* harmony import */ var _elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/safer-lodash-set */ "../../../packages/opensearch-safer-lodash-set/index.js");
/* harmony import */ var _elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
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




/**
 * Will figure out if an heatmap state was saved before the auto coloring
 * feature of heatmaps was created. If so it will set the overwriteColor flag
 * for the label to true if labels are enabled and a non default color has been used.
 * So that those earlier created heatmaps will still use the manual specified color.
 */
function convertHeatmapLabelColor(visState) {
  var hasOverwriteColorParam = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.get(visState, 'params.valueAxes[0].labels.overwriteColor') !== undefined;
  if (visState.type === 'heatmap' && visState.params && !hasOverwriteColorParam) {
    var showLabels = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.get(visState, 'params.valueAxes[0].labels.show', false);
    var color = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.get(visState, 'params.valueAxes[0].labels.color', '#555');
    Object(_elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_0__["set"])(visState, 'params.valueAxes[0].labels.overwriteColor', showLabels && color !== '#555');
  }
}

/**
 * Update old terms aggregation format to new terms aggregation format. This will
 * update the following things:
 * - Rewrite orderBy: _term to orderBy: _key (new API in OpenSearch)
 */
function convertTermAggregation(visState) {
  if (visState.aggs) {
    visState.aggs.forEach(function (agg) {
      if (agg.type === 'terms' && agg.params && agg.params.orderBy === '_term') {
        agg.params.orderBy = '_key';
      }
    });
  }
}
function convertPropertyNames(visState) {
  // 'showMeticsAtAllLevels' is a legacy typo we'll fix by changing it to 'showMetricsAtAllLevels'.
  if (typeof lodash__WEBPACK_IMPORTED_MODULE_1___default.a.get(visState, 'params.showMeticsAtAllLevels') === 'boolean') {
    visState.params.showMetricsAtAllLevels = visState.params.showMeticsAtAllLevels;
    delete visState.params.showMeticsAtAllLevels;
  }
}
function convertDateHistogramScaleMetrics(visState) {
  if (visState.aggs) {
    visState.aggs.forEach(function (agg) {
      if (agg.type === 'date_histogram' && agg.params && agg.params.interval !== 'auto' && agg.params.scaleMetricValues === undefined) {
        // Set scaleMetricValues to true for existing date histograms, that haven't had it defined and used an interval that's not equal auto,
        // so that we keep the previous metric scaling example for existing visualizations that might be effected.
        agg.params.scaleMetricValues = true;
      }
    });
  }
}
function convertSeriesParams(visState) {
  if (visState.params.seriesParams) {
    return;
  }

  // update value axis options
  var isUserDefinedYAxis = visState.params.setYExtents;
  var defaultYExtents = visState.params.defaultYExtents;
  var mode = ['stacked', 'overlap'].includes(visState.params.mode) ? 'normal' : visState.params.mode || 'normal';
  if (!visState.params.valueAxes || !visState.params.valueAxes.length) {
    visState.params.valueAxes = [{
      id: 'ValueAxis-1',
      name: 'LeftAxis-1',
      type: 'value',
      position: 'left',
      show: true,
      style: {},
      scale: {
        type: 'linear',
        mode: 'normal'
      },
      labels: {
        show: true,
        rotate: 0,
        filter: false,
        truncate: 100
      },
      title: {
        text: 'Count'
      }
    }];
  }
  visState.params.valueAxes[0].scale = _objectSpread(_objectSpread({}, visState.params.valueAxes[0].scale), {}, {
    type: visState.params.scale || 'linear',
    setYExtents: visState.params.setYExtents || false,
    defaultYExtents: visState.params.defaultYExtents || false,
    boundsMargin: defaultYExtents ? visState.params.boundsMargin : 0,
    min: isUserDefinedYAxis ? visState.params.yAxis.min : undefined,
    max: isUserDefinedYAxis ? visState.params.yAxis.max : undefined,
    mode: mode
  });

  // update series options
  var interpolate = visState.params.smoothLines ? 'cardinal' : visState.params.interpolate;
  var stacked = ['stacked', 'percentage', 'wiggle', 'silhouette'].includes(visState.params.mode);
  visState.params.seriesParams = [{
    show: true,
    type: visState.params.type || 'line',
    mode: stacked ? 'stacked' : 'normal',
    interpolate: interpolate,
    drawLinesBetweenPoints: visState.params.drawLinesBetweenPoints,
    showCircles: visState.params.showCircles,
    radiusRatio: visState.params.radiusRatio,
    data: {
      label: 'Count',
      id: '1'
    },
    lineWidth: 2,
    valueAxis: 'ValueAxis-1'
  }];
}

/**
 * This function is responsible for updating old visStates - the actual saved object
 * object - into the format, that will be required by the current OpenSearch Dashboards version.
 * This method will be executed for each saved vis object, that will be loaded.
 * It will return the updated version as OpenSearch Dashboards would expect it. It does not modify
 * the passed state.
 */
var updateOldState = function updateOldState(visState) {
  if (!visState) return visState;
  var newState = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.cloneDeep(visState);
  convertTermAggregation(newState);
  convertPropertyNames(newState);
  convertDateHistogramScaleMetrics(newState);
  if (visState.params && ['line', 'area', 'histogram'].includes(visState.params.type)) {
    convertSeriesParams(newState);
  }
  if (visState.type === 'gauge' && visState.fontSize) {
    delete newState.fontSize;
    Object(_elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_0__["set"])(newState, 'gauge.style.fontSize', visState.fontSize);
  }

  // update old metric to the new one
  // Changed from 6.0 -> 6.1
  if (['gauge', 'metric'].includes(visState.type) && lodash__WEBPACK_IMPORTED_MODULE_1___default.a.get(visState.params, 'gauge.gaugeType', null) === 'Metric') {
    newState.type = 'metric';
    newState.params.addLegend = false;
    newState.params.type = 'metric';
    newState.params.metric = newState.params.gauge;
    delete newState.params.gauge;
    delete newState.params.metric.gaugeType;
    delete newState.params.metric.gaugeStyle;
    delete newState.params.metric.backStyle;
    delete newState.params.metric.scale;
    delete newState.params.metric.type;
    delete newState.params.metric.orientation;
    delete newState.params.metric.verticalSplit;
    delete newState.params.metric.autoExtend;
    newState.params.metric.metricColorMode = newState.params.metric.gaugeColorMode;
    delete newState.params.metric.gaugeColorMode;
  } else if (visState.type === 'metric' && lodash__WEBPACK_IMPORTED_MODULE_1___default.a.get(visState.params, 'gauge.gaugeType', 'Metric') !== 'Metric') {
    newState.type = 'gauge';
    newState.params.type = 'gauge';
  }
  convertHeatmapLabelColor(newState);
  return newState;
};

/***/ }),

/***/ "./public/persisted_state/index.ts":
/*!*****************************************!*\
  !*** ./public/persisted_state/index.ts ***!
  \*****************************************/
/*! exports provided: PersistedState */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _persisted_state__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./persisted_state */ "./public/persisted_state/persisted_state.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PersistedState", function() { return _persisted_state__WEBPACK_IMPORTED_MODULE_0__["PersistedState"]; });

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

/***/ "./public/persisted_state/persisted_state.ts":
/*!***************************************************!*\
  !*** ./public/persisted_state/persisted_state.ts ***!
  \***************************************************/
/*! exports provided: PersistedState */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PersistedState", function() { return PersistedState; });
/* harmony import */ var events__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! events */ "../../../node_modules/node-libs-browser/node_modules/events/events.js");
/* harmony import */ var events__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(events__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/safer-lodash-set */ "../../../packages/opensearch-safer-lodash-set/index.js");
/* harmony import */ var _elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_2__);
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




function prepSetParams(key, value, path) {
  // key must be the value, set the entire state using it
  if (value === undefined && (Object(lodash__WEBPACK_IMPORTED_MODULE_2__["isPlainObject"])(key) || path.length > 0)) {
    // setting entire tree, swap the key and value to write to the state
    value = key;
    key = undefined;
  }

  // ensure the value being passed in is never mutated
  return {
    value: Object(lodash__WEBPACK_IMPORTED_MODULE_2__["cloneDeep"])(value),
    key: key
  };
}
var PersistedState = /*#__PURE__*/function (_EventEmitter) {
  _inherits(PersistedState, _EventEmitter);
  var _super = _createSuper(PersistedState);
  function PersistedState(value, path) {
    var _this;
    _classCallCheck(this, PersistedState);
    _this = _super.call(this);
    _defineProperty(_assertThisInitialized(_this), "_path", void 0);
    _defineProperty(_assertThisInitialized(_this), "_initialized", void 0);
    _defineProperty(_assertThisInitialized(_this), "_changedState", void 0);
    _defineProperty(_assertThisInitialized(_this), "_defaultState", void 0);
    _defineProperty(_assertThisInitialized(_this), "_mergedState", void 0);
    _this._path = _this.setPath(path);

    // Some validations
    if (!_this._path.length && value && !Object(lodash__WEBPACK_IMPORTED_MODULE_2__["isPlainObject"])(value)) {
      throw new Error('State value must be a plain object');
    }
    value = value || _this.getDefault();

    // copy passed state values and create internal trackers
    _this.set(value);
    _this._initialized = true; // used to track state changes
    return _this;
  }
  _createClass(PersistedState, [{
    key: "get",
    value: function get(key, defaultValue) {
      // no path and no key, get the whole state
      if (!this.hasPath() && key === undefined) {
        return this._mergedState;
      }
      return Object(lodash__WEBPACK_IMPORTED_MODULE_2__["cloneDeep"])(Object(lodash__WEBPACK_IMPORTED_MODULE_2__["get"])(this._mergedState, this.getIndex(key || ''), defaultValue));
    }
  }, {
    key: "set",
    value: function set(key, value) {
      var params = prepSetParams(key, value, this._path);
      var val = this.setValue(params.key, params.value);
      this.emit('set');
      return val;
    }
  }, {
    key: "setSilent",
    value: function setSilent(key, value) {
      var params = prepSetParams(key, value, this._path);
      if (params.key || params.value) {
        return this.setValue(params.key, params.value, true);
      }
    }
  }, {
    key: "clearAllKeys",
    value: function clearAllKeys() {
      var _this2 = this;
      Object.getOwnPropertyNames(this._changedState).forEach(function (key) {
        _this2.set(key, null);
      });
    }
  }, {
    key: "reset",
    value: function reset(path) {
      var keyPath = this.getIndex(path);
      var origValue = Object(lodash__WEBPACK_IMPORTED_MODULE_2__["get"])(this._defaultState, keyPath);
      var currentValue = Object(lodash__WEBPACK_IMPORTED_MODULE_2__["get"])(this._mergedState, keyPath);
      if (origValue === undefined) {
        this.cleanPath(path, this._mergedState);
      } else {
        Object(_elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_1__["set"])(this._mergedState, keyPath, origValue);
      }

      // clean up the changedState tree
      this.cleanPath(path, this._changedState);
      if (!Object(lodash__WEBPACK_IMPORTED_MODULE_2__["isEqual"])(currentValue, origValue)) this.emit('change');
    }
  }, {
    key: "getChanges",
    value: function getChanges() {
      return Object(lodash__WEBPACK_IMPORTED_MODULE_2__["cloneDeep"])(this._changedState);
    }
  }, {
    key: "toJSON",
    value: function toJSON() {
      return this.get();
    }
  }, {
    key: "toString",
    value: function toString() {
      return JSON.stringify(this.toJSON());
    }
  }, {
    key: "fromString",
    value: function fromString(input) {
      return this.set(JSON.parse(input));
    }
  }, {
    key: "getIndex",
    value: function getIndex(key) {
      if (key === undefined) return this._path;
      return [].concat(_toConsumableArray(this._path || []), _toConsumableArray(Object(lodash__WEBPACK_IMPORTED_MODULE_2__["toPath"])(key)));
    }
  }, {
    key: "getPartialIndex",
    value: function getPartialIndex(key) {
      var keyPath = this.getIndex(key);
      return keyPath.slice(this._path.length);
    }
  }, {
    key: "cleanPath",
    value: function cleanPath(path, stateTree) {
      var partialPath = this.getPartialIndex(path);
      var remove = true;
      if (Array.isArray(partialPath)) {
        // recursively delete value tree, when no other keys exist
        while (partialPath.length > 0) {
          var lastKey = partialPath.splice(partialPath.length - 1, 1)[0];
          var statePath = [].concat(_toConsumableArray(this._path), [partialPath]);
          var stateVal = statePath.length > 0 ? Object(lodash__WEBPACK_IMPORTED_MODULE_2__["get"])(stateTree, statePath) : stateTree;

          // if stateVal isn't an object, do nothing
          if (!Object(lodash__WEBPACK_IMPORTED_MODULE_2__["isPlainObject"])(stateVal)) return;
          if (remove) delete stateVal[lastKey];
          if (Object.keys(stateVal).length > 0) remove = false;
        }
      }
    }
  }, {
    key: "getDefault",
    value: function getDefault() {
      return this.hasPath() ? undefined : {};
    }
  }, {
    key: "setPath",
    value: function setPath(path) {
      if (Array.isArray(path)) {
        return path;
      }
      if (Object(lodash__WEBPACK_IMPORTED_MODULE_2__["isString"])(path)) {
        return _toConsumableArray(this.getIndex(path));
      }
      return [];
    }
  }, {
    key: "hasPath",
    value: function hasPath() {
      return this._path.length > 0;
    }
  }, {
    key: "setValue",
    value: function setValue(key, value) {
      var silent = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
      var self = this;
      var stateChanged = false;
      var initialState = !this._initialized;
      var keyPath = this.getIndex(key);
      var hasKeyPath = keyPath.length > 0;

      // if this is the initial state value, save value as the default
      if (initialState) {
        this._changedState = {};
        if (!this.hasPath() && key === undefined) this._defaultState = value;else this._defaultState = Object(_elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_1__["set"])({}, keyPath, value);
      }
      if (!initialState) {
        // no path and no key, set the whole state
        if (!this.hasPath() && key === undefined) {
          // compare changedState and new state, emit an event when different
          stateChanged = !Object(lodash__WEBPACK_IMPORTED_MODULE_2__["isEqual"])(this._changedState, value);
          this._changedState = value;
          this._mergedState = Object(lodash__WEBPACK_IMPORTED_MODULE_2__["cloneDeep"])(value);
        } else {
          // check for changes at path, emit an event when different
          var curVal = hasKeyPath ? this.get(keyPath) : this._mergedState;
          stateChanged = !Object(lodash__WEBPACK_IMPORTED_MODULE_2__["isEqual"])(curVal, value);

          // arrays are merge by index, not desired - ensure they are replaced
          if (Array.isArray(Object(lodash__WEBPACK_IMPORTED_MODULE_2__["get"])(this._mergedState, keyPath))) {
            if (hasKeyPath) {
              Object(_elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_1__["set"])(this._mergedState, keyPath, undefined);
            } else {
              this._mergedState = undefined;
            }
          }
          if (hasKeyPath) {
            Object(_elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_1__["set"])(this._changedState, keyPath, value);
          } else {
            this._changedState = Object(lodash__WEBPACK_IMPORTED_MODULE_2__["isPlainObject"])(value) ? value : {};
          }
        }
      }

      // update the merged state value
      var targetObj = this._mergedState || Object(lodash__WEBPACK_IMPORTED_MODULE_2__["cloneDeep"])(this._defaultState);
      var sourceObj = Object(lodash__WEBPACK_IMPORTED_MODULE_2__["merge"])({}, this._changedState);

      // handler arguments are (targetValue, sourceValue, key, target, source)
      var mergeMethod = function mergeMethod(targetValue, sourceValue, mergeKey) {
        // if not initial state, skip default merge method (ie. return value, see note below)
        if (!initialState && Object(lodash__WEBPACK_IMPORTED_MODULE_2__["isEqual"])(keyPath, self.getIndex(mergeKey))) {
          // use the sourceValue or fall back to targetValue
          return sourceValue === undefined ? targetValue : sourceValue;
        }
      };

      // If `mergeMethod` is provided it is invoked to produce the merged values of the
      // destination and source properties.
      // If `mergeMethod` returns `undefined` the default merging method is used
      this._mergedState = Object(lodash__WEBPACK_IMPORTED_MODULE_2__["mergeWith"])(targetObj, sourceObj, mergeMethod);

      // sanity check; verify that there are actually changes
      if (Object(lodash__WEBPACK_IMPORTED_MODULE_2__["isEqual"])(this._mergedState, this._defaultState)) this._changedState = {};
      if (!silent && stateChanged) this.emit('change', key);
      return this;
    }
  }]);
  return PersistedState;
}(events__WEBPACK_IMPORTED_MODULE_0__["EventEmitter"]);

/***/ }),

/***/ "./public/plugin.ts":
/*!**************************!*\
  !*** ./public/plugin.ts ***!
  \**************************/
/*! exports provided: VisualizationsPlugin */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VisualizationsPlugin", function() { return VisualizationsPlugin; });
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./index.scss */ "./public/index.scss");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_index_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _vis_types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./vis_types */ "./public/vis_types/index.ts");
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./services */ "./public/services.ts");
/* harmony import */ var _embeddable__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./embeddable */ "./public/embeddable/index.ts");
/* harmony import */ var _expressions_visualization_function__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./expressions/visualization_function */ "./public/expressions/visualization_function.ts");
/* harmony import */ var _expressions_visualization_renderer__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./expressions/visualization_renderer */ "./public/expressions/visualization_renderer.tsx");
/* harmony import */ var _expression_functions_range__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./expression_functions/range */ "./public/expression_functions/range.ts");
/* harmony import */ var _expression_functions_vis_dimension__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./expression_functions/vis_dimension */ "./public/expression_functions/vis_dimension.ts");
/* harmony import */ var _opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../opensearch_dashboards_utils/public */ "plugin/opensearchDashboardsUtils/public");
/* harmony import */ var _opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _saved_visualizations__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./saved_visualizations */ "./public/saved_visualizations/index.ts");
/* harmony import */ var _vis__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./vis */ "./public/vis.ts");
/* harmony import */ var _wizard__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./wizard */ "./public/wizard/index.ts");
/* harmony import */ var _saved_visualizations_saved_vis__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./saved_visualizations/_saved_vis */ "./public/saved_visualizations/_saved_vis.ts");
/* harmony import */ var _discover_public__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../discover/public */ "plugin/discover/public");
/* harmony import */ var _discover_public__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(_discover_public__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var _vis_augmenter_public__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../vis_augmenter/public */ "plugin/visAugmenter/public");
/* harmony import */ var _vis_augmenter_public__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(_vis_augmenter_public__WEBPACK_IMPORTED_MODULE_14__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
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

















/**
 * Interface for this plugin's returned setup/start contracts.
 *
 * @public
 */

/**
 * Visualizations Plugin - public
 *
 * This plugin's stateful contracts are returned from the `setup` and `start` methods
 * below. The interfaces for these contracts are provided above.
 *
 * @internal
 */
var VisualizationsPlugin = /*#__PURE__*/function () {
  function VisualizationsPlugin(initializerContext) {
    _classCallCheck(this, VisualizationsPlugin);
    _defineProperty(this, "types", new _vis_types__WEBPACK_IMPORTED_MODULE_1__["TypesService"]());
    _defineProperty(this, "getStartServicesOrDie", void 0);
  }
  _createClass(VisualizationsPlugin, [{
    key: "setup",
    value: function setup(core, _ref) {
      var expressions = _ref.expressions,
        embeddable = _ref.embeddable,
        usageCollection = _ref.usageCollection,
        data = _ref.data;
      var start = this.getStartServicesOrDie = Object(_opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_8__["createStartServicesGetter"])(core.getStartServices);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setUISettings"])(core.uiSettings);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setUsageCollector"])(usageCollection);
      expressions.registerFunction(_expressions_visualization_function__WEBPACK_IMPORTED_MODULE_4__["visualization"]);
      expressions.registerRenderer(_expressions_visualization_renderer__WEBPACK_IMPORTED_MODULE_5__["visualization"]);
      expressions.registerFunction(_expression_functions_range__WEBPACK_IMPORTED_MODULE_6__["range"]);
      expressions.registerFunction(_expression_functions_vis_dimension__WEBPACK_IMPORTED_MODULE_7__["visDimension"]);
      var embeddableFactory = new _embeddable__WEBPACK_IMPORTED_MODULE_3__["VisualizeEmbeddableFactory"]({
        start: start
      });
      embeddable.registerEmbeddableFactory(_embeddable__WEBPACK_IMPORTED_MODULE_3__["VISUALIZE_EMBEDDABLE_TYPE"], embeddableFactory);
      return _objectSpread({}, this.types.setup());
    }
  }, {
    key: "start",
    value: function start(core, _ref2) {
      var data = _ref2.data,
        expressions = _ref2.expressions,
        uiActions = _ref2.uiActions,
        embeddable = _ref2.embeddable,
        dashboard = _ref2.dashboard;
      var types = this.types.start();
      var savedAugmentVisLoader = Object(_vis_augmenter_public__WEBPACK_IMPORTED_MODULE_14__["createSavedAugmentVisLoader"])({
        savedObjectsClient: core.savedObjects.client,
        indexPatterns: data.indexPatterns,
        search: data.search,
        chrome: core.chrome,
        overlays: core.overlays
      });
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setSavedAugmentVisLoader"])(savedAugmentVisLoader);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setI18n"])(core.i18n);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setTypes"])(types);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setEmbeddable"])(embeddable);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setApplication"])(core.application);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setCapabilities"])(core.application.capabilities);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setHttp"])(core.http);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setSavedObjects"])(core.savedObjects);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setIndexPatterns"])(data.indexPatterns);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setSearch"])(data.search);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setFilterManager"])(data.query.filterManager);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setExpressions"])(expressions);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setUiActions"])(uiActions);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setTimeFilter"])(data.query.timefilter.timefilter);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setAggs"])(data.search.aggs);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setOverlays"])(core.overlays);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setChrome"])(core.chrome);
      var savedVisualizationsLoader = Object(_saved_visualizations__WEBPACK_IMPORTED_MODULE_9__["createSavedVisLoader"])({
        savedObjectsClient: core.savedObjects.client,
        indexPatterns: data.indexPatterns,
        search: data.search,
        chrome: core.chrome,
        overlays: core.overlays,
        visualizationTypes: types
      });
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setSavedVisualizationsLoader"])(savedVisualizationsLoader);
      var savedSearchLoader = Object(_discover_public__WEBPACK_IMPORTED_MODULE_13__["createSavedSearchesLoader"])({
        savedObjectsClient: core.savedObjects.client,
        indexPatterns: data.indexPatterns,
        search: data.search,
        chrome: core.chrome,
        overlays: core.overlays
      });
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setSavedSearchLoader"])(savedSearchLoader);
      Object(_services__WEBPACK_IMPORTED_MODULE_2__["setNotifications"])(core.notifications);
      return _objectSpread(_objectSpread({}, types), {}, {
        showNewVisModal: _wizard__WEBPACK_IMPORTED_MODULE_11__["showNewVisModal"],
        /**
         * creates new instance of Vis
         * @param {IIndexPattern} indexPattern - index pattern to use
         * @param {VisState} visState - visualization configuration
         */
        createVis: function () {
          var _createVis = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(visType, visState) {
            var vis;
            return _regeneratorRuntime().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  vis = new _vis__WEBPACK_IMPORTED_MODULE_10__["Vis"](visType);
                  _context.next = 3;
                  return vis.setState(visState);
                case 3:
                  return _context.abrupt("return", vis);
                case 4:
                case "end":
                  return _context.stop();
              }
            }, _callee);
          }));
          function createVis(_x, _x2) {
            return _createVis.apply(this, arguments);
          }
          return createVis;
        }(),
        convertToSerializedVis: _saved_visualizations_saved_vis__WEBPACK_IMPORTED_MODULE_12__["convertToSerializedVis"],
        convertFromSerializedVis: _saved_visualizations_saved_vis__WEBPACK_IMPORTED_MODULE_12__["convertFromSerializedVis"],
        savedVisualizationsLoader: savedVisualizationsLoader,
        __LEGACY: {
          createVisEmbeddableFromObject: Object(_embeddable__WEBPACK_IMPORTED_MODULE_3__["createVisEmbeddableFromObject"])({
            start: this.getStartServicesOrDie
          })
        }
      });
    }
  }, {
    key: "stop",
    value: function stop() {
      this.types.stop();
    }
  }]);
  return VisualizationsPlugin;
}();

/***/ }),

/***/ "./public/saved_visualizations/_saved_vis.ts":
/*!***************************************************!*\
  !*** ./public/saved_visualizations/_saved_vis.ts ***!
  \***************************************************/
/*! exports provided: convertToSerializedVis, convertFromSerializedVis, createSavedVisClass */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "convertToSerializedVis", function() { return convertToSerializedVis; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "convertFromSerializedVis", function() { return convertFromSerializedVis; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createSavedVisClass", function() { return createSavedVisClass; });
/* harmony import */ var _saved_objects_public__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../saved_objects/public */ "plugin/savedObjects/public");
/* harmony import */ var _saved_objects_public__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_saved_objects_public__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _legacy_vis_update_state__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../legacy/vis_update_state */ "./public/legacy/vis_update_state.js");
/* harmony import */ var _saved_visualization_references__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./saved_visualization_references */ "./public/saved_visualizations/saved_visualization_references.ts");
/* harmony import */ var _discover_public__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../discover/public */ "plugin/discover/public");
/* harmony import */ var _discover_public__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_discover_public__WEBPACK_IMPORTED_MODULE_3__);
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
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
 * @name SavedVis
 *
 * @extends SavedObject.
 *
 * NOTE: It's a type of SavedObject, but specific to visualizations.
 */

// @ts-ignore



var convertToSerializedVis = function convertToSerializedVis(savedVis) {
  var id = savedVis.id,
    title = savedVis.title,
    description = savedVis.description,
    visState = savedVis.visState,
    uiStateJSON = savedVis.uiStateJSON,
    searchSourceFields = savedVis.searchSourceFields;
  var aggs = searchSourceFields && searchSourceFields.index ? visState.aggs || [] : visState.aggs;
  return {
    id: id,
    title: title,
    type: visState.type,
    description: description,
    params: visState.params,
    uiState: JSON.parse(uiStateJSON || '{}'),
    data: {
      aggs: aggs,
      searchSource: searchSourceFields,
      savedSearchId: savedVis.savedSearchId
    }
  };
};
var convertFromSerializedVis = function convertFromSerializedVis(vis) {
  return {
    id: vis.id,
    title: vis.title,
    description: vis.description,
    visState: {
      title: vis.title,
      type: vis.type,
      aggs: vis.data.aggs,
      params: vis.params
    },
    uiStateJSON: JSON.stringify(vis.uiState),
    searchSourceFields: vis.data.searchSource,
    savedSearchId: vis.data.savedSearchId
  };
};
function createSavedVisClass(services) {
  var SavedObjectClass = Object(_saved_objects_public__WEBPACK_IMPORTED_MODULE_0__["createSavedObjectClass"])(services);
  var savedSearch = Object(_discover_public__WEBPACK_IMPORTED_MODULE_3__["createSavedSearchesLoader"])(services);
  var SavedVis = /*#__PURE__*/function (_SavedObjectClass) {
    _inherits(SavedVis, _SavedObjectClass);
    var _super = _createSuper(SavedVis);
    function SavedVis() {
      var _this;
      var opts = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {};
      _classCallCheck(this, SavedVis);
      if (_typeof(opts) !== 'object') {
        opts = {
          id: opts
        };
      }
      var visState = !opts.type ? null : {
        type: opts.type
      };
      // Gives our SavedWorkspace the properties of a SavedObject
      _this = _super.call(this, {
        type: SavedVis.type,
        mapping: SavedVis.mapping,
        extractReferences: _saved_visualization_references__WEBPACK_IMPORTED_MODULE_2__["extractReferences"],
        injectReferences: _saved_visualization_references__WEBPACK_IMPORTED_MODULE_2__["injectReferences"],
        id: opts.id || '',
        indexPattern: opts.indexPattern,
        defaults: {
          title: '',
          visState: visState,
          uiStateJSON: '{}',
          description: '',
          savedSearchId: opts.savedSearchId,
          version: 1
        },
        afterOpenSearchResp: function () {
          var _afterOpenSearchResp = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(savedObject) {
            var _savedVis$searchSourc;
            var savedVis;
            return _regeneratorRuntime().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  savedVis = savedObject;
                  _context.next = 3;
                  return Object(_legacy_vis_update_state__WEBPACK_IMPORTED_MODULE_1__["updateOldState"])(savedVis.visState);
                case 3:
                  savedVis.visState = _context.sent;
                  if (!((_savedVis$searchSourc = savedVis.searchSourceFields) !== null && _savedVis$searchSourc !== void 0 && _savedVis$searchSourc.index)) {
                    _context.next = 7;
                    break;
                  }
                  _context.next = 7;
                  return services.indexPatterns.get(savedVis.searchSourceFields.index);
                case 7:
                  if (!savedVis.savedSearchId) {
                    _context.next = 10;
                    break;
                  }
                  _context.next = 10;
                  return savedSearch.get(savedVis.savedSearchId);
                case 10:
                  return _context.abrupt("return", savedVis);
                case 11:
                case "end":
                  return _context.stop();
              }
            }, _callee);
          }));
          function afterOpenSearchResp(_x) {
            return _afterOpenSearchResp.apply(this, arguments);
          }
          return afterOpenSearchResp;
        }()
      });
      _this.showInRecentlyAccessed = true;
      _this.getFullPath = function () {
        return "/app/visualize#/edit/".concat(_this.id);
      };
      return _this;
    }
    return _createClass(SavedVis);
  }(SavedObjectClass);
  _defineProperty(SavedVis, "type", 'visualization');
  _defineProperty(SavedVis, "mapping", {
    title: 'text',
    visState: 'json',
    uiStateJSON: 'text',
    description: 'text',
    savedSearchId: 'keyword',
    version: 'integer'
  });
  // Order these fields to the top, the rest are alphabetical
  _defineProperty(SavedVis, "fieldOrder", ['title', 'description']);
  return SavedVis;
}

/***/ }),

/***/ "./public/saved_visualizations/find_list_items.ts":
/*!********************************************************!*\
  !*** ./public/saved_visualizations/find_list_items.ts ***!
  \********************************************************/
/*! exports provided: findListItems */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "findListItems", function() { return findListItems; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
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


/**
 * Search for visualizations and convert them into a list display-friendly format.
 */
function findListItems(_x) {
  return _findListItems.apply(this, arguments);
}
function _findListItems() {
  _findListItems = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(_ref) {
    var visTypes, search, size, savedObjectsClient, mapSavedObjectApiHits, extensions, extensionByType, searchOption, searchOptions, _yield$savedObjectsCl, total, savedObjects;
    return _regeneratorRuntime().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          visTypes = _ref.visTypes, search = _ref.search, size = _ref.size, savedObjectsClient = _ref.savedObjectsClient, mapSavedObjectApiHits = _ref.mapSavedObjectApiHits;
          extensions = visTypes.map(function (v) {
            var _v$appExtensions;
            return (_v$appExtensions = v.appExtensions) === null || _v$appExtensions === void 0 ? void 0 : _v$appExtensions.visualizations;
          }).filter(Boolean);
          extensionByType = extensions.reduce(function (acc, m) {
            return m.docTypes.reduce(function (_acc, type) {
              acc[type] = m;
              return acc;
            }, acc);
          }, {});
          searchOption = function searchOption(field) {
            for (var _len = arguments.length, defaults = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
              defaults[_key - 1] = arguments[_key];
            }
            return lodash__WEBPACK_IMPORTED_MODULE_0___default()(extensions).map(field).concat(defaults).compact().flatten().uniq().value();
          };
          searchOptions = {
            type: searchOption('docTypes', 'visualization'),
            searchFields: searchOption('searchFields', 'title^3', 'description'),
            search: search ? "".concat(search, "*") : undefined,
            perPage: size,
            page: 1,
            defaultSearchOperator: 'AND'
          };
          _context.next = 7;
          return savedObjectsClient.find(searchOptions);
        case 7:
          _yield$savedObjectsCl = _context.sent;
          total = _yield$savedObjectsCl.total;
          savedObjects = _yield$savedObjectsCl.savedObjects;
          return _context.abrupt("return", {
            total: total,
            hits: savedObjects.map(function (savedObject) {
              var config = extensionByType[savedObject.type];
              if (config) {
                return config.toListItem(savedObject);
              } else {
                return mapSavedObjectApiHits(savedObject);
              }
            })
          });
        case 11:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return _findListItems.apply(this, arguments);
}

/***/ }),

/***/ "./public/saved_visualizations/index.ts":
/*!**********************************************!*\
  !*** ./public/saved_visualizations/index.ts ***!
  \**********************************************/
/*! exports provided: createSavedVisLoader */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _saved_visualizations__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./saved_visualizations */ "./public/saved_visualizations/saved_visualizations.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createSavedVisLoader", function() { return _saved_visualizations__WEBPACK_IMPORTED_MODULE_0__["createSavedVisLoader"]; });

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

/***/ "./public/saved_visualizations/saved_visualization_references.ts":
/*!***********************************************************************!*\
  !*** ./public/saved_visualizations/saved_visualization_references.ts ***!
  \***********************************************************************/
/*! exports provided: extractReferences, injectReferences */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "extractReferences", function() { return extractReferences; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "injectReferences", function() { return injectReferences; });
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../data/public */ "plugin/data/public");
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_data_public__WEBPACK_IMPORTED_MODULE_0__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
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


function extractReferences(_ref) {
  var attributes = _ref.attributes,
    _ref$references = _ref.references,
    references = _ref$references === void 0 ? [] : _ref$references;
  var updatedAttributes = _objectSpread({}, attributes);
  var updatedReferences = _toConsumableArray(references);
  if (updatedAttributes.searchSourceFields) {
    var _extractSearchSourceR = Object(_data_public__WEBPACK_IMPORTED_MODULE_0__["extractSearchSourceReferences"])(updatedAttributes.searchSourceFields),
      _extractSearchSourceR2 = _slicedToArray(_extractSearchSourceR, 2),
      searchSource = _extractSearchSourceR2[0],
      searchSourceReferences = _extractSearchSourceR2[1];
    updatedAttributes.searchSourceFields = searchSource;
    searchSourceReferences.forEach(function (r) {
      return updatedReferences.push(r);
    });
  }

  // Extract saved search
  if (updatedAttributes.savedSearchId) {
    updatedReferences.push({
      name: 'search_0',
      type: 'search',
      id: String(updatedAttributes.savedSearchId)
    });
    delete updatedAttributes.savedSearchId;
    updatedAttributes.savedSearchRefName = 'search_0';
  }

  // Extract index patterns from controls
  if (updatedAttributes.visState) {
    var visState = JSON.parse(String(updatedAttributes.visState));
    var controls = visState.params && visState.params.controls || [];
    controls.forEach(function (control, i) {
      if (!control.indexPattern) {
        return;
      }
      control.indexPatternRefName = "control_".concat(i, "_index_pattern");
      updatedReferences.push({
        name: control.indexPatternRefName,
        type: 'index-pattern',
        id: control.indexPattern
      });
      delete control.indexPattern;
    });
    updatedAttributes.visState = JSON.stringify(visState);
  }
  return {
    references: updatedReferences,
    attributes: updatedAttributes
  };
}
function injectReferences(savedObject, references) {
  if (savedObject.searchSourceFields) {
    savedObject.searchSourceFields = Object(_data_public__WEBPACK_IMPORTED_MODULE_0__["injectSearchSourceReferences"])(savedObject.searchSourceFields, references);
  }
  if (savedObject.savedSearchRefName) {
    var savedSearchReference = references.find(function (reference) {
      return reference.name === savedObject.savedSearchRefName;
    });
    if (!savedSearchReference) {
      throw new Error("Could not find saved search reference \"".concat(savedObject.savedSearchRefName, "\""));
    }
    savedObject.savedSearchId = savedSearchReference.id;
    delete savedObject.savedSearchRefName;
  }
  if (savedObject.visState) {
    var controls = savedObject.visState.params && savedObject.visState.params.controls || [];
    controls.forEach(function (control) {
      if (!control.indexPatternRefName) {
        return;
      }
      var reference = references.find(function (ref) {
        return ref.name === control.indexPatternRefName;
      });
      if (!reference) {
        throw new Error("Could not find index pattern reference \"".concat(control.indexPatternRefName, "\""));
      }
      control.indexPattern = reference.id;
      delete control.indexPatternRefName;
    });
  }
}

/***/ }),

/***/ "./public/saved_visualizations/saved_visualizations.ts":
/*!*************************************************************!*\
  !*** ./public/saved_visualizations/saved_visualizations.ts ***!
  \*************************************************************/
/*! exports provided: createSavedVisLoader */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createSavedVisLoader", function() { return createSavedVisLoader; });
/* harmony import */ var _saved_objects_public__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../saved_objects/public */ "plugin/savedObjects/public");
/* harmony import */ var _saved_objects_public__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_saved_objects_public__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _find_list_items__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./find_list_items */ "./public/saved_visualizations/find_list_items.ts");
/* harmony import */ var _saved_vis__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./_saved_vis */ "./public/saved_visualizations/_saved_vis.ts");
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




function createSavedVisLoader(services) {
  var savedObjectsClient = services.savedObjectsClient,
    visualizationTypes = services.visualizationTypes;
  var SavedObjectLoaderVisualize = /*#__PURE__*/function (_SavedObjectLoader) {
    _inherits(SavedObjectLoaderVisualize, _SavedObjectLoader);
    var _super = _createSuper(SavedObjectLoaderVisualize);
    function SavedObjectLoaderVisualize() {
      var _this;
      _classCallCheck(this, SavedObjectLoaderVisualize);
      for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
        args[_key] = arguments[_key];
      }
      _this = _super.call.apply(_super, [this].concat(args));
      _defineProperty(_assertThisInitialized(_this), "mapHitSource", function (source, id) {
        var visTypes = visualizationTypes;
        source.id = id;
        source.url = _this.urlFor(id);
        var typeName = source.typeName;
        if (source.visState) {
          try {
            typeName = JSON.parse(String(source.visState)).type;
          } catch (e) {
            /* missing typename handled below */
          }
        }
        if (!typeName || !visTypes.get(typeName)) {
          source.error = 'Unknown visualization type';
          return source;
        }
        source.type = visTypes.get(typeName);
        source.savedObjectType = 'visualization';
        source.icon = source.type.icon;
        source.image = source.type.image;
        source.typeTitle = source.type.title;
        source.editUrl = "/edit/".concat(id);
        return source;
      });
      return _this;
    }
    _createClass(SavedObjectLoaderVisualize, [{
      key: "urlFor",
      value: function urlFor(id) {
        return "#/edit/".concat(encodeURIComponent(id));
      }
      // This behaves similarly to find, except it returns visualizations that are
      // defined as appExtensions and which may not conform to type: visualization
    }, {
      key: "findListItems",
      value: function findListItems() {
        var search = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
        var size = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 100;
        return Object(_find_list_items__WEBPACK_IMPORTED_MODULE_1__["findListItems"])({
          search: search,
          size: size,
          mapSavedObjectApiHits: this.mapSavedObjectApiHits.bind(this),
          savedObjectsClient: savedObjectsClient,
          visTypes: visualizationTypes.getAliases()
        });
      }
    }]);
    return SavedObjectLoaderVisualize;
  }(_saved_objects_public__WEBPACK_IMPORTED_MODULE_0__["SavedObjectLoader"]);
  var SavedVis = Object(_saved_vis__WEBPACK_IMPORTED_MODULE_2__["createSavedVisClass"])(services);
  return new SavedObjectLoaderVisualize(SavedVis, savedObjectsClient);
}

/***/ }),

/***/ "./public/services.ts":
/*!****************************!*\
  !*** ./public/services.ts ***!
  \****************************/
/*! exports provided: getUISettings, setUISettings, getCapabilities, setCapabilities, getHttp, setHttp, getApplication, setApplication, getEmbeddable, setEmbeddable, getSavedObjects, setSavedObjects, getTypes, setTypes, getI18n, setI18n, getFilterManager, setFilterManager, getTimeFilter, setTimeFilter, getIndexPatterns, setIndexPatterns, getSearch, setSearch, getUsageCollector, setUsageCollector, getExpressions, setExpressions, getUiActions, setUiActions, getSavedVisualizationsLoader, setSavedVisualizationsLoader, getAggs, setAggs, getOverlays, setOverlays, getChrome, setChrome, getSavedSearchLoader, setSavedSearchLoader, getNotifications, setNotifications, getSavedAugmentVisLoader, setSavedAugmentVisLoader */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getUISettings", function() { return getUISettings; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setUISettings", function() { return setUISettings; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getCapabilities", function() { return getCapabilities; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setCapabilities", function() { return setCapabilities; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getHttp", function() { return getHttp; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setHttp", function() { return setHttp; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getApplication", function() { return getApplication; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setApplication", function() { return setApplication; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getEmbeddable", function() { return getEmbeddable; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setEmbeddable", function() { return setEmbeddable; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getSavedObjects", function() { return getSavedObjects; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setSavedObjects", function() { return setSavedObjects; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getTypes", function() { return getTypes; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setTypes", function() { return setTypes; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getI18n", function() { return getI18n; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setI18n", function() { return setI18n; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getFilterManager", function() { return getFilterManager; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setFilterManager", function() { return setFilterManager; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getTimeFilter", function() { return getTimeFilter; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setTimeFilter", function() { return setTimeFilter; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getIndexPatterns", function() { return getIndexPatterns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setIndexPatterns", function() { return setIndexPatterns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getSearch", function() { return getSearch; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setSearch", function() { return setSearch; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getUsageCollector", function() { return getUsageCollector; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setUsageCollector", function() { return setUsageCollector; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getExpressions", function() { return getExpressions; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setExpressions", function() { return setExpressions; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getUiActions", function() { return getUiActions; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setUiActions", function() { return setUiActions; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getSavedVisualizationsLoader", function() { return getSavedVisualizationsLoader; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setSavedVisualizationsLoader", function() { return setSavedVisualizationsLoader; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getAggs", function() { return getAggs; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setAggs", function() { return setAggs; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getOverlays", function() { return getOverlays; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setOverlays", function() { return setOverlays; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getChrome", function() { return getChrome; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setChrome", function() { return setChrome; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getSavedSearchLoader", function() { return getSavedSearchLoader; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setSavedSearchLoader", function() { return setSavedSearchLoader; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getNotifications", function() { return getNotifications; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setNotifications", function() { return setNotifications; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getSavedAugmentVisLoader", function() { return getSavedAugmentVisLoader; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setSavedAugmentVisLoader", function() { return setSavedAugmentVisLoader; });
/* harmony import */ var _opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../opensearch_dashboards_utils/common */ "plugin/opensearchDashboardsUtils/common");
/* harmony import */ var _opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__);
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


var _createGetterSetter = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('UISettings'),
  _createGetterSetter2 = _slicedToArray(_createGetterSetter, 2),
  getUISettings = _createGetterSetter2[0],
  setUISettings = _createGetterSetter2[1];

var _createGetterSetter3 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('Capabilities'),
  _createGetterSetter4 = _slicedToArray(_createGetterSetter3, 2),
  getCapabilities = _createGetterSetter4[0],
  setCapabilities = _createGetterSetter4[1];

var _createGetterSetter5 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('Http'),
  _createGetterSetter6 = _slicedToArray(_createGetterSetter5, 2),
  getHttp = _createGetterSetter6[0],
  setHttp = _createGetterSetter6[1];

var _createGetterSetter7 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('Application'),
  _createGetterSetter8 = _slicedToArray(_createGetterSetter7, 2),
  getApplication = _createGetterSetter8[0],
  setApplication = _createGetterSetter8[1];

var _createGetterSetter9 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('Embeddable'),
  _createGetterSetter10 = _slicedToArray(_createGetterSetter9, 2),
  getEmbeddable = _createGetterSetter10[0],
  setEmbeddable = _createGetterSetter10[1];

var _createGetterSetter11 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('SavedObjects'),
  _createGetterSetter12 = _slicedToArray(_createGetterSetter11, 2),
  getSavedObjects = _createGetterSetter12[0],
  setSavedObjects = _createGetterSetter12[1];

var _createGetterSetter13 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('Types'),
  _createGetterSetter14 = _slicedToArray(_createGetterSetter13, 2),
  getTypes = _createGetterSetter14[0],
  setTypes = _createGetterSetter14[1];

var _createGetterSetter15 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('I18n'),
  _createGetterSetter16 = _slicedToArray(_createGetterSetter15, 2),
  getI18n = _createGetterSetter16[0],
  setI18n = _createGetterSetter16[1];

var _createGetterSetter17 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('FilterManager'),
  _createGetterSetter18 = _slicedToArray(_createGetterSetter17, 2),
  getFilterManager = _createGetterSetter18[0],
  setFilterManager = _createGetterSetter18[1];

var _createGetterSetter19 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('TimeFilter'),
  _createGetterSetter20 = _slicedToArray(_createGetterSetter19, 2),
  getTimeFilter = _createGetterSetter20[0],
  setTimeFilter = _createGetterSetter20[1];

var _createGetterSetter21 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('IndexPatterns'),
  _createGetterSetter22 = _slicedToArray(_createGetterSetter21, 2),
  getIndexPatterns = _createGetterSetter22[0],
  setIndexPatterns = _createGetterSetter22[1];

var _createGetterSetter23 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('Search'),
  _createGetterSetter24 = _slicedToArray(_createGetterSetter23, 2),
  getSearch = _createGetterSetter24[0],
  setSearch = _createGetterSetter24[1];

var _createGetterSetter25 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('UsageCollection'),
  _createGetterSetter26 = _slicedToArray(_createGetterSetter25, 2),
  getUsageCollector = _createGetterSetter26[0],
  setUsageCollector = _createGetterSetter26[1];

var _createGetterSetter27 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('Expressions'),
  _createGetterSetter28 = _slicedToArray(_createGetterSetter27, 2),
  getExpressions = _createGetterSetter28[0],
  setExpressions = _createGetterSetter28[1];

var _createGetterSetter29 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('UiActions'),
  _createGetterSetter30 = _slicedToArray(_createGetterSetter29, 2),
  getUiActions = _createGetterSetter30[0],
  setUiActions = _createGetterSetter30[1];

var _createGetterSetter31 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('SavedVisualisationsLoader'),
  _createGetterSetter32 = _slicedToArray(_createGetterSetter31, 2),
  getSavedVisualizationsLoader = _createGetterSetter32[0],
  setSavedVisualizationsLoader = _createGetterSetter32[1];

var _createGetterSetter33 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('AggConfigs'),
  _createGetterSetter34 = _slicedToArray(_createGetterSetter33, 2),
  getAggs = _createGetterSetter34[0],
  setAggs = _createGetterSetter34[1];

var _createGetterSetter35 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('Overlays'),
  _createGetterSetter36 = _slicedToArray(_createGetterSetter35, 2),
  getOverlays = _createGetterSetter36[0],
  setOverlays = _createGetterSetter36[1];

var _createGetterSetter37 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('Chrome'),
  _createGetterSetter38 = _slicedToArray(_createGetterSetter37, 2),
  getChrome = _createGetterSetter38[0],
  setChrome = _createGetterSetter38[1];

var _createGetterSetter39 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('savedSearchLoader'),
  _createGetterSetter40 = _slicedToArray(_createGetterSetter39, 2),
  getSavedSearchLoader = _createGetterSetter40[0],
  setSavedSearchLoader = _createGetterSetter40[1];

var _createGetterSetter41 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('Notifications'),
  _createGetterSetter42 = _slicedToArray(_createGetterSetter41, 2),
  getNotifications = _createGetterSetter42[0],
  setNotifications = _createGetterSetter42[1];

var _createGetterSetter43 = Object(_opensearch_dashboards_utils_common__WEBPACK_IMPORTED_MODULE_0__["createGetterSetter"])('savedAugmentVisLoader'),
  _createGetterSetter44 = _slicedToArray(_createGetterSetter43, 2),
  getSavedAugmentVisLoader = _createGetterSetter44[0],
  setSavedAugmentVisLoader = _createGetterSetter44[1];


/***/ }),

/***/ "./public/types.ts":
/*!*************************!*\
  !*** ./public/types.ts ***!
  \*************************/
/*! exports provided: Vis, SerializedVis, VisParams */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _vis__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./vis */ "./public/vis.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Vis", function() { return _vis__WEBPACK_IMPORTED_MODULE_0__["Vis"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SerializedVis", function() { return _vis__WEBPACK_IMPORTED_MODULE_0__["SerializedVis"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisParams", function() { return _vis__WEBPACK_IMPORTED_MODULE_0__["VisParams"]; });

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

/***/ "./public/vis.ts":
/*!***********************!*\
  !*** ./public/vis.ts ***!
  \***********************/
/*! exports provided: Vis */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Vis", function() { return Vis; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _persisted_state__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./persisted_state */ "./public/persisted_state/index.ts");
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./services */ "./public/services.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
var _excluded = ["data"];
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }
function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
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

/**
 * @name Vis
 *
 * @description This class consists of aggs, params, listeners, title, and type.
 *  - Aggs: Instances of IAggConfig.
 *  - Params: The settings in the Options tab.
 *
 * Not to be confused with vislib/vis.js.
 */





var getSearchSource = /*#__PURE__*/function () {
  var _ref = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(inputSearchSource, savedSearchId) {
    var searchSource, savedSearch;
    return _regeneratorRuntime().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          searchSource = inputSearchSource.createCopy();
          if (!savedSearchId) {
            _context.next = 6;
            break;
          }
          _context.next = 4;
          return Object(_services__WEBPACK_IMPORTED_MODULE_3__["getSavedSearchLoader"])().get(savedSearchId);
        case 4:
          savedSearch = _context.sent;
          searchSource.setParent(savedSearch.searchSource);
        case 6:
          searchSource.setField('size', 0);
          return _context.abrupt("return", searchSource);
        case 8:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return function getSearchSource(_x, _x2) {
    return _ref.apply(this, arguments);
  };
}();
var Vis = /*#__PURE__*/function () {
  function Vis(visType) {
    var visState = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    _classCallCheck(this, Vis);
    _defineProperty(this, "type", void 0);
    _defineProperty(this, "id", void 0);
    _defineProperty(this, "title", '');
    _defineProperty(this, "description", '');
    _defineProperty(this, "params", void 0);
    // Session state is for storing information that is transitory, and will not be saved with the visualization.
    // For instance, map bounds, which depends on the view port, browser window size, etc.
    _defineProperty(this, "sessionState", {});
    _defineProperty(this, "data", {});
    _defineProperty(this, "uiState", void 0);
    this.type = this.getType(visType);
    this.params = this.getParams(visState.params);
    this.uiState = new _persisted_state__WEBPACK_IMPORTED_MODULE_2__["PersistedState"](visState.uiState);
    this.id = visState.id;
  }
  _createClass(Vis, [{
    key: "getType",
    value: function getType(visType) {
      var type = Object(_services__WEBPACK_IMPORTED_MODULE_3__["getTypes"])().get(visType);
      if (!type) {
        var errorMessage = _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visualizations.visualizationTypeInvalidMessage', {
          defaultMessage: 'Invalid visualization type "{visType}"',
          values: {
            visType: visType
          }
        });
        throw new Error(errorMessage);
      }
      return type;
    }
  }, {
    key: "getParams",
    value: function getParams(params) {
      var _this$type$visConfig$, _this$type$visConfig;
      return Object(lodash__WEBPACK_IMPORTED_MODULE_0__["defaults"])({}, Object(lodash__WEBPACK_IMPORTED_MODULE_0__["cloneDeep"])(params !== null && params !== void 0 ? params : {}), Object(lodash__WEBPACK_IMPORTED_MODULE_0__["cloneDeep"])((_this$type$visConfig$ = (_this$type$visConfig = this.type.visConfig) === null || _this$type$visConfig === void 0 ? void 0 : _this$type$visConfig.defaults) !== null && _this$type$visConfig$ !== void 0 ? _this$type$visConfig$ : {}));
    }
  }, {
    key: "setState",
    value: function () {
      var _setState = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(state) {
        var typeChanged, aggs, configStates, errorMessage;
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              typeChanged = false;
              if (state.type && this.type.name !== state.type) {
                // @ts-ignore
                this.type = this.getType(state.type);
                typeChanged = true;
              }
              if (state.title !== undefined) {
                this.title = state.title;
              }
              if (state.description !== undefined) {
                this.description = state.description;
              }
              if (state.params || typeChanged) {
                this.params = this.getParams(state.params);
              }
              if (!(state.data && state.data.searchSource)) {
                _context2.next = 10;
                break;
              }
              _context2.next = 8;
              return Object(_services__WEBPACK_IMPORTED_MODULE_3__["getSearch"])().searchSource.create(state.data.searchSource);
            case 8:
              this.data.searchSource = _context2.sent;
              this.data.indexPattern = this.data.searchSource.getField('index');
            case 10:
              if (!(state.data && state.data.savedSearchId)) {
                _context2.next = 17;
                break;
              }
              this.data.savedSearchId = state.data.savedSearchId;
              if (!this.data.searchSource) {
                _context2.next = 17;
                break;
              }
              _context2.next = 15;
              return getSearchSource(this.data.searchSource, this.data.savedSearchId);
            case 15:
              this.data.searchSource = _context2.sent;
              this.data.indexPattern = this.data.searchSource.getField('index');
            case 17:
              if (!(state.data && (state.data.aggs || !this.data.aggs))) {
                _context2.next = 26;
                break;
              }
              aggs = state.data.aggs ? Object(lodash__WEBPACK_IMPORTED_MODULE_0__["cloneDeep"])(state.data.aggs) : [];
              configStates = this.initializeDefaultsFromSchemas(aggs, this.type.schemas.all || []);
              if (this.data.indexPattern) {
                _context2.next = 25;
                break;
              }
              if (!aggs.length) {
                _context2.next = 24;
                break;
              }
              errorMessage = _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visualizations.initializeWithoutIndexPatternErrorMessage', {
                defaultMessage: 'Trying to initialize aggs without index pattern'
              });
              throw new Error(errorMessage);
            case 24:
              return _context2.abrupt("return");
            case 25:
              this.data.aggs = Object(_services__WEBPACK_IMPORTED_MODULE_3__["getAggs"])().createAggConfigs(this.data.indexPattern, configStates);
            case 26:
            case "end":
              return _context2.stop();
          }
        }, _callee2, this);
      }));
      function setState(_x3) {
        return _setState.apply(this, arguments);
      }
      return setState;
    }()
  }, {
    key: "clone",
    value: function clone() {
      var _this$serialize = this.serialize(),
        data = _this$serialize.data,
        restOfSerialized = _objectWithoutProperties(_this$serialize, _excluded);
      var vis = new Vis(this.type.name, restOfSerialized);
      vis.setState(_objectSpread(_objectSpread({}, restOfSerialized), {}, {
        data: {}
      }));
      var aggs = this.data.indexPattern ? Object(_services__WEBPACK_IMPORTED_MODULE_3__["getAggs"])().createAggConfigs(this.data.indexPattern, data.aggs) : undefined;
      vis.data = _objectSpread(_objectSpread({}, this.data), {}, {
        aggs: aggs
      });
      return vis;
    }
  }, {
    key: "serialize",
    value: function serialize() {
      var aggs = this.data.aggs ? this.data.aggs.aggs.map(function (agg) {
        return agg.toJSON();
      }) : [];
      return {
        id: this.id,
        title: this.title,
        description: this.description,
        type: this.type.name,
        params: Object(lodash__WEBPACK_IMPORTED_MODULE_0__["cloneDeep"])(this.params),
        uiState: this.uiState.toJSON(),
        data: {
          aggs: aggs,
          searchSource: this.data.searchSource ? this.data.searchSource.getSerializedFields() : {},
          savedSearchId: this.data.savedSearchId
        }
      };
    }

    // deprecated
  }, {
    key: "isHierarchical",
    value: function isHierarchical() {
      if (Object(lodash__WEBPACK_IMPORTED_MODULE_0__["isFunction"])(this.type.hierarchicalData)) {
        return !!this.type.hierarchicalData(this);
      } else {
        return !!this.type.hierarchicalData;
      }
    }
  }, {
    key: "initializeDefaultsFromSchemas",
    value: function initializeDefaultsFromSchemas(configStates, schemas) {
      // Set the defaults for any schema which has them. If the defaults
      // for some reason has more then the max only set the max number
      // of defaults (not sure why a someone define more...
      // but whatever). Also if a schema.name is already set then don't
      // set anything.
      var newConfigs = _toConsumableArray(configStates);
      schemas.filter(function (schema) {
        return Array.isArray(schema.defaults) && schema.defaults.length > 0;
      }).filter(function (schema) {
        return !configStates.find(function (agg) {
          return agg.schema && agg.schema === schema.name;
        });
      }).forEach(function (schema) {
        var defaultSchemaConfig = schema.defaults.slice(0, schema.max);
        defaultSchemaConfig.forEach(function (d) {
          return newConfigs.push(d);
        });
      });
      return newConfigs;
    }
  }]);
  return Vis;
}();

/***/ }),

/***/ "./public/vis_types/base_vis_type.ts":
/*!*******************************************!*\
  !*** ./public/vis_types/base_vis_type.ts ***!
  \*******************************************/
/*! exports provided: BaseVisType */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "BaseVisType", function() { return BaseVisType; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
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


var defaultOptions = {
  showTimePicker: true,
  showQueryBar: true,
  showFilterBar: true,
  showIndexSelection: true,
  hierarchicalData: false // we should get rid of this i guess ?
};

var BaseVisType = /*#__PURE__*/function () {
  function BaseVisType(opts) {
    var _opts$description, _opts$stage, _opts$hidden, _opts$requestHandler, _opts$responseHandler, _opts$hierarchicalDat, _opts$useCustomNoData;
    _classCallCheck(this, BaseVisType);
    _defineProperty(this, "name", void 0);
    _defineProperty(this, "title", void 0);
    _defineProperty(this, "description", void 0);
    _defineProperty(this, "getSupportedTriggers", void 0);
    _defineProperty(this, "icon", void 0);
    _defineProperty(this, "image", void 0);
    _defineProperty(this, "stage", void 0);
    _defineProperty(this, "options", void 0);
    _defineProperty(this, "visualization", void 0);
    _defineProperty(this, "visConfig", void 0);
    _defineProperty(this, "editor", void 0);
    _defineProperty(this, "editorConfig", void 0);
    _defineProperty(this, "hidden", void 0);
    _defineProperty(this, "requestHandler", void 0);
    _defineProperty(this, "responseHandler", void 0);
    _defineProperty(this, "hierarchicalData", void 0);
    _defineProperty(this, "setup", void 0);
    _defineProperty(this, "getUsedIndexPattern", void 0);
    _defineProperty(this, "useCustomNoDataScreen", void 0);
    _defineProperty(this, "inspectorAdapters", void 0);
    _defineProperty(this, "toExpressionAst", void 0);
    _defineProperty(this, "getInfoMessage", void 0);
    if (!opts.icon && !opts.image) {
      throw new Error('vis_type must define its icon or image');
    }
    this.name = opts.name;
    this.description = (_opts$description = opts.description) !== null && _opts$description !== void 0 ? _opts$description : '';
    this.getSupportedTriggers = opts.getSupportedTriggers;
    this.title = opts.title;
    this.icon = opts.icon;
    this.image = opts.image;
    this.visualization = opts.visualization;
    this.visConfig = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["defaultsDeep"])({}, opts.visConfig, {
      defaults: {}
    });
    this.editor = opts.editor;
    this.editorConfig = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["defaultsDeep"])({}, opts.editorConfig, {
      collections: {}
    });
    this.options = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["defaultsDeep"])({}, opts.options, defaultOptions);
    this.stage = (_opts$stage = opts.stage) !== null && _opts$stage !== void 0 ? _opts$stage : 'production';
    this.hidden = (_opts$hidden = opts.hidden) !== null && _opts$hidden !== void 0 ? _opts$hidden : false;
    this.requestHandler = (_opts$requestHandler = opts.requestHandler) !== null && _opts$requestHandler !== void 0 ? _opts$requestHandler : 'courier';
    this.responseHandler = (_opts$responseHandler = opts.responseHandler) !== null && _opts$responseHandler !== void 0 ? _opts$responseHandler : 'none';
    this.setup = opts.setup;
    this.hierarchicalData = (_opts$hierarchicalDat = opts.hierarchicalData) !== null && _opts$hierarchicalDat !== void 0 ? _opts$hierarchicalDat : false;
    this.getUsedIndexPattern = opts.getUsedIndexPattern;
    this.useCustomNoDataScreen = (_opts$useCustomNoData = opts.useCustomNoDataScreen) !== null && _opts$useCustomNoData !== void 0 ? _opts$useCustomNoData : false;
    this.inspectorAdapters = opts.inspectorAdapters;
    this.toExpressionAst = opts.toExpressionAst;
    this.getInfoMessage = opts.getInfoMessage;
  }
  _createClass(BaseVisType, [{
    key: "schemas",
    get: function get() {
      var _this$editorConfig$sc, _this$editorConfig;
      return (_this$editorConfig$sc = (_this$editorConfig = this.editorConfig) === null || _this$editorConfig === void 0 ? void 0 : _this$editorConfig.schemas) !== null && _this$editorConfig$sc !== void 0 ? _this$editorConfig$sc : [];
    }
  }, {
    key: "requiresSearch",
    get: function get() {
      return this.requestHandler !== 'none';
    }
  }]);
  return BaseVisType;
}();

/***/ }),

/***/ "./public/vis_types/index.ts":
/*!***********************************!*\
  !*** ./public/vis_types/index.ts ***!
  \***********************************/
/*! exports provided: TypesService, VisTypeAlias, VisType */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _types_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./types_service */ "./public/vis_types/types_service.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TypesService", function() { return _types_service__WEBPACK_IMPORTED_MODULE_0__["TypesService"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisTypeAlias", function() { return _types_service__WEBPACK_IMPORTED_MODULE_0__["VisTypeAlias"]; });

/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./types */ "./public/vis_types/types.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisType", function() { return _types__WEBPACK_IMPORTED_MODULE_1__["VisType"]; });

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

/***/ "./public/vis_types/react_vis_controller.tsx":
/*!***************************************************!*\
  !*** ./public/vis_types/react_vis_controller.tsx ***!
  \***************************************************/
/*! exports provided: ReactVisController */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ReactVisController", function() { return ReactVisController; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services */ "./public/services.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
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




var ReactVisController = /*#__PURE__*/function () {
  function ReactVisController(element, vis) {
    _classCallCheck(this, ReactVisController);
    this.element = element;
    this.vis = vis;
  }
  _createClass(ReactVisController, [{
    key: "render",
    value: function render(visData, visParams) {
      var _this = this;
      var I18nContext = Object(_services__WEBPACK_IMPORTED_MODULE_2__["getI18n"])().Context;
      return new Promise(function (resolve, reject) {
        if (!_this.vis.type || !_this.vis.type.visConfig || !_this.vis.type.visConfig.component) {
          reject('Missing component for ReactVisType');
        }
        var Component = _this.vis.type.visConfig.component;
        var config = Object(_services__WEBPACK_IMPORTED_MODULE_2__["getUISettings"])();
        Object(react_dom__WEBPACK_IMPORTED_MODULE_1__["render"])( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(I18nContext, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(Component, {
          config: config,
          vis: _this.vis,
          visData: visData,
          visParams: visParams,
          renderComplete: resolve
        })), _this.element);
      });
    }
  }, {
    key: "destroy",
    value: function destroy() {
      Object(react_dom__WEBPACK_IMPORTED_MODULE_1__["unmountComponentAtNode"])(this.element);
    }
  }]);
  return ReactVisController;
}();

/***/ }),

/***/ "./public/vis_types/react_vis_type.ts":
/*!********************************************!*\
  !*** ./public/vis_types/react_vis_type.ts ***!
  \********************************************/
/*! exports provided: ReactVisType */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ReactVisType", function() { return ReactVisType; });
/* harmony import */ var _base_vis_type__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./base_vis_type */ "./public/vis_types/base_vis_type.ts");
/* harmony import */ var _react_vis_controller__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./react_vis_controller */ "./public/vis_types/react_vis_controller.tsx");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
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
 * This class should only be used for visualizations not using the `toExpressionAst` with a custom renderer.
 * If you implement a custom renderer you should just mount a react component inside this.
 */
var ReactVisType = /*#__PURE__*/function (_ref) {
  _inherits(ReactVisType, _ref);
  var _super = _createSuper(ReactVisType);
  function ReactVisType(opts) {
    var _this;
    _classCallCheck(this, ReactVisType);
    _this = _super.call(this, _objectSpread(_objectSpread({}, opts), {}, {
      visualization: _react_vis_controller__WEBPACK_IMPORTED_MODULE_1__["ReactVisController"]
    }));
    if (!_this.visConfig.component) {
      throw new Error('Missing component for ReactVisType');
    }
    return _this;
  }
  return _createClass(ReactVisType);
}(_base_vis_type__WEBPACK_IMPORTED_MODULE_0__["BaseVisType"]);

/***/ }),

/***/ "./public/vis_types/types.ts":
/*!***********************************!*\
  !*** ./public/vis_types/types.ts ***!
  \***********************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./public/vis_types/types_service.ts":
/*!*******************************************!*\
  !*** ./public/vis_types/types_service.ts ***!
  \*******************************************/
/*! exports provided: TypesService, VisTypeAlias */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TypesService", function() { return TypesService; });
/* harmony import */ var _vis_type_alias_registry__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./vis_type_alias_registry */ "./public/vis_types/vis_type_alias_registry.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "VisTypeAlias", function() { return _vis_type_alias_registry__WEBPACK_IMPORTED_MODULE_0__["VisTypeAlias"]; });

/* harmony import */ var _base_vis_type__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./base_vis_type */ "./public/vis_types/base_vis_type.ts");
/* harmony import */ var _react_vis_type__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./react_vis_type */ "./public/vis_types/react_vis_type.ts");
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




/**
 * Vis Types Service
 *
 * @internal
 */
var TypesService = /*#__PURE__*/function () {
  function TypesService() {
    _classCallCheck(this, TypesService);
    _defineProperty(this, "types", {});
    _defineProperty(this, "unregisteredHiddenTypes", []);
  }
  _createClass(TypesService, [{
    key: "registerVisualization",
    value: function registerVisualization(visDefinition) {
      if (this.unregisteredHiddenTypes.includes(visDefinition.name)) {
        visDefinition.hidden = true;
      }
      if (this.types[visDefinition.name]) {
        throw new Error('type already exists!');
      }
      this.types[visDefinition.name] = visDefinition;
    }
  }, {
    key: "setup",
    value: function setup() {
      var _this = this;
      return {
        /**
         * registers a visualization type
         * @param config - visualization type definition
         */
        createBaseVisualization: function createBaseVisualization(config) {
          var vis = new _base_vis_type__WEBPACK_IMPORTED_MODULE_1__["BaseVisType"](config);
          _this.registerVisualization(vis);
        },
        /**
         * registers a visualization which uses react for rendering
         * @param config - visualization type definition
         */
        createReactVisualization: function createReactVisualization(config) {
          var vis = new _react_vis_type__WEBPACK_IMPORTED_MODULE_2__["ReactVisType"](config);
          _this.registerVisualization(vis);
        },
        /**
         * registers a visualization alias
         * alias is a visualization type without implementation, it just redirects somewhere in OpenSearch Dashboards
         * @param {VisTypeAlias} config - visualization alias definition
         */
        registerAlias: _vis_type_alias_registry__WEBPACK_IMPORTED_MODULE_0__["visTypeAliasRegistry"].add,
        /**
         * allows to hide specific visualization types from create visualization dialog
         * @param {string[]} typeNames - list of type ids to hide
         */
        hideTypes: function hideTypes(typeNames) {
          typeNames.forEach(function (name) {
            if (_this.types[name]) {
              _this.types[name].hidden = true;
            } else {
              _this.unregisteredHiddenTypes.push(name);
            }
          });
        }
      };
    }
  }, {
    key: "start",
    value: function start() {
      var _this2 = this;
      return {
        /**
         * returns specific visualization or undefined if not found
         * @param {string} visualization - id of visualization to return
         */
        get: function get(visualization) {
          return _this2.types[visualization];
        },
        /**
         * returns all registered visualization types
         */
        all: function all() {
          return _toConsumableArray(Object.values(_this2.types));
        },
        /**
         * returns all registered aliases
         */
        getAliases: _vis_type_alias_registry__WEBPACK_IMPORTED_MODULE_0__["visTypeAliasRegistry"].get
      };
    }
  }, {
    key: "stop",
    value: function stop() {
      // nothing to do here yet
    }
  }]);
  return TypesService;
}();

/** @internal */

/** @public types */


/** @public static code */
// TODO once items are moved from ui/vis into this service

/***/ }),

/***/ "./public/vis_types/vis_type_alias_registry.ts":
/*!*****************************************************!*\
  !*** ./public/vis_types/vis_type_alias_registry.ts ***!
  \*****************************************************/
/*! exports provided: visTypeAliasRegistry */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "visTypeAliasRegistry", function() { return visTypeAliasRegistry; });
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

var registry = [];
var visTypeAliasRegistry = {
  get: function get() {
    return [].concat(registry);
  },
  add: function add(newVisTypeAlias) {
    if (registry.find(function (visTypeAlias) {
      return visTypeAlias.name === newVisTypeAlias.name;
    })) {
      throw new Error("".concat(newVisTypeAlias.name, " already registered"));
    }
    registry.push(newVisTypeAlias);
  }
};

/***/ }),

/***/ "./public/wizard/index.ts":
/*!********************************!*\
  !*** ./public/wizard/index.ts ***!
  \********************************/
/*! exports provided: showNewVisModal */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _show_new_vis__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./show_new_vis */ "./public/wizard/show_new_vis.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "showNewVisModal", function() { return _show_new_vis__WEBPACK_IMPORTED_MODULE_0__["showNewVisModal"]; });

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

/***/ "./public/wizard/new_vis_modal.tsx":
/*!*****************************************!*\
  !*** ./public/wizard/new_vis_modal.tsx ***!
  \*****************************************/
/*! exports provided: NewVisModal */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "NewVisModal", function() { return NewVisModal; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _osd_analytics__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @osd/analytics */ "../../../packages/osd-analytics/target/web/index.js");
/* harmony import */ var _search_selection__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./search_selection */ "./public/wizard/search_selection/index.ts");
/* harmony import */ var _type_selection__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./type_selection */ "./public/wizard/type_selection/index.ts");
/* harmony import */ var _common_constants__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../common/constants */ "./common/constants.ts");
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








// TODO: redirect logic is specific to visualise & dashboard
// but it is likely should be decoupled. e.g. handled by the container instead
var basePath = "/create?";
var baseUrl = "/app/visualize#".concat(basePath);
var NewVisModal = /*#__PURE__*/function (_React$Component) {
  _inherits(NewVisModal, _React$Component);
  var _super = _createSuper(NewVisModal);
  function NewVisModal(props) {
    var _this$props$usageColl;
    var _this;
    _classCallCheck(this, NewVisModal);
    _this = _super.call(this, props);
    _defineProperty(_assertThisInitialized(_this), "isLabsEnabled", void 0);
    _defineProperty(_assertThisInitialized(_this), "trackUiMetric", void 0);
    _defineProperty(_assertThisInitialized(_this), "onCloseModal", function () {
      _this.setState({
        showSearchVisModal: false
      });
      _this.props.onClose();
    });
    _defineProperty(_assertThisInitialized(_this), "onVisTypeSelected", function (visType) {
      if (!('aliasPath' in visType) && visType.requiresSearch && visType.options.showIndexSelection) {
        _this.setState({
          showSearchVisModal: true,
          visType: visType
        });
      } else {
        _this.redirectToVis(visType);
      }
    });
    _defineProperty(_assertThisInitialized(_this), "onSearchSelected", function (searchId, searchType) {
      _this.redirectToVis(_this.state.visType, searchType, searchId);
    });
    _this.isLabsEnabled = props.uiSettings.get(_common_constants__WEBPACK_IMPORTED_MODULE_6__["VISUALIZE_ENABLE_LABS_SETTING"]);
    _this.state = {
      showSearchVisModal: false
    };
    _this.trackUiMetric = (_this$props$usageColl = _this.props.usageCollection) === null || _this$props$usageColl === void 0 ? void 0 : _this$props$usageColl.reportUiStats.bind(_this.props.usageCollection, 'visualize');
    return _this;
  }
  _createClass(NewVisModal, [{
    key: "render",
    value: function render() {
      if (!this.props.isOpen) {
        return null;
      }
      var visNewVisDialogAriaLabel = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('visualizations.newVisWizard.helpTextAriaLabel', {
        defaultMessage: 'Start creating your visualization by selecting a type for that visualization. Hit escape to close this modal. Hit Tab key to go further.'
      });
      var selectionModal = this.state.showSearchVisModal && this.state.visType ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModal"], {
        onClose: this.onCloseModal,
        className: "visNewVisSearchDialog"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_search_selection__WEBPACK_IMPORTED_MODULE_4__["SearchSelection"], {
        onSearchSelected: this.onSearchSelected,
        visType: this.state.visType,
        uiSettings: this.props.uiSettings,
        savedObjects: this.props.savedObjects
      })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModal"], {
        onClose: this.onCloseModal,
        className: "visNewVisDialog",
        "aria-label": visNewVisDialogAriaLabel
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_type_selection__WEBPACK_IMPORTED_MODULE_5__["TypeSelection"], {
        showExperimental: this.isLabsEnabled,
        onVisTypeSelected: this.onVisTypeSelected,
        visTypesRegistry: this.props.visTypesRegistry,
        addBasePath: this.props.addBasePath
      }));
      return selectionModal;
    }
  }, {
    key: "redirectToVis",
    value: function redirectToVis(visType, searchType, searchId) {
      if (this.trackUiMetric) {
        this.trackUiMetric(_osd_analytics__WEBPACK_IMPORTED_MODULE_3__["METRIC_TYPE"].CLICK, visType.name);
      }
      var params;
      if ('aliasPath' in visType) {
        params = visType.aliasPath;
        this.props.onClose();
        this.navigate(visType.aliasApp, visType.aliasPath);
        return;
      }
      params = ["type=".concat(encodeURIComponent(visType.name))];
      if (searchType) {
        params.push("".concat(searchType === 'search' ? 'savedSearchId' : 'indexPattern', "=").concat(searchId));
      }
      params = params.concat(this.props.editorParams);
      this.props.onClose();
      if (this.props.outsideVisualizeApp) {
        this.navigate('visualize', "#".concat(basePath).concat(params.join('&')));
      } else {
        location.assign(this.props.addBasePath("".concat(baseUrl).concat(params.join('&'))));
      }
    }
  }, {
    key: "navigate",
    value: function navigate(appId, params) {
      if (this.props.stateTransfer && this.props.originatingApp) {
        this.props.stateTransfer.navigateToEditor(appId, {
          path: params,
          state: {
            originatingApp: this.props.originatingApp
          }
        });
      } else {
        this.props.application.navigateToApp(appId, {
          path: params
        });
      }
    }
  }]);
  return NewVisModal;
}(react__WEBPACK_IMPORTED_MODULE_0___default.a.Component);
_defineProperty(NewVisModal, "defaultProps", {
  editorParams: []
});


/***/ }),

/***/ "./public/wizard/search_selection/index.ts":
/*!*************************************************!*\
  !*** ./public/wizard/search_selection/index.ts ***!
  \*************************************************/
/*! exports provided: SearchSelection */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _search_selection__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./search_selection */ "./public/wizard/search_selection/search_selection.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SearchSelection", function() { return _search_selection__WEBPACK_IMPORTED_MODULE_0__["SearchSelection"]; });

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

/***/ "./public/wizard/search_selection/search_selection.tsx":
/*!*************************************************************!*\
  !*** ./public/wizard/search_selection/search_selection.tsx ***!
  \*************************************************************/
/*! exports provided: SearchSelection */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SearchSelection", function() { return SearchSelection; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _saved_objects_public__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../saved_objects/public */ "plugin/savedObjects/public");
/* harmony import */ var _saved_objects_public__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_saved_objects_public__WEBPACK_IMPORTED_MODULE_4__);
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






var SearchSelection = /*#__PURE__*/function (_React$Component) {
  _inherits(SearchSelection, _React$Component);
  var _super = _createSuper(SearchSelection);
  function SearchSelection() {
    var _this;
    _classCallCheck(this, SearchSelection);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call.apply(_super, [this].concat(args));
    _defineProperty(_assertThisInitialized(_this), "fixedPageSize", 8);
    return _this;
  }
  _createClass(SearchSelection, [{
    key: "render",
    value: function render() {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_3___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiModalHeader"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiModalHeaderTitle"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
        id: "visualizations.newVisWizard.newVisTypeTitle",
        defaultMessage: "New {visTypeName}",
        values: {
          visTypeName: this.props.visType.title
        }
      }), ' ', "/", ' ', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
        id: "visualizations.newVisWizard.chooseSourceTitle",
        defaultMessage: "Choose a source"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiModalBody"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_saved_objects_public__WEBPACK_IMPORTED_MODULE_4__["SavedObjectFinderUi"], {
        key: "searchSavedObjectFinder",
        onChoose: this.props.onSearchSelected,
        showFilter: true,
        noItemsMessage: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visualizations.newVisWizard.searchSelection.notFoundLabel', {
          defaultMessage: 'No matching indices or saved searches found.'
        }),
        savedObjectMetaData: [{
          type: 'search',
          getIconForSavedObject: function getIconForSavedObject() {
            return 'search';
          },
          name: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visualizations.newVisWizard.searchSelection.savedObjectType.search', {
            defaultMessage: 'Saved search'
          })
        }, {
          type: 'index-pattern',
          getIconForSavedObject: function getIconForSavedObject() {
            return 'indexPatternApp';
          },
          name: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visualizations.newVisWizard.searchSelection.savedObjectType.indexPattern', {
            defaultMessage: 'Index pattern'
          })
        }],
        fixedPageSize: this.fixedPageSize,
        uiSettings: this.props.uiSettings,
        savedObjects: this.props.savedObjects
      })));
    }
  }]);
  return SearchSelection;
}(react__WEBPACK_IMPORTED_MODULE_3___default.a.Component);

/***/ }),

/***/ "./public/wizard/show_new_vis.tsx":
/*!****************************************!*\
  !*** ./public/wizard/show_new_vis.tsx ***!
  \****************************************/
/*! exports provided: showNewVisModal */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "showNewVisModal", function() { return showNewVisModal; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _new_vis_modal__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./new_vis_modal */ "./public/wizard/new_vis_modal.tsx");
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services */ "./public/services.ts");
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
 * shows modal dialog that allows you to create new visualization
 * @param {string[]} editorParams
 * @param {function} onClose - function that will be called when dialog is closed
 */
function showNewVisModal() {
  var _ref = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : {},
    _ref$editorParams = _ref.editorParams,
    editorParams = _ref$editorParams === void 0 ? [] : _ref$editorParams,
    onClose = _ref.onClose,
    originatingApp = _ref.originatingApp,
    outsideVisualizeApp = _ref.outsideVisualizeApp;
  var container = document.createElement('div');
  var isClosed = false;
  var handleClose = function handleClose() {
    if (isClosed) return;
    react_dom__WEBPACK_IMPORTED_MODULE_1___default.a.unmountComponentAtNode(container);
    document.body.removeChild(container);
    if (onClose) {
      onClose();
    }
    isClosed = true;
  };
  document.body.appendChild(container);
  var element = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["I18nProvider"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_new_vis_modal__WEBPACK_IMPORTED_MODULE_3__["NewVisModal"], {
    isOpen: true,
    onClose: handleClose,
    originatingApp: originatingApp,
    stateTransfer: Object(_services__WEBPACK_IMPORTED_MODULE_4__["getEmbeddable"])().getStateTransfer(),
    outsideVisualizeApp: outsideVisualizeApp,
    editorParams: editorParams,
    visTypesRegistry: Object(_services__WEBPACK_IMPORTED_MODULE_4__["getTypes"])(),
    addBasePath: Object(_services__WEBPACK_IMPORTED_MODULE_4__["getHttp"])().basePath.prepend,
    uiSettings: Object(_services__WEBPACK_IMPORTED_MODULE_4__["getUISettings"])(),
    savedObjects: Object(_services__WEBPACK_IMPORTED_MODULE_4__["getSavedObjects"])(),
    usageCollection: Object(_services__WEBPACK_IMPORTED_MODULE_4__["getUsageCollector"])(),
    application: Object(_services__WEBPACK_IMPORTED_MODULE_4__["getApplication"])()
  }));
  react_dom__WEBPACK_IMPORTED_MODULE_1___default.a.render(element, container);
  return function () {
    return handleClose();
  };
}

/***/ }),

/***/ "./public/wizard/type_selection/index.ts":
/*!***********************************************!*\
  !*** ./public/wizard/type_selection/index.ts ***!
  \***********************************************/
/*! exports provided: TypeSelection */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _type_selection__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./type_selection */ "./public/wizard/type_selection/type_selection.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TypeSelection", function() { return _type_selection__WEBPACK_IMPORTED_MODULE_0__["TypeSelection"]; });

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

/***/ "./public/wizard/type_selection/new_vis_help.tsx":
/*!*******************************************************!*\
  !*** ./public/wizard/type_selection/new_vis_help.tsx ***!
  \*******************************************************/
/*! exports provided: NewVisHelp */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "NewVisHelp", function() { return NewVisHelp; });
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__);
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




function NewVisHelp(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiText"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_0__["FormattedMessage"], {
    id: "visualizations.newVisWizard.helpText",
    defaultMessage: "Start creating your visualization by selecting a type for that visualization."
  })), props.promotedTypes.map(function (t) {
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1__["Fragment"], {
      key: t.name
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("strong", null, t.promotion.description)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiButton"], {
      onClick: function onClick() {
        return props.onPromotionClicked(t);
      },
      fill: true,
      size: "s",
      iconType: "popout",
      iconSide: "right"
    }, t.promotion.buttonText));
  }));
}

/***/ }),

/***/ "./public/wizard/type_selection/type_selection.tsx":
/*!*********************************************************!*\
  !*** ./public/wizard/type_selection/type_selection.tsx ***!
  \*********************************************************/
/*! exports provided: TypeSelection */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TypeSelection", function() { return TypeSelection; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _legacy_memoize__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../legacy/memoize */ "./public/legacy/memoize.ts");
/* harmony import */ var _new_vis_help__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./new_vis_help */ "./public/wizard/type_selection/new_vis_help.tsx");
/* harmony import */ var _vis_help_text__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./vis_help_text */ "./public/wizard/type_selection/vis_help_text.tsx");
/* harmony import */ var _vis_type_icon__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./vis_type_icon */ "./public/wizard/type_selection/vis_type_icon.tsx");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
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










function isVisTypeAlias(type) {
  return 'aliasPath' in type;
}
var TypeSelection = /*#__PURE__*/function (_React$Component) {
  _inherits(TypeSelection, _React$Component);
  var _super = _createSuper(TypeSelection);
  function TypeSelection() {
    var _this;
    _classCallCheck(this, TypeSelection);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call.apply(_super, [this].concat(args));
    _defineProperty(_assertThisInitialized(_this), "state", {
      highlightedType: null,
      query: ''
    });
    _defineProperty(_assertThisInitialized(_this), "getFilteredVisTypes", Object(_legacy_memoize__WEBPACK_IMPORTED_MODULE_5__["memoizeLast"])(_this.filteredVisTypes));
    _defineProperty(_assertThisInitialized(_this), "renderVisType", function (visType) {
      var stage = {};
      var highlightMsg;
      if (visType.type.stage === 'experimental') {
        stage = {
          betaBadgeLabel: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.newVisWizard.experimentalTitle', {
            defaultMessage: 'Experimental'
          }),
          betaBadgeTooltipContent: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.newVisWizard.experimentalTooltip', {
            defaultMessage: 'This visualization might be changed or removed in a future release and is not subject to the support SLA.'
          })
        };
        highlightMsg = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.newVisWizard.experimentalDescription', {
          defaultMessage: 'This visualization is experimental. The design and implementation are less mature than stable visualizations and might be subject to change.'
        });
      } else if (isVisTypeAlias(visType.type) && visType.type.stage === 'beta') {
        var aliasDescription = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.newVisWizard.betaDescription', {
          defaultMessage: 'This visualization is in beta and is subject to change. The design and code is less mature than official GA features and is being provided as-is with no warranties. Beta features are not subject to the support SLA of official GA features'
        });
        stage = {
          betaBadgeLabel: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.newVisWizard.betaTitle', {
            defaultMessage: 'Beta'
          }),
          betaBadgeTooltipContent: aliasDescription
        };
        highlightMsg = aliasDescription;
      }
      var isDisabled = _this.state.query !== '' && !visType.highlighted;
      var onClick = function onClick() {
        return _this.props.onVisTypeSelected(visType.type);
      };
      var highlightedType = {
        title: visType.type.title,
        name: visType.type.name,
        description: visType.type.description,
        highlightMsg: highlightMsg
      };
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiKeyPadMenuItem"], _extends({
        key: visType.type.name,
        label: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement("span", {
          "data-test-subj": "visTypeTitle"
        }, visType.type.title),
        onClick: onClick,
        onFocus: function onFocus() {
          return _this.setHighlightType(highlightedType);
        },
        onMouseEnter: function onMouseEnter() {
          return _this.setHighlightType(highlightedType);
        },
        onMouseLeave: function onMouseLeave() {
          return _this.setHighlightType(null);
        },
        onBlur: function onBlur() {
          return _this.setHighlightType(null);
        },
        className: "visNewVisDialog__type",
        "data-test-subj": "visType-".concat(visType.type.name),
        "data-vis-stage": !isVisTypeAlias(visType.type) ? visType.type.stage : 'alias',
        disabled: isDisabled,
        "aria-describedby": "visTypeDescription-".concat(visType.type.name)
      }, stage), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_vis_type_icon__WEBPACK_IMPORTED_MODULE_8__["VisTypeIcon"], {
        icon: visType.type.icon,
        image: 'image' in visType.type ? visType.type.image : undefined
      }));
    });
    _defineProperty(_assertThisInitialized(_this), "onQueryChange", function (ev) {
      _this.setState({
        query: ev.target.value
      });
    });
    return _this;
  }
  _createClass(TypeSelection, [{
    key: "render",
    value: function render() {
      var _this$state = this.state,
        query = _this$state.query,
        highlightedType = _this$state.highlightedType;
      var visTypes = this.getFilteredVisTypes(this.props.visTypesRegistry, query);
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_3___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiModalHeader"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiModalHeaderTitle"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
        id: "visualizations.newVisWizard.title",
        defaultMessage: "New Visualization"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement("div", {
        className: "visNewVisDialog__body"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexGroup"], {
        gutterSize: "xl"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexItem"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexGroup"], {
        className: "visNewVisDialog__list",
        direction: "column",
        gutterSize: "none",
        responsive: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexItem"], {
        grow: false,
        className: "visNewVisDialog__searchWrapper"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFieldSearch"], {
        placeholder: "Filter",
        value: query,
        onChange: this.onQueryChange,
        fullWidth: true,
        "data-test-subj": "filterVisType",
        "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visualizations.newVisWizard.filterVisTypeAriaLabel', {
          defaultMessage: 'Filter for a visualization type'
        })
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexItem"], {
        grow: 1,
        className: "visNewVisDialog__typesWrapper"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiScreenReaderOnly"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement("span", {
        "aria-live": "polite"
      }, query && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
        id: "visualizations.newVisWizard.resultsFound",
        defaultMessage: "{resultCount} {resultCount, plural, one {type} other {types} } found",
        values: {
          resultCount: visTypes.filter(function (type) {
            return type.highlighted;
          }).length
        }
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiKeyPadMenu"], {
        className: "visNewVisDialog__types",
        "data-test-subj": "visNewDialogTypes"
      }, visTypes.map(this.renderVisType))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexItem"], {
        className: "visNewVisDialog__description",
        grow: false
      }, highlightedType ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_vis_help_text__WEBPACK_IMPORTED_MODULE_7__["VisHelpText"], highlightedType) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_3___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiTitle"], {
        size: "s"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement("h2", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
        id: "visualizations.newVisWizard.selectVisType",
        defaultMessage: "Select a visualization type"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiSpacer"], {
        size: "m"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_new_vis_help__WEBPACK_IMPORTED_MODULE_6__["NewVisHelp"], {
        promotedTypes: visTypes.map(function (t) {
          return t.type;
        }).filter(function (t) {
          return isVisTypeAlias(t) && Boolean(t.promotion);
        }),
        onPromotionClicked: this.props.onVisTypeSelected
      }))))));
    }
  }, {
    key: "filteredVisTypes",
    value: function filteredVisTypes(visTypes, query) {
      var _this2 = this;
      var filterExperimental = function filterExperimental(type) {
        if (!_this2.props.showExperimental && type.stage === 'experimental') {
          return false;
        }
        return true;
      };
      var types = visTypes.all().filter(filterExperimental).filter(function (type) {
        return !type.hidden;
      }); // Filter out hidden visualizations
      var aliasedTypes = visTypes.getAliases().filter(filterExperimental);
      var allTypes = [].concat(_toConsumableArray(types), _toConsumableArray(aliasedTypes));
      var entries;
      if (!query) {
        entries = allTypes.map(function (type) {
          return {
            type: type,
            highlighted: false
          };
        });
      } else {
        var q = query.toLowerCase();
        entries = allTypes.map(function (type) {
          var matchesQuery = type.name.toLowerCase().includes(q) || type.title.toLowerCase().includes(q) || typeof type.description === 'string' && type.description.toLowerCase().includes(q);
          return {
            type: type,
            highlighted: matchesQuery
          };
        });
      }
      return Object(lodash__WEBPACK_IMPORTED_MODULE_2__["orderBy"])(entries, ['highlighted', 'type.promotion', 'type.title'], ['desc', 'asc', 'asc']);
    }
  }, {
    key: "setHighlightType",
    value: function setHighlightType(highlightedType) {
      this.setState({
        highlightedType: highlightedType
      });
    }
  }]);
  return TypeSelection;
}(react__WEBPACK_IMPORTED_MODULE_3___default.a.Component);


/***/ }),

/***/ "./public/wizard/type_selection/vis_help_text.tsx":
/*!********************************************************!*\
  !*** ./public/wizard/type_selection/vis_help_text.tsx ***!
  \********************************************************/
/*! exports provided: VisHelpText */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VisHelpText", function() { return VisHelpText; });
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



var VisHelpText = function VisHelpText(_ref) {
  var name = _ref.name,
    title = _ref.title,
    description = _ref.description,
    highlightMsg = _ref.highlightMsg;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiTitle"], {
    size: "s"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h2", null, title)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
    size: "s"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    id: "visTypeDescription-".concat(name)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], null, highlightMsg && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("em", null, highlightMsg)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", null, description))));
};

/***/ }),

/***/ "./public/wizard/type_selection/vis_type_icon.tsx":
/*!********************************************************!*\
  !*** ./public/wizard/type_selection/vis_type_icon.tsx ***!
  \********************************************************/
/*! exports provided: VisTypeIcon */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VisTypeIcon", function() { return VisTypeIcon; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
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
 * This renders the icon for a specific visualization type.
 * This currently checks the following:
 * - If image is set, use that as the `src` of an image
 * - Otherwise use the icon as an EuiIcon or the 'empty' icon if that's not set
 */
var VisTypeIcon = function VisTypeIcon(_ref) {
  var icon = _ref.icon,
    image = _ref.image;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1___default.a.Fragment, null, image && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("img", {
    src: image,
    alt: "",
    className: "visNewVisDialog__typeImage"
  }), !image && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiIcon"], {
    type: icon || 'empty',
    size: "l",
    color: "secondary"
  }));
};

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

/***/ "moment":
/*!*******************************************!*\
  !*** external "__osdSharedDeps__.Moment" ***!
  \*******************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.Moment;

/***/ }),

/***/ "moment-timezone":
/*!***************************************************!*\
  !*** external "__osdSharedDeps__.MomentTimezone" ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.MomentTimezone;

/***/ }),

/***/ "plugin/dashboard/public":
/*!************************************************!*\
  !*** @osd/bundleRef "plugin/dashboard/public" ***!
  \************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/dashboard/public');
      Object.defineProperties(__webpack_exports__, Object.getOwnPropertyDescriptors(ns))
    

/***/ }),

/***/ "plugin/data/public":
/*!*******************************************!*\
  !*** @osd/bundleRef "plugin/data/public" ***!
  \*******************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/data/public');
      Object.defineProperties(__webpack_exports__, Object.getOwnPropertyDescriptors(ns))
    

/***/ }),

/***/ "plugin/discover/public":
/*!***********************************************!*\
  !*** @osd/bundleRef "plugin/discover/public" ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/discover/public');
      Object.defineProperties(__webpack_exports__, Object.getOwnPropertyDescriptors(ns))
    

/***/ }),

/***/ "plugin/embeddable/public":
/*!*************************************************!*\
  !*** @osd/bundleRef "plugin/embeddable/public" ***!
  \*************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/embeddable/public');
      Object.defineProperties(__webpack_exports__, Object.getOwnPropertyDescriptors(ns))
    

/***/ }),

/***/ "plugin/expressions/public":
/*!**************************************************!*\
  !*** @osd/bundleRef "plugin/expressions/public" ***!
  \**************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/expressions/public');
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

/***/ "plugin/visAugmenter/public":
/*!***************************************************!*\
  !*** @osd/bundleRef "plugin/visAugmenter/public" ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/visAugmenter/public');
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
//# sourceMappingURL=visualizations.plugin.js.map