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
/******/ 		"home": 0
/******/ 	};
/******/
/******/
/******/
/******/ 	// script path function
/******/ 	function jsonpScriptSrc(chunkId) {
/******/ 		return __webpack_require__.p + "home.chunk." + chunkId + ".js"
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
/******/ 	var jsonpArray = window["home_bundle_jsonpfunction"] = window["home_bundle_jsonpfunction"] || [];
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

/***/ "../../../node_modules/val-loader/dist/cjs.js?key=home!../../../packages/osd-ui-shared-deps/public_path_module_creator.js":
/*!************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/node_modules/val-loader/dist/cjs.js?key=home!/home/openserach-123/Documents/wazuh-dashboard/packages/osd-ui-shared-deps/public_path_module_creator.js ***!
  \************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

__webpack_require__.p = window.__osdPublicPath__['home']

/***/ }),

/***/ "../../../packages/osd-optimizer/target/worker/entry_point_creator.js":
/*!******************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/wazuh-dashboard/packages/osd-optimizer/target/worker/entry_point_creator.js ***!
  \******************************************************************************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_val_loader_dist_cjs_js_key_home_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../node_modules/val-loader/dist/cjs.js?key=home!../../../osd-ui-shared-deps/public_path_module_creator.js */ "../../../node_modules/val-loader/dist/cjs.js?key=home!../../../packages/osd-ui-shared-deps/public_path_module_creator.js");
/* harmony import */ var _node_modules_val_loader_dist_cjs_js_key_home_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_val_loader_dist_cjs_js_key_home_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0__);
__osdBundles__.define('plugin/home/public', __webpack_require__, /*require.resolve*/(/*! ../../../../src/plugins/home/public */ "./public/index.ts"))

/***/ }),

/***/ "./common/constants.ts":
/*!*****************************!*\
  !*** ./common/constants.ts ***!
  \*****************************/
/*! exports provided: PLUGIN_ID, HOME_APP_BASE_PATH, USE_NEW_HOME_PAGE */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PLUGIN_ID", function() { return PLUGIN_ID; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HOME_APP_BASE_PATH", function() { return HOME_APP_BASE_PATH; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "USE_NEW_HOME_PAGE", function() { return USE_NEW_HOME_PAGE; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

var PLUGIN_ID = 'home';
var HOME_APP_BASE_PATH = "/app/".concat(PLUGIN_ID);
var USE_NEW_HOME_PAGE = 'home:useNewHomePage';

/***/ }),

/***/ "./common/instruction_variant.ts":
/*!***************************************!*\
  !*** ./common/instruction_variant.ts ***!
  \***************************************/
/*! exports provided: INSTRUCTION_VARIANT, getDisplayText */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "INSTRUCTION_VARIANT", function() { return INSTRUCTION_VARIANT; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getDisplayText", function() { return getDisplayText; });
var _DISPLAY_MAP;
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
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

var INSTRUCTION_VARIANT = {
  ESC: 'esc',
  OSX: 'osx',
  DEB: 'deb',
  RPM: 'rpm',
  DOCKER: 'docker',
  WINDOWS: 'windows',
  NODE: 'node',
  DJANGO: 'django',
  FLASK: 'flask',
  RAILS: 'rails',
  RACK: 'rack',
  JS: 'js',
  GO: 'go',
  JAVA: 'java',
  DOTNET: 'dotnet',
  LINUX: 'linux'
};
var DISPLAY_MAP = (_DISPLAY_MAP = {}, _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_DISPLAY_MAP, INSTRUCTION_VARIANT.ESC, 'Elastic Cloud'), INSTRUCTION_VARIANT.OSX, 'macOS'), INSTRUCTION_VARIANT.DEB, 'DEB'), INSTRUCTION_VARIANT.RPM, 'RPM'), INSTRUCTION_VARIANT.DOCKER, 'Docker'), INSTRUCTION_VARIANT.WINDOWS, 'Windows'), INSTRUCTION_VARIANT.NODE, 'Node.js'), INSTRUCTION_VARIANT.DJANGO, 'Django'), INSTRUCTION_VARIANT.FLASK, 'Flask'), INSTRUCTION_VARIANT.RAILS, 'Ruby on Rails'), _defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_defineProperty(_DISPLAY_MAP, INSTRUCTION_VARIANT.RACK, 'Rack'), INSTRUCTION_VARIANT.JS, 'RUM (JS)'), INSTRUCTION_VARIANT.GO, 'Go'), INSTRUCTION_VARIANT.JAVA, 'Java'), INSTRUCTION_VARIANT.DOTNET, '.NET'), INSTRUCTION_VARIANT.LINUX, 'Linux'));

/**
 * Convert instruction variant id into display text.
 *
 * @params {String} id - instruction variant id as defined from INSTRUCTION_VARIANT
 * @return {String} display name
 */
function getDisplayText(id) {
  if (id in DISPLAY_MAP) {
    return DISPLAY_MAP[id];
  }
  return id;
}

/***/ }),

/***/ "./public/application/components/homepage/sections/learn_basics.tsx":
/*!**************************************************************************!*\
  !*** ./public/application/components/homepage/sections/learn_basics.tsx ***!
  \**************************************************************************/
/*! exports provided: learnBasicsSection */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "learnBasicsSection", function() { return learnBasicsSection; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils */ "./public/application/components/homepage/sections/utils.tsx");
/* harmony import */ var _opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../opensearch_dashboards_services */ "./public/application/opensearch_dashboards_services.ts");
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */






var Card = function Card(_ref) {
  var iconType = _ref.iconType,
    title = _ref.title,
    listItems = _ref.listItems;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: 1
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], {
    direction: "row",
    alignItems: "center",
    gutterSize: "m",
    responsive: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiIcon"], {
    type: iconType,
    size: "xl"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiTitle"], {
    size: "s"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("span", null, title))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiIcon"], {
    type: "popout"
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSpacer"], {
    size: "m"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiListGroup"], {
    listItems: listItems,
    flush: true
  }));
};
var render = Object(_utils__WEBPACK_IMPORTED_MODULE_3__["renderFn"])(function () {
  var services = Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_4__["getServices"])();
  var logos = services.chrome.logos;
  var gettingStartedLinks = [{
    label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.learnBasics.gettingStarted.quickstart', {
      defaultMessage: 'OpenSearch Dashboards quickstart'
    }),
    href: 'https://opensearch.org/docs/latest/dashboards/quickstart/',
    target: '_blank'
  }, {
    label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.learnBasics.gettingStarted.dataVis', {
      defaultMessage: 'Building data visualizations'
    }),
    href: 'https://opensearch.org/docs/latest/dashboards/visualize/viz-index/',
    target: '_blank'
  }, {
    label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.learnBasics.gettingStarted.dashboards', {
      defaultMessage: 'Creating dashboards'
    }),
    href: 'https://opensearch.org/docs/latest/dashboards/dashboard/index/',
    target: '_blank'
  }];
  var dataDiscoveryLinks = [{
    label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.learnBasics.dataDiscovery.getFamiliar', {
      defaultMessage: 'Get familiar with Discover'
    }),
    href: 'https://opensearch.org/docs/latest/dashboards/discover/index-discover/',
    target: '_blank'
  }, {
    label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.learnBasics.dataDiscovery.runQueries', {
      defaultMessage: 'Run queries in the Dev Tools Console'
    }),
    href: 'https://opensearch.org/docs/latest/dashboards/dev-tools/run-queries/',
    target: '_blank'
  }, {
    label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.learnBasics.dataDiscovery.indexes', {
      defaultMessage: 'Working with indexes'
    }),
    href: 'https://opensearch.org/docs/latest/dashboards/im-dashboards/index/',
    target: '_blank'
  }];
  var observabilityLinks = [{
    label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.learnBasics.observability.logExplorer', {
      defaultMessage: 'Get familiar with Log Explorer'
    }),
    href: 'https://opensearch.org/docs/latest/observing-your-data/event-analytics/',
    target: '_blank'
  }, {
    label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.learnBasics.observability.prometheus', {
      defaultMessage: 'Explore prometheus metrics'
    }),
    href: 'https://opensearch.org/docs/latest/observing-your-data/prometheusmetrics/',
    target: '_blank'
  }, {
    label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.learnBasics.observability.traces', {
      defaultMessage: 'Dive into traces and spans'
    }),
    href: 'https://opensearch.org/docs/latest/observing-your-data/trace/ta-dashboards/',
    target: '_blank'
  }];
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiPanel"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], {
    wrap: true,
    direction: "row",
    alignItems: "stretch",
    gutterSize: "xl"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(Card, {
    iconType: logos.Mark.url,
    title: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.learnBasics.gettingStarted.title', {
      defaultMessage: 'Getting started'
    }),
    listItems: gettingStartedLinks
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(Card, {
    iconType: "discoverApp",
    title: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.learnBasics.dataDiscovery.title', {
      defaultMessage: 'Explore data'
    }),
    listItems: dataDiscoveryLinks
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(Card, {
    iconType: "eye",
    title: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.learnBasics.observability.title', {
      defaultMessage: 'Observability'
    }),
    listItems: observabilityLinks
  })));
});
var learnBasicsSection = {
  id: 'home:learnBasics',
  title: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.learnBasics.title', {
    defaultMessage: 'Learn OpenSearch basics'
  }),
  description: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.learnBasics.description', {
    defaultMessage: 'Core concepts to get you started with OpenSearch.'
  }),
  links: [{
    label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.learnBasics.documentation', {
      defaultMessage: 'Documentation'
    }),
    url: 'https://opensearch.org/docs/latest/',
    props: {
      external: true,
      target: '_blank'
    }
  }],
  render: render
};

/***/ }),

/***/ "./public/application/components/homepage/sections/utils.tsx":
/*!*******************************************************************!*\
  !*** ./public/application/components/homepage/sections/utils.tsx ***!
  \*******************************************************************/
/*! exports provided: renderFn */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "renderFn", function() { return renderFn; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_1__);
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



var renderFn = function renderFn(Component) {
  return function (element) {
    react_dom__WEBPACK_IMPORTED_MODULE_1___default.a.render( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(Component, null), element);
    return function () {
      return react_dom__WEBPACK_IMPORTED_MODULE_1___default.a.unmountComponentAtNode(element);
    };
  };
};

/***/ }),

/***/ "./public/application/components/homepage/sections/work_with_data.tsx":
/*!****************************************************************************!*\
  !*** ./public/application/components/homepage/sections/work_with_data.tsx ***!
  \****************************************************************************/
/*! exports provided: workWithDataSection */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "workWithDataSection", function() { return workWithDataSection; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./utils */ "./public/application/components/homepage/sections/utils.tsx");
/* harmony import */ var _opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../opensearch_dashboards_services */ "./public/application/opensearch_dashboards_services.ts");
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */






var Card = function Card(_ref) {
  var imgSrc = _ref.imgSrc,
    imgAlt = _ref.imgAlt,
    title = _ref.title,
    description = _ref.description,
    footerButtonProps = _ref.footerButtonProps,
    footerUrl = _ref.footerUrl,
    footerText = _ref.footerText,
    footerExternal = _ref.footerExternal;
  var _getServices = Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_4__["getServices"])(),
    addBasePath = _getServices.addBasePath;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexItem"], {
    grow: 1
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiCard"], {
    image: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiImage"], {
      src: addBasePath(imgSrc),
      alt: imgAlt
    }),
    title: title,
    description: description,
    footer: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], _extends({
      size: "s",
      fullWidth: true,
      href: footerUrl,
      target: footerExternal ? '_blank' : undefined
    }, footerButtonProps), footerText),
    textAlign: "left"
  }));
};
var render = Object(_utils__WEBPACK_IMPORTED_MODULE_3__["renderFn"])(function () {
  var services = Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_4__["getServices"])();
  var getUrl = services.application.getUrlForApp;
  var darkMode = services.injectedMetadata.getBranding().darkMode;
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFlexGroup"], {
    wrap: true,
    direction: "row",
    alignItems: "stretch"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(Card, {
    imgSrc: "/plugins/home/assets/sample_data_resources/ecommerce/".concat(darkMode ? 'dashboard_dark_new.png' : 'dashboard_new.png'),
    imgAlt: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.workWithData.sampleData.alt', {
      defaultMessage: 'Sample data image'
    }),
    title: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.workWithData.sampleData.title', {
      defaultMessage: 'Start with sample data'
    }),
    description: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.workWithData.sampleData.description', {
      defaultMessage: 'These sample data sets allow you to explore dashboards, visualizations and features without needing to ingest your own data.'
    }),
    footerUrl: getUrl('home', {
      path: '#/tutorial_directory'
    }),
    footerText: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.workWithData.sampleData.button', {
      defaultMessage: 'Manage sample data'
    })
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(Card, {
    imgSrc: "/plugins/home/assets/ingestion.png",
    imgAlt: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.workWithData.ingest.alt', {
      defaultMessage: 'Ingestion image'
    }),
    title: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.workWithData.ingest.title', {
      defaultMessage: 'Ingest data'
    }),
    description: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.workWithData.ingest.description', {
      defaultMessage: 'Filter, enrich, transform, normalize, and aggregate data for analytics and visualization.'
    }),
    footerButtonProps: {
      iconType: 'popout',
      iconSide: 'right'
    },
    footerUrl: "https://opensearch.org/docs/latest/data-prepper/index/",
    footerText: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.workWithData.ingest.button', {
      defaultMessage: 'Ingestion Documentation'
    }),
    footerExternal: true
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(Card, {
    imgSrc: "/plugins/home/assets/".concat(darkMode ? 'discover_dark.png' : 'discover_light.png'),
    imgAlt: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.workWithData.explore.alt', {
      defaultMessage: 'Explore image'
    }),
    title: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.workWithData.explore.title', {
      defaultMessage: 'Explore data'
    }),
    description: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.workWithData.explore.description', {
      defaultMessage: 'Discover makes it simple to query, filter, and visualize your data for intuitive and in-depth data analysis.'
    }),
    footerButtonProps: {
      iconType: 'popout',
      iconSide: 'right'
    },
    footerUrl: "https://opensearch.org/docs/latest/dashboards/discover/index-discover/",
    footerText: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.workWithData.explore.button', {
      defaultMessage: 'Discover documentation'
    }),
    footerExternal: true
  }));
});
var workWithDataSection = {
  id: 'home:workWithData',
  title: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.workWithData.title', {
    defaultMessage: 'Work with data'
  }),
  description: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('home.sections.workWithData.description', {
    defaultMessage: 'Get started by ingesting data to access robust and visual data exploration capabilities. Not ready to ingest data yet? Use our sample data to explore and get familiar with OpenSearch capabilities.'
  }),
  render: render
};

/***/ }),

/***/ "./public/application/opensearch_dashboards_services.ts":
/*!**************************************************************!*\
  !*** ./public/application/opensearch_dashboards_services.ts ***!
  \**************************************************************/
/*! exports provided: setServices, getServices */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "setServices", function() { return setServices; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getServices", function() { return getServices; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

var services = null;
function setServices(newServices) {
  services = newServices;
}
function getServices() {
  if (!services) {
    throw new Error('OpenSearch Dashboards services not set - are you trying to import this module from outside of the home app?');
  }
  return services;
}

/***/ }),

/***/ "./public/index.ts":
/*!*************************!*\
  !*** ./public/index.ts ***!
  \*************************/
/*! exports provided: FeatureCatalogueSetup, EnvironmentSetup, TutorialSetup, HomePublicPluginSetup, HomePublicPluginStart, HomePluginBranding, FeatureCatalogueEntry, FeatureCatalogueSolution, FeatureCatalogueCategory, Environment, TutorialVariables, TutorialDirectoryNoticeComponent, TutorialDirectoryHeaderLinkComponent, TutorialModuleNoticeComponent, INSTRUCTION_VARIANT, getDisplayText, plugin */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "plugin", function() { return plugin; });
/* harmony import */ var _plugin__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./plugin */ "./public/plugin.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FeatureCatalogueSetup", function() { return _plugin__WEBPACK_IMPORTED_MODULE_0__["FeatureCatalogueSetup"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EnvironmentSetup", function() { return _plugin__WEBPACK_IMPORTED_MODULE_0__["EnvironmentSetup"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialSetup", function() { return _plugin__WEBPACK_IMPORTED_MODULE_0__["TutorialSetup"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "HomePublicPluginSetup", function() { return _plugin__WEBPACK_IMPORTED_MODULE_0__["HomePublicPluginSetup"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "HomePublicPluginStart", function() { return _plugin__WEBPACK_IMPORTED_MODULE_0__["HomePublicPluginStart"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "HomePluginBranding", function() { return _plugin__WEBPACK_IMPORTED_MODULE_0__["HomePluginBranding"]; });

/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./services */ "./public/services/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FeatureCatalogueEntry", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["FeatureCatalogueEntry"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FeatureCatalogueSolution", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["FeatureCatalogueSolution"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FeatureCatalogueCategory", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["FeatureCatalogueCategory"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Environment", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["Environment"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialVariables", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["TutorialVariables"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialDirectoryNoticeComponent", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["TutorialDirectoryNoticeComponent"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialDirectoryHeaderLinkComponent", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["TutorialDirectoryHeaderLinkComponent"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialModuleNoticeComponent", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["TutorialModuleNoticeComponent"]; });

/* harmony import */ var _common_instruction_variant__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../common/instruction_variant */ "./common/instruction_variant.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "INSTRUCTION_VARIANT", function() { return _common_instruction_variant__WEBPACK_IMPORTED_MODULE_2__["INSTRUCTION_VARIANT"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getDisplayText", function() { return _common_instruction_variant__WEBPACK_IMPORTED_MODULE_2__["getDisplayText"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */





var plugin = function plugin(initializerContext) {
  return new _plugin__WEBPACK_IMPORTED_MODULE_0__["HomePublicPlugin"](initializerContext);
};

/***/ }),

/***/ "./public/plugin.ts":
/*!**************************!*\
  !*** ./public/plugin.ts ***!
  \**************************/
/*! exports provided: HomePublicPlugin */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HomePublicPlugin", function() { return HomePublicPlugin; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs/operators */ "rxjs/operators");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(rxjs_operators__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./services */ "./public/services/index.ts");
/* harmony import */ var _application_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./application/opensearch_dashboards_services */ "./public/application/opensearch_dashboards_services.ts");
/* harmony import */ var _core_public__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../core/public */ "entry/core/public");
/* harmony import */ var _core_public__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_core_public__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _common_constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../common/constants */ "./common/constants.ts");
/* harmony import */ var _application_components_homepage_sections_work_with_data__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./application/components/homepage/sections/work_with_data */ "./public/application/components/homepage/sections/work_with_data.tsx");
/* harmony import */ var _application_components_homepage_sections_learn_basics__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./application/components/homepage/sections/learn_basics */ "./public/application/components/homepage/sections/learn_basics.tsx");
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









var HomePublicPlugin = /*#__PURE__*/function () {
  function HomePublicPlugin(initializerContext) {
    _classCallCheck(this, HomePublicPlugin);
    this.initializerContext = initializerContext;
    _defineProperty(this, "featuresCatalogueRegistry", new _services__WEBPACK_IMPORTED_MODULE_2__["FeatureCatalogueRegistry"]());
    _defineProperty(this, "environmentService", new _services__WEBPACK_IMPORTED_MODULE_2__["EnvironmentService"]());
    _defineProperty(this, "tutorialService", new _services__WEBPACK_IMPORTED_MODULE_2__["TutorialService"]());
    _defineProperty(this, "sectionTypeService", new _services__WEBPACK_IMPORTED_MODULE_2__["SectionTypeService"]());
  }
  _createClass(HomePublicPlugin, [{
    key: "setup",
    value: function setup(core, _ref) {
      var _this = this;
      var urlForwarding = _ref.urlForwarding,
        usageCollection = _ref.usageCollection;
      core.application.register({
        id: _common_constants__WEBPACK_IMPORTED_MODULE_5__["PLUGIN_ID"],
        title: 'Home',
        navLinkStatus: _core_public__WEBPACK_IMPORTED_MODULE_4__["AppNavLinkStatus"].hidden,
        mount: function () {
          var _mount = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(params) {
            var trackUiMetric, _yield$core$getStartS, _yield$core$getStartS2, coreStart, _yield$core$getStartS3, telemetry, data, urlForwardingStart, dataSource, _yield$import, renderApp;
            return _regeneratorRuntime().wrap(function _callee$(_context) {
              while (1) switch (_context.prev = _context.next) {
                case 0:
                  trackUiMetric = usageCollection ? usageCollection.reportUiStats.bind(usageCollection, 'OpenSearch_Dashboards_home') : function () {};
                  _context.next = 3;
                  return core.getStartServices();
                case 3:
                  _yield$core$getStartS = _context.sent;
                  _yield$core$getStartS2 = _slicedToArray(_yield$core$getStartS, 2);
                  coreStart = _yield$core$getStartS2[0];
                  _yield$core$getStartS3 = _yield$core$getStartS2[1];
                  telemetry = _yield$core$getStartS3.telemetry;
                  data = _yield$core$getStartS3.data;
                  urlForwardingStart = _yield$core$getStartS3.urlForwarding;
                  dataSource = _yield$core$getStartS3.dataSource;
                  Object(_application_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_3__["setServices"])({
                    trackUiMetric: trackUiMetric,
                    opensearchDashboardsVersion: _this.initializerContext.env.packageInfo.version,
                    http: coreStart.http,
                    toastNotifications: core.notifications.toasts,
                    banners: coreStart.overlays.banners,
                    docLinks: coreStart.docLinks,
                    savedObjectsClient: coreStart.savedObjects.client,
                    chrome: coreStart.chrome,
                    application: coreStart.application,
                    telemetry: telemetry,
                    uiSettings: core.uiSettings,
                    addBasePath: core.http.basePath.prepend,
                    getBasePath: core.http.basePath.get,
                    indexPatternService: data.indexPatterns,
                    environmentService: _this.environmentService,
                    urlForwarding: urlForwardingStart,
                    homeConfig: _this.initializerContext.config.get(),
                    tutorialService: _this.tutorialService,
                    featureCatalogue: _this.featuresCatalogueRegistry,
                    injectedMetadata: coreStart.injectedMetadata,
                    dataSource: dataSource,
                    sectionTypes: _this.sectionTypeService
                  });
                  coreStart.chrome.docTitle.change(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('home.pageTitle', {
                    defaultMessage: 'Home'
                  }));
                  _context.next = 15;
                  return Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(1)]).then(__webpack_require__.bind(null, /*! ./application */ "./public/application/index.ts"));
                case 15:
                  _yield$import = _context.sent;
                  renderApp = _yield$import.renderApp;
                  _context.next = 19;
                  return renderApp(params.element, coreStart, params.history);
                case 19:
                  return _context.abrupt("return", _context.sent);
                case 20:
                case "end":
                  return _context.stop();
              }
            }, _callee);
          }));
          function mount(_x) {
            return _mount.apply(this, arguments);
          }
          return mount;
        }()
      });
      urlForwarding.forwardApp('home', 'home');
      var featureCatalogue = _objectSpread({}, this.featuresCatalogueRegistry.setup());
      featureCatalogue.register({
        id: 'home_tutorial_directory',
        title: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('home.tutorialDirectory.featureCatalogueTitle', {
          defaultMessage: 'Add sample data'
        }),
        description: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('home.tutorialDirectory.featureCatalogueDescription', {
          defaultMessage: 'Get started with sample data, visualizations, and dashboards.'
        }),
        icon: 'indexOpen',
        showOnHomePage: true,
        path: "".concat(_common_constants__WEBPACK_IMPORTED_MODULE_5__["HOME_APP_BASE_PATH"], "#/tutorial_directory"),
        category: 'data',
        order: 500
      });
      var sectionTypes = _objectSpread({}, this.sectionTypeService.setup());
      sectionTypes.registerSection(_application_components_homepage_sections_work_with_data__WEBPACK_IMPORTED_MODULE_6__["workWithDataSection"]);
      sectionTypes.registerSection(_application_components_homepage_sections_learn_basics__WEBPACK_IMPORTED_MODULE_7__["learnBasicsSection"]);
      return {
        featureCatalogue: featureCatalogue,
        environment: _objectSpread({}, this.environmentService.setup()),
        tutorials: _objectSpread({}, this.tutorialService.setup()),
        sectionTypes: sectionTypes
      };
    }
  }, {
    key: "start",
    value: function start(core, _ref2) {
      var _this2 = this;
      var data = _ref2.data,
        urlForwarding = _ref2.urlForwarding;
      var _core$application = core.application,
        capabilities = _core$application.capabilities,
        currentAppId$ = _core$application.currentAppId$,
        http = core.http;
      this.featuresCatalogueRegistry.start({
        capabilities: capabilities
      });
      this.sectionTypeService.start({
        core: core,
        data: data
      });

      // If the home app is the initial location when loading OpenSearch Dashboards...
      if (window.location.pathname === http.basePath.prepend(_common_constants__WEBPACK_IMPORTED_MODULE_5__["HOME_APP_BASE_PATH"]) && window.location.hash === '') {
        // ...wait for the app to mount initially and then...
        currentAppId$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_1__["first"])()).subscribe(function (appId) {
          if (appId === 'home') {
            // ...navigate to default app set by `opensearchDashboards.defaultAppId`.
            // This doesn't do anything as along as the default settings are kept.
            urlForwarding.navigateToDefaultApp({
              overwriteHash: false
            });
          }
        });
      }
      return {
        featureCatalogue: this.featuresCatalogueRegistry,
        getSavedHomepageLoader: function getSavedHomepageLoader() {
          return _this2.sectionTypeService.getSavedHomepageLoader();
        }
      };
    }
  }]);
  return HomePublicPlugin;
}();

/** @public */

/** @public */

/** @public */

/** @public */

/** @public */

/***/ }),

/***/ "./public/saved_homepage/_saved_homepage.ts":
/*!**************************************************!*\
  !*** ./public/saved_homepage/_saved_homepage.ts ***!
  \**************************************************/
/*! exports provided: createSavedHomepageClass */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createSavedHomepageClass", function() { return createSavedHomepageClass; });
/* harmony import */ var _saved_objects_public__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../saved_objects/public */ "plugin/savedObjects/public");
/* harmony import */ var _saved_objects_public__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_saved_objects_public__WEBPACK_IMPORTED_MODULE_0__);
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
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */


function createSavedHomepageClass(services) {
  var SavedObjectClass = Object(_saved_objects_public__WEBPACK_IMPORTED_MODULE_0__["createSavedObjectClass"])(services);
  var SavedHomepage = /*#__PURE__*/function (_SavedObjectClass) {
    _inherits(SavedHomepage, _SavedObjectClass);
    var _super = _createSuper(SavedHomepage);
    function SavedHomepage(opts) {
      _classCallCheck(this, SavedHomepage);
      if (_typeof(opts) !== 'object') {
        opts = {
          id: opts
        };
      }
      return _super.call(this, {
        type: SavedHomepage.type,
        mapping: SavedHomepage.mapping,
        id: opts.id || '',
        defaults: {
          heroes: [],
          sections: [{
            id: 'home:workWithData'
          }, {
            id: 'home:learnBasics'
          }]
        }
      });
    }
    return _createClass(SavedHomepage);
  }(SavedObjectClass);
  _defineProperty(SavedHomepage, "type", 'homepage');
  _defineProperty(SavedHomepage, "mapping", {
    heroes: 'object',
    sections: 'object'
  });
  return SavedHomepage;
}

/***/ }),

/***/ "./public/saved_homepage/index.ts":
/*!****************************************!*\
  !*** ./public/saved_homepage/index.ts ***!
  \****************************************/
/*! exports provided: SavedHomepage, createSavedHomepageLoader */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _saved_homepage__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./_saved_homepage */ "./public/saved_homepage/_saved_homepage.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedHomepage", function() { return _saved_homepage__WEBPACK_IMPORTED_MODULE_0__["SavedHomepage"]; });

/* harmony import */ var _saved_homepages__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./saved_homepages */ "./public/saved_homepage/saved_homepages.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createSavedHomepageLoader", function() { return _saved_homepages__WEBPACK_IMPORTED_MODULE_1__["createSavedHomepageLoader"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */




/***/ }),

/***/ "./public/saved_homepage/saved_homepages.ts":
/*!**************************************************!*\
  !*** ./public/saved_homepage/saved_homepages.ts ***!
  \**************************************************/
/*! exports provided: createSavedHomepageLoader */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createSavedHomepageLoader", function() { return createSavedHomepageLoader; });
/* harmony import */ var _saved_objects_public__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../saved_objects/public */ "plugin/savedObjects/public");
/* harmony import */ var _saved_objects_public__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_saved_objects_public__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _saved_homepage__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./_saved_homepage */ "./public/saved_homepage/_saved_homepage.ts");
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



function createSavedHomepageLoader(services) {
  var SavedHomepage = Object(_saved_homepage__WEBPACK_IMPORTED_MODULE_1__["createSavedHomepageClass"])(services);
  return new _saved_objects_public__WEBPACK_IMPORTED_MODULE_0__["SavedObjectLoader"](SavedHomepage, services.savedObjectsClient);
}

/***/ }),

/***/ "./public/services/environment/environment.ts":
/*!****************************************************!*\
  !*** ./public/services/environment/environment.ts ***!
  \****************************************************/
/*! exports provided: EnvironmentService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EnvironmentService", function() { return EnvironmentService; });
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

/** @public */

var EnvironmentService = /*#__PURE__*/function () {
  function EnvironmentService() {
    _classCallCheck(this, EnvironmentService);
    _defineProperty(this, "environment", {
      cloud: false,
      apmUi: false,
      ml: false
    });
  }
  _createClass(EnvironmentService, [{
    key: "setup",
    value: function setup() {
      var _this = this;
      return {
        /**
         * Update the environment to influence how the home app is presenting available features.
         * This API should not be extended for new features and will be removed in future versions
         * in favor of display specific extension apis.
         * @deprecated
         * @param update
         */
        update: function update(_update) {
          _this.environment = Object.assign({}, _this.environment, _update);
        }
      };
    }
  }, {
    key: "getEnvironment",
    value: function getEnvironment() {
      return this.environment;
    }
  }]);
  return EnvironmentService;
}();

/***/ }),

/***/ "./public/services/environment/index.ts":
/*!**********************************************!*\
  !*** ./public/services/environment/index.ts ***!
  \**********************************************/
/*! exports provided: EnvironmentService, Environment, EnvironmentServiceSetup */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./environment */ "./public/services/environment/environment.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EnvironmentService", function() { return _environment__WEBPACK_IMPORTED_MODULE_0__["EnvironmentService"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Environment", function() { return _environment__WEBPACK_IMPORTED_MODULE_0__["Environment"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EnvironmentServiceSetup", function() { return _environment__WEBPACK_IMPORTED_MODULE_0__["EnvironmentServiceSetup"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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

/***/ "./public/services/feature_catalogue/feature_catalogue_registry.ts":
/*!*************************************************************************!*\
  !*** ./public/services/feature_catalogue/feature_catalogue_registry.ts ***!
  \*************************************************************************/
/*! exports provided: FeatureCatalogueCategory, FeatureCatalogueRegistry */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FeatureCatalogueCategory", function() { return FeatureCatalogueCategory; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FeatureCatalogueRegistry", function() { return FeatureCatalogueRegistry; });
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

/** @public */
var FeatureCatalogueCategory = /*#__PURE__*/function (FeatureCatalogueCategory) {
  FeatureCatalogueCategory["ADMIN"] = "admin";
  FeatureCatalogueCategory["DATA"] = "data";
  FeatureCatalogueCategory["OTHER"] = "other";
  return FeatureCatalogueCategory;
}({});

/** @public */

/** @public */

var FeatureCatalogueRegistry = /*#__PURE__*/function () {
  function FeatureCatalogueRegistry() {
    _classCallCheck(this, FeatureCatalogueRegistry);
    _defineProperty(this, "capabilities", null);
    _defineProperty(this, "features", new Map());
    _defineProperty(this, "solutions", new Map());
  }
  _createClass(FeatureCatalogueRegistry, [{
    key: "setup",
    value: function setup() {
      var _this = this;
      return {
        register: function register(feature) {
          if (_this.features.has(feature.id)) {
            throw new Error("Feature with id [".concat(feature.id, "] has already been registered. Use a unique id."));
          }
          _this.features.set(feature.id, feature);
        },
        registerSolution: function registerSolution(solution) {
          if (_this.solutions.has(solution.id)) {
            throw new Error("Solution with id [".concat(solution.id, "] has already been registered. Use a unique id."));
          }
          _this.solutions.set(solution.id, solution);
        }
      };
    }
  }, {
    key: "start",
    value: function start(_ref) {
      var capabilities = _ref.capabilities;
      this.capabilities = capabilities;
    }
  }, {
    key: "get",
    value: function get() {
      if (this.capabilities === null) {
        throw new Error('Catalogue entries are only available after start phase');
      }
      var capabilities = this.capabilities;
      return _toConsumableArray(this.features.values()).filter(function (entry) {
        return capabilities.catalogue[entry.id] !== false && (entry.visible ? entry.visible() : true);
      }).sort(compareByKey('title'));
    }
  }, {
    key: "getSolutions",
    value: function getSolutions() {
      if (this.capabilities === null) {
        throw new Error('Catalogue entries are only available after start phase');
      }
      var capabilities = this.capabilities;
      return _toConsumableArray(this.solutions.values()).filter(function (solution) {
        return capabilities.catalogue[solution.id] !== false;
      }).sort(compareByKey('title'));
    }
  }, {
    key: "removeFeature",
    value: function removeFeature(appId) {
      this.features["delete"](appId);
    }
  }]);
  return FeatureCatalogueRegistry;
}();
var compareByKey = function compareByKey(key) {
  return function (left, right) {
    if (left[key] < right[key]) {
      return -1;
    } else if (left[key] > right[key]) {
      return 1;
    } else {
      return 0;
    }
  };
};

/***/ }),

/***/ "./public/services/feature_catalogue/index.ts":
/*!****************************************************!*\
  !*** ./public/services/feature_catalogue/index.ts ***!
  \****************************************************/
/*! exports provided: FeatureCatalogueCategory, FeatureCatalogueEntry, FeatureCatalogueSolution, FeatureCatalogueRegistry, FeatureCatalogueRegistrySetup */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _feature_catalogue_registry__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./feature_catalogue_registry */ "./public/services/feature_catalogue/feature_catalogue_registry.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FeatureCatalogueCategory", function() { return _feature_catalogue_registry__WEBPACK_IMPORTED_MODULE_0__["FeatureCatalogueCategory"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FeatureCatalogueEntry", function() { return _feature_catalogue_registry__WEBPACK_IMPORTED_MODULE_0__["FeatureCatalogueEntry"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FeatureCatalogueSolution", function() { return _feature_catalogue_registry__WEBPACK_IMPORTED_MODULE_0__["FeatureCatalogueSolution"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FeatureCatalogueRegistry", function() { return _feature_catalogue_registry__WEBPACK_IMPORTED_MODULE_0__["FeatureCatalogueRegistry"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FeatureCatalogueRegistrySetup", function() { return _feature_catalogue_registry__WEBPACK_IMPORTED_MODULE_0__["FeatureCatalogueRegistrySetup"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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

/***/ "./public/services/index.ts":
/*!**********************************!*\
  !*** ./public/services/index.ts ***!
  \**********************************/
/*! exports provided: FeatureCatalogueCategory, FeatureCatalogueEntry, FeatureCatalogueSolution, FeatureCatalogueRegistry, FeatureCatalogueRegistrySetup, EnvironmentService, Environment, EnvironmentServiceSetup, TutorialService, TutorialVariables, TutorialServiceSetup, TutorialDirectoryNoticeComponent, TutorialDirectoryHeaderLinkComponent, TutorialModuleNoticeComponent, SectionTypeService, SectionTypeServiceSetup */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _feature_catalogue__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./feature_catalogue */ "./public/services/feature_catalogue/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FeatureCatalogueCategory", function() { return _feature_catalogue__WEBPACK_IMPORTED_MODULE_0__["FeatureCatalogueCategory"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FeatureCatalogueEntry", function() { return _feature_catalogue__WEBPACK_IMPORTED_MODULE_0__["FeatureCatalogueEntry"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FeatureCatalogueSolution", function() { return _feature_catalogue__WEBPACK_IMPORTED_MODULE_0__["FeatureCatalogueSolution"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FeatureCatalogueRegistry", function() { return _feature_catalogue__WEBPACK_IMPORTED_MODULE_0__["FeatureCatalogueRegistry"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FeatureCatalogueRegistrySetup", function() { return _feature_catalogue__WEBPACK_IMPORTED_MODULE_0__["FeatureCatalogueRegistrySetup"]; });

/* harmony import */ var _environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./environment */ "./public/services/environment/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EnvironmentService", function() { return _environment__WEBPACK_IMPORTED_MODULE_1__["EnvironmentService"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Environment", function() { return _environment__WEBPACK_IMPORTED_MODULE_1__["Environment"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "EnvironmentServiceSetup", function() { return _environment__WEBPACK_IMPORTED_MODULE_1__["EnvironmentServiceSetup"]; });

/* harmony import */ var _tutorials__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./tutorials */ "./public/services/tutorials/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialService", function() { return _tutorials__WEBPACK_IMPORTED_MODULE_2__["TutorialService"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialVariables", function() { return _tutorials__WEBPACK_IMPORTED_MODULE_2__["TutorialVariables"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialServiceSetup", function() { return _tutorials__WEBPACK_IMPORTED_MODULE_2__["TutorialServiceSetup"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialDirectoryNoticeComponent", function() { return _tutorials__WEBPACK_IMPORTED_MODULE_2__["TutorialDirectoryNoticeComponent"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialDirectoryHeaderLinkComponent", function() { return _tutorials__WEBPACK_IMPORTED_MODULE_2__["TutorialDirectoryHeaderLinkComponent"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialModuleNoticeComponent", function() { return _tutorials__WEBPACK_IMPORTED_MODULE_2__["TutorialModuleNoticeComponent"]; });

/* harmony import */ var _section_type__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./section_type */ "./public/services/section_type/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SectionTypeService", function() { return _section_type__WEBPACK_IMPORTED_MODULE_3__["SectionTypeService"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SectionTypeServiceSetup", function() { return _section_type__WEBPACK_IMPORTED_MODULE_3__["SectionTypeServiceSetup"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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

/***/ "./public/services/section_type/index.ts":
/*!***********************************************!*\
  !*** ./public/services/section_type/index.ts ***!
  \***********************************************/
/*! exports provided: SectionTypeService, SectionTypeServiceSetup */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _section_type__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./section_type */ "./public/services/section_type/section_type.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SectionTypeService", function() { return _section_type__WEBPACK_IMPORTED_MODULE_0__["SectionTypeService"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SectionTypeServiceSetup", function() { return _section_type__WEBPACK_IMPORTED_MODULE_0__["SectionTypeServiceSetup"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



/***/ }),

/***/ "./public/services/section_type/section_type.ts":
/*!******************************************************!*\
  !*** ./public/services/section_type/section_type.ts ***!
  \******************************************************/
/*! exports provided: SectionTypeService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SectionTypeService", function() { return SectionTypeService; });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ "rxjs");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(rxjs__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs/operators */ "rxjs/operators");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(rxjs_operators__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _saved_homepage__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../saved_homepage */ "./public/saved_homepage/index.ts");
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
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */





// TODO: this should support error handling explicitly
// TODO: this should support async rendering through a promise
var SectionTypeService = /*#__PURE__*/function () {
  function SectionTypeService() {
    _classCallCheck(this, SectionTypeService);
    _defineProperty(this, "heroSections", {});
    _defineProperty(this, "sections", {});
    _defineProperty(this, "savedHomepageLoader", void 0);
  }
  _createClass(SectionTypeService, [{
    key: "setup",
    value: function setup() {
      var _this = this;
      return {
        /**
         * Register a new hero section type. The id must be unique.
         */
        registerHeroSection: function registerHeroSection(heroSection) {
          if (_this.heroSections[heroSection.id]) {
            throw new Error("Hero section with id '".concat(heroSection.id, "' already exists."));
          }
          _this.heroSections[heroSection.id] = heroSection;
        },
        /**
         * Register a new section type. The id must be unique.
         */
        registerSection: function registerSection(section) {
          if (_this.sections[section.id]) {
            throw new Error("Section with id '".concat(section.id, "' already exists."));
          }
          _this.sections[section.id] = section;
        }
      };
    }
  }, {
    key: "start",
    value: function start(_ref) {
      var core = _ref.core,
        data = _ref.data;
      this.savedHomepageLoader = Object(_saved_homepage__WEBPACK_IMPORTED_MODULE_2__["createSavedHomepageLoader"])({
        savedObjectsClient: core.savedObjects.client,
        indexPatterns: data.indexPatterns,
        search: data.search,
        chrome: core.chrome,
        overlays: core.overlays
      });
    }

    /**
     * Gets the current homepage in any scenario. If no homepage exists, one will be created.
     * The actual homepage that is returned is opaque to the caller, meaning this may be an
     * application-wide homepage, a workspace-specific homepage, or a user-specific homepage.
     *
     * An edge case to be aware of is if a user creates a homepage with sections from plugins,
     * then uninstalls those plugins, and navigates to the homepage. In this case, those sections
     * are ignored so that if the user installs the plugins again, they will see the sections again.
     *
     * Currently, if there are multiple candidates for the homepage, the first one will be returned.
     * This may change in the future.
     */
  }, {
    key: "getHomepage",
    value: function getHomepage() {
      var _this2 = this;
      // TODO: this should return some sort of way to know if the homepage is still loading
      // TODO: errors should be tested
      if (!this.savedHomepageLoader) {
        throw new Error('SectionTypeService has not been started yet.');
      }
      var heroes$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__["BehaviorSubject"](undefined);
      var sections$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__["BehaviorSubject"](undefined);
      var error$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__["BehaviorSubject"](undefined);
      var subscriptions = new rxjs__WEBPACK_IMPORTED_MODULE_0__["Subscription"]();
      this.fetchHomepageData().then(function (homepage) {
        var initialHeroes = Array.isArray(homepage.heroes) ? homepage.heroes : [homepage.heroes];
        var initialSections = Array.isArray(homepage.sections) ? homepage.sections : [homepage.sections];
        heroes$.next(initialHeroes.map(function (hero) {
          return _this2.heroSections[hero.id];
        }).filter(Boolean));
        sections$.next(initialSections.map(function (section) {
          return _this2.sections[section.id];
        }).filter(Boolean));
        error$.next(undefined);

        // TODO: make this debounce time configurable
        var combinedSave$ = Object(rxjs__WEBPACK_IMPORTED_MODULE_0__["combineLatest"])([heroes$, sections$]).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_1__["debounceTime"])(1000));
        subscriptions.add(combinedSave$.subscribe(function (_ref2) {
          var _ref3 = _slicedToArray(_ref2, 2),
            heroes = _ref3[0],
            sections = _ref3[1];
          if (heroes) {
            homepage.heroes = heroes.map(function (hero) {
              return {
                id: hero.id
              };
            });
          }
          if (sections) {
            homepage.sections = sections.map(function (section) {
              return {
                id: section.id
              };
            });
          }
          if (heroes || sections) {
            homepage.save({}).then(function () {
              return error$.next(undefined);
            })["catch"](function (e) {
              return error$.next(e);
            });
          }
        }));
      })["catch"](function (e) {
        error$.next(e);
      });
      return {
        heroes$: heroes$.asObservable(),
        sections$: sections$.asObservable(),
        error$: error$.asObservable(),
        saveHomepage: function saveHomepage(heroes, sections) {
          heroes$.next(heroes);
          sections$.next(sections);
        },
        cleanup: function cleanup() {
          subscriptions.unsubscribe();
        }
      };
    }

    // In the future, it may be useful to get the current state of the homepage without using observables. If that
    // is the case, this function could be extended to produce usable heroes and sections, as well as a save function
    // that properly saves the data.
  }, {
    key: "fetchHomepageData",
    value: function () {
      var _fetchHomepageData = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
        var _hits$;
        var _yield$this$savedHome, hits, id, homepage;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              if (this.savedHomepageLoader) {
                _context.next = 2;
                break;
              }
              throw new Error('SectionTypeService has not been started yet.');
            case 2:
              _context.next = 4;
              return this.savedHomepageLoader.find();
            case 4:
              _yield$this$savedHome = _context.sent;
              hits = _yield$this$savedHome.hits;
              id = (_hits$ = hits[0]) === null || _hits$ === void 0 ? void 0 : _hits$.id;
              _context.next = 9;
              return this.savedHomepageLoader.get(id);
            case 9:
              homepage = _context.sent;
              if (id) {
                _context.next = 13;
                break;
              }
              _context.next = 13;
              return homepage.save({});
            case 13:
              return _context.abrupt("return", homepage);
            case 14:
            case "end":
              return _context.stop();
          }
        }, _callee, this);
      }));
      function fetchHomepageData() {
        return _fetchHomepageData.apply(this, arguments);
      }
      return fetchHomepageData;
    }()
  }, {
    key: "getHeroSectionTypes",
    value: function getHeroSectionTypes() {
      return Object.values(this.heroSections);
    }
  }, {
    key: "getSectionTypes",
    value: function getSectionTypes() {
      return Object.values(this.sections);
    }
  }, {
    key: "getSavedHomepageLoader",
    value: function getSavedHomepageLoader() {
      if (!this.savedHomepageLoader) {
        throw new Error('SectionTypeService has not been started yet.');
      }
      return this.savedHomepageLoader;
    }
  }]);
  return SectionTypeService;
}();

// NOTE: we don't currently export a start type since start doesn't expose any APIs

/***/ }),

/***/ "./public/services/tutorials/index.ts":
/*!********************************************!*\
  !*** ./public/services/tutorials/index.ts ***!
  \********************************************/
/*! exports provided: TutorialService, TutorialVariables, TutorialServiceSetup, TutorialDirectoryNoticeComponent, TutorialDirectoryHeaderLinkComponent, TutorialModuleNoticeComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _tutorial_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tutorial_service */ "./public/services/tutorials/tutorial_service.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialService", function() { return _tutorial_service__WEBPACK_IMPORTED_MODULE_0__["TutorialService"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialVariables", function() { return _tutorial_service__WEBPACK_IMPORTED_MODULE_0__["TutorialVariables"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialServiceSetup", function() { return _tutorial_service__WEBPACK_IMPORTED_MODULE_0__["TutorialServiceSetup"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialDirectoryNoticeComponent", function() { return _tutorial_service__WEBPACK_IMPORTED_MODULE_0__["TutorialDirectoryNoticeComponent"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialDirectoryHeaderLinkComponent", function() { return _tutorial_service__WEBPACK_IMPORTED_MODULE_0__["TutorialDirectoryHeaderLinkComponent"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "TutorialModuleNoticeComponent", function() { return _tutorial_service__WEBPACK_IMPORTED_MODULE_0__["TutorialModuleNoticeComponent"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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

/***/ "./public/services/tutorials/tutorial_service.ts":
/*!*******************************************************!*\
  !*** ./public/services/tutorials/tutorial_service.ts ***!
  \*******************************************************/
/*! exports provided: TutorialService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TutorialService", function() { return TutorialService; });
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

/** @public */

/** @public */

/** @public */

/** @public */

var TutorialService = /*#__PURE__*/function () {
  function TutorialService() {
    _classCallCheck(this, TutorialService);
    _defineProperty(this, "tutorialVariables", {});
    _defineProperty(this, "tutorialDirectoryNotices", {});
    _defineProperty(this, "tutorialDirectoryHeaderLinks", {});
    _defineProperty(this, "tutorialModuleNotices", {});
  }
  _createClass(TutorialService, [{
    key: "setup",
    value: function setup() {
      var _this = this;
      return {
        /**
         * Set a variable usable in tutorial templates. Access with `{config.<key>}`.
         */
        setVariable: function setVariable(key, value) {
          if (_this.tutorialVariables[key]) {
            throw new Error('variable already set');
          }
          _this.tutorialVariables[key] = value;
        },
        /**
         * Registers a component that will be rendered at the top of tutorial directory page.
         */
        registerDirectoryNotice: function registerDirectoryNotice(id, component) {
          if (_this.tutorialDirectoryNotices[id]) {
            throw new Error("directory notice ".concat(id, " already set"));
          }
          _this.tutorialDirectoryNotices[id] = component;
        },
        /**
         * Registers a component that will be rendered next to tutorial directory title/header area.
         */
        registerDirectoryHeaderLink: function registerDirectoryHeaderLink(id, component) {
          if (_this.tutorialDirectoryHeaderLinks[id]) {
            throw new Error("directory header link ".concat(id, " already set"));
          }
          _this.tutorialDirectoryHeaderLinks[id] = component;
        },
        /**
         * Registers a component that will be rendered in the description of a tutorial that is associated with a module.
         */
        registerModuleNotice: function registerModuleNotice(id, component) {
          if (_this.tutorialModuleNotices[id]) {
            throw new Error("module notice ".concat(id, " already set"));
          }
          _this.tutorialModuleNotices[id] = component;
        }
      };
    }
  }, {
    key: "getVariables",
    value: function getVariables() {
      return this.tutorialVariables;
    }
  }, {
    key: "getDirectoryNotices",
    value: function getDirectoryNotices() {
      return Object.values(this.tutorialDirectoryNotices);
    }
  }, {
    key: "getDirectoryHeaderLinks",
    value: function getDirectoryHeaderLinks() {
      return Object.values(this.tutorialDirectoryHeaderLinks);
    }
  }, {
    key: "getModuleNotices",
    value: function getModuleNotices() {
      return Object.values(this.tutorialModuleNotices);
    }
  }]);
  return TutorialService;
}();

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

/***/ "entry/core/public":
/*!******************************************!*\
  !*** @osd/bundleRef "entry/core/public" ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('entry/core/public');
      Object.defineProperties(__webpack_exports__, Object.getOwnPropertyDescriptors(ns))
    

/***/ }),

/***/ "lodash":
/*!*******************************************!*\
  !*** external "__osdSharedDeps__.Lodash" ***!
  \*******************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.Lodash;

/***/ }),

/***/ "moment-timezone":
/*!***************************************************!*\
  !*** external "__osdSharedDeps__.MomentTimezone" ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.MomentTimezone;

/***/ }),

/***/ "plugin/dataSourceManagement/public":
/*!***********************************************************!*\
  !*** @osd/bundleRef "plugin/dataSourceManagement/public" ***!
  \***********************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/dataSourceManagement/public');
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

/***/ "react-router-dom":
/*!***************************************************!*\
  !*** external "__osdSharedDeps__.ReactRouterDom" ***!
  \***************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.ReactRouterDom;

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
//# sourceMappingURL=home.plugin.js.map