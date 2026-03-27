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
/******/ 		"savedObjectsManagement": 0
/******/ 	};
/******/
/******/
/******/
/******/ 	// script path function
/******/ 	function jsonpScriptSrc(chunkId) {
/******/ 		return __webpack_require__.p + "savedObjectsManagement.chunk." + chunkId + ".js"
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
/******/ 	var jsonpArray = window["savedObjectsManagement_bundle_jsonpfunction"] = window["savedObjectsManagement_bundle_jsonpfunction"] || [];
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

/***/ "../../../node_modules/val-loader/dist/cjs.js?key=savedObjectsManagement!../../../packages/osd-ui-shared-deps/public_path_module_creator.js":
/*!******************************************************************************************************************************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/node_modules/val-loader/dist/cjs.js?key=savedObjectsManagement!/home/openserach-123/Documents/OpenSearch-Dashboards/packages/osd-ui-shared-deps/public_path_module_creator.js ***!
  \******************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

__webpack_require__.p = window.__osdPublicPath__['savedObjectsManagement']

/***/ }),

/***/ "../../../packages/osd-optimizer/target/worker/entry_point_creator.js":
/*!************************************************************************************************************************!*\
  !*** /home/openserach-123/Documents/OpenSearch-Dashboards/packages/osd-optimizer/target/worker/entry_point_creator.js ***!
  \************************************************************************************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_val_loader_dist_cjs_js_key_savedObjectsManagement_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../node_modules/val-loader/dist/cjs.js?key=savedObjectsManagement!../../../osd-ui-shared-deps/public_path_module_creator.js */ "../../../node_modules/val-loader/dist/cjs.js?key=savedObjectsManagement!../../../packages/osd-ui-shared-deps/public_path_module_creator.js");
/* harmony import */ var _node_modules_val_loader_dist_cjs_js_key_savedObjectsManagement_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_val_loader_dist_cjs_js_key_savedObjectsManagement_osd_ui_shared_deps_public_path_module_creator_js__WEBPACK_IMPORTED_MODULE_0__);
__osdBundles__.define('plugin/savedObjectsManagement/public', __webpack_require__, /*require.resolve*/(/*! ../../../../src/plugins/saved_objects_management/public */ "./public/index.ts"))
__osdBundles__.define('plugin/savedObjectsManagement/public/lib', __webpack_require__, /*require.resolve*/(/*! ../../../../src/plugins/saved_objects_management/public/lib */ "./public/lib/index.ts"))

/***/ }),

/***/ "./common/index.ts":
/*!*************************!*\
  !*** ./common/index.ts ***!
  \*************************/
/*! exports provided: SavedObjectRelation, SavedObjectWithMetadata, SavedObjectMetadata */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./types */ "./common/types.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectRelation", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["SavedObjectRelation"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectWithMetadata", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["SavedObjectWithMetadata"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectMetadata", function() { return _types__WEBPACK_IMPORTED_MODULE_0__["SavedObjectMetadata"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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

/***/ "./common/types.ts":
/*!*************************!*\
  !*** ./common/types.ts ***!
  \*************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./public/index.ts":
/*!*************************!*\
  !*** ./public/index.ts ***!
  \*************************/
/*! exports provided: SavedObjectsManagementPluginSetup, SavedObjectsManagementPluginStart, SavedObjectsManagementActionServiceSetup, SavedObjectsManagementActionServiceStart, SavedObjectsManagementAction, SavedObjectsManagementColumnServiceSetup, SavedObjectsManagementColumnServiceStart, SavedObjectsManagementColumn, SavedObjectsManagementNamespaceServiceSetup, SavedObjectsManagementNamespaceServiceStart, SavedObjectsManagementNamespace, SavedObjectsManagementRecord, ISavedObjectsManagementServiceRegistry, SavedObjectsManagementServiceRegistryEntry, ProcessedImportResponse, processImportResponse, FailedImport, SavedObjectRelation, SavedObjectWithMetadata, SavedObjectMetadata, SAVED_OBJECT_DELETE_TRIGGER, savedObjectDeleteTrigger, SavedObjectDeleteContext, plugin */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "plugin", function() { return plugin; });
/* harmony import */ var _plugin__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./plugin */ "./public/plugin.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementPluginSetup", function() { return _plugin__WEBPACK_IMPORTED_MODULE_0__["SavedObjectsManagementPluginSetup"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementPluginStart", function() { return _plugin__WEBPACK_IMPORTED_MODULE_0__["SavedObjectsManagementPluginStart"]; });

/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./services */ "./public/services/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementActionServiceSetup", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["SavedObjectsManagementActionServiceSetup"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementActionServiceStart", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["SavedObjectsManagementActionServiceStart"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementAction", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["SavedObjectsManagementAction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementColumnServiceSetup", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["SavedObjectsManagementColumnServiceSetup"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementColumnServiceStart", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["SavedObjectsManagementColumnServiceStart"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementColumn", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["SavedObjectsManagementColumn"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementNamespaceServiceSetup", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["SavedObjectsManagementNamespaceServiceSetup"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementNamespaceServiceStart", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["SavedObjectsManagementNamespaceServiceStart"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementNamespace", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["SavedObjectsManagementNamespace"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementRecord", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["SavedObjectsManagementRecord"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ISavedObjectsManagementServiceRegistry", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["ISavedObjectsManagementServiceRegistry"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementServiceRegistryEntry", function() { return _services__WEBPACK_IMPORTED_MODULE_1__["SavedObjectsManagementServiceRegistryEntry"]; });

/* harmony import */ var _lib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./lib */ "./public/lib/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ProcessedImportResponse", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["ProcessedImportResponse"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "processImportResponse", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["processImportResponse"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FailedImport", function() { return _lib__WEBPACK_IMPORTED_MODULE_2__["FailedImport"]; });

/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./types */ "./public/types.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectRelation", function() { return _types__WEBPACK_IMPORTED_MODULE_3__["SavedObjectRelation"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectWithMetadata", function() { return _types__WEBPACK_IMPORTED_MODULE_3__["SavedObjectWithMetadata"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectMetadata", function() { return _types__WEBPACK_IMPORTED_MODULE_3__["SavedObjectMetadata"]; });

/* harmony import */ var _triggers__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./triggers */ "./public/triggers/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SAVED_OBJECT_DELETE_TRIGGER", function() { return _triggers__WEBPACK_IMPORTED_MODULE_4__["SAVED_OBJECT_DELETE_TRIGGER"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "savedObjectDeleteTrigger", function() { return _triggers__WEBPACK_IMPORTED_MODULE_4__["savedObjectDeleteTrigger"]; });

/* harmony import */ var _ui_actions_bootstrap__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./ui_actions_bootstrap */ "./public/ui_actions_bootstrap.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectDeleteContext", function() { return _ui_actions_bootstrap__WEBPACK_IMPORTED_MODULE_5__["SavedObjectDeleteContext"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
  return new _plugin__WEBPACK_IMPORTED_MODULE_0__["SavedObjectsManagementPlugin"]();
}

/***/ }),

/***/ "./public/lib/case_conversion.ts":
/*!***************************************!*\
  !*** ./public/lib/case_conversion.ts ***!
  \***************************************/
/*! exports provided: keysToCamelCaseShallow */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "keysToCamelCaseShallow", function() { return keysToCamelCaseShallow; });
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


function keysToCamelCaseShallow(object) {
  return Object(lodash__WEBPACK_IMPORTED_MODULE_0__["mapKeys"])(object, (value, key) => Object(lodash__WEBPACK_IMPORTED_MODULE_0__["camelCase"])(key));
}

/***/ }),

/***/ "./public/lib/create_field_list.ts":
/*!*****************************************!*\
  !*** ./public/lib/create_field_list.ts ***!
  \*****************************************/
/*! exports provided: createFieldList */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createFieldList", function() { return createFieldList; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../data/public */ "plugin/data/public");
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_data_public__WEBPACK_IMPORTED_MODULE_1__);
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */



const maxRecursiveIterations = 20;
function createFieldList(object, service) {
  let fields = Object.entries(object.attributes).reduce((objFields, [key, value]) => {
    return [...objFields, ...createFields(key, value)];
  }, []);
  // Special handling for references which isn't within "attributes"
  fields = [...fields, ...createFields('references', object.references)];
  if (service && service.Class) {
    addFieldsFromClass(service.Class, fields);
  }
  return fields;
}

/**
 * Creates a field definition and pushes it to the memo stack. This function
 * is designed to be used in conjunction with _.reduce(). If the
 * values is plain object it will recurse through all the keys till it hits
 * a string, number or an array.
 *
 * @param {string} key The key of the field
 * @param {mixed} value The value of the field
 * @param {array} parents The parent keys to the field
 * @returns {array}
 */
const createFields = (key, value, parents = []) => {
  const path = [...parents, key];
  if (path.length > maxRecursiveIterations) {
    return [];
  }
  const field = {
    type: 'text',
    name: path.join('.'),
    value
  };
  if (Object(lodash__WEBPACK_IMPORTED_MODULE_0__["isString"])(field.value)) {
    try {
      field.value = JSON.stringify(JSON.parse(field.value), undefined, 2);
      field.type = 'json';
    } catch (err) {
      field.type = 'text';
    }
  } else if (Object(lodash__WEBPACK_IMPORTED_MODULE_0__["isNumber"])(field.value)) {
    field.type = 'number';
  } else if (Array.isArray(field.value)) {
    field.type = 'array';
    field.value = JSON.stringify(field.value, undefined, 2);
  } else if (Object(lodash__WEBPACK_IMPORTED_MODULE_0__["isBoolean"])(field.value)) {
    field.type = 'boolean';
  } else if (Object(lodash__WEBPACK_IMPORTED_MODULE_0__["isPlainObject"])(field.value)) {
    let fields = [];
    Object(lodash__WEBPACK_IMPORTED_MODULE_0__["forOwn"])(field.value, (childValue, childKey) => {
      fields = [...fields, ...createFields(childKey, childValue, path)];
    });
    return fields;
  }
  return [field];
};
const addFieldsFromClass = function (Class, fields) {
  const fieldMap = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["keyBy"])(fields, 'name');
  Object(lodash__WEBPACK_IMPORTED_MODULE_0__["forOwn"])(Class.mapping, (opensearchType, name) => {
    if (!name || fieldMap[name]) {
      return;
    }
    const getFieldTypeFromOpenSearchType = () => {
      switch (Object(_data_public__WEBPACK_IMPORTED_MODULE_1__["castOpenSearchToOsdFieldTypeName"])(opensearchType)) {
        case 'string':
          return 'text';
        case 'number':
          return 'number';
        case 'boolean':
          return 'boolean';
        default:
          return 'json';
      }
    };
    fields.push({
      name,
      type: getFieldTypeFromOpenSearchType(),
      value: undefined
    });
  });
  if (Class.searchSource && !fieldMap['kibanaSavedObjectMeta.searchSourceJSON']) {
    fields.push({
      name: 'kibanaSavedObjectMeta.searchSourceJSON',
      type: 'json',
      value: '{}'
    });
  }
  if (!fieldMap.references) {
    fields.push({
      name: 'references',
      type: 'array',
      value: '[]'
    });
  }
};

/***/ }),

/***/ "./public/lib/extract_export_details.ts":
/*!**********************************************!*\
  !*** ./public/lib/extract_export_details.ts ***!
  \**********************************************/
/*! exports provided: extractExportDetails */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "extractExportDetails", function() { return extractExportDetails; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

async function extractExportDetails(blob) {
  const reader = new FileReader();
  const content = await new Promise((resolve, reject) => {
    reader.addEventListener('loadend', e => {
      resolve(e.target.result);
    });
    reader.addEventListener('error', e => {
      reject(e);
    });
    reader.readAsText(blob, 'utf-8');
  });
  const lines = content.split('\n').filter(l => l.length > 0);
  const maybeDetails = JSON.parse(lines[lines.length - 1]);
  if (isExportDetails(maybeDetails)) {
    return maybeDetails;
  }
}
function isExportDetails(object) {
  return 'exportedCount' in object && 'missingRefCount' in object && 'missingReferences' in object;
}

/***/ }),

/***/ "./public/lib/fetch_export_by_type_and_search.ts":
/*!*******************************************************!*\
  !*** ./public/lib/fetch_export_by_type_and_search.ts ***!
  \*******************************************************/
/*! exports provided: fetchExportByTypeAndSearch */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fetchExportByTypeAndSearch", function() { return fetchExportByTypeAndSearch; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

async function fetchExportByTypeAndSearch(http, types, search, includeReferencesDeep = false) {
  return http.post('/api/saved_objects/_export', {
    body: JSON.stringify({
      type: types,
      search,
      includeReferencesDeep
    })
  });
}

/***/ }),

/***/ "./public/lib/fetch_export_objects.ts":
/*!********************************************!*\
  !*** ./public/lib/fetch_export_objects.ts ***!
  \********************************************/
/*! exports provided: fetchExportObjects */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "fetchExportObjects", function() { return fetchExportObjects; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

async function fetchExportObjects(http, objects, includeReferencesDeep = false) {
  return http.post('/api/saved_objects/_export', {
    body: JSON.stringify({
      objects,
      includeReferencesDeep
    })
  });
}

/***/ }),

/***/ "./public/lib/filter_query.ts":
/*!************************************!*\
  !*** ./public/lib/filter_query.ts ***!
  \************************************/
/*! exports provided: filterQuery */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "filterQuery", function() { return filterQuery; });
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

function filterQuery(allowedVals, requestedVals) {
  const filteredVals = requestedVals ? allowedVals.filter(val => requestedVals.includes(val)) : allowedVals;
  return filteredVals;
}

/***/ }),

/***/ "./public/lib/find_objects.ts":
/*!************************************!*\
  !*** ./public/lib/find_objects.ts ***!
  \************************************/
/*! exports provided: findObjects, findObject */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "findObjects", function() { return findObjects; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "findObject", function() { return findObject; });
/* harmony import */ var _case_conversion__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./case_conversion */ "./public/lib/case_conversion.ts");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */


async function findObjects(http, findOptions) {
  const response = await http.get('/api/opensearch-dashboards/management/saved_objects/_find', {
    query: findOptions
  });
  return Object(_case_conversion__WEBPACK_IMPORTED_MODULE_0__["keysToCamelCaseShallow"])(response);
}
async function findObject(http, type, id) {
  return await http.get(`/api/opensearch-dashboards/management/saved_objects/${encodeURIComponent(type)}/${encodeURIComponent(id)}`);
}

/***/ }),

/***/ "./public/lib/get_allowed_types.ts":
/*!*****************************************!*\
  !*** ./public/lib/get_allowed_types.ts ***!
  \*****************************************/
/*! exports provided: getAllowedTypes */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getAllowedTypes", function() { return getAllowedTypes; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

async function getAllowedTypes(http) {
  const response = await http.get('/api/opensearch-dashboards/management/saved_objects/_allowed_types');
  return response.types;
}

/***/ }),

/***/ "./public/lib/get_default_title.ts":
/*!*****************************************!*\
  !*** ./public/lib/get_default_title.ts ***!
  \*****************************************/
/*! exports provided: getDefaultTitle */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getDefaultTitle", function() { return getDefaultTitle; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

function getDefaultTitle(object) {
  return `${object.type} [id=${object.id}]`;
}

/***/ }),

/***/ "./public/lib/get_relationships.ts":
/*!*****************************************!*\
  !*** ./public/lib/get_relationships.ts ***!
  \*****************************************/
/*! exports provided: getRelationships */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getRelationships", function() { return getRelationships; });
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


async function getRelationships(http, type, id, savedObjectTypes) {
  const url = `/api/opensearch-dashboards/management/saved_objects/relationships/${encodeURIComponent(type)}/${encodeURIComponent(id)}`;
  try {
    return await http.get(url, {
      query: {
        savedObjectTypes
      }
    });
  } catch (respError) {
    const respBody = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(respError, 'data', {});
    const err = new Error(respBody.message || respBody.error || `${respError.status} Response`);
    err.statusCode = respBody.statusCode || respError.status;
    err.body = respBody;
    throw err;
  }
}

/***/ }),

/***/ "./public/lib/get_saved_object_counts.ts":
/*!***********************************************!*\
  !*** ./public/lib/get_saved_object_counts.ts ***!
  \***********************************************/
/*! exports provided: getSavedObjectCounts */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getSavedObjectCounts", function() { return getSavedObjectCounts; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

async function getSavedObjectCounts(http, options) {
  return await http.post(`/api/opensearch-dashboards/management/saved_objects/scroll/counts`, {
    body: JSON.stringify(options)
  });
}

/***/ }),

/***/ "./public/lib/get_saved_object_label.ts":
/*!**********************************************!*\
  !*** ./public/lib/get_saved_object_label.ts ***!
  \**********************************************/
/*! exports provided: getSavedObjectLabel */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getSavedObjectLabel", function() { return getSavedObjectLabel; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

function getSavedObjectLabel(type) {
  switch (type) {
    case 'index-pattern':
    case 'index-patterns':
    case 'indexPatterns':
      return 'index patterns';
    default:
      return type;
  }
}

/***/ }),

/***/ "./public/lib/import_file.ts":
/*!***********************************!*\
  !*** ./public/lib/import_file.ts ***!
  \***********************************/
/*! exports provided: importFile */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "importFile", function() { return importFile; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

async function importFile(http, file, {
  createNewCopies,
  overwrite
}, selectedDataSourceId) {
  const formData = new FormData();
  formData.append('file', file);
  const query = createNewCopies ? {
    createNewCopies
  } : {
    overwrite
  };
  if (selectedDataSourceId) {
    query.dataSourceId = selectedDataSourceId;
  }
  return await http.post('/api/saved_objects/_import', {
    body: formData,
    headers: {
      // Important to be undefined, it forces proper headers to be set for FormData
      'Content-Type': undefined
    },
    query
  });
}

/***/ }),

/***/ "./public/lib/import_legacy_file.ts":
/*!******************************************!*\
  !*** ./public/lib/import_legacy_file.ts ***!
  \******************************************/
/*! exports provided: importLegacyFile */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "importLegacyFile", function() { return importLegacyFile; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

async function importLegacyFile(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = event => {
      const result = event.target.result;
      try {
        resolve(JSON.parse(result));
      } catch (e) {
        reject(e);
      }
    };
    fr.readAsText(file);
  });
}

/***/ }),

/***/ "./public/lib/in_app_url.ts":
/*!**********************************!*\
  !*** ./public/lib/in_app_url.ts ***!
  \**********************************/
/*! exports provided: canViewInApp */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "canViewInApp", function() { return canViewInApp; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

function canViewInApp(uiCapabilities, type) {
  switch (type) {
    case 'search':
    case 'searches':
      return uiCapabilities.discover.show;
    case 'visualization':
    case 'visualizations':
      return uiCapabilities.visualize.show;
    case 'augment-vis':
      return uiCapabilities.visAugmenter.show;
    case 'index-pattern':
    case 'index-patterns':
    case 'indexPatterns':
      return uiCapabilities.management.opensearchDashboards.indexPatterns;
    case 'dashboard':
    case 'dashboards':
      return uiCapabilities.dashboard.show;
    case 'homepage':
      return uiCapabilities.home.show;
    default:
      return uiCapabilities[type].show;
  }
}

/***/ }),

/***/ "./public/lib/index.ts":
/*!*****************************!*\
  !*** ./public/lib/index.ts ***!
  \*****************************/
/*! exports provided: fetchExportByTypeAndSearch, fetchExportObjects, canViewInApp, getRelationships, getSavedObjectCounts, SavedObjectCountOptions, getSavedObjectLabel, importFile, importLegacyFile, parseQuery, resolveImportErrors, resolveIndexPatternConflicts, resolveSavedObjects, resolveSavedSearches, saveObject, saveObjects, logLegacyImport, processImportResponse, ProcessedImportResponse, FailedImport, getDefaultTitle, findObjects, findObject, extractExportDetails, SavedObjectsExportResultDetails, createFieldList, getAllowedTypes, filterQuery */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _fetch_export_by_type_and_search__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./fetch_export_by_type_and_search */ "./public/lib/fetch_export_by_type_and_search.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "fetchExportByTypeAndSearch", function() { return _fetch_export_by_type_and_search__WEBPACK_IMPORTED_MODULE_0__["fetchExportByTypeAndSearch"]; });

/* harmony import */ var _fetch_export_objects__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./fetch_export_objects */ "./public/lib/fetch_export_objects.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "fetchExportObjects", function() { return _fetch_export_objects__WEBPACK_IMPORTED_MODULE_1__["fetchExportObjects"]; });

/* harmony import */ var _in_app_url__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./in_app_url */ "./public/lib/in_app_url.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "canViewInApp", function() { return _in_app_url__WEBPACK_IMPORTED_MODULE_2__["canViewInApp"]; });

/* harmony import */ var _get_relationships__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./get_relationships */ "./public/lib/get_relationships.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getRelationships", function() { return _get_relationships__WEBPACK_IMPORTED_MODULE_3__["getRelationships"]; });

/* harmony import */ var _get_saved_object_counts__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./get_saved_object_counts */ "./public/lib/get_saved_object_counts.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getSavedObjectCounts", function() { return _get_saved_object_counts__WEBPACK_IMPORTED_MODULE_4__["getSavedObjectCounts"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectCountOptions", function() { return _get_saved_object_counts__WEBPACK_IMPORTED_MODULE_4__["SavedObjectCountOptions"]; });

/* harmony import */ var _get_saved_object_label__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./get_saved_object_label */ "./public/lib/get_saved_object_label.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getSavedObjectLabel", function() { return _get_saved_object_label__WEBPACK_IMPORTED_MODULE_5__["getSavedObjectLabel"]; });

/* harmony import */ var _import_file__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./import_file */ "./public/lib/import_file.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "importFile", function() { return _import_file__WEBPACK_IMPORTED_MODULE_6__["importFile"]; });

/* harmony import */ var _import_legacy_file__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./import_legacy_file */ "./public/lib/import_legacy_file.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "importLegacyFile", function() { return _import_legacy_file__WEBPACK_IMPORTED_MODULE_7__["importLegacyFile"]; });

/* harmony import */ var _parse_query__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./parse_query */ "./public/lib/parse_query.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "parseQuery", function() { return _parse_query__WEBPACK_IMPORTED_MODULE_8__["parseQuery"]; });

/* harmony import */ var _resolve_import_errors__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./resolve_import_errors */ "./public/lib/resolve_import_errors.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "resolveImportErrors", function() { return _resolve_import_errors__WEBPACK_IMPORTED_MODULE_9__["resolveImportErrors"]; });

/* harmony import */ var _resolve_saved_objects__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./resolve_saved_objects */ "./public/lib/resolve_saved_objects.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "resolveIndexPatternConflicts", function() { return _resolve_saved_objects__WEBPACK_IMPORTED_MODULE_10__["resolveIndexPatternConflicts"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "resolveSavedObjects", function() { return _resolve_saved_objects__WEBPACK_IMPORTED_MODULE_10__["resolveSavedObjects"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "resolveSavedSearches", function() { return _resolve_saved_objects__WEBPACK_IMPORTED_MODULE_10__["resolveSavedSearches"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "saveObject", function() { return _resolve_saved_objects__WEBPACK_IMPORTED_MODULE_10__["saveObject"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "saveObjects", function() { return _resolve_saved_objects__WEBPACK_IMPORTED_MODULE_10__["saveObjects"]; });

/* harmony import */ var _log_legacy_import__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./log_legacy_import */ "./public/lib/log_legacy_import.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "logLegacyImport", function() { return _log_legacy_import__WEBPACK_IMPORTED_MODULE_11__["logLegacyImport"]; });

/* harmony import */ var _process_import_response__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./process_import_response */ "./public/lib/process_import_response.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "processImportResponse", function() { return _process_import_response__WEBPACK_IMPORTED_MODULE_12__["processImportResponse"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ProcessedImportResponse", function() { return _process_import_response__WEBPACK_IMPORTED_MODULE_12__["ProcessedImportResponse"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "FailedImport", function() { return _process_import_response__WEBPACK_IMPORTED_MODULE_12__["FailedImport"]; });

/* harmony import */ var _get_default_title__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./get_default_title */ "./public/lib/get_default_title.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getDefaultTitle", function() { return _get_default_title__WEBPACK_IMPORTED_MODULE_13__["getDefaultTitle"]; });

/* harmony import */ var _find_objects__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ./find_objects */ "./public/lib/find_objects.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "findObjects", function() { return _find_objects__WEBPACK_IMPORTED_MODULE_14__["findObjects"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "findObject", function() { return _find_objects__WEBPACK_IMPORTED_MODULE_14__["findObject"]; });

/* harmony import */ var _extract_export_details__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ./extract_export_details */ "./public/lib/extract_export_details.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "extractExportDetails", function() { return _extract_export_details__WEBPACK_IMPORTED_MODULE_15__["extractExportDetails"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsExportResultDetails", function() { return _extract_export_details__WEBPACK_IMPORTED_MODULE_15__["SavedObjectsExportResultDetails"]; });

/* harmony import */ var _create_field_list__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ./create_field_list */ "./public/lib/create_field_list.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createFieldList", function() { return _create_field_list__WEBPACK_IMPORTED_MODULE_16__["createFieldList"]; });

/* harmony import */ var _get_allowed_types__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ./get_allowed_types */ "./public/lib/get_allowed_types.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getAllowedTypes", function() { return _get_allowed_types__WEBPACK_IMPORTED_MODULE_17__["getAllowedTypes"]; });

/* harmony import */ var _filter_query__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ./filter_query */ "./public/lib/filter_query.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "filterQuery", function() { return _filter_query__WEBPACK_IMPORTED_MODULE_18__["filterQuery"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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

/***/ "./public/lib/log_legacy_import.ts":
/*!*****************************************!*\
  !*** ./public/lib/log_legacy_import.ts ***!
  \*****************************************/
/*! exports provided: logLegacyImport */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "logLegacyImport", function() { return logLegacyImport; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

async function logLegacyImport(http) {
  return http.post('/api/saved_objects/_log_legacy_import');
}

/***/ }),

/***/ "./public/lib/parse_query.ts":
/*!***********************************!*\
  !*** ./public/lib/parse_query.ts ***!
  \***********************************/
/*! exports provided: parseQuery */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "parseQuery", function() { return parseQuery; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

function parseQuery(query) {
  let queryText;
  let visibleTypes;
  let visibleNamespaces;
  if (query) {
    if (query.ast.getTermClauses().length) {
      queryText = query.ast.getTermClauses().map(clause => clause.value).join(' ');
    }
    if (query.ast.getFieldClauses('type')) {
      visibleTypes = query.ast.getFieldClauses('type')[0].value;
    }
    if (query.ast.getFieldClauses('namespaces')) {
      visibleNamespaces = query.ast.getFieldClauses('namespaces')[0].value;
    }
  }
  return {
    queryText,
    visibleTypes,
    visibleNamespaces
  };
}

/***/ }),

/***/ "./public/lib/process_import_response.ts":
/*!***********************************************!*\
  !*** ./public/lib/process_import_response.ts ***!
  \***********************************************/
/*! exports provided: processImportResponse */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "processImportResponse", function() { return processImportResponse; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

const isAnyConflict = ({
  type
}) => type === 'conflict' || type === 'ambiguous_conflict';
function processImportResponse(response) {
  var _response$successResu;
  // Go through the failures and split between unmatchedReferences and failedImports
  const failedImports = [];
  const unmatchedReferences = new Map();
  for (const {
    error,
    ...obj
  } of response.errors || []) {
    failedImports.push({
      obj,
      error
    });
    if (error.type !== 'missing_references') {
      continue;
    }
    // Currently only supports resolving references on index patterns
    const indexPatternRefs = error.references.filter(ref => ref.type === 'index-pattern');
    for (const missingReference of indexPatternRefs) {
      const conflict = unmatchedReferences.get(`${missingReference.type}:${missingReference.id}`) || {
        existingIndexPatternId: missingReference.id,
        list: [],
        newIndexPatternId: undefined
      };
      if (!conflict.list.some(({
        type,
        id
      }) => type === obj.type && id === obj.id)) {
        conflict.list.push(obj);
        unmatchedReferences.set(`${missingReference.type}:${missingReference.id}`, conflict);
      }
    }
  }
  return {
    failedImports,
    successfulImports: (_response$successResu = response.successResults) !== null && _response$successResu !== void 0 ? _response$successResu : [],
    unmatchedReferences: Array.from(unmatchedReferences.values()),
    // Import won't be successful in the scenario unmatched references exist, import API returned errors of type unknown or import API
    // returned errors of type missing_references.
    status: unmatchedReferences.size === 0 && !failedImports.some(issue => isAnyConflict(issue.error)) ? 'success' : 'idle',
    importCount: response.successCount,
    conflictedSavedObjectsLinkedToSavedSearches: undefined,
    conflictedSearchDocs: undefined
  };
}

/***/ }),

/***/ "./public/lib/resolve_import_errors.ts":
/*!*********************************************!*\
  !*** ./public/lib/resolve_import_errors.ts ***!
  \*********************************************/
/*! exports provided: resolveImportErrors */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "resolveImportErrors", function() { return resolveImportErrors; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

// the HTTP route requires type and ID; all other field are optional

const RESOLVABLE_ERRORS = ['conflict', 'ambiguous_conflict', 'missing_references'];
const isConflict = failure => failure.error.type === 'conflict';
const isAmbiguousConflict = failure => failure.error.type === 'ambiguous_conflict';
const isAnyConflict = failure => isConflict(failure) || isAmbiguousConflict(failure);

/**
 * The server-side code was updated to include missing_references errors and conflict/ambiguous_conflict errors for the same object in the
 * same response. This client-side code was not built to handle multiple errors for a single import object, though. We simply filter out any
 * conflicts if a missing_references error for the same object is present. This means that the missing_references error will get resolved
 * or skipped first, and any conflicts still present will be returned again and resolved with another API call.
 */
const filterFailedImports = failures => {
  const missingReferences = failures.filter(({
    error: {
      type
    }
  }) => type === 'missing_references').reduce((acc, {
    obj: {
      type,
      id
    }
  }) => acc.add(`${type}:${id}`), new Set());
  return failures.filter(failure => !isAnyConflict(failure) || isAnyConflict(failure) && !missingReferences.has(`${failure.obj.type}:${failure.obj.id}`));
};
async function callResolveImportErrorsApi(http, file, retries, createNewCopies, selectedDataSourceId) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('retries', JSON.stringify(retries));
  const query = createNewCopies ? {
    createNewCopies
  } : {};
  if (selectedDataSourceId) {
    query.dataSourceId = selectedDataSourceId;
  }
  return http.post('/api/saved_objects/_resolve_import_errors', {
    headers: {
      // Important to be undefined, it forces proper headers to be set for FormData
      'Content-Type': undefined
    },
    body: formData,
    query
  });
}
function mapImportFailureToRetryObject({
  failure,
  retryDecisionCache,
  replaceReferencesCache,
  state
}) {
  const {
    unmatchedReferences = []
  } = state;
  const retryDecision = retryDecisionCache.get(`${failure.obj.type}:${failure.obj.id}`);

  // Conflicts without a resolution are skipped
  if (!(retryDecision !== null && retryDecision !== void 0 && retryDecision.retry) && (failure.error.type === 'conflict' || failure.error.type === 'ambiguous_conflict')) {
    return;
  }

  // Replace references if user chose a new reference
  if (failure.error.type === 'missing_references') {
    const objReplaceReferences = replaceReferencesCache.get(`${failure.obj.type}:${failure.obj.id}`) || [];
    const indexPatternRefs = failure.error.references.filter(obj => obj.type === 'index-pattern');
    for (const reference of indexPatternRefs) {
      for (const {
        existingIndexPatternId: from,
        newIndexPatternId: to
      } of unmatchedReferences) {
        const matchesIndexPatternId = from === reference.id;
        if (!to || !matchesIndexPatternId) {
          continue;
        }
        const type = 'index-pattern';
        if (!objReplaceReferences.some(ref => ref.type === type && ref.from === from && ref.to === to)) {
          objReplaceReferences.push({
            type,
            from,
            to
          });
        }
      }
    }
    replaceReferencesCache.set(`${failure.obj.type}:${failure.obj.id}`, objReplaceReferences);
    // Skip if nothing to replace, the UI option selected would be --Skip Import--
    if (objReplaceReferences.length === 0) {
      return;
    }
  }
  return {
    id: failure.obj.id,
    type: failure.obj.type,
    ...((retryDecision === null || retryDecision === void 0 ? void 0 : retryDecision.retry) && retryDecision.options),
    replaceReferences: replaceReferencesCache.get(`${failure.obj.type}:${failure.obj.id}`)
  };
}
async function resolveImportErrors({
  http,
  getConflictResolutions,
  state,
  selectedDataSourceId
}) {
  const retryDecisionCache = new Map();
  const replaceReferencesCache = new Map();
  let {
    importCount,
    failedImports = [],
    successfulImports = []
  } = state;
  const {
    file,
    importMode: {
      createNewCopies,
      overwrite: isOverwriteAllChecked
    }
  } = state;
  const doesntHaveRetryDecision = ({
    obj
  }) => {
    return !retryDecisionCache.has(`${obj.type}:${obj.id}`);
  };
  const getRetryDecision = ({
    obj
  }) => {
    return retryDecisionCache.get(`${obj.type}:${obj.id}`);
  };
  const callMapImportFailure = failure => mapImportFailureToRetryObject({
    failure,
    retryDecisionCache,
    replaceReferencesCache,
    state
  });
  const isNotSkipped = failure => {
    var _getRetryDecision;
    const {
      type
    } = failure.error;
    return !RESOLVABLE_ERRORS.includes(type) || ((_getRetryDecision = getRetryDecision(failure)) === null || _getRetryDecision === void 0 ? void 0 : _getRetryDecision.retry);
  };

  // Loop until all issues are resolved
  while (failedImports.some(failure => RESOLVABLE_ERRORS.includes(failure.error.type))) {
    // Filter out multiple errors for the same object
    const filteredFailures = filterFailedImports(failedImports);

    // Resolve regular conflicts
    if (isOverwriteAllChecked) {
      filteredFailures.filter(isConflict).forEach(({
        obj: {
          type,
          id
        },
        error: {
          destinationId
        }
      }) => retryDecisionCache.set(`${type}:${id}`, {
        retry: true,
        options: {
          overwrite: true,
          ...(destinationId && {
            destinationId
          })
        }
      }));
    }

    // prompt the user for each conflict
    const result = await getConflictResolutions(isOverwriteAllChecked ? filteredFailures.filter(isAmbiguousConflict).filter(doesntHaveRetryDecision) : filteredFailures.filter(isAnyConflict).filter(doesntHaveRetryDecision));
    for (const key of Object.keys(result)) {
      retryDecisionCache.set(key, result[key]);
    }

    // Build retries array
    const failRetries = filteredFailures.map(callMapImportFailure).filter(obj => !!obj);
    const successRetries = successfulImports.map(({
      type,
      id,
      overwrite,
      destinationId,
      createNewCopy
    }) => {
      const replaceReferences = replaceReferencesCache.get(`${type}:${id}`);
      return {
        type,
        id,
        ...(overwrite && {
          overwrite
        }),
        ...(replaceReferences && {
          replaceReferences
        }),
        destinationId,
        createNewCopy
      };
    });
    const retries = [...failRetries, ...successRetries];

    // Scenario where there were no success results, all errors were skipped, and nothing to retry
    if (retries.length === 0) {
      // Cancelled overwrites aren't failures anymore
      failedImports = filteredFailures.filter(isNotSkipped);
      break;
    }

    // Call API
    const response = await callResolveImportErrorsApi(http, file, retries, createNewCopies, selectedDataSourceId);
    importCount = response.successCount; // reset the success count since we retry all successful results each time
    failedImports = [];
    for (const {
      error,
      ...obj
    } of response.errors || []) {
      failedImports.push({
        error,
        obj
      });
    }
    successfulImports = response.successResults || [];
  }
  return {
    status: 'success',
    importCount,
    failedImports,
    successfulImports
  };
}

/***/ }),

/***/ "./public/lib/resolve_saved_objects.ts":
/*!*********************************************!*\
  !*** ./public/lib/resolve_saved_objects.ts ***!
  \*********************************************/
/*! exports provided: resolveIndexPatternConflicts, saveObjects, saveObject, resolveSavedSearches, resolveSavedObjects */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "resolveIndexPatternConflicts", function() { return resolveIndexPatternConflicts; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "saveObjects", function() { return saveObjects; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "saveObject", function() { return saveObject; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "resolveSavedSearches", function() { return resolveSavedSearches; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "resolveSavedObjects", function() { return resolveSavedObjects; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../data/public */ "plugin/data/public");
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





async function getSavedObject(doc, services) {
  const service = services.find(s => s.type === doc._type);
  if (!service) {
    return;
  }
  const obj = await service.get();
  obj.id = doc._id;
  obj.migrationVersion = doc._migrationVersion;
  return obj;
}
function addJsonFieldToIndexPattern(target, sourceString, fieldName, indexName) {
  if (sourceString) {
    try {
      target[fieldName] = JSON.parse(sourceString);
    } catch (error) {
      throw new Error(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('savedObjectsManagement.parsingFieldErrorMessage', {
        defaultMessage: 'Error encountered parsing {fieldName} for index pattern {indexName}: {errorMessage}',
        values: {
          fieldName,
          indexName,
          errorMessage: error.message
        }
      }));
    }
  }
}
async function importIndexPattern(doc, indexPatterns, overwriteAll = false, openConfirm) {
  // TODO: consolidate this is the code in create_index_pattern_wizard.js
  const {
    title,
    timeFieldName,
    fields,
    fieldFormatMap,
    sourceFilters,
    type,
    typeMeta
  } = doc._source;
  const indexPatternSpec = {
    id: doc._id,
    title,
    timeFieldName
  };
  let emptyPattern;
  if (type) {
    indexPatternSpec.type = type;
  }
  addJsonFieldToIndexPattern(indexPatternSpec, fields, 'fields', title);
  addJsonFieldToIndexPattern(indexPatternSpec, fieldFormatMap, 'fieldFormatMap', title);
  addJsonFieldToIndexPattern(indexPatternSpec, sourceFilters, 'sourceFilters', title);
  addJsonFieldToIndexPattern(indexPatternSpec, typeMeta, 'typeMeta', title);
  try {
    emptyPattern = await indexPatterns.createAndSave(indexPatternSpec, overwriteAll, true);
  } catch (err) {
    if (err instanceof _data_public__WEBPACK_IMPORTED_MODULE_2__["DuplicateIndexPatternError"]) {
      // We can override and we want to prompt for confirmation
      const isConfirmed = await openConfirm(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('savedObjectsManagement.indexPattern.confirmOverwriteLabel', {
        values: {
          title
        },
        defaultMessage: "Are you sure you want to overwrite '{title}'?"
      }), {
        title: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('savedObjectsManagement.indexPattern.confirmOverwriteTitle', {
          defaultMessage: 'Overwrite {type}?',
          values: {
            type
          }
        }),
        confirmButtonText: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('savedObjectsManagement.indexPattern.confirmOverwriteButton', {
          defaultMessage: 'Overwrite'
        })
      });
      if (isConfirmed) {
        emptyPattern = await indexPatterns.createAndSave(indexPatternSpec, true, true);
      } else {
        return;
      }
    }
  }
  indexPatterns.clearCache(emptyPattern.id);
  return emptyPattern.id;
}
async function importDocument(obj, doc, overwriteAll) {
  await obj.applyOpenSearchResp({
    references: doc._references || [],
    ...Object(lodash__WEBPACK_IMPORTED_MODULE_1__["cloneDeep"])(doc)
  });
  return await obj.save({
    confirmOverwrite: !overwriteAll
  });
}
function groupByType(docs) {
  const defaultDocTypes = {
    searches: [],
    indexPatterns: [],
    other: []
  };
  return docs.reduce((types, doc) => {
    switch (doc._type) {
      case 'search':
        types.searches.push(doc);
        break;
      case 'index-pattern':
        types.indexPatterns.push(doc);
        break;
      default:
        types.other.push(doc);
    }
    return types;
  }, defaultDocTypes);
}
async function resolveIndexPatternConflicts(resolutions, conflictedIndexPatterns, overwriteAll, dependencies) {
  let importCount = 0;
  for (const {
    obj,
    doc
  } of conflictedIndexPatterns) {
    var _doc$_source$kibanaSa;
    const serializedSearchSource = JSON.parse(((_doc$_source$kibanaSa = doc._source.kibanaSavedObjectMeta) === null || _doc$_source$kibanaSa === void 0 ? void 0 : _doc$_source$kibanaSa.searchSourceJSON) || '{}');
    const oldIndexId = serializedSearchSource.index;
    let allResolved = true;
    const inlineResolution = resolutions.find(({
      oldId
    }) => oldId === oldIndexId);
    if (inlineResolution) {
      serializedSearchSource.index = inlineResolution.newId;
    } else {
      allResolved = false;
    }

    // Resolve filter index reference:
    const filter = (serializedSearchSource.filter || []).map(f => {
      if (!(f.meta && f.meta.index)) {
        return f;
      }
      const resolution = resolutions.find(({
        oldId
      }) => oldId === f.meta.index);
      return resolution ? {
        ...f,
        ...{
          meta: {
            ...f.meta,
            index: resolution.newId
          }
        }
      } : f;
    });
    if (filter.length > 0) {
      serializedSearchSource.filter = filter;
    }
    const replacedReferences = (doc._references || []).map(reference => {
      const resolution = resolutions.find(({
        oldId
      }) => oldId === reference.id);
      if (resolution) {
        return {
          ...reference,
          id: resolution.newId
        };
      } else {
        allResolved = false;
      }
      return reference;
    });
    const serializedSearchSourceWithInjectedReferences = Object(_data_public__WEBPACK_IMPORTED_MODULE_2__["injectSearchSourceReferences"])(serializedSearchSource, replacedReferences);
    if (!allResolved) {
      // The user decided to skip this conflict so do nothing
      continue;
    }
    obj.searchSource = await dependencies.search.searchSource.create(serializedSearchSourceWithInjectedReferences);
    if (await saveObject(obj, overwriteAll)) {
      importCount++;
    }
  }
  return importCount;
}
async function saveObjects(objs, overwriteAll) {
  let importCount = 0;
  for (const obj of objs) {
    if (await saveObject(obj, overwriteAll)) {
      importCount++;
    }
  }
  return importCount;
}
async function saveObject(obj, overwriteAll) {
  return await obj.save({
    confirmOverwrite: !overwriteAll
  });
}
async function resolveSavedSearches(savedSearches, services, indexPatterns, overwriteAll) {
  let importCount = 0;
  for (const searchDoc of savedSearches) {
    const obj = await getSavedObject(searchDoc, services);
    if (!obj) {
      // Just ignore?
      continue;
    }
    if (await importDocument(obj, searchDoc, overwriteAll)) {
      importCount++;
    }
  }
  return importCount;
}
async function resolveSavedObjects(savedObjects, overwriteAll, services, indexPatterns, confirmModalPromise) {
  const docTypes = groupByType(savedObjects);

  // Keep track of how many we actually import because the user
  // can cancel an override
  let importedObjectCount = 0;
  const failedImports = [];
  // Start with the index patterns since everything is dependent on them
  // As the confirmation opens a modal, and as we only allow one modal at a time
  // (opening a new one close the previous with a rejection)
  // we can't do that in parallel
  for (const indexPatternDoc of docTypes.indexPatterns) {
    try {
      const importedIndexPatternId = await importIndexPattern(indexPatternDoc, indexPatterns, overwriteAll, confirmModalPromise);
      if (importedIndexPatternId) {
        importedObjectCount++;
      }
    } catch (error) {
      failedImports.push({
        obj: indexPatternDoc,
        error
      });
    }
  }

  // We want to do the same for saved searches, but we want to keep them separate because they need
  // to be applied _first_ because other saved objects can be dependent on those saved searches existing
  const conflictedSearchDocs = [];
  // Keep a record of the index patterns assigned to our imported saved objects that do not
  // exist. We will provide a way for the user to manually select a new index pattern for those
  // saved objects.
  const conflictedIndexPatterns = [];
  // Keep a record of any objects which fail to import for unknown reasons.

  // It's possible to have saved objects that link to saved searches which then link to index patterns
  // and those could error out, but the error comes as an index pattern not found error. We can't resolve
  // those the same as way as normal index pattern not found errors, but when those are fixed, it's very
  // likely that these saved objects will work once resaved so keep them around to resave them.
  const conflictedSavedObjectsLinkedToSavedSearches = [];
  for (const searchDoc of docTypes.searches) {
    const obj = await getSavedObject(searchDoc, services);
    try {
      if (await importDocument(obj, searchDoc, overwriteAll)) {
        importedObjectCount++;
      }
    } catch (error) {
      if (error.constructor.name === 'SavedObjectNotFound') {
        if (error.savedObjectType === 'index-pattern') {
          conflictedIndexPatterns.push({
            obj,
            doc: searchDoc
          });
        } else {
          conflictedSearchDocs.push(searchDoc);
        }
      } else {
        failedImports.push({
          obj,
          error
        });
      }
    }
  }
  for (const otherDoc of docTypes.other) {
    const obj = await getSavedObject(otherDoc, services);
    try {
      if (await importDocument(obj, otherDoc, overwriteAll)) {
        importedObjectCount++;
      }
    } catch (error) {
      const isIndexPatternNotFound = error.constructor.name === 'SavedObjectNotFound' && error.savedObjectType === 'index-pattern';
      if (isIndexPatternNotFound && obj.savedSearchId) {
        conflictedSavedObjectsLinkedToSavedSearches.push(obj);
      } else if (isIndexPatternNotFound) {
        conflictedIndexPatterns.push({
          obj,
          doc: otherDoc
        });
      } else {
        failedImports.push({
          obj,
          error
        });
      }
    }
  }
  return {
    conflictedIndexPatterns,
    conflictedSavedObjectsLinkedToSavedSearches,
    conflictedSearchDocs,
    importedObjectCount,
    failedImports
  };
}

/***/ }),

/***/ "./public/plugin.ts":
/*!**************************!*\
  !*** ./public/plugin.ts ***!
  \**************************/
/*! exports provided: SavedObjectsManagementPlugin */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementPlugin", function() { return SavedObjectsManagementPlugin; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _home_public__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../home/public */ "plugin/home/public");
/* harmony import */ var _home_public__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_home_public__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./services */ "./public/services/index.ts");
/* harmony import */ var _register_services__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./register_services */ "./public/register_services.ts");
/* harmony import */ var _ui_actions_bootstrap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./ui_actions_bootstrap */ "./public/ui_actions_bootstrap.ts");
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






class SavedObjectsManagementPlugin {
  constructor() {
    _defineProperty(this, "actionService", new _services__WEBPACK_IMPORTED_MODULE_2__["SavedObjectsManagementActionService"]());
    _defineProperty(this, "columnService", new _services__WEBPACK_IMPORTED_MODULE_2__["SavedObjectsManagementColumnService"]());
    _defineProperty(this, "namespaceService", new _services__WEBPACK_IMPORTED_MODULE_2__["SavedObjectsManagementNamespaceService"]());
    _defineProperty(this, "serviceRegistry", new _services__WEBPACK_IMPORTED_MODULE_2__["SavedObjectsManagementServiceRegistry"]());
  }
  setup(core, {
    home,
    management,
    uiActions,
    dataSource
  }) {
    const actionSetup = this.actionService.setup();
    const columnSetup = this.columnService.setup();
    const namespaceSetup = this.namespaceService.setup();
    if (home) {
      home.featureCatalogue.register({
        id: 'saved_objects',
        title: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('savedObjectsManagement.objects.savedObjectsTitle', {
          defaultMessage: 'Saved Objects'
        }),
        description: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('savedObjectsManagement.objects.savedObjectsDescription', {
          defaultMessage: 'Import, export, and manage your saved searches, visualizations, and dashboards.'
        }),
        icon: 'savedObjectsApp',
        path: '/app/management/opensearch-dashboards/objects',
        showOnHomePage: false,
        category: _home_public__WEBPACK_IMPORTED_MODULE_1__["FeatureCatalogueCategory"].ADMIN
      });
    }
    const opensearchDashboardsSection = management.sections.section.opensearchDashboards;
    opensearchDashboardsSection.registerApp({
      id: 'objects',
      title: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('savedObjectsManagement.managementSectionLabel', {
        defaultMessage: 'Saved objects'
      }),
      order: 1,
      mount: async mountParams => {
        var _dataSource$hideLocal;
        const {
          mountManagementSection
        } = await __webpack_require__.e(/*! import() */ 4).then(__webpack_require__.bind(null, /*! ./management_section */ "./public/management_section/index.ts"));
        return mountManagementSection({
          core,
          serviceRegistry: this.serviceRegistry,
          mountParams,
          dataSourceEnabled: !!dataSource,
          hideLocalCluster: (_dataSource$hideLocal = dataSource === null || dataSource === void 0 ? void 0 : dataSource.hideLocalCluster) !== null && _dataSource$hideLocal !== void 0 ? _dataSource$hideLocal : false
        });
      }
    });

    // sets up the context mappings and registers any triggers/actions for the plugin
    Object(_ui_actions_bootstrap__WEBPACK_IMPORTED_MODULE_4__["bootstrap"])(uiActions);

    // depends on `getStartServices`, should not be awaited
    Object(_register_services__WEBPACK_IMPORTED_MODULE_3__["registerServices"])(this.serviceRegistry, core.getStartServices);
    return {
      actions: actionSetup,
      columns: columnSetup,
      namespaces: namespaceSetup,
      serviceRegistry: this.serviceRegistry
    };
  }
  start(core, {
    data,
    uiActions
  }) {
    const actionStart = this.actionService.start();
    const columnStart = this.columnService.start();
    const namespaceStart = this.namespaceService.start();
    return {
      actions: actionStart,
      columns: columnStart,
      namespaces: namespaceStart
    };
  }
}

/***/ }),

/***/ "./public/register_services.ts":
/*!*************************************!*\
  !*** ./public/register_services.ts ***!
  \*************************************/
/*! exports provided: registerServices */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "registerServices", function() { return registerServices; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

const registerServices = async (registry, getStartServices) => {
  const [, {
    home,
    dashboard,
    visualizations,
    visAugmenter,
    discover,
    visBuilder
  }] = await getStartServices();
  if (home) {
    registry.register({
      id: 'savedHomepage',
      title: 'homepage',
      service: home.getSavedHomepageLoader()
    });
  }
  if (dashboard) {
    registry.register({
      id: 'savedDashboards',
      title: 'dashboards',
      service: dashboard.getSavedDashboardLoader()
    });
  }
  if (visualizations) {
    registry.register({
      id: 'savedVisualizations',
      title: 'visualizations',
      service: visualizations.savedVisualizationsLoader
    });
  }
  if (visAugmenter) {
    registry.register({
      id: 'savedAugmentVis',
      title: 'augmentVis',
      service: visAugmenter.savedAugmentVisLoader
    });
  }
  if (discover) {
    registry.register({
      id: 'savedSearches',
      title: 'searches',
      service: discover.savedSearchLoader
    });
  }
  if (visBuilder) {
    registry.register({
      id: 'savedVisBuilder',
      title: 'visBuilder',
      service: visBuilder.savedVisBuilderLoader
    });
  }
};

/***/ }),

/***/ "./public/services/action_service.ts":
/*!*******************************************!*\
  !*** ./public/services/action_service.ts ***!
  \*******************************************/
/*! exports provided: SavedObjectsManagementActionService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementActionService", function() { return SavedObjectsManagementActionService; });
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

class SavedObjectsManagementActionService {
  constructor() {
    _defineProperty(this, "actions", new Map());
  }
  setup() {
    return {
      register: action => {
        if (this.actions.has(action.id)) {
          throw new Error(`Saved Objects Management Action with id '${action.id}' already exists`);
        }
        this.actions.set(action.id, action);
      }
    };
  }
  start() {
    return {
      has: actionId => this.actions.has(actionId),
      getAll: () => [...this.actions.values()]
    };
  }
}

/***/ }),

/***/ "./public/services/column_service.ts":
/*!*******************************************!*\
  !*** ./public/services/column_service.ts ***!
  \*******************************************/
/*! exports provided: SavedObjectsManagementColumnService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementColumnService", function() { return SavedObjectsManagementColumnService; });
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

class SavedObjectsManagementColumnService {
  constructor() {
    _defineProperty(this, "columns", new Map());
  }
  setup() {
    return {
      register: column => {
        if (this.columns.has(column.id)) {
          throw new Error(`Saved Objects Management Column with id '${column.id}' already exists`);
        }
        this.columns.set(column.id, column);
      }
    };
  }
  start() {
    return {
      getAll: () => [...this.columns.values()]
    };
  }
}

/***/ }),

/***/ "./public/services/index.ts":
/*!**********************************!*\
  !*** ./public/services/index.ts ***!
  \**********************************/
/*! exports provided: SavedObjectsManagementActionService, SavedObjectsManagementActionServiceStart, SavedObjectsManagementActionServiceSetup, SavedObjectsManagementColumnService, SavedObjectsManagementColumnServiceStart, SavedObjectsManagementColumnServiceSetup, SavedObjectsManagementNamespaceService, SavedObjectsManagementNamespaceServiceStart, SavedObjectsManagementNamespaceServiceSetup, SavedObjectsManagementServiceRegistry, ISavedObjectsManagementServiceRegistry, SavedObjectsManagementServiceRegistryEntry, SavedObjectsManagementAction, SavedObjectsManagementColumn, SavedObjectsManagementNamespace, SavedObjectsManagementRecord */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _action_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./action_service */ "./public/services/action_service.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementActionService", function() { return _action_service__WEBPACK_IMPORTED_MODULE_0__["SavedObjectsManagementActionService"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementActionServiceStart", function() { return _action_service__WEBPACK_IMPORTED_MODULE_0__["SavedObjectsManagementActionServiceStart"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementActionServiceSetup", function() { return _action_service__WEBPACK_IMPORTED_MODULE_0__["SavedObjectsManagementActionServiceSetup"]; });

/* harmony import */ var _column_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./column_service */ "./public/services/column_service.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementColumnService", function() { return _column_service__WEBPACK_IMPORTED_MODULE_1__["SavedObjectsManagementColumnService"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementColumnServiceStart", function() { return _column_service__WEBPACK_IMPORTED_MODULE_1__["SavedObjectsManagementColumnServiceStart"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementColumnServiceSetup", function() { return _column_service__WEBPACK_IMPORTED_MODULE_1__["SavedObjectsManagementColumnServiceSetup"]; });

/* harmony import */ var _namespace_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./namespace_service */ "./public/services/namespace_service.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementNamespaceService", function() { return _namespace_service__WEBPACK_IMPORTED_MODULE_2__["SavedObjectsManagementNamespaceService"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementNamespaceServiceStart", function() { return _namespace_service__WEBPACK_IMPORTED_MODULE_2__["SavedObjectsManagementNamespaceServiceStart"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementNamespaceServiceSetup", function() { return _namespace_service__WEBPACK_IMPORTED_MODULE_2__["SavedObjectsManagementNamespaceServiceSetup"]; });

/* harmony import */ var _service_registry__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./service_registry */ "./public/services/service_registry.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementServiceRegistry", function() { return _service_registry__WEBPACK_IMPORTED_MODULE_3__["SavedObjectsManagementServiceRegistry"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "ISavedObjectsManagementServiceRegistry", function() { return _service_registry__WEBPACK_IMPORTED_MODULE_3__["ISavedObjectsManagementServiceRegistry"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementServiceRegistryEntry", function() { return _service_registry__WEBPACK_IMPORTED_MODULE_3__["SavedObjectsManagementServiceRegistryEntry"]; });

/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./types */ "./public/services/types/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementAction", function() { return _types__WEBPACK_IMPORTED_MODULE_4__["SavedObjectsManagementAction"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementColumn", function() { return _types__WEBPACK_IMPORTED_MODULE_4__["SavedObjectsManagementColumn"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementNamespace", function() { return _types__WEBPACK_IMPORTED_MODULE_4__["SavedObjectsManagementNamespace"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementRecord", function() { return _types__WEBPACK_IMPORTED_MODULE_4__["SavedObjectsManagementRecord"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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

/***/ "./public/services/namespace_service.ts":
/*!**********************************************!*\
  !*** ./public/services/namespace_service.ts ***!
  \**********************************************/
/*! exports provided: SavedObjectsManagementNamespaceService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementNamespaceService", function() { return SavedObjectsManagementNamespaceService; });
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

class SavedObjectsManagementNamespaceService {
  constructor() {
    _defineProperty(this, "namespaces", new Map());
    _defineProperty(this, "alias", void 0);
  }
  setup() {
    return {
      register: ns => {
        if (this.namespaces.has(ns.id)) {
          throw new Error(`Saved Objects Management Namespace with id '${ns.id}' already exists`);
        }
        this.namespaces.set(ns.id, ns);
      },
      registerAlias: alias => {
        if (!!this.alias) {
          throw new Error(`An alias has already been registered. Cannot register more than one alias.`);
        }
        this.alias = alias;
      }
    };
  }
  start() {
    return {
      getAll: () => [...this.namespaces.values()],
      getAlias: () => this.alias
    };
  }
}

/***/ }),

/***/ "./public/services/service_registry.ts":
/*!*********************************************!*\
  !*** ./public/services/service_registry.ts ***!
  \*********************************************/
/*! exports provided: SavedObjectsManagementServiceRegistry */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementServiceRegistry", function() { return SavedObjectsManagementServiceRegistry; });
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

class SavedObjectsManagementServiceRegistry {
  constructor() {
    _defineProperty(this, "registry", new Map());
  }
  register(entry) {
    if (this.registry.has(entry.id)) {
      throw new Error('');
    }
    this.registry.set(entry.id, entry);
  }
  all() {
    return [...this.registry.values()];
  }
  get(id) {
    return this.registry.get(id);
  }
}

/***/ }),

/***/ "./public/services/types/action.ts":
/*!*****************************************!*\
  !*** ./public/services/types/action.ts ***!
  \*****************************************/
/*! exports provided: SavedObjectsManagementAction */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementAction", function() { return SavedObjectsManagementAction; });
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

class SavedObjectsManagementAction {
  constructor() {
    _defineProperty(this, "render", void 0);
    _defineProperty(this, "id", void 0);
    _defineProperty(this, "euiAction", void 0);
    _defineProperty(this, "refreshOnFinish", void 0);
    _defineProperty(this, "callbacks", []);
    _defineProperty(this, "record", null);
  }
  registerOnFinishCallback(callback) {
    this.callbacks.push(callback);
  }
  start(record) {
    this.record = record;
  }
  finish() {
    this.record = null;
    this.callbacks.forEach(callback => callback());
  }
}

/***/ }),

/***/ "./public/services/types/column.ts":
/*!*****************************************!*\
  !*** ./public/services/types/column.ts ***!
  \*****************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./public/services/types/index.ts":
/*!****************************************!*\
  !*** ./public/services/types/index.ts ***!
  \****************************************/
/*! exports provided: SavedObjectsManagementAction, SavedObjectsManagementColumn, SavedObjectsManagementRecord */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _action__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./action */ "./public/services/types/action.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementAction", function() { return _action__WEBPACK_IMPORTED_MODULE_0__["SavedObjectsManagementAction"]; });

/* harmony import */ var _column__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./column */ "./public/services/types/column.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementColumn", function() { return _column__WEBPACK_IMPORTED_MODULE_1__["SavedObjectsManagementColumn"]; });

/* harmony import */ var _record__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./record */ "./public/services/types/record.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectsManagementRecord", function() { return _record__WEBPACK_IMPORTED_MODULE_2__["SavedObjectsManagementRecord"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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

/***/ "./public/services/types/record.ts":
/*!*****************************************!*\
  !*** ./public/services/types/record.ts ***!
  \*****************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);


/***/ }),

/***/ "./public/triggers/index.ts":
/*!**********************************!*\
  !*** ./public/triggers/index.ts ***!
  \**********************************/
/*! exports provided: SAVED_OBJECT_DELETE_TRIGGER, savedObjectDeleteTrigger */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _saved_object_delete_trigger__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./saved_object_delete_trigger */ "./public/triggers/saved_object_delete_trigger.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SAVED_OBJECT_DELETE_TRIGGER", function() { return _saved_object_delete_trigger__WEBPACK_IMPORTED_MODULE_0__["SAVED_OBJECT_DELETE_TRIGGER"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "savedObjectDeleteTrigger", function() { return _saved_object_delete_trigger__WEBPACK_IMPORTED_MODULE_0__["savedObjectDeleteTrigger"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



/***/ }),

/***/ "./public/triggers/saved_object_delete_trigger.ts":
/*!********************************************************!*\
  !*** ./public/triggers/saved_object_delete_trigger.ts ***!
  \********************************************************/
/*! exports provided: SAVED_OBJECT_DELETE_TRIGGER, savedObjectDeleteTrigger */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SAVED_OBJECT_DELETE_TRIGGER", function() { return SAVED_OBJECT_DELETE_TRIGGER; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "savedObjectDeleteTrigger", function() { return savedObjectDeleteTrigger; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */


/**
 * TODO: This action is currently being used behind-the-scenes in the vis_augmenter plugin
 * to clean up related augment-vis saved objects when a visualization is deleted.
 * This should be moved and maintained by the saved objects plugin. Tracking issue:
 * https://github.com/opensearch-project/OpenSearch-Dashboards/issues/4499
 */
const SAVED_OBJECT_DELETE_TRIGGER = 'SAVED_OBJECT_DELETE_TRIGGER';
const savedObjectDeleteTrigger = {
  id: SAVED_OBJECT_DELETE_TRIGGER,
  title: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('savedObjectsManagement.triggers.savedObjectDeleteTitle', {
    defaultMessage: 'Saved object delete'
  }),
  description: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('savedObjectsManagement.triggers.savedObjectDeleteDescription', {
    defaultMessage: 'Perform additional actions after deleting a saved object'
  })
};

/***/ }),

/***/ "./public/types.ts":
/*!*************************!*\
  !*** ./public/types.ts ***!
  \*************************/
/*! exports provided: SavedObjectMetadata, SavedObjectWithMetadata, SavedObjectRelation */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../common */ "./common/index.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectMetadata", function() { return _common__WEBPACK_IMPORTED_MODULE_0__["SavedObjectMetadata"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectWithMetadata", function() { return _common__WEBPACK_IMPORTED_MODULE_0__["SavedObjectWithMetadata"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedObjectRelation", function() { return _common__WEBPACK_IMPORTED_MODULE_0__["SavedObjectRelation"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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

/***/ "./public/ui_actions_bootstrap.ts":
/*!****************************************!*\
  !*** ./public/ui_actions_bootstrap.ts ***!
  \****************************************/
/*! exports provided: bootstrap */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "bootstrap", function() { return bootstrap; });
/* harmony import */ var _triggers__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./triggers */ "./public/triggers/index.ts");
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */


const bootstrap = uiActions => {
  uiActions.registerTrigger(_triggers__WEBPACK_IMPORTED_MODULE_0__["savedObjectDeleteTrigger"]);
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

/***/ "plugin/home/public":
/*!*******************************************!*\
  !*** @osd/bundleRef "plugin/home/public" ***!
  \*******************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {


      __webpack_require__.r(__webpack_exports__);
      var ns = __osdBundles__.get('plugin/home/public');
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

/***/ })

/******/ });
//# sourceMappingURL=savedObjectsManagement.plugin.js.map