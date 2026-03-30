/******/ (function(modules) { // webpackBootstrap
/******/ 	// install a JSONP callback for chunk loading
/******/ 	function webpackJsonpCallback(data) {
/******/ 		var chunkIds = data[0];
/******/ 		var moreModules = data[1];
/******/
/******/
/******/ 		// add "moreModules" to the modules object,
/******/ 		// then flag all "chunkIds" as loaded and fire callback
/******/ 		var moduleId, chunkId, i = 0, resolves = [];
/******/ 		for(;i < chunkIds.length; i++) {
/******/ 			chunkId = chunkIds[i];
/******/ 			if(Object.prototype.hasOwnProperty.call(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 				resolves.push(installedChunks[chunkId][0]);
/******/ 			}
/******/ 			installedChunks[chunkId] = 0;
/******/ 		}
/******/ 		for(moduleId in moreModules) {
/******/ 			if(Object.prototype.hasOwnProperty.call(moreModules, moduleId)) {
/******/ 				modules[moduleId] = moreModules[moduleId];
/******/ 			}
/******/ 		}
/******/ 		if(parentJsonpFunction) parentJsonpFunction(data);
/******/
/******/ 		while(resolves.length) {
/******/ 			resolves.shift()();
/******/ 		}
/******/
/******/ 	};
/******/
/******/
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// object to store loaded and loading chunks
/******/ 	// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 	// Promise = chunk loading, 0 = chunk loaded
/******/ 	var installedChunks = {
/******/ 		"opensearchDashboardsReact": 0
/******/ 	};
/******/
/******/
/******/
/******/ 	// script path function
/******/ 	function jsonpScriptSrc(chunkId) {
/******/ 		return __webpack_require__.p + "opensearchDashboardsReact.chunk." + chunkId + ".js"
/******/ 	}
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
/******/ 	// This file contains only the entry chunk.
/******/ 	// The chunk loading function for additional chunks
/******/ 	__webpack_require__.e = function requireEnsure(chunkId) {
/******/ 		var promises = [];
/******/
/******/
/******/ 		// JSONP chunk loading for javascript
/******/
/******/ 		var installedChunkData = installedChunks[chunkId];
/******/ 		if(installedChunkData !== 0) { // 0 means "already installed".
/******/
/******/ 			// a Promise means "currently loading".
/******/ 			if(installedChunkData) {
/******/ 				promises.push(installedChunkData[2]);
/******/ 			} else {
/******/ 				// setup Promise in chunk cache
/******/ 				var promise = new Promise(function(resolve, reject) {
/******/ 					installedChunkData = installedChunks[chunkId] = [resolve, reject];
/******/ 				});
/******/ 				promises.push(installedChunkData[2] = promise);
/******/
/******/ 				// start chunk loading
/******/ 				var script = document.createElement('script');
/******/ 				var onScriptComplete;
/******/
/******/ 				script.charset = 'utf-8';
/******/ 				script.timeout = 120;
/******/ 				if (__webpack_require__.nc) {
/******/ 					script.setAttribute("nonce", __webpack_require__.nc);
/******/ 				}
/******/ 				script.src = jsonpScriptSrc(chunkId);
/******/
/******/ 				// create error before stack unwound to get useful stacktrace later
/******/ 				var error = new Error();
/******/ 				onScriptComplete = function (event) {
/******/ 					// avoid mem leaks in IE.
/******/ 					script.onerror = script.onload = null;
/******/ 					clearTimeout(timeout);
/******/ 					var chunk = installedChunks[chunkId];
/******/ 					if(chunk !== 0) {
/******/ 						if(chunk) {
/******/ 							var errorType = event && (event.type === 'load' ? 'missing' : event.type);
/******/ 							var realSrc = event && event.target && event.target.src;
/******/ 							error.message = 'Loading chunk ' + chunkId + ' failed.\n(' + errorType + ': ' + realSrc + ')';
/******/ 							error.name = 'ChunkLoadError';
/******/ 							error.type = errorType;
/******/ 							error.request = realSrc;
/******/ 							chunk[1](error);
/******/ 						}
/******/ 						installedChunks[chunkId] = undefined;
/******/ 					}
/******/ 				};
/******/ 				var timeout = setTimeout(function(){
/******/ 					onScriptComplete({ type: 'timeout', target: script });
/******/ 				}, 120000);
/******/ 				script.onerror = script.onload = onScriptComplete;
/******/ 				document.head.appendChild(script);
/******/ 			}
/******/ 		}
/******/ 		return Promise.all(promises);
/******/ 	};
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
/******/ 	// on error function for async loading
/******/ 	__webpack_require__.oe = function(err) { console.error(err); throw err; };
/******/
/******/ 	var jsonpArray = window["opensearchDashboardsReact_bundle_jsonpfunction"] = window["opensearchDashboardsReact_bundle_jsonpfunction"] || [];
/******/ 	var oldJsonpFunction = jsonpArray.push.bind(jsonpArray);
/******/ 	jsonpArray.push = webpackJsonpCallback;
/******/ 	jsonpArray = jsonpArray.slice();
/******/ 	for(var i = 0; i < jsonpArray.length; i++) webpackJsonpCallback(jsonpArray[i]);
/******/ 	var parentJsonpFunction = oldJsonpFunction;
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

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/exit_full_screen_button/index.scss?v7dark":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-0-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./public/exit_full_screen_button/index.scss?v7dark ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dshExitFullScreenButton{box-shadow:0 12px 24px 0 rgba(0,0,0,.1),0 6px 12px 0 rgba(0,0,0,.1),0 4px 4px 0 rgba(0,0,0,.1),0 2px 2px 0 rgba(0,0,0,.1);left:8px;bottom:8px;position:fixed;display:block;padding:4px 8px;border:none;z-index:5;background:#fff;border-radius:4px;text-align:left}.dshExitFullScreenButton:hover{background:#fff}.dshExitFullScreenButton:hover .dshExitFullScreenButton__icon{color:#1d1e24}.dshExitFullScreenButton__text{line-height:1.2;color:#535966}.dshExitFullScreenButton__icon{color:#535966}\n", "",{"version":3,"sources":["webpack://./public/exit_full_screen_button/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,yBAAyB,yHAAyH,CAAC,QAAQ,CAAC,UAAU,CAAC,cAAc,CAAC,aAAa,CAAC,eAAe,CAAC,WAAW,CAAC,SAAS,CAAC,eAAe,CAAC,iBAAiB,CAAC,eAAe,CAAC,+BAA+B,eAAe,CAAC,8DAA8D,aAAa,CAAC,+BAA+B,eAAe,CAAC,aAAa,CAAC,+BAA+B,aAAa","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dshExitFullScreenButton{box-shadow:0 12px 24px 0 rgba(0,0,0,.1),0 6px 12px 0 rgba(0,0,0,.1),0 4px 4px 0 rgba(0,0,0,.1),0 2px 2px 0 rgba(0,0,0,.1);left:8px;bottom:8px;position:fixed;display:block;padding:4px 8px;border:none;z-index:5;background:#fff;border-radius:4px;text-align:left}.dshExitFullScreenButton:hover{background:#fff}.dshExitFullScreenButton:hover .dshExitFullScreenButton__icon{color:#1d1e24}.dshExitFullScreenButton__text{line-height:1.2;color:#535966}.dshExitFullScreenButton__icon{color:#535966}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/exit_full_screen_button/index.scss?v7light":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-1-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./public/exit_full_screen_button/index.scss?v7light ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dshExitFullScreenButton{box-shadow:0 12px 24px 0 rgba(65,78,101,.1),0 6px 12px 0 rgba(65,78,101,.1),0 4px 4px 0 rgba(65,78,101,.1),0 2px 2px 0 rgba(65,78,101,.1);left:8px;bottom:8px;position:fixed;display:block;padding:4px 8px;border:none;z-index:5;background:#000;border-radius:4px;text-align:left}.dshExitFullScreenButton:hover{background:#000}.dshExitFullScreenButton:hover .dshExitFullScreenButton__icon{color:#fff}.dshExitFullScreenButton__text{line-height:1.2;color:#98a2b3}.dshExitFullScreenButton__icon{color:#98a2b3}\n", "",{"version":3,"sources":["webpack://./public/exit_full_screen_button/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,yBAAyB,yIAAyI,CAAC,QAAQ,CAAC,UAAU,CAAC,cAAc,CAAC,aAAa,CAAC,eAAe,CAAC,WAAW,CAAC,SAAS,CAAC,eAAe,CAAC,iBAAiB,CAAC,eAAe,CAAC,+BAA+B,eAAe,CAAC,8DAA8D,UAAU,CAAC,+BAA+B,eAAe,CAAC,aAAa,CAAC,+BAA+B,aAAa","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dshExitFullScreenButton{box-shadow:0 12px 24px 0 rgba(65,78,101,.1),0 6px 12px 0 rgba(65,78,101,.1),0 4px 4px 0 rgba(65,78,101,.1),0 2px 2px 0 rgba(65,78,101,.1);left:8px;bottom:8px;position:fixed;display:block;padding:4px 8px;border:none;z-index:5;background:#000;border-radius:4px;text-align:left}.dshExitFullScreenButton:hover{background:#000}.dshExitFullScreenButton:hover .dshExitFullScreenButton__icon{color:#fff}.dshExitFullScreenButton__text{line-height:1.2;color:#98a2b3}.dshExitFullScreenButton__icon{color:#98a2b3}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/exit_full_screen_button/index.scss?v8dark":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-2-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./public/exit_full_screen_button/index.scss?v8dark ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dshExitFullScreenButton{box-shadow:0 12px 24px 0 rgba(0,0,0,.1),0 6px 12px 0 rgba(0,0,0,.1),0 4px 4px 0 rgba(0,0,0,.1),0 2px 2px 0 rgba(0,0,0,.1);left:8px;bottom:8px;position:fixed;display:block;padding:4px 8px;border:none;z-index:5;background:#fcfeff;border-radius:4px;text-align:left}.dshExitFullScreenButton:hover{background:#fcfeff}.dshExitFullScreenButton:hover .dshExitFullScreenButton__icon{color:#0a121a}.dshExitFullScreenButton__text{line-height:1.2;color:#5b6875}.dshExitFullScreenButton__icon{color:#5b6875}\n", "",{"version":3,"sources":["webpack://./public/exit_full_screen_button/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,yBAAyB,yHAAyH,CAAC,QAAQ,CAAC,UAAU,CAAC,cAAc,CAAC,aAAa,CAAC,eAAe,CAAC,WAAW,CAAC,SAAS,CAAC,kBAAkB,CAAC,iBAAiB,CAAC,eAAe,CAAC,+BAA+B,kBAAkB,CAAC,8DAA8D,aAAa,CAAC,+BAA+B,eAAe,CAAC,aAAa,CAAC,+BAA+B,aAAa","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dshExitFullScreenButton{box-shadow:0 12px 24px 0 rgba(0,0,0,.1),0 6px 12px 0 rgba(0,0,0,.1),0 4px 4px 0 rgba(0,0,0,.1),0 2px 2px 0 rgba(0,0,0,.1);left:8px;bottom:8px;position:fixed;display:block;padding:4px 8px;border:none;z-index:5;background:#fcfeff;border-radius:4px;text-align:left}.dshExitFullScreenButton:hover{background:#fcfeff}.dshExitFullScreenButton:hover .dshExitFullScreenButton__icon{color:#0a121a}.dshExitFullScreenButton__text{line-height:1.2;color:#5b6875}.dshExitFullScreenButton__icon{color:#5b6875}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/exit_full_screen_button/index.scss?v8light":
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-3-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./public/exit_full_screen_button/index.scss?v8light ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dshExitFullScreenButton{box-shadow:0 12px 24px 0 rgba(82,100,116,.1),0 6px 12px 0 rgba(82,100,116,.1),0 4px 4px 0 rgba(82,100,116,.1),0 2px 2px 0 rgba(82,100,116,.1);left:8px;bottom:8px;position:fixed;display:block;padding:4px 8px;border:none;z-index:5;background:#0a1219;border-radius:4px;text-align:left}.dshExitFullScreenButton:hover{background:#0a1219}.dshExitFullScreenButton:hover .dshExitFullScreenButton__icon{color:#fcfeff}.dshExitFullScreenButton__text{line-height:1.2;color:#adb4ba}.dshExitFullScreenButton__icon{color:#adb4ba}\n", "",{"version":3,"sources":["webpack://./public/exit_full_screen_button/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,yBAAyB,6IAA6I,CAAC,QAAQ,CAAC,UAAU,CAAC,cAAc,CAAC,aAAa,CAAC,eAAe,CAAC,WAAW,CAAC,SAAS,CAAC,kBAAkB,CAAC,iBAAiB,CAAC,eAAe,CAAC,+BAA+B,kBAAkB,CAAC,8DAA8D,aAAa,CAAC,+BAA+B,eAAe,CAAC,aAAa,CAAC,+BAA+B,aAAa","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.dshExitFullScreenButton{box-shadow:0 12px 24px 0 rgba(82,100,116,.1),0 6px 12px 0 rgba(82,100,116,.1),0 4px 4px 0 rgba(82,100,116,.1),0 2px 2px 0 rgba(82,100,116,.1);left:8px;bottom:8px;position:fixed;display:block;padding:4px 8px;border:none;z-index:5;background:#0a1219;border-radius:4px;text-align:left}.dshExitFullScreenButton:hover{background:#0a1219}.dshExitFullScreenButton:hover .dshExitFullScreenButton__icon{color:#fcfeff}.dshExitFullScreenButton__text{line-height:1.2;color:#adb4ba}.dshExitFullScreenButton__icon{color:#adb4ba}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/field_button/field_button.scss?v7dark":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-0-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./public/field_button/field_button.scss?v7dark ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.osdFieldButton{font-size:14px;font-size:0.875rem;line-height:1.5;border-radius:4px;margin-bottom:4px;display:flex;align-items:center;transition:box-shadow 150ms cubic-bezier(0.694, 0.0482, 0.335, 1),background-color 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.osdFieldButton:focus-within,.osdFieldButton-isActive{animation:350ms cubic-bezier(0.694, 0.0482, 0.335, 1) 1 normal forwards focusRingAnimate !important}.osdFieldButton--isDraggable{background:#25262e}.osdFieldButton--isDraggable:hover,.osdFieldButton--isDraggable:focus,.osdFieldButton--isDraggable:focus-within{box-shadow:0 6px 12px -1px rgba(0,0,0,.2),0 4px 4px -1px rgba(0,0,0,.2),0 2px 2px 0 rgba(0,0,0,.2);border-radius:4px;z-index:2}.osdFieldButton--isDraggable .osdFieldButton__button:hover,.osdFieldButton--isDraggable .osdFieldButton__button:focus{cursor:grab}.osdFieldButton__button{flex-grow:1;text-align:left;padding:8px;display:flex;align-items:flex-start}.osdFieldButton__fieldIcon{flex-shrink:0;line-height:0;margin-right:8px}.osdFieldButton__name{flex-grow:1;word-break:break-word}.osdFieldButton__infoIcon{flex-shrink:0;margin-left:4px}.osdFieldButton__fieldAction{margin-right:8px}.osdFieldButton--small{font-size:12px}.osdFieldButton--small .osdFieldButton__button{padding:4px}.osdFieldButton--small .osdFieldButton__fieldIcon,.osdFieldButton--small .osdFieldButton__fieldAction{margin-right:4px}\n", "",{"version":3,"sources":["webpack://./public/field_button/field_button.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,gBAAgB,cAAc,CAAC,kBAAkB,CAAC,eAAe,CAAC,iBAAiB,CAAC,iBAAiB,CAAC,YAAY,CAAC,kBAAkB,CAAC,8HAA8H,CAAC,sDAAsD,mGAAmG,CAAC,6BAA6B,kBAAkB,CAAC,gHAAgH,kGAAkG,CAAC,iBAAiB,CAAC,SAAS,CAAC,sHAAsH,WAAW,CAAC,wBAAwB,WAAW,CAAC,eAAe,CAAC,WAAW,CAAC,YAAY,CAAC,sBAAsB,CAAC,2BAA2B,aAAa,CAAC,aAAa,CAAC,gBAAgB,CAAC,sBAAsB,WAAW,CAAC,qBAAqB,CAAC,0BAA0B,aAAa,CAAC,eAAe,CAAC,6BAA6B,gBAAgB,CAAC,uBAAuB,cAAc,CAAC,+CAA+C,WAAW,CAAC,sGAAsG,gBAAgB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.osdFieldButton{font-size:14px;font-size:0.875rem;line-height:1.5;border-radius:4px;margin-bottom:4px;display:flex;align-items:center;transition:box-shadow 150ms cubic-bezier(0.694, 0.0482, 0.335, 1),background-color 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.osdFieldButton:focus-within,.osdFieldButton-isActive{animation:350ms cubic-bezier(0.694, 0.0482, 0.335, 1) 1 normal forwards focusRingAnimate !important}.osdFieldButton--isDraggable{background:#25262e}.osdFieldButton--isDraggable:hover,.osdFieldButton--isDraggable:focus,.osdFieldButton--isDraggable:focus-within{box-shadow:0 6px 12px -1px rgba(0,0,0,.2),0 4px 4px -1px rgba(0,0,0,.2),0 2px 2px 0 rgba(0,0,0,.2);border-radius:4px;z-index:2}.osdFieldButton--isDraggable .osdFieldButton__button:hover,.osdFieldButton--isDraggable .osdFieldButton__button:focus{cursor:grab}.osdFieldButton__button{flex-grow:1;text-align:left;padding:8px;display:flex;align-items:flex-start}.osdFieldButton__fieldIcon{flex-shrink:0;line-height:0;margin-right:8px}.osdFieldButton__name{flex-grow:1;word-break:break-word}.osdFieldButton__infoIcon{flex-shrink:0;margin-left:4px}.osdFieldButton__fieldAction{margin-right:8px}.osdFieldButton--small{font-size:12px}.osdFieldButton--small .osdFieldButton__button{padding:4px}.osdFieldButton--small .osdFieldButton__fieldIcon,.osdFieldButton--small .osdFieldButton__fieldAction{margin-right:4px}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/field_button/field_button.scss?v7light":
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-1-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./public/field_button/field_button.scss?v7light ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.osdFieldButton{font-size:14px;font-size:0.875rem;line-height:1.5;border-radius:4px;margin-bottom:4px;display:flex;align-items:center;transition:box-shadow 150ms cubic-bezier(0.694, 0.0482, 0.335, 1),background-color 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.osdFieldButton:focus-within,.osdFieldButton-isActive{animation:350ms cubic-bezier(0.694, 0.0482, 0.335, 1) 1 normal forwards focusRingAnimate !important}.osdFieldButton--isDraggable{background:#fff}.osdFieldButton--isDraggable:hover,.osdFieldButton--isDraggable:focus,.osdFieldButton--isDraggable:focus-within{box-shadow:0 6px 12px -1px rgba(152,162,179,.2),0 4px 4px -1px rgba(152,162,179,.2),0 2px 2px 0 rgba(152,162,179,.2);border-radius:4px;z-index:2}.osdFieldButton--isDraggable .osdFieldButton__button:hover,.osdFieldButton--isDraggable .osdFieldButton__button:focus{cursor:grab}.osdFieldButton__button{flex-grow:1;text-align:left;padding:8px;display:flex;align-items:flex-start}.osdFieldButton__fieldIcon{flex-shrink:0;line-height:0;margin-right:8px}.osdFieldButton__name{flex-grow:1;word-break:break-word}.osdFieldButton__infoIcon{flex-shrink:0;margin-left:4px}.osdFieldButton__fieldAction{margin-right:8px}.osdFieldButton--small{font-size:12px}.osdFieldButton--small .osdFieldButton__button{padding:4px}.osdFieldButton--small .osdFieldButton__fieldIcon,.osdFieldButton--small .osdFieldButton__fieldAction{margin-right:4px}\n", "",{"version":3,"sources":["webpack://./public/field_button/field_button.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,gBAAgB,cAAc,CAAC,kBAAkB,CAAC,eAAe,CAAC,iBAAiB,CAAC,iBAAiB,CAAC,YAAY,CAAC,kBAAkB,CAAC,8HAA8H,CAAC,sDAAsD,mGAAmG,CAAC,6BAA6B,eAAe,CAAC,gHAAgH,oHAAoH,CAAC,iBAAiB,CAAC,SAAS,CAAC,sHAAsH,WAAW,CAAC,wBAAwB,WAAW,CAAC,eAAe,CAAC,WAAW,CAAC,YAAY,CAAC,sBAAsB,CAAC,2BAA2B,aAAa,CAAC,aAAa,CAAC,gBAAgB,CAAC,sBAAsB,WAAW,CAAC,qBAAqB,CAAC,0BAA0B,aAAa,CAAC,eAAe,CAAC,6BAA6B,gBAAgB,CAAC,uBAAuB,cAAc,CAAC,+CAA+C,WAAW,CAAC,sGAAsG,gBAAgB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.osdFieldButton{font-size:14px;font-size:0.875rem;line-height:1.5;border-radius:4px;margin-bottom:4px;display:flex;align-items:center;transition:box-shadow 150ms cubic-bezier(0.694, 0.0482, 0.335, 1),background-color 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.osdFieldButton:focus-within,.osdFieldButton-isActive{animation:350ms cubic-bezier(0.694, 0.0482, 0.335, 1) 1 normal forwards focusRingAnimate !important}.osdFieldButton--isDraggable{background:#fff}.osdFieldButton--isDraggable:hover,.osdFieldButton--isDraggable:focus,.osdFieldButton--isDraggable:focus-within{box-shadow:0 6px 12px -1px rgba(152,162,179,.2),0 4px 4px -1px rgba(152,162,179,.2),0 2px 2px 0 rgba(152,162,179,.2);border-radius:4px;z-index:2}.osdFieldButton--isDraggable .osdFieldButton__button:hover,.osdFieldButton--isDraggable .osdFieldButton__button:focus{cursor:grab}.osdFieldButton__button{flex-grow:1;text-align:left;padding:8px;display:flex;align-items:flex-start}.osdFieldButton__fieldIcon{flex-shrink:0;line-height:0;margin-right:8px}.osdFieldButton__name{flex-grow:1;word-break:break-word}.osdFieldButton__infoIcon{flex-shrink:0;margin-left:4px}.osdFieldButton__fieldAction{margin-right:8px}.osdFieldButton--small{font-size:12px}.osdFieldButton--small .osdFieldButton__button{padding:4px}.osdFieldButton--small .osdFieldButton__fieldIcon,.osdFieldButton--small .osdFieldButton__fieldAction{margin-right:4px}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/field_button/field_button.scss?v8dark":
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-2-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./public/field_button/field_button.scss?v8dark ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.osdFieldButton{font-size:15.75px;font-size:0.875rem;line-height:1.333333;border-radius:4px;margin-bottom:4px;display:flex;align-items:center;transition:box-shadow 150ms cubic-bezier(0.694, 0.0482, 0.335, 1),background-color 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.osdFieldButton:focus-within,.osdFieldButton-isActive{animation:350ms cubic-bezier(0.694, 0.0482, 0.335, 1) 1 normal forwards focusRingAnimate !important}.osdFieldButton--isDraggable{background:#101b25}.osdFieldButton--isDraggable:hover,.osdFieldButton--isDraggable:focus,.osdFieldButton--isDraggable:focus-within{box-shadow:0 6px 12px -1px rgba(0,0,0,.2),0 4px 4px -1px rgba(0,0,0,.2),0 2px 2px 0 rgba(0,0,0,.2);border-radius:4px;z-index:2}.osdFieldButton--isDraggable .osdFieldButton__button:hover,.osdFieldButton--isDraggable .osdFieldButton__button:focus{cursor:grab}.osdFieldButton__button{flex-grow:1;text-align:left;padding:8px;display:flex;align-items:flex-start}.osdFieldButton__fieldIcon{flex-shrink:0;line-height:0;margin-right:8px}.osdFieldButton__name{flex-grow:1;word-break:break-word}.osdFieldButton__infoIcon{flex-shrink:0;margin-left:4px}.osdFieldButton__fieldAction{margin-right:8px}.osdFieldButton--small{font-size:13.5px}.osdFieldButton--small .osdFieldButton__button{padding:4px}.osdFieldButton--small .osdFieldButton__fieldIcon,.osdFieldButton--small .osdFieldButton__fieldAction{margin-right:4px}\n", "",{"version":3,"sources":["webpack://./public/field_button/field_button.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,gBAAgB,iBAAiB,CAAC,kBAAkB,CAAC,oBAAoB,CAAC,iBAAiB,CAAC,iBAAiB,CAAC,YAAY,CAAC,kBAAkB,CAAC,8HAA8H,CAAC,sDAAsD,mGAAmG,CAAC,6BAA6B,kBAAkB,CAAC,gHAAgH,kGAAkG,CAAC,iBAAiB,CAAC,SAAS,CAAC,sHAAsH,WAAW,CAAC,wBAAwB,WAAW,CAAC,eAAe,CAAC,WAAW,CAAC,YAAY,CAAC,sBAAsB,CAAC,2BAA2B,aAAa,CAAC,aAAa,CAAC,gBAAgB,CAAC,sBAAsB,WAAW,CAAC,qBAAqB,CAAC,0BAA0B,aAAa,CAAC,eAAe,CAAC,6BAA6B,gBAAgB,CAAC,uBAAuB,gBAAgB,CAAC,+CAA+C,WAAW,CAAC,sGAAsG,gBAAgB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.osdFieldButton{font-size:15.75px;font-size:0.875rem;line-height:1.333333;border-radius:4px;margin-bottom:4px;display:flex;align-items:center;transition:box-shadow 150ms cubic-bezier(0.694, 0.0482, 0.335, 1),background-color 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.osdFieldButton:focus-within,.osdFieldButton-isActive{animation:350ms cubic-bezier(0.694, 0.0482, 0.335, 1) 1 normal forwards focusRingAnimate !important}.osdFieldButton--isDraggable{background:#101b25}.osdFieldButton--isDraggable:hover,.osdFieldButton--isDraggable:focus,.osdFieldButton--isDraggable:focus-within{box-shadow:0 6px 12px -1px rgba(0,0,0,.2),0 4px 4px -1px rgba(0,0,0,.2),0 2px 2px 0 rgba(0,0,0,.2);border-radius:4px;z-index:2}.osdFieldButton--isDraggable .osdFieldButton__button:hover,.osdFieldButton--isDraggable .osdFieldButton__button:focus{cursor:grab}.osdFieldButton__button{flex-grow:1;text-align:left;padding:8px;display:flex;align-items:flex-start}.osdFieldButton__fieldIcon{flex-shrink:0;line-height:0;margin-right:8px}.osdFieldButton__name{flex-grow:1;word-break:break-word}.osdFieldButton__infoIcon{flex-shrink:0;margin-left:4px}.osdFieldButton__fieldAction{margin-right:8px}.osdFieldButton--small{font-size:13.5px}.osdFieldButton--small .osdFieldButton__button{padding:4px}.osdFieldButton--small .osdFieldButton__fieldIcon,.osdFieldButton--small .osdFieldButton__fieldAction{margin-right:4px}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/field_button/field_button.scss?v8light":
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-3-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./public/field_button/field_button.scss?v8light ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.osdFieldButton{font-size:15.75px;font-size:0.875rem;line-height:1.333333;border-radius:4px;margin-bottom:4px;display:flex;align-items:center;transition:box-shadow 150ms cubic-bezier(0.694, 0.0482, 0.335, 1),background-color 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.osdFieldButton:focus-within,.osdFieldButton-isActive{animation:350ms cubic-bezier(0.694, 0.0482, 0.335, 1) 1 normal forwards focusRingAnimate !important}.osdFieldButton--isDraggable{background:#fcfeff}.osdFieldButton--isDraggable:hover,.osdFieldButton--isDraggable:focus,.osdFieldButton--isDraggable:focus-within{box-shadow:0 6px 12px -1px rgba(173,180,186,.2),0 4px 4px -1px rgba(173,180,186,.2),0 2px 2px 0 rgba(173,180,186,.2);border-radius:4px;z-index:2}.osdFieldButton--isDraggable .osdFieldButton__button:hover,.osdFieldButton--isDraggable .osdFieldButton__button:focus{cursor:grab}.osdFieldButton__button{flex-grow:1;text-align:left;padding:8px;display:flex;align-items:flex-start}.osdFieldButton__fieldIcon{flex-shrink:0;line-height:0;margin-right:8px}.osdFieldButton__name{flex-grow:1;word-break:break-word}.osdFieldButton__infoIcon{flex-shrink:0;margin-left:4px}.osdFieldButton__fieldAction{margin-right:8px}.osdFieldButton--small{font-size:13.5px}.osdFieldButton--small .osdFieldButton__button{padding:4px}.osdFieldButton--small .osdFieldButton__fieldIcon,.osdFieldButton--small .osdFieldButton__fieldAction{margin-right:4px}\n", "",{"version":3,"sources":["webpack://./public/field_button/field_button.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,gBAAgB,iBAAiB,CAAC,kBAAkB,CAAC,oBAAoB,CAAC,iBAAiB,CAAC,iBAAiB,CAAC,YAAY,CAAC,kBAAkB,CAAC,8HAA8H,CAAC,sDAAsD,mGAAmG,CAAC,6BAA6B,kBAAkB,CAAC,gHAAgH,oHAAoH,CAAC,iBAAiB,CAAC,SAAS,CAAC,sHAAsH,WAAW,CAAC,wBAAwB,WAAW,CAAC,eAAe,CAAC,WAAW,CAAC,YAAY,CAAC,sBAAsB,CAAC,2BAA2B,aAAa,CAAC,aAAa,CAAC,gBAAgB,CAAC,sBAAsB,WAAW,CAAC,qBAAqB,CAAC,0BAA0B,aAAa,CAAC,eAAe,CAAC,6BAA6B,gBAAgB,CAAC,uBAAuB,gBAAgB,CAAC,+CAA+C,WAAW,CAAC,sGAAsG,gBAAgB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.osdFieldButton{font-size:15.75px;font-size:0.875rem;line-height:1.333333;border-radius:4px;margin-bottom:4px;display:flex;align-items:center;transition:box-shadow 150ms cubic-bezier(0.694, 0.0482, 0.335, 1),background-color 150ms cubic-bezier(0.694, 0.0482, 0.335, 1)}.osdFieldButton:focus-within,.osdFieldButton-isActive{animation:350ms cubic-bezier(0.694, 0.0482, 0.335, 1) 1 normal forwards focusRingAnimate !important}.osdFieldButton--isDraggable{background:#fcfeff}.osdFieldButton--isDraggable:hover,.osdFieldButton--isDraggable:focus,.osdFieldButton--isDraggable:focus-within{box-shadow:0 6px 12px -1px rgba(173,180,186,.2),0 4px 4px -1px rgba(173,180,186,.2),0 2px 2px 0 rgba(173,180,186,.2);border-radius:4px;z-index:2}.osdFieldButton--isDraggable .osdFieldButton__button:hover,.osdFieldButton--isDraggable .osdFieldButton__button:focus{cursor:grab}.osdFieldButton__button{flex-grow:1;text-align:left;padding:8px;display:flex;align-items:flex-start}.osdFieldButton__fieldIcon{flex-shrink:0;line-height:0;margin-right:8px}.osdFieldButton__name{flex-grow:1;word-break:break-word}.osdFieldButton__infoIcon{flex-shrink:0;margin-left:4px}.osdFieldButton__fieldAction{margin-right:8px}.osdFieldButton--small{font-size:13.5px}.osdFieldButton--small .osdFieldButton__button{padding:4px}.osdFieldButton--small .osdFieldButton__fieldIcon,.osdFieldButton--small .osdFieldButton__fieldAction{margin-right:4px}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/overview_page/overview_page_header/index.scss?v7dark":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-0-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./public/overview_page/overview_page_header/index.scss?v7dark ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.osdOverviewPageHeader{background-color:#317b74;border-bottom:1px solid #343741}.osdOverviewPageHeader__inner{margin:0 auto;max-width:1200px;padding:32px 16px}.osdOverviewPageHeader--hasOverlap .osdOverviewPageHeader__inner{padding-bottom:56px}\n", "",{"version":3,"sources":["webpack://./public/overview_page/overview_page_header/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,uBAAuB,wBAAwB,CAAC,+BAA+B,CAAC,8BAA8B,aAAa,CAAC,gBAAgB,CAAC,iBAAiB,CAAC,iEAAiE,mBAAmB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.osdOverviewPageHeader{background-color:#317b74;border-bottom:1px solid #343741}.osdOverviewPageHeader__inner{margin:0 auto;max-width:1200px;padding:32px 16px}.osdOverviewPageHeader--hasOverlap .osdOverviewPageHeader__inner{padding-bottom:56px}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/overview_page/overview_page_header/index.scss?v7light":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-1-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./public/overview_page/overview_page_header/index.scss?v7light ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.osdOverviewPageHeader{background-color:#317b74;border-bottom:1px solid #d3dae6}.osdOverviewPageHeader__inner{margin:0 auto;max-width:1200px;padding:32px 16px}.osdOverviewPageHeader--hasOverlap .osdOverviewPageHeader__inner{padding-bottom:56px}\n", "",{"version":3,"sources":["webpack://./public/overview_page/overview_page_header/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,uBAAuB,wBAAwB,CAAC,+BAA+B,CAAC,8BAA8B,aAAa,CAAC,gBAAgB,CAAC,iBAAiB,CAAC,iEAAiE,mBAAmB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.osdOverviewPageHeader{background-color:#317b74;border-bottom:1px solid #d3dae6}.osdOverviewPageHeader__inner{margin:0 auto;max-width:1200px;padding:32px 16px}.osdOverviewPageHeader--hasOverlap .osdOverviewPageHeader__inner{padding-bottom:56px}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/overview_page/overview_page_header/index.scss?v8dark":
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-2-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./public/overview_page/overview_page_header/index.scss?v8dark ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.osdOverviewPageHeader{background-color:#317b74;border-bottom:1px solid #293847}.osdOverviewPageHeader__inner{margin:0 auto;max-width:1200px;padding:32px 16px}.osdOverviewPageHeader--hasOverlap .osdOverviewPageHeader__inner{padding-bottom:56px}\n", "",{"version":3,"sources":["webpack://./public/overview_page/overview_page_header/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,uBAAuB,wBAAwB,CAAC,+BAA+B,CAAC,8BAA8B,aAAa,CAAC,gBAAgB,CAAC,iBAAiB,CAAC,iEAAiE,mBAAmB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.osdOverviewPageHeader{background-color:#317b74;border-bottom:1px solid #293847}.osdOverviewPageHeader__inner{margin:0 auto;max-width:1200px;padding:32px 16px}.osdOverviewPageHeader--hasOverlap .osdOverviewPageHeader__inner{padding-bottom:56px}\n"],"sourceRoot":""}]);
// Exports
/* harmony default export */ __webpack_exports__["default"] = (___CSS_LOADER_EXPORT___);


/***/ }),

/***/ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/overview_page/overview_page_header/index.scss?v8light":
/*!*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!/home/openserach-123/Documents/wazuh-dashboard/node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!/home/openserach-123/Documents/wazuh-dashboard/node_modules/comment-stripper??ref--6-oneOf-3-3!/home/openserach-123/Documents/wazuh-dashboard/node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./public/overview_page/overview_page_header/index.scss?v8light ***!
  \*****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js */ "../../../node_modules/css-loader/dist/runtime/cssWithMappingToString.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../../node_modules/css-loader/dist/runtime/api.js */ "../../../node_modules/css-loader/dist/runtime/api.js");
/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);
// Imports


var ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()(_node_modules_css_loader_dist_runtime_cssWithMappingToString_js__WEBPACK_IMPORTED_MODULE_0___default.a);
// Module
___CSS_LOADER_EXPORT___.push([module.i, "/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.osdOverviewPageHeader{background-color:#317b74;border-bottom:1px solid #d6d9dd}.osdOverviewPageHeader__inner{margin:0 auto;max-width:1200px;padding:32px 16px}.osdOverviewPageHeader--hasOverlap .osdOverviewPageHeader__inner{padding-bottom:56px}\n", "",{"version":3,"sources":["webpack://./public/overview_page/overview_page_header/index.scss"],"names":[],"mappings":"AAAA;;;;;;;;;EASE;;AAEF,oBAAoB,mCAAmC,CAAC,+BAA+B,CAAC,oDAAoD,mCAAmC,CAAC,+BAA+B,CAAC,oCAAoC,qBAAqB,CAAC,oFAAoF,qBAAqB,CAAC,6CAA6C,oBAAoB,CAAC,yBAAyB,wBAAwB,CAAC,8DAA8D,wBAAwB,CAAC,wBAAwB,wBAAwB,CAAC,4DAA4D,wBAAwB,CAAC,mBAAmB,qBAAqB,CAAC,8DAA8D,qBAAqB,CAAC,mBAAmB,mCAAmC,CAAC,+BAA+B,CAAC,qBAAqB,CAAC,sCAAsC,mCAAmC,CAAC,gBAAgB,qBAAqB,CAAC,0BAA0B,mCAAmC,CAAC,+BAA+B,mCAAmC,CAAC,UAAU,qBAAqB,CAAC,uBAAuB,wBAAwB,CAAC,+BAA+B,CAAC,8BAA8B,aAAa,CAAC,gBAAgB,CAAC,iBAAiB,CAAC,iEAAiE,mBAAmB","sourcesContent":["/*!\n * SPDX-License-Identifier: Apache-2.0\n *\n * The OpenSearch Contributors require contributions made to\n * this file be licensed under the Apache-2.0 license or a\n * compatible open source license.\n *\n * Modifications Copyright OpenSearch Contributors. See\n * GitHub history for details.\n */\n\n.euiButton--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.euiButton--primary:hover,.euiButton--primary:focus{background-color:#ff9e00 !important;border-color:#ff9e00 !important}.homHeader__actions .euiButtonEmpty{color:#fff !important}.homHeader__actions .euiButtonEmpty:hover,.homHeader__actions .euiButtonEmpty:focus{color:#fff !important}.homHeader__actions .euiButtonEmpty .euiIcon{fill:#fff !important}.euiButtonEmpty--primary{color:#ff9e00 !important}.euiButtonEmpty--primary:hover,.euiButtonEmpty--primary:focus{color:#ff9e00 !important}.euiButtonIcon--primary{color:#ff9e00 !important}.euiButtonIcon--primary:hover,.euiButtonIcon--primary:focus{color:#ff9e00 !important}.euiLink,a.euiLink{color:#000 !important}.euiLink:hover,.euiLink:focus,a.euiLink:hover,a.euiLink:focus{color:#000 !important}.euiBadge--primary{background-color:#ff9e00 !important;border-color:#ff9e00 !important;color:#000 !important}.euiSwitch__button[aria-checked=true]{background-color:#ff9e00 !important}*:focus-visible{outline-color:#ff9e00}.homSolutionPanel__header{background-color:#ff9e00 !important}.homWelcome,.homWelcome__panel{background-color:#ff9e00 !important}html,body{color:#000 !important}.osdOverviewPageHeader{background-color:#317b74;border-bottom:1px solid #d6d9dd}.osdOverviewPageHeader__inner{margin:0 auto;max-width:1200px;padding:32px 16px}.osdOverviewPageHeader--hasOverlap .osdOverviewPageHeader__inner{padding-bottom:56px}\n"],"sourceRoot":""}]);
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

/***/ "../../../node_modules/react-use/lib/useIsomorphicLayoutEffect.js":
/*!**************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/react-use/lib/useIsomorphicLayoutEffect.js ***!
  \**************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

Object.defineProperty(exports, "__esModule", { value: true });
var react_1 = __webpack_require__(/*! react */ "react");
var useIsomorphicLayoutEffect = typeof window !== 'undefined' ? react_1.useLayoutEffect : react_1.useEffect;
exports.default = useIsomorphicLayoutEffect;


/***/ }),

/***/ "../../../node_modules/react-use/lib/useObservable.js":
/*!**************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/react-use/lib/useObservable.js ***!
  \**************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";

Object.defineProperty(exports, "__esModule", { value: true });
var tslib_1 = __webpack_require__(/*! tslib */ "tslib");
var react_1 = __webpack_require__(/*! react */ "react");
var useIsomorphicLayoutEffect_1 = tslib_1.__importDefault(__webpack_require__(/*! ./useIsomorphicLayoutEffect */ "../../../node_modules/react-use/lib/useIsomorphicLayoutEffect.js"));
function useObservable(observable$, initialValue) {
    var _a = react_1.useState(initialValue), value = _a[0], update = _a[1];
    useIsomorphicLayoutEffect_1.default(function () {
        var s = observable$.subscribe(update);
        return function () { return s.unsubscribe(); };
    }, [observable$]);
    return value;
}
exports.default = useObservable;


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

/***/ "../../../node_modules/val-loader/dist/cjs.js?key=opensearchDashboardsReact!../../../packages/osd-ui-shared-deps/public_path_module_creator.js":
/*!*********************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/val-loader/dist/cjs.js?key=opensearchDashboardsReact!/home/openserach-123/Documents/wazuh-dashboard/packages/osd-ui-shared-deps/public_path_module_creator.js ***!
  \*********************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

__webpack_require__.p = window.__osdPublicPath__['opensearchDashboardsReact']

/***/ }),

/***/ "../../../packages/osd-optimizer/target/worker/entry_point_creator.js":
/*!******************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-optimizer/target/worker/entry_point_creator.js ***!
  \******************************************************************************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_val_loader_dist_cjs_js_key_opensearchDashboardsReact_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../node_modules/val-loader/dist/cjs.js?key=opensearchDashboardsReact!../../../osd-ui-shared-deps/public_path_module_creator.js */ "../../../node_modules/val-loader/dist/cjs.js?key=opensearchDashboardsReact!../../../packages/osd-ui-shared-deps/public_path_module_creator.js");
/* harmony import */ var _node_modules_val_loader_dist_cjs_js_key_opensearchDashboardsReact_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_val_loader_dist_cjs_js_key_opensearchDashboardsReact_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0__);
__osdBundles__.define('plugin/opensearchDashboardsReact/public', __webpack_require__, /*require.resolve*/(/*! ../../../../src/plugins/opensearch_dashboards_react/public */ "./public/index.ts"))

/***/ }),

/***/ "./public/adapters/index.ts":
/*!**********************************!*\
  !*** ./public/adapters/index.ts ***!
  \**********************************/
/*! exports provided: reactToUiComponent, uiToReactComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _react_to_ui_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./react_to_ui_component */ "./public/adapters/react_to_ui_component.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "reactToUiComponent", function() { return _react_to_ui_component__WEBPACK_IMPORTED_MODULE_0__["reactToUiComponent"]; });

/* harmony import */ var _ui_to_react_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./ui_to_react_component */ "./public/adapters/ui_to_react_component.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "uiToReactComponent", function() { return _ui_to_react_component__WEBPACK_IMPORTED_MODULE_1__["uiToReactComponent"]; });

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

/***/ "./public/adapters/react_to_ui_component.ts":
/*!**************************************************!*\
  !*** ./public/adapters/react_to_ui_component.ts ***!
  \**************************************************/
/*! exports provided: reactToUiComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "reactToUiComponent", function() { return reactToUiComponent; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_1__);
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
 * Transform a React component into a `UiComponent`.
 *
 * @param ReactComp A React component.
 */
var reactToUiComponent = function reactToUiComponent(ReactComp) {
  return function () {
    var lastEl;
    var render = function render(el, props) {
      lastEl = el;
      Object(react_dom__WEBPACK_IMPORTED_MODULE_1__["render"])( /*#__PURE__*/Object(react__WEBPACK_IMPORTED_MODULE_0__["createElement"])(ReactComp, props), el);
    };
    var unmount = function unmount() {
      if (lastEl) Object(react_dom__WEBPACK_IMPORTED_MODULE_1__["unmountComponentAtNode"])(lastEl);
    };
    var comp = {
      render: render,
      unmount: unmount
    };
    return comp;
  };
};

/***/ }),

/***/ "./public/adapters/ui_to_react_component.ts":
/*!**************************************************!*\
  !*** ./public/adapters/ui_to_react_component.ts ***!
  \**************************************************/
/*! exports provided: uiToReactComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "uiToReactComponent", function() { return uiToReactComponent; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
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
 * Transforms `UiComponent` into a React component.
 */
var uiToReactComponent = function uiToReactComponent(Comp) {
  var as = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 'div';
  return function (props) {
    var ref = Object(react__WEBPACK_IMPORTED_MODULE_0__["useRef"])();
    var comp = Object(react__WEBPACK_IMPORTED_MODULE_0__["useMemo"])(function () {
      return Comp();
    }, [Comp]);
    Object(react__WEBPACK_IMPORTED_MODULE_0__["useLayoutEffect"])(function () {
      if (!ref.current) return;
      comp.render(ref.current, props);
    });
    Object(react__WEBPACK_IMPORTED_MODULE_0__["useLayoutEffect"])(function () {
      if (!comp.unmount) return;
      return function () {
        if (comp.unmount) comp.unmount();
      };
    }, [comp]);
    return /*#__PURE__*/Object(react__WEBPACK_IMPORTED_MODULE_0__["createElement"])(as, {
      ref: ref
    });
  };
};

/***/ }),

/***/ "./public/app_links/click_handler.ts":
/*!*******************************************!*\
  !*** ./public/app_links/click_handler.ts ***!
  \*******************************************/
/*! exports provided: createNavigateToUrlClickHandler */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createNavigateToUrlClickHandler", function() { return createNavigateToUrlClickHandler; });
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./utils */ "./public/app_links/utils.ts");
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


var createNavigateToUrlClickHandler = function createNavigateToUrlClickHandler(_ref) {
  var container = _ref.container,
    navigateToUrl = _ref.navigateToUrl;
  return function (e) {
    if (container == null) {
      return;
    }
    // see https://github.com/DefinitelyTyped/DefinitelyTyped/pull/12239
    var target = e.target;
    var link = Object(_utils__WEBPACK_IMPORTED_MODULE_0__["getClosestLink"])(target, container);
    if (!link) {
      return;
    }
    if (link.href && (
    // ignore links with empty hrefs
    link.target === '' || link.target === '_self') &&
    // ignore links having a target
    e.button === 0 &&
    // ignore everything but left clicks
    !e.defaultPrevented &&
    // ignore default prevented events
    !Object(_utils__WEBPACK_IMPORTED_MODULE_0__["hasActiveModifierKey"])(e) // ignore clicks with modifier keys
    ) {
      e.preventDefault();
      navigateToUrl(link.href);
    }
  };
};

/***/ }),

/***/ "./public/app_links/index.ts":
/*!***********************************!*\
  !*** ./public/app_links/index.ts ***!
  \***********************************/
/*! exports provided: RedirectAppLinks */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _redirect_app_link__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./redirect_app_link */ "./public/app_links/redirect_app_link.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "RedirectAppLinks", function() { return _redirect_app_link__WEBPACK_IMPORTED_MODULE_0__["RedirectAppLinks"]; });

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

/***/ "./public/app_links/redirect_app_link.tsx":
/*!************************************************!*\
  !*** ./public/app_links/redirect_app_link.tsx ***!
  \************************************************/
/*! exports provided: RedirectAppLinks */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RedirectAppLinks", function() { return RedirectAppLinks; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_use_lib_useObservable__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-use/lib/useObservable */ "../../../node_modules/react-use/lib/useObservable.js");
/* harmony import */ var react_use_lib_useObservable__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_use_lib_useObservable__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _click_handler__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./click_handler */ "./public/app_links/click_handler.ts");
var _excluded = ["application", "children", "className"];
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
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





/**
 * Utility component that will intercept click events on children anchor (`<a>`) elements to call
 * `application.navigateToUrl` with the link's href. This will trigger SPA friendly navigation
 * when the link points to a valid OpenSearch Dashboards app.
 *
 * @example
 * ```tsx
 * <RedirectCrossAppLinks application={application}>
 *   <a href="/base-path/app/another-app/some-path">Go to another-app</a>
 * </RedirectCrossAppLinks>
 * ```
 *
 * @remarks
 * It is recommended to use the component at the highest possible level of the component tree that would
 * require to handle the links. A good practice is to consider it as a context provider and to use it
 * at the root level of an application or of the page that require the feature.
 */
var RedirectAppLinks = function RedirectAppLinks(_ref) {
  var application = _ref.application,
    children = _ref.children,
    className = _ref.className,
    otherProps = _objectWithoutProperties(_ref, _excluded);
  var currentAppId = react_use_lib_useObservable__WEBPACK_IMPORTED_MODULE_2___default()(application.currentAppId$, undefined);
  var containerRef = Object(react__WEBPACK_IMPORTED_MODULE_0__["useRef"])(null);
  var clickHandler = Object(react__WEBPACK_IMPORTED_MODULE_0__["useMemo"])(function () {
    return containerRef.current && currentAppId ? Object(_click_handler__WEBPACK_IMPORTED_MODULE_3__["createNavigateToUrlClickHandler"])({
      container: containerRef.current,
      navigateToUrl: application.navigateToUrl
    }) : undefined;
  }, [containerRef.current, application, currentAppId]);
  return (
    /*#__PURE__*/
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events
    react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", _extends({
      ref: containerRef,
      className: classnames__WEBPACK_IMPORTED_MODULE_1___default()(className, 'osdRedirectCrossAppLinks'),
      onClick: clickHandler
    }, otherProps), children)
  );
};

/***/ }),

/***/ "./public/app_links/utils.ts":
/*!***********************************!*\
  !*** ./public/app_links/utils.ts ***!
  \***********************************/
/*! exports provided: hasActiveModifierKey, getClosestLink */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "hasActiveModifierKey", function() { return hasActiveModifierKey; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getClosestLink", function() { return getClosestLink; });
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
 * Returns true if any modifier key is active on the event, false otherwise.
 */
var hasActiveModifierKey = function hasActiveModifierKey(event) {
  return event.metaKey || event.altKey || event.ctrlKey || event.shiftKey;
};

/**
 * Returns the closest anchor (`<a>`) element in the element parents (self included) up to the given container (excluded), or undefined if none is found.
 */
var getClosestLink = function getClosestLink(element, container) {
  var current = element;
  while (true) {
    if (current.tagName.toLowerCase() === 'a') {
      return current;
    }
    var parent = current.parentElement;
    if (!parent || parent === document.body || parent === container) {
      break;
    }
    current = parent;
  }
  return undefined;
};

/***/ }),

/***/ "./public/code_editor/index.tsx":
/*!**************************************!*\
  !*** ./public/code_editor/index.tsx ***!
  \**************************************/
/*! exports provided: CodeEditor */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CodeEditor", function() { return CodeEditor; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _ui_settings__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../ui_settings */ "./public/ui_settings/index.ts");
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




var LazyBaseEditor = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.lazy(function () {
  return Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(3), __webpack_require__.e(4)]).then(__webpack_require__.bind(null, /*! ./code_editor */ "./public/code_editor/code_editor.tsx"));
});
var Fallback = function Fallback() {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiDelayRender"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiLoadingContent"], {
    lines: 3
  }));
};
var CodeEditor = function CodeEditor(props) {
  var darkMode = Object(_ui_settings__WEBPACK_IMPORTED_MODULE_2__["useUiSetting"])('theme:darkMode');
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Suspense, {
    fallback: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(Fallback, null)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(LazyBaseEditor, _extends({}, props, {
    useDarkTheme: darkMode
  })));
};

/***/ }),

/***/ "./public/context/context.tsx":
/*!************************************!*\
  !*** ./public/context/context.tsx ***!
  \************************************/
/*! exports provided: context, useOpenSearchDashboards, withOpenSearchDashboards, UseOpenSearchDashboards, createOpenSearchDashboardsReactContext, OpenSearchDashboardsContextProvider */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "context", function() { return context; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "useOpenSearchDashboards", function() { return useOpenSearchDashboards; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "withOpenSearchDashboards", function() { return withOpenSearchDashboards; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "UseOpenSearchDashboards", function() { return UseOpenSearchDashboards; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createOpenSearchDashboardsReactContext", function() { return createOpenSearchDashboardsReactContext; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsContextProvider", function() { return OpenSearchDashboardsContextProvider; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _overlays__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../overlays */ "./public/overlays/index.tsx");
/* harmony import */ var _notifications__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../notifications */ "./public/notifications/index.tsx");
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




var useMemo = react__WEBPACK_IMPORTED_MODULE_0__["useMemo"],
  useContext = react__WEBPACK_IMPORTED_MODULE_0__["useContext"],
  createElement = react__WEBPACK_IMPORTED_MODULE_0__["createElement"],
  createContext = react__WEBPACK_IMPORTED_MODULE_0__["createContext"];
var defaultContextValue = {
  services: {},
  overlays: Object(_overlays__WEBPACK_IMPORTED_MODULE_1__["createReactOverlays"])({}),
  notifications: Object(_notifications__WEBPACK_IMPORTED_MODULE_2__["createNotifications"])({})
};
var context = createContext(defaultContextValue);
var useOpenSearchDashboards = function useOpenSearchDashboards() {
  return useContext(context);
};
var withOpenSearchDashboards = function withOpenSearchDashboards(type) {
  var EnhancedType = function EnhancedType(props) {
    var opensearchDashboards = useOpenSearchDashboards();
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](type, _objectSpread(_objectSpread({}, props), {}, {
      opensearchDashboards: opensearchDashboards
    }));
  };
  return EnhancedType;
};
var UseOpenSearchDashboards = function UseOpenSearchDashboards(_ref) {
  var children = _ref.children;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, children(useOpenSearchDashboards()));
};
var createOpenSearchDashboardsReactContext = function createOpenSearchDashboardsReactContext(services) {
  var value = {
    services: services,
    overlays: Object(_overlays__WEBPACK_IMPORTED_MODULE_1__["createReactOverlays"])(services),
    notifications: Object(_notifications__WEBPACK_IMPORTED_MODULE_2__["createNotifications"])(services)
  };
  var Provider = function Provider(_ref2) {
    var _ref2$services = _ref2.services,
      newServices = _ref2$services === void 0 ? {} : _ref2$services,
      children = _ref2.children;
    var oldValue = useOpenSearchDashboards();
    var _useMemo = useMemo(function () {
        return createOpenSearchDashboardsReactContext(_objectSpread(_objectSpread(_objectSpread({}, services), oldValue.services), newServices));
      }, [services, oldValue, newServices]),
      newValue = _useMemo.value;
    return createElement(context.Provider, {
      value: newValue,
      children: children
    });
  };
  return {
    value: value,
    Provider: Provider,
    Consumer: context.Consumer
  };
};
var _createOpenSearchDash = createOpenSearchDashboardsReactContext({}),
  OpenSearchDashboardsContextProvider = _createOpenSearchDash.Provider;


/***/ }),

/***/ "./public/context/index.ts":
/*!*********************************!*\
  !*** ./public/context/index.ts ***!
  \*********************************/
/*! exports provided: context, createOpenSearchDashboardsReactContext, OpenSearchDashboardsContextProvider, useOpenSearchDashboards, withOpenSearchDashboards, UseOpenSearchDashboards, OpenSearchDashboardsReactContext, OpenSearchDashboardsReactContextValue, OpenSearchDashboardsServices */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _context__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./context */ "./public/context/context.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "context", function() { return _context__WEBPACK_IMPORTED_MODULE_0__["context"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createOpenSearchDashboardsReactContext", function() { return _context__WEBPACK_IMPORTED_MODULE_0__["createOpenSearchDashboardsReactContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsContextProvider", function() { return _context__WEBPACK_IMPORTED_MODULE_0__["OpenSearchDashboardsContextProvider"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "useOpenSearchDashboards", function() { return _context__WEBPACK_IMPORTED_MODULE_0__["useOpenSearchDashboards"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "withOpenSearchDashboards", function() { return _context__WEBPACK_IMPORTED_MODULE_0__["withOpenSearchDashboards"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "UseOpenSearchDashboards", function() { return _context__WEBPACK_IMPORTED_MODULE_0__["UseOpenSearchDashboards"]; });

/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./types */ "./public/context/types.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsReactContext", function() { return _types__WEBPACK_IMPORTED_MODULE_1__["OpenSearchDashboardsReactContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsReactContextValue", function() { return _types__WEBPACK_IMPORTED_MODULE_1__["OpenSearchDashboardsReactContextValue"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsServices", function() { return _types__WEBPACK_IMPORTED_MODULE_1__["OpenSearchDashboardsServices"]; });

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

/***/ "./public/context/types.ts":
/*!*********************************!*\
  !*** ./public/context/types.ts ***!
  \*********************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./public/exit_full_screen_button/exit_full_screen_button.tsx":
/*!********************************************************************!*\
  !*** ./public/exit_full_screen_button/exit_full_screen_button.tsx ***!
  \********************************************************************/
/*! exports provided: ExitFullScreenButton */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ExitFullScreenButton", function() { return ExitFullScreenButton; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./index.scss */ "./public/exit_full_screen_button/index.scss");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_index_scss__WEBPACK_IMPORTED_MODULE_3__);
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






var ExitFullScreenButtonUi = /*#__PURE__*/function (_PureComponent) {
  _inherits(ExitFullScreenButtonUi, _PureComponent);
  var _super = _createSuper(ExitFullScreenButtonUi);
  function ExitFullScreenButtonUi() {
    var _this;
    _classCallCheck(this, ExitFullScreenButtonUi);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call.apply(_super, [this].concat(args));
    _defineProperty(_assertThisInitialized(_this), "onKeyDown", function (e) {
      if (e.key === _elastic_eui__WEBPACK_IMPORTED_MODULE_2__["keys"].ESCAPE) {
        _this.props.onExitFullScreenMode();
      }
    });
    return _this;
  }
  _createClass(ExitFullScreenButtonUi, [{
    key: "UNSAFE_componentWillMount",
    value: function UNSAFE_componentWillMount() {
      document.addEventListener('keydown', this.onKeyDown, false);
    }
  }, {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      document.removeEventListener('keydown', this.onKeyDown, false);
    }
  }, {
    key: "render",
    value: function render() {
      var colorScheme = this.props.logos.colorScheme !== 'dark' ? 'dark' : 'light';
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiScreenReaderOnly"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", {
        "aria-live": "polite"
      }, _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('opensearch-dashboards-react.exitFullScreenButton.fullScreenModeDescription', {
        defaultMessage: 'In full screen mode, press ESC to exit.'
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("button", {
        "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('opensearch-dashboards-react.exitFullScreenButton.exitFullScreenModeButtonAriaLabel', {
          defaultMessage: 'Exit full screen mode'
        }),
        className: "dshExitFullScreenButton",
        onClick: this.props.onExitFullScreenMode,
        "data-test-subj": "exitFullScreenModeLogo"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFlexGroup"], {
        component: "span",
        responsive: false,
        alignItems: "center",
        gutterSize: "s"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFlexItem"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiIcon"], {
        type: this.props.logos.Mark[colorScheme].url,
        size: "l"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFlexItem"], {
        grow: false,
        "data-test-subj": "exitFullScreenModeText"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiText"], {
        size: "s",
        className: "dshExitFullScreenButton__text"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", null, _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('opensearch-dashboards-react.exitFullScreenButton.exitFullScreenModeButtonText', {
        defaultMessage: 'Exit full screen'
      }))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFlexItem"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiIcon"], {
        type: "fullScreen",
        className: "dshExitFullScreenButton__icon"
      }))))));
    }
  }]);
  return ExitFullScreenButtonUi;
}(react__WEBPACK_IMPORTED_MODULE_1__["PureComponent"]);
var ExitFullScreenButton = ExitFullScreenButtonUi;

/***/ }),

/***/ "./public/exit_full_screen_button/index.scss":
/*!***************************************************!*\
  !*** ./public/exit_full_screen_button/index.scss ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {


switch (window.__osdThemeTag__) {
  case 'v7dark':
    return __webpack_require__(/*! ./index.scss?v7dark */ "./public/exit_full_screen_button/index.scss?v7dark");

  case 'v7light':
    return __webpack_require__(/*! ./index.scss?v7light */ "./public/exit_full_screen_button/index.scss?v7light");

  case 'v8dark':
    return __webpack_require__(/*! ./index.scss?v8dark */ "./public/exit_full_screen_button/index.scss?v8dark");

  case 'v8light':
    return __webpack_require__(/*! ./index.scss?v8light */ "./public/exit_full_screen_button/index.scss?v8light");
}

/***/ }),

/***/ "./public/exit_full_screen_button/index.scss?v7dark":
/*!**********************************************************!*\
  !*** ./public/exit_full_screen_button/index.scss?v7dark ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!../../../../../node_modules/comment-stripper??ref--6-oneOf-0-3!../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./index.scss?v7dark */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/exit_full_screen_button/index.scss?v7dark");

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

/***/ "./public/exit_full_screen_button/index.scss?v7light":
/*!***********************************************************!*\
  !*** ./public/exit_full_screen_button/index.scss?v7light ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!../../../../../node_modules/comment-stripper??ref--6-oneOf-1-3!../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./index.scss?v7light */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/exit_full_screen_button/index.scss?v7light");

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

/***/ "./public/exit_full_screen_button/index.scss?v8dark":
/*!**********************************************************!*\
  !*** ./public/exit_full_screen_button/index.scss?v8dark ***!
  \**********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!../../../../../node_modules/comment-stripper??ref--6-oneOf-2-3!../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./index.scss?v8dark */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/exit_full_screen_button/index.scss?v8dark");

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

/***/ "./public/exit_full_screen_button/index.scss?v8light":
/*!***********************************************************!*\
  !*** ./public/exit_full_screen_button/index.scss?v8light ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!../../../../../node_modules/comment-stripper??ref--6-oneOf-3-3!../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./index.scss?v8light */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/exit_full_screen_button/index.scss?v8light");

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

/***/ "./public/exit_full_screen_button/index.tsx":
/*!**************************************************!*\
  !*** ./public/exit_full_screen_button/index.tsx ***!
  \**************************************************/
/*! exports provided: ExitFullScreenButton, ExitFullScreenButtonProps */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _exit_full_screen_button__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./exit_full_screen_button */ "./public/exit_full_screen_button/exit_full_screen_button.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExitFullScreenButton", function() { return _exit_full_screen_button__WEBPACK_IMPORTED_MODULE_0__["ExitFullScreenButton"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExitFullScreenButtonProps", function() { return _exit_full_screen_button__WEBPACK_IMPORTED_MODULE_0__["ExitFullScreenButtonProps"]; });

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

/***/ "./public/field_button/field_button.scss":
/*!***********************************************!*\
  !*** ./public/field_button/field_button.scss ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {


switch (window.__osdThemeTag__) {
  case 'v7dark':
    return __webpack_require__(/*! ./field_button.scss?v7dark */ "./public/field_button/field_button.scss?v7dark");

  case 'v7light':
    return __webpack_require__(/*! ./field_button.scss?v7light */ "./public/field_button/field_button.scss?v7light");

  case 'v8dark':
    return __webpack_require__(/*! ./field_button.scss?v8dark */ "./public/field_button/field_button.scss?v8dark");

  case 'v8light':
    return __webpack_require__(/*! ./field_button.scss?v8light */ "./public/field_button/field_button.scss?v8light");
}

/***/ }),

/***/ "./public/field_button/field_button.scss?v7dark":
/*!******************************************************!*\
  !*** ./public/field_button/field_button.scss?v7dark ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!../../../../../node_modules/comment-stripper??ref--6-oneOf-0-3!../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./field_button.scss?v7dark */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/field_button/field_button.scss?v7dark");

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

/***/ "./public/field_button/field_button.scss?v7light":
/*!*******************************************************!*\
  !*** ./public/field_button/field_button.scss?v7light ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!../../../../../node_modules/comment-stripper??ref--6-oneOf-1-3!../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./field_button.scss?v7light */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/field_button/field_button.scss?v7light");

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

/***/ "./public/field_button/field_button.scss?v8dark":
/*!******************************************************!*\
  !*** ./public/field_button/field_button.scss?v8dark ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!../../../../../node_modules/comment-stripper??ref--6-oneOf-2-3!../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./field_button.scss?v8dark */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/field_button/field_button.scss?v8dark");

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

/***/ "./public/field_button/field_button.scss?v8light":
/*!*******************************************************!*\
  !*** ./public/field_button/field_button.scss?v8light ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!../../../../../node_modules/comment-stripper??ref--6-oneOf-3-3!../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./field_button.scss?v8light */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/field_button/field_button.scss?v8light");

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

/***/ "./public/field_button/field_button.tsx":
/*!**********************************************!*\
  !*** ./public/field_button/field_button.tsx ***!
  \**********************************************/
/*! exports provided: SIZES, FieldButton */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SIZES", function() { return SIZES; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FieldButton", function() { return FieldButton; });
/* harmony import */ var _field_button_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./field_button.scss */ "./public/field_button/field_button.scss");
/* harmony import */ var _field_button_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_field_button_scss__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
var _excluded = ["size", "isActive", "fieldIcon", "fieldName", "fieldInfoIcon", "fieldAction", "className", "isDraggable", "onClick", "dataTestSubj", "buttonProps"];
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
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




var sizeToClassNameMap = {
  s: 'osdFieldButton--small',
  m: null
};
var SIZES = Object.keys(sizeToClassNameMap);
function FieldButton(_ref) {
  var _ref$size = _ref.size,
    size = _ref$size === void 0 ? 'm' : _ref$size,
    _ref$isActive = _ref.isActive,
    isActive = _ref$isActive === void 0 ? false : _ref$isActive,
    fieldIcon = _ref.fieldIcon,
    fieldName = _ref.fieldName,
    fieldInfoIcon = _ref.fieldInfoIcon,
    fieldAction = _ref.fieldAction,
    className = _ref.className,
    _ref$isDraggable = _ref.isDraggable,
    isDraggable = _ref$isDraggable === void 0 ? false : _ref$isDraggable,
    _onClick = _ref.onClick,
    dataTestSubj = _ref.dataTestSubj,
    buttonProps = _ref.buttonProps,
    rest = _objectWithoutProperties(_ref, _excluded);
  var classes = classnames__WEBPACK_IMPORTED_MODULE_1___default()('osdFieldButton', size ? sizeToClassNameMap[size] : null, {
    'osdFieldButton-isActive': isActive
  }, {
    'osdFieldButton--isDraggable': isDraggable
  }, className);
  var contentClasses = classnames__WEBPACK_IMPORTED_MODULE_1___default()('osd-resetFocusState', 'osdFieldButton__button');
  var innerContent = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_2___default.a.Fragment, null, fieldIcon && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("span", {
    className: "osdFieldButton__fieldIcon"
  }, fieldIcon), fieldName && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("span", {
    className: "osdFieldButton__name"
  }, fieldName), fieldInfoIcon && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", {
    className: "osdFieldButton__infoIcon"
  }, fieldInfoIcon));
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", _extends({
    className: classes
  }, rest), _onClick ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("button", _extends({
    onClick: function onClick(e) {
      if (e.type === 'click') {
        e.currentTarget.focus();
      }
      _onClick();
    },
    "data-test-subj": dataTestSubj,
    className: contentClasses
  }, buttonProps), innerContent) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", {
    className: contentClasses,
    "data-test-subj": dataTestSubj
  }, innerContent), fieldAction && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", {
    className: "osdFieldButton__fieldAction"
  }, fieldAction));
}

/***/ }),

/***/ "./public/field_button/index.ts":
/*!**************************************!*\
  !*** ./public/field_button/index.ts ***!
  \**************************************/
/*! exports provided: SIZES, FieldButton */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _field_button__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./field_button */ "./public/field_button/field_button.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SIZES", function() { return _field_button__WEBPACK_IMPORTED_MODULE_0__["SIZES"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FieldButton", function() { return _field_button__WEBPACK_IMPORTED_MODULE_0__["FieldButton"]; });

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

/***/ "./public/field_icon/field_icon.tsx":
/*!******************************************!*\
  !*** ./public/field_icon/field_icon.tsx ***!
  \******************************************/
/*! exports provided: typeToEuiIconMap, FieldIcon */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "typeToEuiIconMap", function() { return typeToEuiIconMap; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FieldIcon", function() { return FieldIcon; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__);
var _excluded = ["type", "label", "size", "scripted", "className"];
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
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




// defaultIcon => a unknown datatype
var defaultIcon = {
  iconType: 'questionInCircle',
  color: 'gray'
};
var typeToEuiIconMap = {
  "boolean": {
    iconType: 'tokenBoolean'
  },
  // icon for an index pattern mapping conflict in discover
  conflict: {
    iconType: 'alert',
    color: 'euiVisColor9'
  },
  date: {
    iconType: 'tokenDate'
  },
  geo_point: {
    iconType: 'tokenGeo'
  },
  geo_shape: {
    iconType: 'tokenGeo'
  },
  ip: {
    iconType: 'tokenIP'
  },
  // is a plugin's data type https://opensearch.org/docs/latest/opensearch/install/plugins/#available-plugins
  murmur3: {
    iconType: 'tokenFile'
  },
  number: {
    iconType: 'tokenNumber'
  },
  _source: {
    iconType: 'editorCodeBlock',
    color: 'gray'
  },
  string: {
    iconType: 'tokenString'
  },
  nested: {
    iconType: 'tokenNested'
  }
};

/**
 * Field token icon used across the app
 */
function FieldIcon(_ref) {
  var type = _ref.type,
    label = _ref.label,
    _ref$size = _ref.size,
    size = _ref$size === void 0 ? 's' : _ref$size,
    scripted = _ref.scripted,
    className = _ref.className,
    rest = _objectWithoutProperties(_ref, _excluded);
  var token = typeToEuiIconMap[type] || defaultIcon;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiToken"], _extends({}, token, {
    className: classnames__WEBPACK_IMPORTED_MODULE_1___default()('osdFieldIcon', className),
    "aria-label": label || type,
    title: label || type,
    size: size,
    fill: scripted ? 'dark' : undefined
  }, rest));
}

/***/ }),

/***/ "./public/field_icon/index.ts":
/*!************************************!*\
  !*** ./public/field_icon/index.ts ***!
  \************************************/
/*! exports provided: typeToEuiIconMap, FieldIcon */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _field_icon__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./field_icon */ "./public/field_icon/field_icon.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "typeToEuiIconMap", function() { return _field_icon__WEBPACK_IMPORTED_MODULE_0__["typeToEuiIconMap"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FieldIcon", function() { return _field_icon__WEBPACK_IMPORTED_MODULE_0__["FieldIcon"]; });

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

/***/ "./public/index.ts":
/*!*************************!*\
  !*** ./public/index.ts ***!
  \*************************/
/*! exports provided: CodeEditor, ExitFullScreenButton, ExitFullScreenButtonProps, context, createOpenSearchDashboardsReactContext, OpenSearchDashboardsContextProvider, useOpenSearchDashboards, withOpenSearchDashboards, UseOpenSearchDashboards, OpenSearchDashboardsReactContext, OpenSearchDashboardsReactContextValue, OpenSearchDashboardsServices, OverviewPageFooter, OverviewPageHeader, createReactOverlays, useUiSetting, useUiSetting$, typeToEuiIconMap, FieldIcon, SIZES, FieldButton, TableListView, Panel, PanelsContainer, reactRouterNavigate, reactRouterOnClickHandler, ValidatedDualRange, Value, createNotifications, Markdown, MarkdownSimple, reactToUiComponent, uiToReactComponent, useUrlTracker, toMountPoint, MountPointPortal, RedirectAppLinks, plugin */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "plugin", function() { return plugin; });
/* harmony import */ var _code_editor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./code_editor */ "./public/code_editor/index.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "CodeEditor", function() { return _code_editor__WEBPACK_IMPORTED_MODULE_0__["CodeEditor"]; });

/* harmony import */ var _exit_full_screen_button__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./exit_full_screen_button */ "./public/exit_full_screen_button/index.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExitFullScreenButton", function() { return _exit_full_screen_button__WEBPACK_IMPORTED_MODULE_1__["ExitFullScreenButton"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ExitFullScreenButtonProps", function() { return _exit_full_screen_button__WEBPACK_IMPORTED_MODULE_1__["ExitFullScreenButtonProps"]; });

/* harmony import */ var _context__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./context */ "./public/context/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "context", function() { return _context__WEBPACK_IMPORTED_MODULE_2__["context"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createOpenSearchDashboardsReactContext", function() { return _context__WEBPACK_IMPORTED_MODULE_2__["createOpenSearchDashboardsReactContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsContextProvider", function() { return _context__WEBPACK_IMPORTED_MODULE_2__["OpenSearchDashboardsContextProvider"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "useOpenSearchDashboards", function() { return _context__WEBPACK_IMPORTED_MODULE_2__["useOpenSearchDashboards"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "withOpenSearchDashboards", function() { return _context__WEBPACK_IMPORTED_MODULE_2__["withOpenSearchDashboards"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "UseOpenSearchDashboards", function() { return _context__WEBPACK_IMPORTED_MODULE_2__["UseOpenSearchDashboards"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsReactContext", function() { return _context__WEBPACK_IMPORTED_MODULE_2__["OpenSearchDashboardsReactContext"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsReactContextValue", function() { return _context__WEBPACK_IMPORTED_MODULE_2__["OpenSearchDashboardsReactContextValue"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsServices", function() { return _context__WEBPACK_IMPORTED_MODULE_2__["OpenSearchDashboardsServices"]; });

/* harmony import */ var _overview_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./overview_page */ "./public/overview_page/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OverviewPageFooter", function() { return _overview_page__WEBPACK_IMPORTED_MODULE_3__["OverviewPageFooter"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OverviewPageHeader", function() { return _overview_page__WEBPACK_IMPORTED_MODULE_3__["OverviewPageHeader"]; });

/* harmony import */ var _overlays__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./overlays */ "./public/overlays/index.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createReactOverlays", function() { return _overlays__WEBPACK_IMPORTED_MODULE_4__["createReactOverlays"]; });

/* harmony import */ var _ui_settings__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./ui_settings */ "./public/ui_settings/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "useUiSetting", function() { return _ui_settings__WEBPACK_IMPORTED_MODULE_5__["useUiSetting"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "useUiSetting$", function() { return _ui_settings__WEBPACK_IMPORTED_MODULE_5__["useUiSetting$"]; });

/* harmony import */ var _field_icon__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./field_icon */ "./public/field_icon/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "typeToEuiIconMap", function() { return _field_icon__WEBPACK_IMPORTED_MODULE_6__["typeToEuiIconMap"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FieldIcon", function() { return _field_icon__WEBPACK_IMPORTED_MODULE_6__["FieldIcon"]; });

/* harmony import */ var _field_button__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./field_button */ "./public/field_button/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SIZES", function() { return _field_button__WEBPACK_IMPORTED_MODULE_7__["SIZES"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FieldButton", function() { return _field_button__WEBPACK_IMPORTED_MODULE_7__["FieldButton"]; });

/* harmony import */ var _table_list_view__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./table_list_view */ "./public/table_list_view/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TableListView", function() { return _table_list_view__WEBPACK_IMPORTED_MODULE_8__["TableListView"]; });

/* harmony import */ var _split_panel__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./split_panel */ "./public/split_panel/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Panel", function() { return _split_panel__WEBPACK_IMPORTED_MODULE_9__["Panel"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PanelsContainer", function() { return _split_panel__WEBPACK_IMPORTED_MODULE_9__["PanelsContainer"]; });

/* harmony import */ var _react_router_navigate__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./react_router_navigate */ "./public/react_router_navigate/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "reactRouterNavigate", function() { return _react_router_navigate__WEBPACK_IMPORTED_MODULE_10__["reactRouterNavigate"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "reactRouterOnClickHandler", function() { return _react_router_navigate__WEBPACK_IMPORTED_MODULE_10__["reactRouterOnClickHandler"]; });

/* harmony import */ var _validated_range__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./validated_range */ "./public/validated_range/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ValidatedDualRange", function() { return _validated_range__WEBPACK_IMPORTED_MODULE_11__["ValidatedDualRange"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Value", function() { return _validated_range__WEBPACK_IMPORTED_MODULE_11__["Value"]; });

/* harmony import */ var _notifications__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./notifications */ "./public/notifications/index.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createNotifications", function() { return _notifications__WEBPACK_IMPORTED_MODULE_12__["createNotifications"]; });

/* harmony import */ var _markdown__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./markdown */ "./public/markdown/index.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Markdown", function() { return _markdown__WEBPACK_IMPORTED_MODULE_13__["Markdown"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "MarkdownSimple", function() { return _markdown__WEBPACK_IMPORTED_MODULE_13__["MarkdownSimple"]; });

/* harmony import */ var _adapters__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./adapters */ "./public/adapters/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "reactToUiComponent", function() { return _adapters__WEBPACK_IMPORTED_MODULE_14__["reactToUiComponent"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "uiToReactComponent", function() { return _adapters__WEBPACK_IMPORTED_MODULE_14__["uiToReactComponent"]; });

/* harmony import */ var _use_url_tracker__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./use_url_tracker */ "./public/use_url_tracker/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "useUrlTracker", function() { return _use_url_tracker__WEBPACK_IMPORTED_MODULE_15__["useUrlTracker"]; });

/* harmony import */ var _util__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./util */ "./public/util/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "toMountPoint", function() { return _util__WEBPACK_IMPORTED_MODULE_16__["toMountPoint"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "MountPointPortal", function() { return _util__WEBPACK_IMPORTED_MODULE_16__["MountPointPortal"]; });

/* harmony import */ var _app_links__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./app_links */ "./public/app_links/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "RedirectAppLinks", function() { return _app_links__WEBPACK_IMPORTED_MODULE_17__["RedirectAppLinks"]; });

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




















/** Custom branding configurations for opensearch dashboards react plugin */

/** dummy plugin, we just want opensearchDashboardsReact to have its own bundle */
function plugin() {
  return new ( /*#__PURE__*/function () {
    function OpenSearchDashboardsReactPlugin() {
      _classCallCheck(this, OpenSearchDashboardsReactPlugin);
    }
    _createClass(OpenSearchDashboardsReactPlugin, [{
      key: "setup",
      value: function setup() {}
    }, {
      key: "start",
      value: function start() {}
    }]);
    return OpenSearchDashboardsReactPlugin;
  }())();
}

/***/ }),

/***/ "./public/markdown/index.tsx":
/*!***********************************!*\
  !*** ./public/markdown/index.tsx ***!
  \***********************************/
/*! exports provided: MarkdownSimple, Markdown */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MarkdownSimple", function() { return MarkdownSimple; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Markdown", function() { return Markdown; });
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



var Fallback = function Fallback() {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiDelayRender"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiLoadingContent"], {
    lines: 3
  }));
};
var LazyMarkdownSimple = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.lazy(function () {
  return Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(1), __webpack_require__.e(6)]).then(__webpack_require__.bind(null, /*! ./markdown_simple */ "./public/markdown/markdown_simple.tsx"));
});
var MarkdownSimple = function MarkdownSimple(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Suspense, {
    fallback: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(Fallback, null)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(LazyMarkdownSimple, props));
};
var LazyMarkdown = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.lazy(function () {
  return Promise.all(/*! import() */[__webpack_require__.e(2), __webpack_require__.e(5)]).then(__webpack_require__.bind(null, /*! ./markdown */ "./public/markdown/markdown.tsx"));
});
var Markdown = function Markdown(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Suspense, {
    fallback: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(Fallback, null)
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(LazyMarkdown, props));
};

/***/ }),

/***/ "./public/notifications/create_notifications.tsx":
/*!*******************************************************!*\
  !*** ./public/notifications/create_notifications.tsx ***!
  \*******************************************************/
/*! exports provided: createNotifications */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createNotifications", function() { return createNotifications; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _util__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../util */ "./public/util/index.ts");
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



var createNotifications = function createNotifications(services) {
  var show = function show(_ref) {
    var title = _ref.title,
      body = _ref.body,
      color = _ref.color,
      iconType = _ref.iconType,
      toastLifeTimeMs = _ref.toastLifeTimeMs,
      onClose = _ref.onClose;
    if (!services.notifications) {
      throw new TypeError('Could not show notification as notifications service is not available.');
    }
    services.notifications.toasts.add({
      title: Object(_util__WEBPACK_IMPORTED_MODULE_1__["toMountPoint"])(title),
      text: Object(_util__WEBPACK_IMPORTED_MODULE_1__["toMountPoint"])( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, body || null)),
      color: color,
      iconType: iconType,
      toastLifeTimeMs: toastLifeTimeMs,
      onClose: onClose
    });
  };
  var success = function success(input) {
    return show(_objectSpread({
      color: 'success',
      iconType: 'check'
    }, input));
  };
  var warning = function warning(input) {
    return show(_objectSpread({
      color: 'warning',
      iconType: 'help'
    }, input));
  };
  var danger = function danger(input) {
    return show(_objectSpread({
      color: 'danger',
      iconType: 'alert'
    }, input));
  };
  var notifications = {
    toasts: {
      show: show,
      success: success,
      warning: warning,
      danger: danger
    }
  };
  return notifications;
};

/***/ }),

/***/ "./public/notifications/index.tsx":
/*!****************************************!*\
  !*** ./public/notifications/index.tsx ***!
  \****************************************/
/*! exports provided: createNotifications */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./types */ "./public/notifications/types.ts");
/* empty/unused harmony star reexport *//* harmony import */ var _create_notifications__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./create_notifications */ "./public/notifications/create_notifications.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createNotifications", function() { return _create_notifications__WEBPACK_IMPORTED_MODULE_1__["createNotifications"]; });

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

/***/ "./public/notifications/types.ts":
/*!***************************************!*\
  !*** ./public/notifications/types.ts ***!
  \***************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./public/overlays/create_react_overlays.tsx":
/*!***************************************************!*\
  !*** ./public/overlays/create_react_overlays.tsx ***!
  \***************************************************/
/*! exports provided: createReactOverlays */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createReactOverlays", function() { return createReactOverlays; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _util__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../util */ "./public/util/index.ts");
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



var createReactOverlays = function createReactOverlays(services) {
  var checkCoreService = function checkCoreService() {
    if (!services.overlays) {
      throw new TypeError('Could not show overlay as overlays service is not available.');
    }
  };
  var openFlyout = function openFlyout(node, options) {
    checkCoreService();
    return services.overlays.openFlyout(Object(_util__WEBPACK_IMPORTED_MODULE_1__["toMountPoint"])( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, node)), options);
  };
  var openModal = function openModal(node, options) {
    checkCoreService();
    return services.overlays.openModal(Object(_util__WEBPACK_IMPORTED_MODULE_1__["toMountPoint"])( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0__["createElement"](react__WEBPACK_IMPORTED_MODULE_0__["Fragment"], null, node)), options);
  };
  var sidecar = function sidecar() {
    checkCoreService();
    return services.overlays.sidecar;
  };
  var overlays = {
    openFlyout: openFlyout,
    openModal: openModal,
    sidecar: sidecar
  };
  return overlays;
};

/***/ }),

/***/ "./public/overlays/index.tsx":
/*!***********************************!*\
  !*** ./public/overlays/index.tsx ***!
  \***********************************/
/*! exports provided: createReactOverlays */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./types */ "./public/overlays/types.ts");
/* empty/unused harmony star reexport *//* harmony import */ var _create_react_overlays__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./create_react_overlays */ "./public/overlays/create_react_overlays.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createReactOverlays", function() { return _create_react_overlays__WEBPACK_IMPORTED_MODULE_1__["createReactOverlays"]; });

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

/***/ "./public/overlays/types.ts":
/*!**********************************!*\
  !*** ./public/overlays/types.ts ***!
  \**********************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./public/overview_page/index.ts":
/*!***************************************!*\
  !*** ./public/overview_page/index.ts ***!
  \***************************************/
/*! exports provided: OverviewPageFooter, OverviewPageHeader */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _overview_page_footer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./overview_page_footer */ "./public/overview_page/overview_page_footer/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OverviewPageFooter", function() { return _overview_page_footer__WEBPACK_IMPORTED_MODULE_0__["OverviewPageFooter"]; });

/* harmony import */ var _overview_page_header__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./overview_page_header */ "./public/overview_page/overview_page_header/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OverviewPageHeader", function() { return _overview_page_header__WEBPACK_IMPORTED_MODULE_1__["OverviewPageHeader"]; });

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

/***/ "./public/overview_page/overview_page_footer/index.ts":
/*!************************************************************!*\
  !*** ./public/overview_page/overview_page_footer/index.ts ***!
  \************************************************************/
/*! exports provided: OverviewPageFooter */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _overview_page_footer__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./overview_page_footer */ "./public/overview_page/overview_page_footer/overview_page_footer.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OverviewPageFooter", function() { return _overview_page_footer__WEBPACK_IMPORTED_MODULE_0__["OverviewPageFooter"]; });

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

/***/ "./public/overview_page/overview_page_footer/overview_page_footer.tsx":
/*!****************************************************************************!*\
  !*** ./public/overview_page/overview_page_footer/overview_page_footer.tsx ***!
  \****************************************************************************/
/*! exports provided: OverviewPageFooter */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "OverviewPageFooter", function() { return OverviewPageFooter; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _app_links__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../app_links */ "./public/app_links/index.ts");
/* harmony import */ var _context__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../context */ "./public/context/index.ts");
/* harmony import */ var _ui_settings__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../ui_settings */ "./public/ui_settings/index.ts");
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








var OverviewPageFooter = function OverviewPageFooter(_ref) {
  var _application$capabili;
  var addBasePath = _ref.addBasePath,
    path = _ref.path;
  var _useUiSetting$ = Object(_ui_settings__WEBPACK_IMPORTED_MODULE_6__["useUiSetting$"])('defaultRoute'),
    _useUiSetting$2 = _slicedToArray(_useUiSetting$, 2),
    defaultRoute = _useUiSetting$2[0],
    setDefaultRoute = _useUiSetting$2[1];
  var _useOpenSearchDashboa = Object(_context__WEBPACK_IMPORTED_MODULE_5__["useOpenSearchDashboards"])(),
    _useOpenSearchDashboa2 = _useOpenSearchDashboa.services,
    application = _useOpenSearchDashboa2.application,
    toasts = _useOpenSearchDashboa2.notifications.toasts;
  var _ref2 = (_application$capabili = application.capabilities.advancedSettings) !== null && _application$capabili !== void 0 ? _application$capabili : {},
    show = _ref2.show,
    save = _ref2.save;
  var isAdvancedSettingsEnabled = show && save;
  var defaultRoutebutton = defaultRoute === path ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_app_links__WEBPACK_IMPORTED_MODULE_4__["RedirectAppLinks"], {
    application: application
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonEmpty"], {
    className: "osdOverviewPageFooter__button",
    flush: "both",
    href: addBasePath('/app/management/opensearch-dashboards/settings#defaultRoute'),
    iconType: "home",
    size: "xs"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
    id: "opensearch-dashboards-react.pageFooter.changeHomeRouteLink",
    defaultMessage: "Display a different page on log in"
  }))) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonEmpty"], {
    className: "osdOverviewPageFooter__button",
    flush: "both",
    iconType: "home",
    onClick: function onClick() {
      setDefaultRoute(path);
      toasts.addSuccess({
        title: _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('opensearch-dashboards-react.pageFooter.changeDefaultRouteSuccessToast', {
          defaultMessage: 'Landing page updated'
        })
      });
    },
    size: "xs"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
    id: "opensearch-dashboards-react.pageFooter.makeDefaultRouteLink",
    defaultMessage: "Make this my landing page"
  }));
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("footer", {
    className: "osdOverviewPageFooter"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], {
    justifyContent: "spaceBetween"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", null, isAdvancedSettingsEnabled ? defaultRoutebutton : null)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_app_links__WEBPACK_IMPORTED_MODULE_4__["RedirectAppLinks"], {
    application: application
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonEmpty"], {
    className: "osdOverviewPageFooter__button",
    "data-test-subj": "allPlugins",
    flush: "both",
    href: addBasePath('/app/home#/feature_directory'),
    iconType: "apps",
    size: "xs"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
    id: "opensearch-dashboards-react.pageFooter.appDirectoryButtonLabel",
    defaultMessage: "View app directory"
  })))))));
};

/***/ }),

/***/ "./public/overview_page/overview_page_header/index.scss":
/*!**************************************************************!*\
  !*** ./public/overview_page/overview_page_header/index.scss ***!
  \**************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {


switch (window.__osdThemeTag__) {
  case 'v7dark':
    return __webpack_require__(/*! ./index.scss?v7dark */ "./public/overview_page/overview_page_header/index.scss?v7dark");

  case 'v7light':
    return __webpack_require__(/*! ./index.scss?v7light */ "./public/overview_page/overview_page_header/index.scss?v7light");

  case 'v8dark':
    return __webpack_require__(/*! ./index.scss?v8dark */ "./public/overview_page/overview_page_header/index.scss?v8dark");

  case 'v8light':
    return __webpack_require__(/*! ./index.scss?v8light */ "./public/overview_page/overview_page_header/index.scss?v8light");
}

/***/ }),

/***/ "./public/overview_page/overview_page_header/index.scss?v7dark":
/*!*********************************************************************!*\
  !*** ./public/overview_page/overview_page_header/index.scss?v7dark ***!
  \*********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-0-1!../../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-0-2!../../../../../../node_modules/comment-stripper??ref--6-oneOf-0-3!../../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-0-4!./index.scss?v7dark */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/overview_page/overview_page_header/index.scss?v7dark");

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

/***/ "./public/overview_page/overview_page_header/index.scss?v7light":
/*!**********************************************************************!*\
  !*** ./public/overview_page/overview_page_header/index.scss?v7light ***!
  \**********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-1-2!../../../../../../node_modules/comment-stripper??ref--6-oneOf-1-3!../../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-1-4!./index.scss?v7light */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/overview_page/overview_page_header/index.scss?v7light");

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

/***/ "./public/overview_page/overview_page_header/index.scss?v8dark":
/*!*********************************************************************!*\
  !*** ./public/overview_page/overview_page_header/index.scss?v8dark ***!
  \*********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-2-1!../../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-2-2!../../../../../../node_modules/comment-stripper??ref--6-oneOf-2-3!../../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-2-4!./index.scss?v8dark */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/overview_page/overview_page_header/index.scss?v8dark");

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

/***/ "./public/overview_page/overview_page_header/index.scss?v8light":
/*!**********************************************************************!*\
  !*** ./public/overview_page/overview_page_header/index.scss?v8light ***!
  \**********************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

var api = __webpack_require__(/*! ../../../../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ "../../../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js");
            var content = __webpack_require__(/*! !../../../../../../node_modules/css-loader/dist/cjs.js??ref--6-oneOf-3-1!../../../../../../node_modules/postcss-loader/dist/cjs.js??ref--6-oneOf-3-2!../../../../../../node_modules/comment-stripper??ref--6-oneOf-3-3!../../../../../../node_modules/sass-loader/dist/cjs.js??ref--6-oneOf-3-4!./index.scss?v8light */ "../../../node_modules/css-loader/dist/cjs.js?!../../../node_modules/postcss-loader/dist/cjs.js?!../../../node_modules/comment-stripper/index.js?!../../../node_modules/sass-loader/dist/cjs.js?!./public/overview_page/overview_page_header/index.scss?v8light");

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

/***/ "./public/overview_page/overview_page_header/index.ts":
/*!************************************************************!*\
  !*** ./public/overview_page/overview_page_header/index.ts ***!
  \************************************************************/
/*! exports provided: OverviewPageHeader */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _overview_page_header__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./overview_page_header */ "./public/overview_page/overview_page_header/overview_page_header.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "OverviewPageHeader", function() { return _overview_page_header__WEBPACK_IMPORTED_MODULE_0__["OverviewPageHeader"]; });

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

/***/ "./public/overview_page/overview_page_header/overview_page_header.tsx":
/*!****************************************************************************!*\
  !*** ./public/overview_page/overview_page_header/overview_page_header.tsx ***!
  \****************************************************************************/
/*! exports provided: OverviewPageHeader */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "OverviewPageHeader", function() { return OverviewPageHeader; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _app_links__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../app_links */ "./public/app_links/index.ts");
/* harmony import */ var _context__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../context */ "./public/context/index.ts");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./index.scss */ "./public/overview_page/overview_page_header/index.scss");
/* harmony import */ var _index_scss__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_index_scss__WEBPACK_IMPORTED_MODULE_5__);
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







var OverviewPageHeader = function OverviewPageHeader(_ref) {
  var hideToolbar = _ref.hideToolbar,
    _ref$showIcon = _ref.showIcon,
    showIcon = _ref$showIcon === void 0 ? false : _ref$showIcon,
    overlap = _ref.overlap,
    showDevToolsLink = _ref.showDevToolsLink,
    showManagementLink = _ref.showManagementLink,
    title = _ref.title,
    addBasePath = _ref.addBasePath,
    logos = _ref.logos;
  var _useOpenSearchDashboa = Object(_context__WEBPACK_IMPORTED_MODULE_4__["useOpenSearchDashboards"])(),
    application = _useOpenSearchDashboa.services.application;
  var _application$capabili = application.capabilities.navLinks,
    isManagementEnabled = _application$capabili.management,
    isDevToolsEnabled = _application$capabili.dev_tools;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("header", {
    className: "osdOverviewPageHeader ".concat(overlap ? 'osdOverviewPageHeader--hasOverlap' : 'osdOverviewPageHeader--noOverlap')
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: "osdOverviewPageHeader__inner"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], {
    gutterSize: "m",
    responsive: false
  }, showIcon && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiIcon"], {
    size: "xxl",
    type: logos.Mark.url,
    "data-test-subj": "osdOverviewPageHeaderLogo",
    "data-test-logo": logos.Mark.url
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiTitle"], {
    size: "m"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h1", {
    id: "osdOverviewPageHeader__title"
  }, title))))), !hideToolbar && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], {
    className: "osdOverviewPageHeader__actions",
    responsive: false,
    wrap: true
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    className: "osdOverviewPageHeader__actionItem",
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_app_links__WEBPACK_IMPORTED_MODULE_3__["RedirectAppLinks"], {
    application: application
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonEmpty"], {
    className: "osdOverviewPageHeader__actionButton",
    flush: "both",
    href: addBasePath('/app/home#/tutorial_directory'),
    iconType: "indexOpen"
  }, _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('opensearch-dashboards-react.osdOverviewPageHeader.addDataButtonLabel', {
    defaultMessage: 'Add data'
  })))), showManagementLink && isManagementEnabled ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    className: "osdOverviewPageHeader__actionItem",
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_app_links__WEBPACK_IMPORTED_MODULE_3__["RedirectAppLinks"], {
    application: application
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonEmpty"], {
    className: "osdOverviewPageHeader__actionButton",
    flush: "both",
    iconType: "gear",
    href: addBasePath('/app/management')
  }, _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('opensearch-dashboards-react.osdOverviewPageHeader.stackManagementButtonLabel', {
    defaultMessage: 'Manage'
  })))) : null, showDevToolsLink && isDevToolsEnabled ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    className: "osdOverviewPageHeader__actionItem",
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_app_links__WEBPACK_IMPORTED_MODULE_3__["RedirectAppLinks"], {
    application: application
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonEmpty"], {
    className: "osdOverviewPageHeader__actionButton",
    flush: "both",
    iconType: "wrench",
    href: addBasePath('/app/dev_tools#/console')
  }, _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('opensearch-dashboards-react.osdOverviewPageHeader.devToolsButtonLabel', {
    defaultMessage: 'Dev tools'
  })))) : null)))));
};

/***/ }),

/***/ "./public/react_router_navigate/index.ts":
/*!***********************************************!*\
  !*** ./public/react_router_navigate/index.ts ***!
  \***********************************************/
/*! exports provided: reactRouterNavigate, reactRouterOnClickHandler */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _react_router_navigate__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./react_router_navigate */ "./public/react_router_navigate/react_router_navigate.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "reactRouterNavigate", function() { return _react_router_navigate__WEBPACK_IMPORTED_MODULE_0__["reactRouterNavigate"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "reactRouterOnClickHandler", function() { return _react_router_navigate__WEBPACK_IMPORTED_MODULE_0__["reactRouterOnClickHandler"]; });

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

/***/ "./public/react_router_navigate/react_router_navigate.tsx":
/*!****************************************************************!*\
  !*** ./public/react_router_navigate/react_router_navigate.tsx ***!
  \****************************************************************/
/*! exports provided: toLocationObject, reactRouterNavigate, reactRouterOnClickHandler */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "toLocationObject", function() { return toLocationObject; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "reactRouterNavigate", function() { return reactRouterNavigate; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "reactRouterOnClickHandler", function() { return reactRouterOnClickHandler; });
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

var isModifiedEvent = function isModifiedEvent(event) {
  return !!(event.metaKey || event.altKey || event.ctrlKey || event.shiftKey);
};
var isLeftClickEvent = function isLeftClickEvent(event) {
  return event.button === 0;
};
var toLocationObject = function toLocationObject(to) {
  return typeof to === 'string' ? {
    pathname: to
  } : to;
};
var reactRouterNavigate = function reactRouterNavigate(history, to, onClickCallback) {
  return {
    href: history.createHref(toLocationObject(to)),
    onClick: reactRouterOnClickHandler(history, toLocationObject(to), onClickCallback)
  };
};
var reactRouterOnClickHandler = function reactRouterOnClickHandler(history, to, onClickCallback) {
  return function (event) {
    if (onClickCallback) {
      onClickCallback(event);
    }
    if (event.defaultPrevented) {
      return;
    }
    if (event.target.getAttribute('target')) {
      return;
    }
    if (isModifiedEvent(event) || !isLeftClickEvent(event)) {
      return;
    }

    // prevents page reload
    event.preventDefault();
    history.push(toLocationObject(to));
  };
};

/***/ }),

/***/ "./public/split_panel/components/resizer.tsx":
/*!***************************************************!*\
  !*** ./public/split_panel/components/resizer.tsx ***!
  \***************************************************/
/*! exports provided: Resizer */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Resizer", function() { return Resizer; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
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




function Resizer(props) {
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("button", _extends({}, props, {
    "data-test-subj": "splitPanelResizer",
    "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('opensearch-dashboards-react.splitPanel.adjustPanelSizeAriaLabel', {
      defaultMessage: 'Press left/right to adjust panels size'
    })
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiIcon"], {
    type: "grabHorizontal"
  }));
}

/***/ }),

/***/ "./public/split_panel/containers/panel.tsx":
/*!*************************************************!*\
  !*** ./public/split_panel/containers/panel.tsx ***!
  \*************************************************/
/*! exports provided: Panel */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Panel", function() { return Panel; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _context__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../context */ "./public/split_panel/context.tsx");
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



function Panel(_ref) {
  var children = _ref.children,
    className = _ref.className,
    _ref$initialWidth = _ref.initialWidth,
    initialWidth = _ref$initialWidth === void 0 ? 100 : _ref$initialWidth,
    _ref$style = _ref.style,
    style = _ref$style === void 0 ? {} : _ref$style;
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])("".concat(initialWidth, "%")),
    _useState2 = _slicedToArray(_useState, 2),
    width = _useState2[0],
    _setWidth = _useState2[1];
  var _usePanelContext = Object(_context__WEBPACK_IMPORTED_MODULE_1__["usePanelContext"])(),
    registry = _usePanelContext.registry;
  var divRef = Object(react__WEBPACK_IMPORTED_MODULE_0__["useRef"])(null);
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(function () {
    registry.registerPanel({
      width: initialWidth,
      setWidth: function setWidth(value) {
        _setWidth(value + '%');
        this.width = value;
      },
      getWidth: function getWidth() {
        return divRef.current.getBoundingClientRect().width;
      }
    });
  }, [initialWidth, registry]);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: className,
    ref: divRef,
    style: _objectSpread(_objectSpread({}, style), {}, {
      width: width,
      display: 'flex'
    })
  }, children);
}

/***/ }),

/***/ "./public/split_panel/containers/panel_container.tsx":
/*!***********************************************************!*\
  !*** ./public/split_panel/containers/panel_container.tsx ***!
  \***********************************************************/
/*! exports provided: PanelsContainer */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PanelsContainer", function() { return PanelsContainer; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _context__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../context */ "./public/split_panel/context.tsx");
/* harmony import */ var _components_resizer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/resizer */ "./public/split_panel/components/resizer.tsx");
/* harmony import */ var _registry__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../registry */ "./public/split_panel/registry.ts");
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






var initialState = {
  isDragging: false,
  currentResizerPos: -1
};
var pxToPercent = function pxToPercent(proportion, whole) {
  return proportion / whole * 100;
};
function PanelsContainer(_ref) {
  var children = _ref.children,
    className = _ref.className,
    onPanelWidthChange = _ref.onPanelWidthChange,
    resizerClassName = _ref.resizerClassName;
  var childrenArray = react__WEBPACK_IMPORTED_MODULE_0__["Children"].toArray(children);
  var _childrenArray = _slicedToArray(childrenArray, 2),
    firstChild = _childrenArray[0],
    secondChild = _childrenArray[1];
  var registryRef = Object(react__WEBPACK_IMPORTED_MODULE_0__["useRef"])(new _registry__WEBPACK_IMPORTED_MODULE_4__["PanelRegistry"]());
  var containerRef = Object(react__WEBPACK_IMPORTED_MODULE_0__["useRef"])(null);
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(initialState),
    _useState2 = _slicedToArray(_useState, 2),
    state = _useState2[0],
    setState = _useState2[1];
  var getContainerWidth = function getContainerWidth() {
    return containerRef.current.getBoundingClientRect().width;
  };
  var handleMouseDown = Object(react__WEBPACK_IMPORTED_MODULE_0__["useCallback"])(function (event) {
    setState(_objectSpread(_objectSpread({}, state), {}, {
      isDragging: true,
      currentResizerPos: event.clientX
    }));
  }, [state]);
  var handleKeyDown = Object(react__WEBPACK_IMPORTED_MODULE_0__["useCallback"])(function (ev) {
    var key = ev.key;
    if (key === _elastic_eui__WEBPACK_IMPORTED_MODULE_1__["keys"].ARROW_LEFT || key === _elastic_eui__WEBPACK_IMPORTED_MODULE_1__["keys"].ARROW_RIGHT) {
      ev.preventDefault();
      var registry = registryRef.current;
      var _registry$getPanels = registry.getPanels(),
        _registry$getPanels2 = _slicedToArray(_registry$getPanels, 2),
        left = _registry$getPanels2[0],
        right = _registry$getPanels2[1];
      var leftPercent = left.width - (key === _elastic_eui__WEBPACK_IMPORTED_MODULE_1__["keys"].ARROW_LEFT ? 1 : -1);
      var rightPercent = right.width - (key === _elastic_eui__WEBPACK_IMPORTED_MODULE_1__["keys"].ARROW_RIGHT ? 1 : -1);
      left.setWidth(leftPercent);
      right.setWidth(rightPercent);
      if (onPanelWidthChange) {
        onPanelWidthChange([leftPercent, rightPercent]);
      }
    }
  }, [onPanelWidthChange]);
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(function () {
    if (true) {
      // For now we only support bi-split
      if (childrenArray.length > 2) {
        // eslint-disable-next-line no-console
        console.warn('[Split Panels Container] Detected more than two children; ignoring additional children.');
      }
    }
  }, [childrenArray.length]);
  var childrenWithResizer = [firstChild, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_components_resizer__WEBPACK_IMPORTED_MODULE_3__["Resizer"], {
    key: 'resizer',
    className: resizerClassName,
    onKeyDown: handleKeyDown,
    onMouseDown: handleMouseDown
  }), secondChild];
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_context__WEBPACK_IMPORTED_MODULE_2__["PanelContextProvider"], {
    registry: registryRef.current
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    className: className,
    ref: containerRef,
    style: {
      display: 'flex',
      height: '100%',
      width: '100%'
    },
    onMouseMove: function onMouseMove(event) {
      if (state.isDragging) {
        var x = event.clientX;
        var registry = registryRef.current;
        var _registry$getPanels3 = registry.getPanels(),
          _registry$getPanels4 = _slicedToArray(_registry$getPanels3, 2),
          left = _registry$getPanels4[0],
          right = _registry$getPanels4[1];
        var delta = x - state.currentResizerPos;
        var containerWidth = getContainerWidth();
        var leftPercent = pxToPercent(left.getWidth() + delta, containerWidth);
        var rightPercent = pxToPercent(right.getWidth() - delta, containerWidth);
        left.setWidth(leftPercent);
        right.setWidth(rightPercent);
        if (onPanelWidthChange) {
          onPanelWidthChange([leftPercent, rightPercent]);
        }
        setState(_objectSpread(_objectSpread({}, state), {}, {
          currentResizerPos: x
        }));
      }
    },
    onMouseUp: function onMouseUp() {
      setState(initialState);
    }
  }, childrenWithResizer));
}

/***/ }),

/***/ "./public/split_panel/context.tsx":
/*!****************************************!*\
  !*** ./public/split_panel/context.tsx ***!
  \****************************************/
/*! exports provided: PanelContextProvider, usePanelContext */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PanelContextProvider", function() { return PanelContextProvider; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "usePanelContext", function() { return usePanelContext; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _registry__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./registry */ "./public/split_panel/registry.ts");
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



var PanelContext = /*#__PURE__*/Object(react__WEBPACK_IMPORTED_MODULE_0__["createContext"])({
  registry: new _registry__WEBPACK_IMPORTED_MODULE_1__["PanelRegistry"]()
});
function PanelContextProvider(_ref) {
  var children = _ref.children,
    registry = _ref.registry;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(PanelContext.Provider, {
    value: {
      registry: registry
    }
  }, children);
}
var usePanelContext = function usePanelContext() {
  var context = Object(react__WEBPACK_IMPORTED_MODULE_0__["useContext"])(PanelContext);
  if (context === undefined) {
    throw new Error('usePanelContext must be used within a <PanelContextProvider />');
  }
  return context;
};

/***/ }),

/***/ "./public/split_panel/index.ts":
/*!*************************************!*\
  !*** ./public/split_panel/index.ts ***!
  \*************************************/
/*! exports provided: Panel, PanelsContainer */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _containers_panel__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./containers/panel */ "./public/split_panel/containers/panel.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Panel", function() { return _containers_panel__WEBPACK_IMPORTED_MODULE_0__["Panel"]; });

/* harmony import */ var _containers_panel_container__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./containers/panel_container */ "./public/split_panel/containers/panel_container.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "PanelsContainer", function() { return _containers_panel_container__WEBPACK_IMPORTED_MODULE_1__["PanelsContainer"]; });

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

/***/ "./public/split_panel/registry.ts":
/*!****************************************!*\
  !*** ./public/split_panel/registry.ts ***!
  \****************************************/
/*! exports provided: PanelRegistry */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PanelRegistry", function() { return PanelRegistry; });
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

var PanelRegistry = /*#__PURE__*/function () {
  function PanelRegistry() {
    _classCallCheck(this, PanelRegistry);
    _defineProperty(this, "panels", []);
  }
  _createClass(PanelRegistry, [{
    key: "registerPanel",
    value: function registerPanel(panel) {
      this.panels.push(panel);
    }
  }, {
    key: "getPanels",
    value: function getPanels() {
      return this.panels;
    }
  }]);
  return PanelRegistry;
}();

/***/ }),

/***/ "./public/table_list_view/index.ts":
/*!*****************************************!*\
  !*** ./public/table_list_view/index.ts ***!
  \*****************************************/
/*! exports provided: TableListView */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _table_list_view__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./table_list_view */ "./public/table_list_view/table_list_view.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TableListView", function() { return _table_list_view__WEBPACK_IMPORTED_MODULE_0__["TableListView"]; });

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

/***/ "./public/table_list_view/table_list_view.tsx":
/*!****************************************************!*\
  !*** ./public/table_list_view/table_list_view.tsx ***!
  \****************************************************/
/*! exports provided: TableListView, default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TableListView", function() { return TableListView; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _util__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../util */ "./public/util/index.ts");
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







// saved object client does not support sorting by title because title is only mapped as analyzed
// the legacy implementation got around this by pulling `listingLimit` items and doing client side sorting
// and not supporting server-side paging.
// This component does not try to tackle these problems (yet) and is just feature matching the legacy component
// TODO support server side sorting/paging once title and description are sortable on the server.
var TableListView = /*#__PURE__*/function (_React$Component) {
  _inherits(TableListView, _React$Component);
  var _super = _createSuper(TableListView);
  function TableListView(props) {
    var _this;
    _classCallCheck(this, TableListView);
    _this = _super.call(this, props);
    _defineProperty(_assertThisInitialized(_this), "pagination", {});
    _defineProperty(_assertThisInitialized(_this), "_isMounted", false);
    _defineProperty(_assertThisInitialized(_this), "debouncedFetch", Object(lodash__WEBPACK_IMPORTED_MODULE_3__["debounce"])( /*#__PURE__*/function () {
      var _ref = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(filter) {
        var response;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _context.prev = 0;
              _context.next = 3;
              return _this.props.findItems(filter);
            case 3:
              response = _context.sent;
              if (_this._isMounted) {
                _context.next = 6;
                break;
              }
              return _context.abrupt("return");
            case 6:
              // We need this check to handle the case where search results come back in a different
              // order than they were sent out. Only load results for the most recent search.
              // Also, in case filter is empty, items are being pre-sorted alphabetically.
              if (filter === _this.state.filter) {
                _this.setState({
                  hasInitialFetchReturned: true,
                  isFetchingItems: false,
                  items: !filter ? Object(lodash__WEBPACK_IMPORTED_MODULE_3__["sortBy"])(response.hits, 'title') : response.hits,
                  totalItems: response.total,
                  showLimitError: response.total > _this.props.listingLimit
                });
              }
              _context.next = 12;
              break;
            case 9:
              _context.prev = 9;
              _context.t0 = _context["catch"](0);
              _this.setState({
                hasInitialFetchReturned: true,
                isFetchingItems: false,
                items: [],
                totalItems: 0,
                showLimitError: false,
                fetchError: _context.t0
              });
            case 12:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [[0, 9]]);
      }));
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }(), 300));
    _defineProperty(_assertThisInitialized(_this), "fetchItems", function () {
      _this.setState({
        isFetchingItems: true,
        fetchError: undefined
      }, _this.debouncedFetch.bind(null, _this.state.filter));
    });
    _defineProperty(_assertThisInitialized(_this), "deleteSelectedItems", /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
      var itemsById;
      return _regeneratorRuntime().wrap(function _callee2$(_context2) {
        while (1) switch (_context2.prev = _context2.next) {
          case 0:
            if (!(_this.state.isDeletingItems || !_this.props.deleteItems)) {
              _context2.next = 2;
              break;
            }
            return _context2.abrupt("return");
          case 2:
            _this.setState({
              isDeletingItems: true
            });
            _context2.prev = 3;
            itemsById = Object(lodash__WEBPACK_IMPORTED_MODULE_3__["keyBy"])(_this.state.items, 'id');
            _context2.next = 7;
            return _this.props.deleteItems(_this.state.selectedIds.map(function (id) {
              return itemsById[id];
            }));
          case 7:
            _context2.next = 12;
            break;
          case 9:
            _context2.prev = 9;
            _context2.t0 = _context2["catch"](3);
            _this.props.toastNotifications.addDanger({
              title: Object(_util__WEBPACK_IMPORTED_MODULE_5__["toMountPoint"])( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
                id: "opensearch-dashboards-react.tableListView.listing.unableToDeleteDangerMessage",
                defaultMessage: "Unable to delete {entityName}(s)",
                values: {
                  entityName: _this.props.entityName
                }
              })),
              text: "".concat(_context2.t0)
            });
          case 12:
            _this.fetchItems();
            _this.setState({
              isDeletingItems: false,
              selectedIds: []
            });
            _this.closeDeleteModal();
          case 15:
          case "end":
            return _context2.stop();
        }
      }, _callee2, null, [[3, 9]]);
    })));
    _defineProperty(_assertThisInitialized(_this), "closeDeleteModal", function () {
      _this.setState({
        showDeleteModal: false
      });
    });
    _defineProperty(_assertThisInitialized(_this), "openDeleteModal", function () {
      _this.setState({
        showDeleteModal: true
      });
    });
    _this.pagination = {
      initialPageIndex: 0,
      initialPageSize: props.initialPageSize,
      pageSizeOptions: Object(lodash__WEBPACK_IMPORTED_MODULE_3__["uniq"])([10, 20, 50, props.initialPageSize]).sort()
    };
    _this.state = {
      items: [],
      totalItems: 0,
      hasInitialFetchReturned: false,
      isFetchingItems: false,
      isDeletingItems: false,
      showDeleteModal: false,
      showLimitError: false,
      filter: props.initialFilter,
      selectedIds: [],
      isCreatePopoverOpen: false
    };
    return _this;
  }
  _createClass(TableListView, [{
    key: "UNSAFE_componentWillMount",
    value: function UNSAFE_componentWillMount() {
      this._isMounted = true;
    }
  }, {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      this._isMounted = false;
      this.debouncedFetch.cancel();
    }
  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      this.fetchItems();
    }
  }, {
    key: "setFilter",
    value: function setFilter(_ref3) {
      var queryText = _ref3.queryText;
      // If the user is searching, we want to clear the sort order so that
      // results are ordered by Elasticsearch's relevance.
      this.setState({
        filter: queryText
      }, this.fetchItems);
    }
  }, {
    key: "hasNoItems",
    value: function hasNoItems() {
      return !this.state.isFetchingItems && this.state.items.length === 0 && !this.state.filter;
    }
  }, {
    key: "renderConfirmDeleteModal",
    value: function renderConfirmDeleteModal() {
      var deleteButton = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
        id: "opensearch-dashboards-react.tableListView.listing.deleteSelectedItemsConfirmModal.confirmButtonLabel",
        defaultMessage: "Delete"
      });
      if (this.state.isDeletingItems) {
        deleteButton = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
          id: "opensearch-dashboards-react.tableListView.listing.deleteSelectedItemsConfirmModal.confirmButtonLabelDeleting",
          defaultMessage: "Deleting"
        });
      }
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiConfirmModal"], {
        title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
          id: "opensearch-dashboards-react.tableListView.listing.deleteSelectedConfirmModal.title",
          defaultMessage: "Delete {itemCount} {entityName}?",
          values: {
            itemCount: this.state.selectedIds.length,
            entityName: this.state.selectedIds.length === 1 ? this.props.entityName : this.props.entityNamePlural
          }
        }),
        buttonColor: "danger",
        onCancel: this.closeDeleteModal,
        onConfirm: this.deleteSelectedItems,
        cancelButtonText: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
          id: "opensearch-dashboards-react.tableListView.listing.deleteSelectedItemsConfirmModal.cancelButtonLabel",
          defaultMessage: "Cancel"
        }),
        confirmButtonText: deleteButton,
        defaultFocusedButton: "cancel"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
        id: "opensearch-dashboards-react.tableListView.listing.deleteConfirmModalDescription",
        defaultMessage: "You can't recover deleted {entityNamePlural}.",
        values: {
          entityNamePlural: this.props.entityNamePlural
        }
      })));
    }
  }, {
    key: "renderListingLimitWarning",
    value: function renderListingLimitWarning() {
      if (this.state.showLimitError) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiCallOut"], {
          title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
            id: "opensearch-dashboards-react.tableListView.listing.listingLimitExceededTitle",
            defaultMessage: "Listing limit exceeded"
          }),
          color: "warning",
          iconType: "help"
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
          id: "opensearch-dashboards-react.tableListView.listing.listingLimitExceededDescription",
          defaultMessage: "You have {totalItems} {entityNamePlural}, but your {listingLimitText} setting prevents the table below from displaying more than {listingLimitValue}. You can change this setting under {advancedSettingsLink}.",
          values: {
            entityNamePlural: this.props.entityNamePlural,
            totalItems: this.state.totalItems,
            listingLimitValue: this.props.listingLimit,
            listingLimitText: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("strong", null, "listingLimit"),
            advancedSettingsLink: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiLink"], {
              href: "#/management/opensearch-dashboards/settings"
            }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
              id: "opensearch-dashboards-react.tableListView.listing.listingLimitExceeded.advancedSettingsLinkText",
              defaultMessage: "Advanced Settings"
            }))
          }
        }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiSpacer"], {
          size: "m"
        }));
      }
    }
  }, {
    key: "renderFetchError",
    value: function renderFetchError() {
      if (this.state.fetchError) {
        var _this$state$fetchErro;
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_0___default.a.Fragment, null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiCallOut"], {
          title: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
            id: "opensearch-dashboards-react.tableListView.listing.fetchErrorTitle",
            defaultMessage: "Fetching listing failed"
          }),
          color: "danger",
          iconType: "alert"
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
          id: "opensearch-dashboards-react.tableListView.listing.fetchErrorDescription",
          defaultMessage: "The {entityName} listing could not be fetched: {message}.",
          values: {
            entityName: this.props.entityName,
            message: ((_this$state$fetchErro = this.state.fetchError.body) === null || _this$state$fetchErro === void 0 ? void 0 : _this$state$fetchErro.message) || this.state.fetchError.message
          }
        }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiSpacer"], {
          size: "m"
        }));
      }
    }
  }, {
    key: "renderNoItemsMessage",
    value: function renderNoItemsMessage() {
      if (this.props.noItemsFragment) {
        return this.props.noItemsFragment;
      } else {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
          id: "opensearch-dashboards-react.tableListView.listing.noAvailableItemsMessage",
          defaultMessage: "No {entityNamePlural} available.",
          values: {
            entityNamePlural: this.props.entityNamePlural
          }
        });
      }
    }
  }, {
    key: "renderToolsLeft",
    value: function renderToolsLeft() {
      var _this2 = this;
      var selection = this.state.selectedIds;
      if (selection.length === 0) {
        return;
      }
      var onClick = function onClick() {
        _this2.openDeleteModal();
      };
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiButton"], {
        color: "danger",
        iconType: "trash",
        onClick: onClick,
        "data-test-subj": "deleteSelectedItems"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
        id: "opensearch-dashboards-react.tableListView.listing.deleteButtonMessage",
        defaultMessage: "Delete {itemCount} {entityName}",
        values: {
          itemCount: selection.length,
          entityName: selection.length === 1 ? this.props.entityName : this.props.entityNamePlural
        }
      }));
    }
  }, {
    key: "renderTable",
    value: function renderTable() {
      var _this3 = this;
      var selection = this.props.deleteItems ? {
        onSelectionChange: function onSelectionChange(obj) {
          _this3.setState({
            selectedIds: obj.map(function (item) {
              return item.id;
            }).filter(function (id) {
              return Boolean(id);
            })
          });
        }
      } : undefined;
      var actions = [{
        name: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('opensearch-dashboards-react.tableListView.listing.table.editActionName', {
          defaultMessage: 'Edit'
        }),
        description: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('opensearch-dashboards-react.tableListView.listing.table.editActionDescription', {
          defaultMessage: 'Edit'
        }),
        icon: 'pencil',
        type: 'icon',
        enabled: function enabled(_ref4) {
          var error = _ref4.error;
          return !error;
        },
        onClick: this.props.editItem
      }];
      var search = {
        onChange: this.setFilter.bind(this),
        toolsLeft: this.renderToolsLeft(),
        defaultQuery: this.state.filter,
        box: {
          incremental: true
        }
      };
      var columns = this.props.tableColumns.slice();
      if (this.props.editItem) {
        columns.push({
          name: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('opensearch-dashboards-react.tableListView.listing.table.actionTitle', {
            defaultMessage: 'Actions'
          }),
          width: '100px',
          actions: actions
        });
      }
      var noItemsMessage = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
        id: "opensearch-dashboards-react.tableListView.listing.noMatchedItemsMessage",
        defaultMessage: "No {entityNamePlural} matched your search.",
        values: {
          entityNamePlural: this.props.entityNamePlural
        }
      });
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiInMemoryTable"], {
        itemId: "id",
        items: this.state.items,
        columns: columns // EuiBasicTableColumn is stricter than Column
        ,
        pagination: this.pagination,
        loading: this.state.isFetchingItems,
        message: noItemsMessage,
        selection: selection,
        search: search,
        sorting: true,
        "data-test-subj": "itemsInMemTable"
      });
    }
  }, {
    key: "renderListingOrEmptyState",
    value: function renderListingOrEmptyState() {
      if (!this.state.fetchError && this.hasNoItems()) {
        return this.renderNoItemsMessage();
      }
      return this.renderListing();
    }
  }, {
    key: "renderListing",
    value: function renderListing() {
      var defaultCreateButton = this.props.createItem ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexItem"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiButton"], {
        onClick: this.props.createItem,
        "data-test-subj": "newItemButton",
        iconType: "plusInCircle",
        fill: true
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
        id: "opensearch-dashboards-react.tableListView.listing.createNewItemButtonLabel",
        defaultMessage: "Create {entityName}",
        values: {
          entityName: this.props.entityName
        }
      }))) : false;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", null, this.state.showDeleteModal && this.renderConfirmDeleteModal(), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexGroup"], {
        justifyContent: "spaceBetween",
        alignItems: "flexEnd",
        "data-test-subj": "top-nav"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexItem"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiTitle"], {
        size: "l"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("h1", {
        id: this.props.headingId
      }, this.props.tableListTitle))), this.props.createButton || defaultCreateButton), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiSpacer"], {
        size: "m"
      }), this.renderListingLimitWarning(), this.renderFetchError(), this.renderTable());
    }
  }, {
    key: "renderPageContent",
    value: function renderPageContent() {
      if (!this.state.hasInitialFetchReturned) {
        return;
      }
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiPageContent"], {
        horizontalPosition: "center"
      }, this.renderListingOrEmptyState());
    }
  }, {
    key: "render",
    value: function render() {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiPage"], {
        "data-test-subj": this.props.entityName + 'LandingPage',
        className: "itemListing__page",
        restrictWidth: true
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiPageBody"], {
        component: "main",
        "aria-labelledby": this.state.hasInitialFetchReturned ? this.props.headingId : undefined
      }, this.renderPageContent()));
    }
  }]);
  return TableListView;
}(react__WEBPACK_IMPORTED_MODULE_0___default.a.Component);


// eslint-disable-next-line import/no-default-export
/* harmony default export */ __webpack_exports__["default"] = (TableListView);

/***/ }),

/***/ "./public/ui_settings/index.ts":
/*!*************************************!*\
  !*** ./public/ui_settings/index.ts ***!
  \*************************************/
/*! exports provided: useUiSetting, useUiSetting$ */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _use_ui_setting__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./use_ui_setting */ "./public/ui_settings/use_ui_setting.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "useUiSetting", function() { return _use_ui_setting__WEBPACK_IMPORTED_MODULE_0__["useUiSetting"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "useUiSetting$", function() { return _use_ui_setting__WEBPACK_IMPORTED_MODULE_0__["useUiSetting$"]; });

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

/***/ "./public/ui_settings/use_ui_setting.ts":
/*!**********************************************!*\
  !*** ./public/ui_settings/use_ui_setting.ts ***!
  \**********************************************/
/*! exports provided: useUiSetting, useUiSetting$ */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "useUiSetting", function() { return useUiSetting; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "useUiSetting$", function() { return useUiSetting$; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_use_lib_useObservable__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-use/lib/useObservable */ "../../../node_modules/react-use/lib/useObservable.js");
/* harmony import */ var react_use_lib_useObservable__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_use_lib_useObservable__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _context__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../context */ "./public/context/index.ts");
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
 * Returns the current UI-settings value.
 *
 * Usage:
 *
 * ```js
 * const darkMode = useUiSetting('theme:darkMode');
 * ```
 */
var useUiSetting = function useUiSetting(key, defaultValue) {
  var _useOpenSearchDashboa = Object(_context__WEBPACK_IMPORTED_MODULE_2__["useOpenSearchDashboards"])(),
    services = _useOpenSearchDashboa.services;
  if (_typeof(services.uiSettings) !== 'object') {
    throw new TypeError('uiSettings service not available in opensearch-dashboards-react context.');
  }
  return services.uiSettings.get(key, defaultValue);
};
/**
 * Returns a 2-tuple, where first entry is the setting value and second is a
 * function to update the setting value.
 *
 * Synchronously returns the most current value of the setting and subscribes
 * to all subsequent updates, which will re-render your component on new values.
 *
 * Usage:
 *
 * ```js
 * const [darkMode, setDarkMode] = useUiSetting$('theme:darkMode');
 * ```
 */
var useUiSetting$ = function useUiSetting$(key, defaultValue) {
  var _useOpenSearchDashboa2 = Object(_context__WEBPACK_IMPORTED_MODULE_2__["useOpenSearchDashboards"])(),
    services = _useOpenSearchDashboa2.services;
  if (_typeof(services.uiSettings) !== 'object') {
    throw new TypeError('uiSettings service not available in opensearch-dashboards-react context.');
  }
  var observable$ = Object(react__WEBPACK_IMPORTED_MODULE_0__["useMemo"])(function () {
    return services.uiSettings.get$(key, defaultValue);
  }, [key, defaultValue, services.uiSettings]);
  var value = react_use_lib_useObservable__WEBPACK_IMPORTED_MODULE_1___default()(observable$, services.uiSettings.get(key, defaultValue));
  var set = Object(react__WEBPACK_IMPORTED_MODULE_0__["useCallback"])(function (newValue) {
    return services.uiSettings.set(key, newValue);
  }, [key]);
  return [value, set];
};

/***/ }),

/***/ "./public/use_url_tracker/index.ts":
/*!*****************************************!*\
  !*** ./public/use_url_tracker/index.ts ***!
  \*****************************************/
/*! exports provided: useUrlTracker */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _use_url_tracker__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./use_url_tracker */ "./public/use_url_tracker/use_url_tracker.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "useUrlTracker", function() { return _use_url_tracker__WEBPACK_IMPORTED_MODULE_0__["useUrlTracker"]; });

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

/***/ "./public/use_url_tracker/use_url_tracker.tsx":
/*!****************************************************!*\
  !*** ./public/use_url_tracker/use_url_tracker.tsx ***!
  \****************************************************/
/*! exports provided: useUrlTracker */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "useUrlTracker", function() { return useUrlTracker; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _opensearch_dashboards_utils_public___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../opensearch_dashboards_utils/public/ */ "plugin/opensearchDashboardsUtils/public");
/* harmony import */ var _opensearch_dashboards_utils_public___WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_utils_public___WEBPACK_IMPORTED_MODULE_1__);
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
 * State management url_tracker in react hook form
 *
 * Replicates what src/legacy/ui/public/chrome/api/nav.ts did
 * Persists the url in sessionStorage so it could be restored if navigated back to the app
 *
 * @param key - key to use in storage
 * @param history - history instance to use
 * @param shouldRestoreUrl - cb if url should be restored
 * @param storage - storage to use. window.sessionStorage is default
 */
function useUrlTracker(key, history) {
  var shouldRestoreUrl = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : function () {
    return true;
  };
  var storage = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : sessionStorage;
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useLayoutEffect"])(function () {
    var urlTracker = Object(_opensearch_dashboards_utils_public___WEBPACK_IMPORTED_MODULE_1__["createUrlTracker"])(key, storage);
    var urlToRestore = urlTracker.getTrackedUrl();
    if (urlToRestore && shouldRestoreUrl(urlToRestore)) {
      history.replace(urlToRestore);
    }
    var stopTrackingUrl = urlTracker.startTrackingUrl(history);
    return function () {
      stopTrackingUrl();
    };
  }, [key, history]);
}

/***/ }),

/***/ "./public/util/index.ts":
/*!******************************!*\
  !*** ./public/util/index.ts ***!
  \******************************/
/*! exports provided: toMountPoint, MountPointPortal, useIfMounted */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _to_mount_point__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./to_mount_point */ "./public/util/to_mount_point.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "toMountPoint", function() { return _to_mount_point__WEBPACK_IMPORTED_MODULE_0__["toMountPoint"]; });

/* harmony import */ var _mount_point_portal__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./mount_point_portal */ "./public/util/mount_point_portal.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "MountPointPortal", function() { return _mount_point_portal__WEBPACK_IMPORTED_MODULE_1__["MountPointPortal"]; });

/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./utils */ "./public/util/utils.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "useIfMounted", function() { return _utils__WEBPACK_IMPORTED_MODULE_2__["useIfMounted"]; });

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

/***/ "./public/util/mount_point_portal.tsx":
/*!********************************************!*\
  !*** ./public/util/mount_point_portal.tsx ***!
  \********************************************/
/*! exports provided: MountPointPortal */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MountPointPortal", function() { return MountPointPortal; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils */ "./public/util/utils.ts");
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
 * Utility component to portal a part of a react application into the provided `MountPoint`.
 */
var MountPointPortal = function MountPointPortal(_ref) {
  var children = _ref.children,
    setMountPoint = _ref.setMountPoint;
  // state used to force re-renders when the element changes
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])(false),
    _useState2 = _slicedToArray(_useState, 2),
    shouldRender = _useState2[0],
    setShouldRender = _useState2[1];
  var el = Object(react__WEBPACK_IMPORTED_MODULE_1__["useRef"])();
  var ifMounted = Object(_utils__WEBPACK_IMPORTED_MODULE_3__["useIfMounted"])();
  Object(react__WEBPACK_IMPORTED_MODULE_1__["useEffect"])(function () {
    setMountPoint(function (element) {
      ifMounted(function () {
        el.current = element;
        setShouldRender(true);
      });
      return function () {
        // the component can be unmounted from the dom before the portal target actually
        // calls the `unmount` function. This is a no-op but show a scary warning in the console
        // so we use a ifMounted effect to avoid it.
        ifMounted(function () {
          setShouldRender(false);
          el.current = undefined;
        });
      };
    });
    return function () {
      ifMounted(function () {
        setShouldRender(false);
        el.current = undefined;
      });
    };
  }, [setMountPoint]);
  if (shouldRender && el.current) {
    return /*#__PURE__*/react_dom__WEBPACK_IMPORTED_MODULE_2___default.a.createPortal( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(MountPointPortalErrorBoundary, null, children), el.current);
  } else {
    return null;
  }
};
var MountPointPortalErrorBoundary = /*#__PURE__*/function (_Component) {
  _inherits(MountPointPortalErrorBoundary, _Component);
  var _super = _createSuper(MountPointPortalErrorBoundary);
  function MountPointPortalErrorBoundary() {
    var _this;
    _classCallCheck(this, MountPointPortalErrorBoundary);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call.apply(_super, [this].concat(args));
    _defineProperty(_assertThisInitialized(_this), "state", {
      error: undefined
    });
    return _this;
  }
  _createClass(MountPointPortalErrorBoundary, [{
    key: "componentDidCatch",
    value: function componentDidCatch() {
      // nothing, will just rerender to display the error message
    }
  }, {
    key: "render",
    value: function render() {
      if (this.state.error) {
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("p", null, _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('opensearch-dashboards-react.mountPointPortal.errorMessage', {
          defaultMessage: 'Error rendering portal content'
        }));
      }
      return this.props.children;
    }
  }], [{
    key: "getDerivedStateFromError",
    value: function getDerivedStateFromError(error) {
      return {
        error: error
      };
    }
  }]);
  return MountPointPortalErrorBoundary;
}(react__WEBPACK_IMPORTED_MODULE_1__["Component"]);

/***/ }),

/***/ "./public/util/to_mount_point.tsx":
/*!****************************************!*\
  !*** ./public/util/to_mount_point.tsx ***!
  \****************************************/
/*! exports provided: toMountPoint */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "toMountPoint", function() { return toMountPoint; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__);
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
 * MountPoint converter for react nodes.
 *
 * @param node to get a mount point for
 */
var toMountPoint = function toMountPoint(node) {
  var mount = function mount(element) {
    react_dom__WEBPACK_IMPORTED_MODULE_1___default.a.render( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["I18nProvider"], null, node), element);
    return function () {
      return react_dom__WEBPACK_IMPORTED_MODULE_1___default.a.unmountComponentAtNode(element);
    };
  };
  // only used for tests and snapshots serialization
  if (true) {
    mount.__reactMount__ = node;
  }
  return mount;
};

/***/ }),

/***/ "./public/util/utils.ts":
/*!******************************!*\
  !*** ./public/util/utils.ts ***!
  \******************************/
/*! exports provided: useIfMounted */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "useIfMounted", function() { return useIfMounted; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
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


var useIfMounted = function useIfMounted() {
  var isMounted = Object(react__WEBPACK_IMPORTED_MODULE_0__["useRef"])(true);
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(function () {
    return function () {
      isMounted.current = false;
    };
  }, []);
  var ifMounted = Object(react__WEBPACK_IMPORTED_MODULE_0__["useCallback"])(function (func) {
    if (isMounted.current && func) {
      func();
    }
  }, []);
  return ifMounted;
};

/***/ }),

/***/ "./public/validated_range/index.ts":
/*!*****************************************!*\
  !*** ./public/validated_range/index.ts ***!
  \*****************************************/
/*! exports provided: ValidatedDualRange, Value */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _validated_dual_range__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./validated_dual_range */ "./public/validated_range/validated_dual_range.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ValidatedDualRange", function() { return _validated_dual_range__WEBPACK_IMPORTED_MODULE_0__["ValidatedDualRange"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Value", function() { return _validated_dual_range__WEBPACK_IMPORTED_MODULE_0__["Value"]; });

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

/***/ "./public/validated_range/is_range_valid.ts":
/*!**************************************************!*\
  !*** ./public/validated_range/is_range_valid.ts ***!
  \**************************************************/
/*! exports provided: isRangeValid */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isRangeValid", function() { return isRangeValid; });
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


var LOWER_VALUE_INDEX = 0;
var UPPER_VALUE_INDEX = 1;
function isRangeValid() {
  var value = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : [0, 0];
  var min = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : 0;
  var max = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : 0;
  var allowEmptyRange = arguments.length > 3 ? arguments[3] : undefined;
  allowEmptyRange = typeof allowEmptyRange === 'boolean' ? allowEmptyRange : true; // cannot use default props since that uses falsy check
  var lowerValue = isNaN(value[LOWER_VALUE_INDEX]) ? '' : "".concat(value[LOWER_VALUE_INDEX]);
  var upperValue = isNaN(value[UPPER_VALUE_INDEX]) ? '' : "".concat(value[UPPER_VALUE_INDEX]);
  var isLowerValueValid = lowerValue.toString() !== '';
  var isUpperValueValid = upperValue.toString() !== '';
  if (isLowerValueValid) {
    lowerValue = parseFloat(lowerValue);
  }
  if (isUpperValueValid) {
    upperValue = parseFloat(upperValue);
  }
  var isValid = true;
  var errorMessage = '';
  var bothMustBeSetErrorMessage = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('opensearch-dashboards-react.dualRangeControl.mustSetBothErrorMessage', {
    defaultMessage: 'Both lower and upper values must be set'
  });
  if (!allowEmptyRange && (!isLowerValueValid || !isUpperValueValid)) {
    isValid = false;
    errorMessage = bothMustBeSetErrorMessage;
  } else if (!isLowerValueValid && isUpperValueValid || isLowerValueValid && !isUpperValueValid) {
    isValid = false;
    errorMessage = bothMustBeSetErrorMessage;
  } else if (isLowerValueValid && lowerValue < min || isUpperValueValid && upperValue > max) {
    isValid = false;
    errorMessage = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('opensearch-dashboards-react.dualRangeControl.outsideOfRangeErrorMessage', {
      defaultMessage: 'Values must be on or between {min} and {max}',
      values: {
        min: min,
        max: max
      }
    });
  } else if (isLowerValueValid && isUpperValueValid && upperValue < lowerValue) {
    isValid = false;
    errorMessage = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('opensearch-dashboards-react.dualRangeControl.upperValidErrorMessage', {
      defaultMessage: 'Upper value must be greater or equal to lower value'
    });
  }
  return {
    isValid: isValid,
    errorMessage: errorMessage
  };
}

/***/ }),

/***/ "./public/validated_range/validated_dual_range.tsx":
/*!*********************************************************!*\
  !*** ./public/validated_range/validated_dual_range.tsx ***!
  \*********************************************************/
/*! exports provided: ValidatedDualRange */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ValidatedDualRange", function() { return ValidatedDualRange; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _is_range_valid__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./is_range_valid */ "./public/validated_range/is_range_valid.ts");
var _excluded = ["fullWidth", "label", "formRowDisplay", "value", "onChange", "allowEmptyRange"];
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
function _objectWithoutProperties(source, excluded) { if (source == null) return {}; var target = _objectWithoutPropertiesLoose(source, excluded); var key, i; if (Object.getOwnPropertySymbols) { var sourceSymbolKeys = Object.getOwnPropertySymbols(source); for (i = 0; i < sourceSymbolKeys.length; i++) { key = sourceSymbolKeys[i]; if (excluded.indexOf(key) >= 0) continue; if (!Object.prototype.propertyIsEnumerable.call(source, key)) continue; target[key] = source[key]; } } return target; }
function _objectWithoutPropertiesLoose(source, excluded) { if (source == null) return {}; var target = {}; var sourceKeys = Object.keys(source); var key, i; for (i = 0; i < sourceKeys.length; i++) { key = sourceKeys[i]; if (excluded.indexOf(key) >= 0) continue; target[key] = source[key]; } return target; }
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






// Wrapper around EuiDualRange that ensures onChange callback is only called when range value
// is valid and within min/max
var ValidatedDualRange = /*#__PURE__*/function (_Component) {
  _inherits(ValidatedDualRange, _Component);
  var _super = _createSuper(ValidatedDualRange);
  function ValidatedDualRange() {
    var _this;
    _classCallCheck(this, ValidatedDualRange);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call.apply(_super, [this].concat(args));
    // @ts-ignore state populated by getDerivedStateFromProps
    _defineProperty(_assertThisInitialized(_this), "state", {});
    _defineProperty(_assertThisInitialized(_this), "_onChange", function (value) {
      var _isRangeValid = Object(_is_range_valid__WEBPACK_IMPORTED_MODULE_3__["isRangeValid"])(value, _this.props.min, _this.props.max, _this.props.allowEmptyRange),
        isValid = _isRangeValid.isValid,
        errorMessage = _isRangeValid.errorMessage;
      _this.setState({
        value: value,
        isValid: isValid,
        errorMessage: errorMessage
      });
      if (_this.props.onChange && isValid) {
        _this.props.onChange([value[0], value[1]]);
      }
    });
    return _this;
  }
  _createClass(ValidatedDualRange, [{
    key: "render",
    value: function render() {
      var _this$props = this.props,
        fullWidth = _this$props.fullWidth,
        label = _this$props.label,
        formRowDisplay = _this$props.formRowDisplay,
        value = _this$props.value,
        onChange = _this$props.onChange,
        allowEmptyRange = _this$props.allowEmptyRange,
        rest = _objectWithoutProperties(_this$props, _excluded);
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiFormRow"], {
        fullWidth: fullWidth,
        isInvalid: !this.state.isValid,
        error: this.state.errorMessage ? [this.state.errorMessage] : [],
        label: label,
        display: formRowDisplay
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["EuiDualRange"], _extends({
        compressed: formRowDisplay === 'rowCompressed',
        fullWidth: fullWidth,
        value: this.state.value,
        onChange: this._onChange,
        minInputProps: {
          'aria-label': _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('opensearch-dashboards-react.dualRangeControl.minInputAriaLabel', {
            defaultMessage: 'Range minimum'
          })
        },
        maxInputProps: {
          'aria-label': _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('opensearch-dashboards-react.dualRangeControl.maxInputAriaLabel', {
            defaultMessage: 'Range maximum'
          })
        }
      }, rest)));
    }
  }], [{
    key: "getDerivedStateFromProps",
    value: function getDerivedStateFromProps(nextProps, prevState) {
      if (nextProps.value !== prevState.prevValue) {
        var _isRangeValid2 = Object(_is_range_valid__WEBPACK_IMPORTED_MODULE_3__["isRangeValid"])(nextProps.value, nextProps.min, nextProps.max, nextProps.allowEmptyRange),
          isValid = _isRangeValid2.isValid,
          errorMessage = _isRangeValid2.errorMessage;
        return {
          value: nextProps.value,
          prevValue: nextProps.value,
          isValid: isValid,
          errorMessage: errorMessage
        };
      }
      return null;
    }
  }]);
  return ValidatedDualRange;
}(react__WEBPACK_IMPORTED_MODULE_1__["Component"]);
_defineProperty(ValidatedDualRange, "defaultProps", {
  allowEmptyRange: true,
  fullWidth: false
});

/***/ }),

/***/ "@elastic/eui":
/*!***********************************************!*\
  !*** external "__osdSharedDeps__.ElasticEui" ***!
  \***********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.ElasticEui;

/***/ }),

/***/ "@elastic/eui/dist/eui_theme_dark.json":
/*!******************************************************!*\
  !*** external "__osdSharedDeps__.Theme.euiDarkVars" ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.Theme.euiDarkVars;

/***/ }),

/***/ "@elastic/eui/dist/eui_theme_light.json":
/*!*******************************************************!*\
  !*** external "__osdSharedDeps__.Theme.euiLightVars" ***!
  \*******************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.Theme.euiLightVars;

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

/***/ "@osd/monaco":
/*!**********************************************!*\
  !*** external "__osdSharedDeps__.OsdMonaco" ***!
  \**********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.OsdMonaco;

/***/ }),

/***/ "lodash":
/*!*******************************************!*\
  !*** external "__osdSharedDeps__.Lodash" ***!
  \*******************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.Lodash;

/***/ }),

/***/ "monaco-editor/esm/vs/editor/editor.api":
/*!********************************************************!*\
  !*** external "__osdSharedDeps__.MonacoBarePluginApi" ***!
  \********************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.MonacoBarePluginApi;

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

/***/ "react-dom":
/*!*********************************************!*\
  !*** external "__osdSharedDeps__.ReactDom" ***!
  \*********************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.ReactDom;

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
//# sourceMappingURL=opensearchDashboardsReact.plugin.js.map