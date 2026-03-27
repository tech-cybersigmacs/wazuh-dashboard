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
/******/ 		"management": 0
/******/ 	};
/******/
/******/
/******/
/******/ 	// script path function
/******/ 	function jsonpScriptSrc(chunkId) {
/******/ 		return __webpack_require__.p + "management.chunk." + chunkId + ".js"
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
/******/ 	var jsonpArray = window["management_bundle_jsonpfunction"] = window["management_bundle_jsonpfunction"] || [];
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

/***/ "../../../node_modules/val-loader/dist/cjs.js?key=management!../../../packages/osd-ui-shared-deps/public_path_module_creator.js":
/*!******************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/val-loader/dist/cjs.js?key=management!/home/openserach-123/Documents/OpenSearch-Dashboards/packages/osd-ui-shared-deps/public_path_module_creator.js ***!
  \******************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

__webpack_require__.p = window.__osdPublicPath__['management']

/***/ }),

/***/ "../../../packages/osd-optimizer/target/worker/entry_point_creator.js":
/*!************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/packages/osd-optimizer/target/worker/entry_point_creator.js ***!
  \************************************************************************************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_val_loader_dist_cjs_js_key_management_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../node_modules/val-loader/dist/cjs.js?key=management!../../../osd-ui-shared-deps/public_path_module_creator.js */ "../../../node_modules/val-loader/dist/cjs.js?key=management!../../../packages/osd-ui-shared-deps/public_path_module_creator.js");
/* harmony import */ var _node_modules_val_loader_dist_cjs_js_key_management_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_val_loader_dist_cjs_js_key_management_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0__);
__osdBundles__.define('plugin/management/public', __webpack_require__, /*require.resolve*/(/*! ../../../../src/plugins/management/public */ "./public/index.ts"))

/***/ }),

/***/ "./common/contants.ts":
/*!****************************!*\
  !*** ./common/contants.ts ***!
  \****************************/
/*! exports provided: MANAGEMENT_APP_ID */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MANAGEMENT_APP_ID", function() { return MANAGEMENT_APP_ID; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

const MANAGEMENT_APP_ID = 'management';

/***/ }),

/***/ "./public/components/management_sections.tsx":
/*!***************************************************!*\
  !*** ./public/components/management_sections.tsx ***!
  \***************************************************/
/*! exports provided: IngestSection, DataSection, InsightsAndAlertingSection, SecuritySection, OpenSearchDashboardsSection, StackSection, managementSections */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "IngestSection", function() { return IngestSection; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DataSection", function() { return DataSection; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "InsightsAndAlertingSection", function() { return InsightsAndAlertingSection; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SecuritySection", function() { return SecuritySection; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "OpenSearchDashboardsSection", function() { return OpenSearchDashboardsSection; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "StackSection", function() { return StackSection; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "managementSections", function() { return managementSections; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../types */ "./public/types.ts");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */



const ingestTitle = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('management.sections.ingestTitle', {
  defaultMessage: 'Ingest'
});
const ingestTip = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('management.sections.ingestTip', {
  defaultMessage: 'Manage how to transform data and load it into the cluster'
});
const dataTitle = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('management.sections.dataTitle', {
  defaultMessage: 'Data'
});
const dataTip = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('management.sections.dataTip', {
  defaultMessage: 'Manage your cluster data and backups'
});
const insightsAndAlertingTitle = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('management.sections.insightsAndAlertingTitle', {
  defaultMessage: 'Alerts and Insights'
});
const insightsAndAlertingTip = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('management.sections.insightsAndAlertingTip', {
  defaultMessage: 'Manage how to detect changes in your data'
});
const sectionTitle = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('management.sections.section.title', {
  defaultMessage: 'Security'
});
const sectionTip = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('management.sections.section.tip', {
  defaultMessage: 'Control access to features and data'
});
const opensearchDashboardsTitle = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('management.sections.opensearchDashboardsTitle', {
  defaultMessage: 'Dashboards Management'
});
const opensearchDashboardsTip = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('management.sections.opensearchDashboardsTip', {
  defaultMessage: 'Customize OpenSearch Dashboards and manage saved objects'
});
const stackTitle = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('management.sections.stackTitle', {
  defaultMessage: 'Stack'
});
const stackTip = _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('management.sections.stackTip', {
  defaultMessage: 'Manage your license and upgrade the Stack'
});
const IngestSection = {
  id: _types__WEBPACK_IMPORTED_MODULE_1__["ManagementSectionId"].Ingest,
  title: ingestTitle,
  tip: ingestTip,
  order: 0
};
const DataSection = {
  id: _types__WEBPACK_IMPORTED_MODULE_1__["ManagementSectionId"].Data,
  title: dataTitle,
  tip: dataTip,
  order: 1
};
const InsightsAndAlertingSection = {
  id: _types__WEBPACK_IMPORTED_MODULE_1__["ManagementSectionId"].InsightsAndAlerting,
  title: insightsAndAlertingTitle,
  tip: insightsAndAlertingTip,
  order: 2
};
const SecuritySection = {
  id: 'security',
  title: sectionTitle,
  tip: sectionTip,
  order: 3
};
const OpenSearchDashboardsSection = {
  id: _types__WEBPACK_IMPORTED_MODULE_1__["ManagementSectionId"].OpenSearchDashboards,
  title: opensearchDashboardsTitle,
  tip: opensearchDashboardsTip,
  order: 4
};
const StackSection = {
  id: _types__WEBPACK_IMPORTED_MODULE_1__["ManagementSectionId"].Stack,
  title: stackTitle,
  tip: stackTip,
  order: 4
};
const managementSections = [IngestSection, DataSection, InsightsAndAlertingSection, SecuritySection, OpenSearchDashboardsSection, StackSection];

/***/ }),

/***/ "./public/index.ts":
/*!*************************!*\
  !*** ./public/index.ts ***!
  \*************************/
/*! exports provided: plugin, RegisterManagementAppArgs, ManagementSection, ManagementApp, ManagementAppMountParams, ManagementSetup, ManagementStart, DefinedSections, MANAGEMENT_APP_ID */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "plugin", function() { return plugin; });
/* harmony import */ var _plugin__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./plugin */ "./public/plugin.ts");
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./utils */ "./public/utils/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "RegisterManagementAppArgs", function() { return _utils__WEBPACK_IMPORTED_MODULE_1__["RegisterManagementAppArgs"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ManagementSection", function() { return _utils__WEBPACK_IMPORTED_MODULE_1__["ManagementSection"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ManagementApp", function() { return _utils__WEBPACK_IMPORTED_MODULE_1__["ManagementApp"]; });

/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./types */ "./public/types.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ManagementAppMountParams", function() { return _types__WEBPACK_IMPORTED_MODULE_2__["ManagementAppMountParams"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ManagementSetup", function() { return _types__WEBPACK_IMPORTED_MODULE_2__["ManagementSetup"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ManagementStart", function() { return _types__WEBPACK_IMPORTED_MODULE_2__["ManagementStart"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "DefinedSections", function() { return _types__WEBPACK_IMPORTED_MODULE_2__["DefinedSections"]; });

/* harmony import */ var _common_contants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../common/contants */ "./common/contants.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "MANAGEMENT_APP_ID", function() { return _common_contants__WEBPACK_IMPORTED_MODULE_3__["MANAGEMENT_APP_ID"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
  return new _plugin__WEBPACK_IMPORTED_MODULE_0__["ManagementPlugin"](initializerContext);
}




/***/ }),

/***/ "./public/management_sections_service.ts":
/*!***********************************************!*\
  !*** ./public/management_sections_service.ts ***!
  \***********************************************/
/*! exports provided: getSectionsServiceStartPrivate, ManagementSectionsService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getSectionsServiceStartPrivate", function() { return getSectionsServiceStartPrivate; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ManagementSectionsService", function() { return ManagementSectionsService; });
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./utils */ "./public/utils/index.ts");
/* harmony import */ var _components_management_sections__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/management_sections */ "./public/components/management_sections.tsx");
/* harmony import */ var _opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../opensearch_dashboards_utils/public */ "plugin/opensearchDashboardsUtils/public");
/* harmony import */ var _opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_2__);
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */




const [getSectionsServiceStartPrivate, setSectionsServiceStartPrivate] = Object(_opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_2__["createGetterSetter"])('SectionsServiceStartPrivate');

class ManagementSectionsService {
  constructor() {
    _defineProperty(this, "definedSections", void 0);
    _defineProperty(this, "sections", new Map());
    _defineProperty(this, "getAllSections", () => [...this.sections.values()]);
    _defineProperty(this, "registerSection", section => {
      if (this.sections.has(section.id)) {
        throw Error(`ManagementSection '${section.id}' already registered`);
      }
      const newSection = new _utils__WEBPACK_IMPORTED_MODULE_0__["ManagementSection"](section);
      this.sections.set(section.id, newSection);
      return newSection;
    });
    // Note on adding sections - sections can be defined in a plugin and exported as a contract
    // It is not necessary to define all sections here, although we've chose to do it for discovery reasons.
    this.definedSections = {
      ingest: this.registerSection(_components_management_sections__WEBPACK_IMPORTED_MODULE_1__["IngestSection"]),
      data: this.registerSection(_components_management_sections__WEBPACK_IMPORTED_MODULE_1__["DataSection"]),
      insightsAndAlerting: this.registerSection(_components_management_sections__WEBPACK_IMPORTED_MODULE_1__["InsightsAndAlertingSection"]),
      security: this.registerSection(_components_management_sections__WEBPACK_IMPORTED_MODULE_1__["SecuritySection"]),
      opensearchDashboards: this.registerSection(_components_management_sections__WEBPACK_IMPORTED_MODULE_1__["OpenSearchDashboardsSection"]),
      stack: this.registerSection(_components_management_sections__WEBPACK_IMPORTED_MODULE_1__["StackSection"])
    };
  }
  setup() {
    return {
      register: this.registerSection,
      section: {
        ...this.definedSections
      }
    };
  }
  start({
    capabilities
  }) {
    this.getAllSections().forEach(section => {
      if (capabilities.management.hasOwnProperty(section.id)) {
        const sectionCapabilities = capabilities.management[section.id];
        section.apps.forEach(app => {
          if (sectionCapabilities.hasOwnProperty(app.id) && sectionCapabilities[app.id] !== true) {
            app.disable();
          }
        });
      }
    });
    setSectionsServiceStartPrivate({
      getSectionsEnabled: () => this.getAllSections().filter(section => section.enabled)
    });
    return {};
  }
}

/***/ }),

/***/ "./public/plugin.ts":
/*!**************************!*\
  !*** ./public/plugin.ts ***!
  \**************************/
/*! exports provided: ManagementPlugin */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ManagementPlugin", function() { return ManagementPlugin; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ "rxjs");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(rxjs__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _core_public__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../core/public */ "entry/core/public");
/* harmony import */ var _core_public__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_core_public__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _common_contants__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../common/contants */ "./common/contants.ts");
/* harmony import */ var _management_sections_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./management_sections_service */ "./public/management_sections_service.ts");
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */






class ManagementPlugin {
  constructor(initializerContext) {
    this.initializerContext = initializerContext;
    _defineProperty(this, "managementSections", new _management_sections_service__WEBPACK_IMPORTED_MODULE_4__["ManagementSectionsService"]());
    _defineProperty(this, "appUpdater", new rxjs__WEBPACK_IMPORTED_MODULE_1__["BehaviorSubject"](() => ({})));
    _defineProperty(this, "hasAnyEnabledApps", true);
    _defineProperty(this, "title", _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('management.dashboardManagement.title', {
      defaultMessage: 'Dashboards Management'
    }));
  }
  setup(core, {
    home,
    managementOverview
  }) {
    const opensearchDashboardsVersion = this.initializerContext.env.packageInfo.version;
    core.application.register({
      id: _common_contants__WEBPACK_IMPORTED_MODULE_3__["MANAGEMENT_APP_ID"],
      title: this.title,
      order: 9030,
      icon: '/ui/logos/opensearch_mark.svg',
      category: _core_public__WEBPACK_IMPORTED_MODULE_2__["DEFAULT_APP_CATEGORIES"].management,
      updater$: this.appUpdater,
      async mount(params) {
        const {
          renderApp
        } = await Promise.all(/*! import() */[__webpack_require__.e(0), __webpack_require__.e(1)]).then(__webpack_require__.bind(null, /*! ./application */ "./public/application.tsx"));
        const [coreStart] = await core.getStartServices();
        return renderApp(params, {
          sections: Object(_management_sections_service__WEBPACK_IMPORTED_MODULE_4__["getSectionsServiceStartPrivate"])(),
          opensearchDashboardsVersion,
          setBreadcrumbs: coreStart.chrome.setBreadcrumbs
        });
      }
    });
    managementOverview === null || managementOverview === void 0 || managementOverview.register({
      id: _common_contants__WEBPACK_IMPORTED_MODULE_3__["MANAGEMENT_APP_ID"],
      title: this.title,
      description: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('management.dashboardManagement.description', {
        defaultMessage: 'Manage Dashboards saved objects and data source connections. You can also modify advanced settings for Dashboards.'
      }),
      order: 9030
    });
    return {
      sections: this.managementSections.setup()
    };
  }
  start(core) {
    this.managementSections.start({
      capabilities: core.application.capabilities
    });
    this.hasAnyEnabledApps = Object(_management_sections_service__WEBPACK_IMPORTED_MODULE_4__["getSectionsServiceStartPrivate"])().getSectionsEnabled().some(section => section.getAppsEnabled().length > 0);
    if (!this.hasAnyEnabledApps) {
      this.appUpdater.next(() => {
        return {
          status: _core_public__WEBPACK_IMPORTED_MODULE_2__["AppStatus"].inaccessible,
          navLinkStatus: _core_public__WEBPACK_IMPORTED_MODULE_2__["AppNavLinkStatus"].hidden
        };
      });
    }
    return {};
  }
}

/***/ }),

/***/ "./public/types.ts":
/*!*************************!*\
  !*** ./public/types.ts ***!
  \*************************/
/*! exports provided: ManagementSectionId */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ManagementSectionId", function() { return ManagementSectionId; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

// eslint-disable-next-line @typescript-eslint/no-empty-interface

let ManagementSectionId = /*#__PURE__*/function (ManagementSectionId) {
  ManagementSectionId["Ingest"] = "ingest";
  ManagementSectionId["Data"] = "data";
  ManagementSectionId["InsightsAndAlerting"] = "insightsAndAlerting";
  ManagementSectionId["Security"] = "security";
  ManagementSectionId["OpenSearchDashboards"] = "opensearch-dashboards";
  ManagementSectionId["Stack"] = "stack";
  return ManagementSectionId;
}({});

/***/ }),

/***/ "./public/utils/breadcrumbs.ts":
/*!*************************************!*\
  !*** ./public/utils/breadcrumbs.ts ***!
  \*************************************/
/*! exports provided: MANAGEMENT_BREADCRUMB */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MANAGEMENT_BREADCRUMB", function() { return MANAGEMENT_BREADCRUMB; });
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


const MANAGEMENT_BREADCRUMB = {
  text: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('management.breadcrumb', {
    defaultMessage: 'Dashboards Management'
  }),
  href: '/'
};

/***/ }),

/***/ "./public/utils/index.ts":
/*!*******************************!*\
  !*** ./public/utils/index.ts ***!
  \*******************************/
/*! exports provided: MANAGEMENT_BREADCRUMB, ManagementApp, RegisterManagementAppArgs, ManagementSection, RegisterManagementSectionArgs */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _breadcrumbs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./breadcrumbs */ "./public/utils/breadcrumbs.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "MANAGEMENT_BREADCRUMB", function() { return _breadcrumbs__WEBPACK_IMPORTED_MODULE_0__["MANAGEMENT_BREADCRUMB"]; });

/* harmony import */ var _management_app__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./management_app */ "./public/utils/management_app.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ManagementApp", function() { return _management_app__WEBPACK_IMPORTED_MODULE_1__["ManagementApp"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "RegisterManagementAppArgs", function() { return _management_app__WEBPACK_IMPORTED_MODULE_1__["RegisterManagementAppArgs"]; });

/* harmony import */ var _management_section__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./management_section */ "./public/utils/management_section.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ManagementSection", function() { return _management_section__WEBPACK_IMPORTED_MODULE_2__["ManagementSection"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "RegisterManagementSectionArgs", function() { return _management_section__WEBPACK_IMPORTED_MODULE_2__["RegisterManagementSectionArgs"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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

/***/ "./public/utils/management_app.ts":
/*!****************************************!*\
  !*** ./public/utils/management_app.ts ***!
  \****************************************/
/*! exports provided: ManagementApp */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ManagementApp", function() { return ManagementApp; });
/* harmony import */ var _management_item__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./management_item */ "./public/utils/management_item.ts");
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */


class ManagementApp extends _management_item__WEBPACK_IMPORTED_MODULE_0__["ManagementItem"] {
  constructor(args) {
    super(args);
    _defineProperty(this, "mount", void 0);
    _defineProperty(this, "basePath", void 0);
    this.mount = args.mount;
    this.basePath = args.basePath;
  }
}

/***/ }),

/***/ "./public/utils/management_item.ts":
/*!*****************************************!*\
  !*** ./public/utils/management_item.ts ***!
  \*****************************************/
/*! exports provided: ManagementItem */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ManagementItem", function() { return ManagementItem; });
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

class ManagementItem {
  constructor({
    id,
    title,
    tip,
    order = 100,
    euiIconType,
    icon,
    showExperimentalBadge
  }) {
    _defineProperty(this, "id", '');
    _defineProperty(this, "title", void 0);
    _defineProperty(this, "tip", void 0);
    _defineProperty(this, "order", void 0);
    _defineProperty(this, "showExperimentalBadge", void 0);
    _defineProperty(this, "euiIconType", void 0);
    _defineProperty(this, "icon", void 0);
    _defineProperty(this, "enabled", true);
    this.id = id;
    this.title = title;
    this.tip = tip;
    this.order = order;
    this.euiIconType = euiIconType;
    this.icon = icon;
    this.showExperimentalBadge = !!showExperimentalBadge;
  }
  disable() {
    this.enabled = false;
  }
  enable() {
    this.enabled = true;
  }
}

/***/ }),

/***/ "./public/utils/management_section.ts":
/*!********************************************!*\
  !*** ./public/utils/management_section.ts ***!
  \********************************************/
/*! exports provided: ManagementSection */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ManagementSection", function() { return ManagementSection; });
/* harmony import */ var _management_item__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./management_item */ "./public/utils/management_item.ts");
/* harmony import */ var _management_app__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./management_app */ "./public/utils/management_app.ts");
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */



class ManagementSection extends _management_item__WEBPACK_IMPORTED_MODULE_0__["ManagementItem"] {
  constructor(args) {
    super(args);
    _defineProperty(this, "apps", []);
  }
  registerApp(args) {
    if (this.getApp(args.id)) {
      throw new Error(`Management app already registered - id: ${args.id}, title: ${args.title}`);
    }
    const app = new _management_app__WEBPACK_IMPORTED_MODULE_1__["ManagementApp"]({
      ...args,
      basePath: `/${this.id}/${args.id}`
    });
    this.apps.push(app);
    return app;
  }
  getApp(id) {
    return this.apps.find(app => app.id === id);
  }
  getAppsEnabled() {
    return this.apps.filter(app => app.enabled);
  }
}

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

/***/ "tslib":
/*!******************************************!*\
  !*** external "__osdSharedDeps__.TsLib" ***!
  \******************************************/
/*! no static exports found */
/***/ (function(module, exports) {

module.exports = __osdSharedDeps__.TsLib;

/***/ })

/******/ });
//# sourceMappingURL=management.plugin.js.map