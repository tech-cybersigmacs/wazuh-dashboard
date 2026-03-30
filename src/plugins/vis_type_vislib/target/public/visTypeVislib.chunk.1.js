(window["visTypeVislib_bundle_jsonpfunction"] = window["visTypeVislib_bundle_jsonpfunction"] || []).push([[1],{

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

/***/ "./common/index.ts":
/*!*************************!*\
  !*** ./common/index.ts ***!
  \*************************/
/*! exports provided: DIMMING_OPACITY_SETTING, HEATMAP_MAX_BUCKETS_SETTING */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DIMMING_OPACITY_SETTING", function() { return DIMMING_OPACITY_SETTING; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HEATMAP_MAX_BUCKETS_SETTING", function() { return HEATMAP_MAX_BUCKETS_SETTING; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

var DIMMING_OPACITY_SETTING = 'visualization:dimmingOpacity';
var HEATMAP_MAX_BUCKETS_SETTING = 'visualization:heatmap:maxBuckets';

/***/ }),

/***/ "./public/vislib/components/labels/data_array.js":
/*!*******************************************************!*\
  !*** ./public/vislib/components/labels/data_array.js ***!
  \*******************************************************/
/*! exports provided: dataArray */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "dataArray", function() { return dataArray; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _flatten_series__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./flatten_series */ "./public/vislib/components/labels/flatten_series.js");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Accepts a OpenSearch Dashboards data object and returns an array of values objects.
 */
function dataArray(obj) {
  if (!lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isObject(obj) || !obj.rows && !obj.columns && !obj.series) {
    throw new TypeError('GetArrayUtilService expects an object with a series, rows, or columns key');
  }
  if (!obj.series) return Object(_flatten_series__WEBPACK_IMPORTED_MODULE_1__["flattenSeries"])(obj);
  return obj.series;
}

/***/ }),

/***/ "./public/vislib/components/labels/flatten_series.js":
/*!***********************************************************!*\
  !*** ./public/vislib/components/labels/flatten_series.js ***!
  \***********************************************************/
/*! exports provided: flattenSeries */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "flattenSeries", function() { return flattenSeries; });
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



/*
 * Accepts a OpenSearch Dashboards data object with a rows or columns key
 * and returns an array of flattened series values.
 */
function flattenSeries(obj) {
  if (!lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isObject(obj) || !obj.rows && !obj.columns) {
    throw new TypeError('GetSeriesUtilService expects an object with either a rows or columns key');
  }
  obj = obj.rows ? obj.rows : obj.columns;
  return lodash__WEBPACK_IMPORTED_MODULE_0___default.a.chain(obj).map('series').flattenDeep().value();
}

/***/ }),

/***/ "./public/vislib/components/labels/labels.js":
/*!***************************************************!*\
  !*** ./public/vislib/components/labels/labels.js ***!
  \***************************************************/
/*! exports provided: labels */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "labels", function() { return labels; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _data_array__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./data_array */ "./public/vislib/components/labels/data_array.js");
/* harmony import */ var _uniq_labels__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./uniq_labels */ "./public/vislib/components/labels/uniq_labels.js");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Accepts a OpenSearch Dashboards data object and returns an array of unique labels (strings).
 * Extracts the field formatter from the raw object and passes it to the
 * getArrOfUniqLabels function.
 *
 * Currently, this service is only used for vertical bar charts and line charts.
 */
function labels(obj) {
  if (!lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isObject(obj)) {
    throw new TypeError('LabelUtil expects an object');
  }
  return Object(_uniq_labels__WEBPACK_IMPORTED_MODULE_2__["uniqLabels"])(Object(_data_array__WEBPACK_IMPORTED_MODULE_1__["dataArray"])(obj));
}

/***/ }),

/***/ "./public/vislib/components/labels/truncate_labels.js":
/*!************************************************************!*\
  !*** ./public/vislib/components/labels/truncate_labels.js ***!
  \************************************************************/
/*! exports provided: truncateLabel */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "truncateLabel", function() { return truncateLabel; });
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_1__);
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */




/***
 *
 * @param text (d3 node containing text)
 * @param size (number of characters to leave)
 * @returns {text} the updated text
 */
var truncateLabel = function truncateLabel(text, size) {
  var node = d3__WEBPACK_IMPORTED_MODULE_1___default.a.select(text).node();
  var str = jquery__WEBPACK_IMPORTED_MODULE_0___default()(node).text();
  if (size === 0) return str;
  if (size >= str.length) return str;
  return str.substr(0, size) + '…';
};


/***/ }),

/***/ "./public/vislib/components/labels/uniq_labels.js":
/*!********************************************************!*\
  !*** ./public/vislib/components/labels/uniq_labels.js ***!
  \********************************************************/
/*! exports provided: uniqLabels */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "uniqLabels", function() { return uniqLabels; });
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



/*
 * Accepts an array of data objects and a formatter function.
 * Returns a unique list of formatted labels (strings).
 */
function uniqLabels(arr) {
  if (!Array.isArray(arr)) {
    throw new TypeError('UniqLabelUtil expects an array of objects');
  }
  return lodash__WEBPACK_IMPORTED_MODULE_0___default()(arr).map('label').uniq().value();
}

/***/ }),

/***/ "./public/vislib/components/tooltip/_collect_branch.js":
/*!*************************************************************!*\
  !*** ./public/vislib/components/tooltip/_collect_branch.js ***!
  \*************************************************************/
/*! exports provided: collectBranch */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "collectBranch", function() { return collectBranch; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

function collectBranch(leaf) {
  // walk up the branch for each parent
  function walk(item, memo) {
    // record the the depth
    var depth = item.depth - 1;

    // For buckets, we use the column name to determine what the field name is.
    // If item.rawData doesn't exist, it is a metric in which case we use the
    // value of item.name. If neither exists, we fall back to the leve for the
    // field name.
    function getFieldName(i) {
      if (i.rawData && i.rawData.column > -1) {
        var _i$rawData = i.rawData,
          column = _i$rawData.column,
          table = _i$rawData.table;
        return table.columns[column].name;
      }
      return i.name || "level ".concat(i.depth);
    }

    // Add the row to the tooltipScope.rows
    memo.unshift({
      depth: depth,
      field: getFieldName(item),
      bucket: item.name,
      metric: item.size,
      item: item
    });

    // If the item has a parent and it's also a child then continue walking
    // up the branch
    if (item.parent && item.parent.parent) {
      return walk(item.parent, memo);
    } else {
      return memo;
    }
  }
  return walk(leaf, []);
}

/***/ }),

/***/ "./public/vislib/components/tooltip/_hierarchical_tooltip_formatter.js":
/*!*****************************************************************************!*\
  !*** ./public/vislib/components/tooltip/_hierarchical_tooltip_formatter.js ***!
  \*****************************************************************************/
/*! exports provided: hierarchicalTooltipFormatter */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "hierarchicalTooltipFormatter", function() { return hierarchicalTooltipFormatter; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _elastic_numeral__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @elastic/numeral */ "@elastic/numeral");
/* harmony import */ var _elastic_numeral__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_elastic_numeral__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_dom_server__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-dom/server */ "react-dom/server");
/* harmony import */ var react_dom_server__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react_dom_server__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _collect_branch__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./_collect_branch */ "./public/vislib/components/tooltip/_collect_branch.js");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */







function hierarchicalTooltipFormatter(metricFieldFormatter) {
  return function (_ref) {
    var datum = _ref.datum;
    // Collect the current leaf and parents into an array of values
    var rows = Object(_collect_branch__WEBPACK_IMPORTED_MODULE_5__["collectBranch"])(datum);

    // Map those values to what the tooltipSource.rows format.
    lodash__WEBPACK_IMPORTED_MODULE_1___default.a.forEachRight(rows, function (row) {
      row.spacer = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.escape(lodash__WEBPACK_IMPORTED_MODULE_1___default.a.repeat('&nbsp;', row.depth));
      var percent;
      if (row.item.percentOfGroup !== null && row.item.percentOfGroup !== undefined) {
        percent = row.item.percentOfGroup;
      }
      row.metric = metricFieldFormatter ? metricFieldFormatter.convert(row.metric) : row.metric;
      if (percent !== null && percent !== undefined) {
        row.metric += ' (' + _elastic_numeral__WEBPACK_IMPORTED_MODULE_2___default()(percent).format('0.[00]%') + ')';
      }
      return row;
    });
    return Object(react_dom_server__WEBPACK_IMPORTED_MODULE_3__["renderToStaticMarkup"])( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_4__["I18nProvider"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("table", {
      className: "visTooltip__table"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("thead", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", {
      className: "eui-textLeft visTooltip__label"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_4__["FormattedMessage"], {
      tagName: "th",
      scope: "col",
      id: "visTypeVislib.vislib.tooltip.fieldLabel",
      defaultMessage: "field"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_4__["FormattedMessage"], {
      tagName: "th",
      scope: "col",
      id: "visTypeVislib.vislib.tooltip.valueLabel",
      defaultMessage: "value"
    }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("th", {
      scope: "col"
    }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tbody", null, rows.map(function (row, index) {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", {
        className: "visTooltip__value",
        key: index
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
        className: "visTooltip__labelContainer"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("span", {
        "ng-bind-html": "row.spacer"
      }), row.field)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
        className: "visTooltip__labelContainer"
      }, row.bucket)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", null, row.metric));
    })))));
  };
}

/***/ }),

/***/ "./public/vislib/components/tooltip/_pointseries_tooltip_formatter.js":
/*!****************************************************************************!*\
  !*** ./public/vislib/components/tooltip/_pointseries_tooltip_formatter.js ***!
  \****************************************************************************/
/*! exports provided: pointSeriesTooltipFormatter */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "pointSeriesTooltipFormatter", function() { return pointSeriesTooltipFormatter; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom_server__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom/server */ "react-dom/server");
/* harmony import */ var react_dom_server__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom_server__WEBPACK_IMPORTED_MODULE_1__);
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */



function pointSeriesTooltipFormatter() {
  return function tooltipFormatter(_ref) {
    var datum = _ref.datum,
      data = _ref.data;
    if (!datum) return '';
    var details = [];
    var currentSeries = data.series && data.series.find(function (series) {
      return series.rawId === datum.seriesId;
    });
    var addDetail = function addDetail(label, value) {
      return details.push({
        label: label,
        value: value
      });
    };
    if (datum.extraMetrics) {
      datum.extraMetrics.forEach(function (metric) {
        addDetail(metric.label, metric.value);
      });
    }
    if (datum.x !== null && datum.x !== undefined) {
      addDetail(data.xAxisLabel, data.xAxisFormatter(datum.x));
    }
    if (datum.y !== null && datum.y !== undefined) {
      var _datum$yRaw;
      var value = datum.yScale ? datum.yScale * datum.y : datum.y;
      var label = currentSeries.label;

      // For stacked charts the y axis data is only available in the raw table
      var tableColumns = datum === null || datum === void 0 || (_datum$yRaw = datum.yRaw) === null || _datum$yRaw === void 0 || (_datum$yRaw = _datum$yRaw.table) === null || _datum$yRaw === void 0 ? void 0 : _datum$yRaw.columns;
      if (tableColumns && tableColumns.length > 2) {
        var yColumn = datum.yRaw.column ? tableColumns[datum.yRaw.column] : {};
        label = yColumn.name || label;
      }
      addDetail(label, currentSeries.yAxisFormatter(value));
    }
    if (datum.z !== null && datum.z !== undefined) {
      addDetail(currentSeries.zLabel, currentSeries.zAxisFormatter(datum.z));
    }
    if (datum.series && datum.parent) {
      var dimension = datum.parent;
      addDetail(dimension.title, datum.series);
    }
    if (datum.tableRaw) {
      addDetail(datum.tableRaw.title, datum.tableRaw.value);
    }
    return Object(react_dom_server__WEBPACK_IMPORTED_MODULE_1__["renderToStaticMarkup"])( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("table", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tbody", null, details.map(function (detail, index) {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("tr", {
        key: index
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", {
        className: "visTooltip__label"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
        className: "visTooltip__labelContainer"
      }, detail.label)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("td", {
        className: "visTooltip__value"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
        className: "visTooltip__valueContainer"
      }, detail.value, detail.percent && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("span", null, " (", detail.percent, ")"))));
    }))));
  };
}

/***/ }),

/***/ "./public/vislib/components/tooltip/index.js":
/*!***************************************************!*\
  !*** ./public/vislib/components/tooltip/index.js ***!
  \***************************************************/
/*! exports provided: Tooltip, hierarchicalTooltipFormatter, pointSeriesTooltipFormatter */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _tooltip__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./tooltip */ "./public/vislib/components/tooltip/tooltip.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Tooltip", function() { return _tooltip__WEBPACK_IMPORTED_MODULE_0__["Tooltip"]; });

/* harmony import */ var _hierarchical_tooltip_formatter__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./_hierarchical_tooltip_formatter */ "./public/vislib/components/tooltip/_hierarchical_tooltip_formatter.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "hierarchicalTooltipFormatter", function() { return _hierarchical_tooltip_formatter__WEBPACK_IMPORTED_MODULE_1__["hierarchicalTooltipFormatter"]; });

/* harmony import */ var _pointseries_tooltip_formatter__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./_pointseries_tooltip_formatter */ "./public/vislib/components/tooltip/_pointseries_tooltip_formatter.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "pointSeriesTooltipFormatter", function() { return _pointseries_tooltip_formatter__WEBPACK_IMPORTED_MODULE_2__["pointSeriesTooltipFormatter"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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

/***/ "./public/vislib/components/tooltip/position_tooltip.js":
/*!**************************************************************!*\
  !*** ./public/vislib/components/tooltip/position_tooltip.js ***!
  \**************************************************************/
/*! exports provided: positionTooltip */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "positionTooltip", function() { return positionTooltip; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_1__);
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */



var OFFSET = 10;
var $clone;

// translate css properties into their basic direction
var propDirs = {
  top: 'north',
  left: 'west'
};
function positionTooltip(opts, html) {
  if (!opts) return;
  var $chart = jquery__WEBPACK_IMPORTED_MODULE_1___default()(opts.$chart);
  var $el = jquery__WEBPACK_IMPORTED_MODULE_1___default()(opts.$el);
  var $window = jquery__WEBPACK_IMPORTED_MODULE_1___default()(opts.$window || window);
  var $sizer = jquery__WEBPACK_IMPORTED_MODULE_1___default()(opts.$sizer);
  var prev = $chart.data('previousPlacement') || {};
  var event = opts.event;
  if (!$chart.length || !$el.length) return;
  var size = getTtSize(html || $el.html(), $sizer);
  var pos = getBasePosition(size, event);
  var overflow = getOverflow(size, pos, [$chart, $window]);
  var placement = placeToAvoidOverflow(pos, prev, overflow);
  $chart.data('previousPlacement', placement);
  return placement;
}
function getTtSize(ttHtml, $sizer) {
  if ($sizer.html() !== ttHtml) {
    $sizer.html(ttHtml);
  }
  var size = {
    width: $sizer.outerWidth(),
    height: $sizer.outerHeight()
  };
  return size;
}
function getBasePosition(size, event) {
  return {
    east: event.clientX + OFFSET,
    west: event.clientX - size.width - OFFSET,
    south: event.clientY + OFFSET,
    north: event.clientY - size.height - OFFSET
  };
}
function getBounds($el) {
  // in testing, $window is not actually a window, so we need to add
  // the offsets to make it work right.
  // Sometimes $el is a $(window), which doesn't have getBoundingClientRect()
  // which breaks in jQuery 3
  var bounds = jquery__WEBPACK_IMPORTED_MODULE_1___default.a.isWindow($el[0]) ? {
    top: 0,
    left: 0
  } : $el.offset();
  bounds.top += $el.scrollTop();
  bounds.left += $el.scrollLeft();
  bounds.bottom = bounds.top + $el.outerHeight();
  bounds.right = bounds.left + $el.outerWidth();
  bounds.area = (bounds.bottom - bounds.top) * (bounds.right - bounds.left);
  return bounds;
}
function getOverflow(size, pos, containers) {
  var overflow = {};
  containers.map(getBounds).sort(function (a, b) {
    // ensure smallest containers are merged first
    return a.area - b.area;
  }).forEach(function (bounds) {
    // number of pixels that the tooltip would overflow it's far
    // side, if we placed it that way. (negative === no overflow)
    mergeOverflows(overflow, {
      north: bounds.top - pos.north,
      east: pos.east + size.width - bounds.right,
      south: pos.south + size.height - bounds.bottom,
      west: bounds.left - pos.west
    });
  });
  (window.overflows || (window.overflows = [])).push(overflow);
  return overflow;
}
function mergeOverflows(dest, src) {
  lodash__WEBPACK_IMPORTED_MODULE_0___default.a.mergeWith(dest, src, function (a, b) {
    if (a == null || b == null) return a || b;
    if (a < 0 && b < 0) return Math.min(a, b);
    return Math.max(a, b);
  });

  // When tooltip overflows both sides of smaller container,
  // remove overflow on one side if the outer container can contain tooltip.
  if (dest.east && dest.west && dest.east > 0 && dest.west > 0 && (src.east < 0 || src.west < 0)) {
    if (src.east < src.west) {
      dest.east = src.east;
    } else {
      dest.west = src.west;
    }
  }
}
function pickPlacement(prop, pos, overflow, prev, pref, fallback, placement) {
  var stash = '_' + prop;

  // list of directions in order of preference
  var dirs = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.uniq([prev[stash], pref, fallback].filter(Boolean));
  var dir;
  var value;

  // find the first direction that doesn't overflow
  for (var i = 0; i < dirs.length; i++) {
    dir = dirs[i];
    if (overflow[dir] > 0) continue;
    value = pos[dir];
    break;
  }

  // if we don't find one that doesn't overflow, use
  // the first choice and offset based on overflow
  if (value == null) {
    dir = dirs[0];
    var offset = overflow[dir];
    if (propDirs[prop] === dir) {
      // when the property represents the same direction
      // as dir, we flip the overflow
      offset = offset * -1;
    }
    value = pos[dir] - offset;
  }
  placement[prop] = value;
  placement[stash] = dir;
}
function placeToAvoidOverflow(pos, prev, overflow) {
  var placement = {};
  pickPlacement('top', pos, overflow, prev, 'south', 'north', placement);
  pickPlacement('left', pos, overflow, prev, 'east', 'west', placement);
  return placement;
}

// expose units/helpers for testing
positionTooltip.getTtSize = getTtSize;
positionTooltip.getBasePosition = getBasePosition;
positionTooltip.getOverflow = getOverflow;
positionTooltip.getBounds = getBounds;
positionTooltip.placeToAvoidOverflow = placeToAvoidOverflow;
positionTooltip.removeClone = function () {
  $clone && $clone.remove();
  $clone = null;
};

/***/ }),

/***/ "./public/vislib/components/tooltip/tooltip.js":
/*!*****************************************************!*\
  !*** ./public/vislib/components/tooltip/tooltip.js ***!
  \*****************************************************/
/*! exports provided: Tooltip */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Tooltip", function() { return Tooltip; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _lib_binder__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../lib/binder */ "./public/vislib/lib/binder.ts");
/* harmony import */ var _position_tooltip__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./position_tooltip */ "./public/vislib/components/tooltip/position_tooltip.js");
/* harmony import */ var _osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @osd/ui-shared-deps/theme */ "@osd/ui-shared-deps/theme");
/* harmony import */ var _osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__);
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */







var allContents = [];
var tooltipColumnPadding = parseInt(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__["euiThemeVars"].euiSizeXS || 0, 10) * 2;
var tooltipTableMargin = parseInt(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__["euiThemeVars"].euiSizeS || 0, 10) * 2;
var tooltipMaxWidth = parseInt(_osd_ui_shared_deps_theme__WEBPACK_IMPORTED_MODULE_5__["euiThemeVars"].euiSizeXL || 0, 10) * 10;

/**
 * Add tooltip and listeners to visualization elements
 *
 * @class Tooltip
 * @constructor
 * @param el {HTMLElement} Reference to DOM element
 * @param formatter {Function} Tooltip formatter
 * @param events {Constructor} Allows tooltip to return event response data
 */
function Tooltip(id, el, formatter, events) {
  if (!(this instanceof Tooltip)) {
    return new Tooltip(id, el, formatter, events);
  }
  this.id = id; // unique id for this tooltip type
  this.el = el;
  this.order = 100; // higher ordered contents are rendered below the others
  this.formatter = formatter;
  this.events = events;
  this.containerClass = 'visWrapper';
  this.tooltipClass = 'visTooltip';
  this.tooltipSizerClass = 'visTooltip__sizingClone';
  this.showCondition = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.constant(true);
  this.binder = new _lib_binder__WEBPACK_IMPORTED_MODULE_3__["Binder"]();
}

/**
 * Get jquery reference to the tooltip node
 *
 * @return {Object} jQuery node object
 */
Tooltip.prototype.$get = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.once(function () {
  return jquery__WEBPACK_IMPORTED_MODULE_2___default()('<div>').addClass(this.tooltipClass).appendTo(document.body);
});

/**
 * Get jquery reference to the tooltip sizer node
 *
 * @return {Object} jQuery node object
 */
Tooltip.prototype.$getSizer = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.once(function () {
  return this.$get().clone().removeClass(this.tooltipClass).addClass(this.tooltipSizerClass).appendTo(document.body);
});

/**
 * Show the tooltip, positioning it based on the content and chart container
 */
Tooltip.prototype.show = function () {
  var $tooltip = this.$get();
  var $chart = this.$getChart();
  var html = $tooltip.html();
  if (!$chart) return;
  var placement = Object(_position_tooltip__WEBPACK_IMPORTED_MODULE_4__["positionTooltip"])({
    $window: jquery__WEBPACK_IMPORTED_MODULE_2___default()(window),
    $chart: $chart,
    $el: $tooltip,
    $sizer: this.$getSizer(),
    event: d3__WEBPACK_IMPORTED_MODULE_0___default.a.event
  }, html);
  $tooltip.css({
    visibility: 'visible',
    left: placement.left,
    top: placement.top
  });
  // The number of columns on the tooltip is currently the only
  // thing that differenciate one tooltip; from another
  var tooltipColumns = $tooltip.find('tbody > tr:nth-of-type(1) > td').length;
  if (tooltipColumns === 2) {
    // on pointseries tooltip
    var tooltipWidth = $tooltip.outerWidth();
    // get the last column to the right
    var valueColumn = $tooltip.find('tr:nth-of-type(1) > td:nth-child(2)');
    if (valueColumn.length !== 1) {
      return;
    }
    var valueColumnSize = valueColumn.outerWidth();
    var isGratherThanHalf = valueColumnSize > tooltipWidth / 2;
    var containerMaxWidth = isGratherThanHalf ? tooltipWidth / 2 - tooltipTableMargin - tooltipColumnPadding * 2 : tooltipWidth - valueColumnSize - tooltipTableMargin - tooltipColumnPadding;
    $tooltip.find('.visTooltip__labelContainer').css({
      'max-width': containerMaxWidth
    });
    if (isGratherThanHalf && tooltipWidth === tooltipMaxWidth) {
      $tooltip.find('.visTooltip__valueContainer').css({
        'max-width': containerMaxWidth
      });
    }
  } else if (tooltipColumns === 3) {
    // on hierarchical tooltip
    var _tooltipWidth = $tooltip.outerWidth();
    // get the last column to the right (3rd column)
    var _valueColumn = $tooltip.find('tr:nth-of-type(1) > td:nth-child(3)');
    if (_valueColumn.length !== 1) {
      return;
    }
    var _valueColumnSize = _valueColumn.outerWidth();
    var _containerMaxWidth = (_tooltipWidth - _valueColumnSize - tooltipTableMargin) / 2 - tooltipColumnPadding;
    $tooltip.find('.visTooltip__labelContainer').css({
      'max-width': _containerMaxWidth
    });
  }
};

/**
 * Hide the tooltip, clearing its contents
 */
Tooltip.prototype.hide = function () {
  var $tooltip = this.$get();
  allContents = [];
  $tooltip.css({
    visibility: 'hidden',
    left: '-500px',
    top: '-500px'
  });
};

/**
 * Get the jQuery chart node, based on the container object
 * NOTE: the container is a d3 selection
 *
 * @return {Object} jQuery node for the chart
 */
Tooltip.prototype.$getChart = function () {
  var chart = jquery__WEBPACK_IMPORTED_MODULE_2___default()(this.container && this.container.node());
  return chart.length ? chart : false;
};

/**
 * Renders tooltip
 *
 * @method render
 * @return {Function} Renders tooltip on a D3 selection
 */
Tooltip.prototype.render = function () {
  var self = this;

  /**
   * Calculates values for the tooltip placement
   *
   * @param {Object} selection D3 selection object
   */
  return function (selection) {
    var $tooltip = self.$get();
    var id = self.id;
    var order = self.order;
    if (self.container === undefined || self.container !== d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(self.el).select('.' + self.containerClass)) {
      self.container = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(self.el).select('.' + self.containerClass);
    }
    var $chart = self.$getChart();
    if ($chart) {
      self.binder.jqOn($chart, 'mouseleave', function () {
        // only clear when we leave the chart, so that
        // moving between points doesn't make it reposition
        $chart.removeData('previousPlacement');
      });
    }
    selection.each(function (d, i) {
      var element = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this);
      function render(html) {
        allContents = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.filter(allContents, function (content) {
          return content.id !== id;
        });
        if (html) allContents.push({
          id: id,
          html: html,
          order: order
        });
        var allHtml = lodash__WEBPACK_IMPORTED_MODULE_1___default()(allContents).sortBy('order').map('html').compact().join('\n');
        if (allHtml) {
          $tooltip.html(allHtml);
          self.show();
        } else {
          self.hide();
        }
      }
      self.binder.fakeD3Bind(this, 'mousemove', function () {
        if (!self.showCondition.call(element, d, i)) {
          return render();
        }
        var events = self.events ? self.events.eventResponse(d, i) : d;
        return render(self.formatter(events));
      });
      self.binder.fakeD3Bind(this, 'mouseleave', function () {
        render();
      });
    });
  };
};
Tooltip.prototype.destroy = function () {
  this.hide();
  this.binder.destroy();
};

/***/ }),

/***/ "./public/vislib/components/zero_injection/flatten_data.js":
/*!*****************************************************************!*\
  !*** ./public/vislib/components/zero_injection/flatten_data.js ***!
  \*****************************************************************/
/*! exports provided: flattenData */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "flattenData", function() { return flattenData; });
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



/*
 * Accepts a OpenSearch Dashboards data object, flattens the data.series values array,
 * and returns an array of values objects.
 */
function flattenData(obj) {
  var charts;
  if (!lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isObject(obj) || !obj.rows && !obj.columns && !obj.series) {
    throw new TypeError('flattenData expects an object with a series, rows, or columns key');
  }
  if (!obj.series) {
    charts = obj.rows ? obj.rows : obj.columns;
  }
  return lodash__WEBPACK_IMPORTED_MODULE_0___default()(charts ? charts : [obj]).map('series').flattenDeep().map('values').flattenDeep().filter(Boolean).value();
}

/***/ }),

/***/ "./public/vislib/components/zero_injection/inject_zeros.js":
/*!*****************************************************************!*\
  !*** ./public/vislib/components/zero_injection/inject_zeros.js ***!
  \*****************************************************************/
/*! exports provided: injectZeros */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "injectZeros", function() { return injectZeros; });
/* harmony import */ var _ordered_x_keys__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ordered_x_keys */ "./public/vislib/components/zero_injection/ordered_x_keys.js");
/* harmony import */ var _zero_filled_array__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./zero_filled_array */ "./public/vislib/components/zero_injection/zero_filled_array.js");
/* harmony import */ var _zero_fill_data_array__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./zero_fill_data_array */ "./public/vislib/components/zero_injection/zero_fill_data_array.js");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * A OpenSearch Dashboards data object may have multiple series with different array lengths.
 * This proves an impediment to stacking in the visualization library.
 * Therefore, zero values must be injected wherever these arrays do not line up.
 * That is, each array must have the same x values with zeros filled in where the
 * x values were added.
 *
 * This function and its helper functions accepts a OpenSearch Dashboards data object
 * and injects zeros where needed.
 */

function injectZeros(obj, data) {
  var orderBucketsBySum = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : false;
  var keys = Object(_ordered_x_keys__WEBPACK_IMPORTED_MODULE_0__["orderXValues"])(data, orderBucketsBySum);
  obj.forEach(function (series) {
    var zeroArray = Object(_zero_filled_array__WEBPACK_IMPORTED_MODULE_1__["createZeroFilledArray"])(keys, series.label);
    series.values = Object(_zero_fill_data_array__WEBPACK_IMPORTED_MODULE_2__["zeroFillDataArray"])(zeroArray, series.values);
  });
  return obj;
}

/***/ }),

/***/ "./public/vislib/components/zero_injection/ordered_x_keys.js":
/*!*******************************************************************!*\
  !*** ./public/vislib/components/zero_injection/ordered_x_keys.js ***!
  \*******************************************************************/
/*! exports provided: orderXValues */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "orderXValues", function() { return orderXValues; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! moment */ "moment");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _uniq_keys__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./uniq_keys */ "./public/vislib/components/zero_injection/uniq_keys.js");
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





/*
 * Accepts a OpenSearch Dashboards data object and returns
 * an array of x axis values.
 * values sorted by timestamp if isDate and Date Histogram agg
 * else values sorted by index
 */
function orderXValues(obj) {
  var orderBucketsBySum = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
  if (!lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isObject(obj)) {
    throw new Error('orderXValues expects an object');
  }
  var uniqKeys = Object(_uniq_keys__WEBPACK_IMPORTED_MODULE_2__["getUniqKeys"])(obj);
  var uniqKeysPairs = _toConsumableArray(uniqKeys.entries());
  var interval = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.get(obj, 'ordered.interval');
  var dateInterval = moment__WEBPACK_IMPORTED_MODULE_1___default.a.isDuration(interval) ? interval : false;
  return lodash__WEBPACK_IMPORTED_MODULE_0___default()(uniqKeysPairs).sortBy(function (d) {
    if (d[1].isDate || d[1].isOrdered) {
      return +d[0];
    }
    return orderBucketsBySum ? -d[1].sum : d[1].index;
  }).map(function (d, i, list) {
    if (!d[1].isNumber) return d[0];
    var val = +d[0];
    if (interval == null) return val;
    var gapEdge = parseFloat(lodash__WEBPACK_IMPORTED_MODULE_0___default.a.get(list, [i + 1, 0]));
    if (isNaN(gapEdge)) return val;
    var vals = [];
    var next = val;
    if (dateInterval) {
      next = moment__WEBPACK_IMPORTED_MODULE_1___default()(val);
      while (next < gapEdge) {
        vals.push(next.valueOf());
        next.add(dateInterval);
      }
    } else {
      while (next < gapEdge) {
        vals.push(next);
        next += interval;
      }
    }
    return vals;
  }).flatten().value();
}

/***/ }),

/***/ "./public/vislib/components/zero_injection/uniq_keys.js":
/*!**************************************************************!*\
  !*** ./public/vislib/components/zero_injection/uniq_keys.js ***!
  \**************************************************************/
/*! exports provided: getUniqKeys */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getUniqKeys", function() { return getUniqKeys; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _flatten_data__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./flatten_data */ "./public/vislib/components/zero_injection/flatten_data.js");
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




/*
 * Accepts a OpenSearch Dashboards data object.
 * Returns an object with unique x axis values as keys with an object of
 * their index numbers and an isNumber boolean as their values.
 * e.g. { 'xAxisValue': { index: 1, isNumber: false }}, ...
 */
function getUniqKeys(obj) {
  if (!Object(lodash__WEBPACK_IMPORTED_MODULE_0__["isObject"])(obj)) {
    throw new TypeError('getUniqKeys expects an object');
  }
  var flattenedData = Object(_flatten_data__WEBPACK_IMPORTED_MODULE_1__["flattenData"])(obj);
  var uniqueXValues = new Map();
  var charts;
  if (!obj.series) {
    charts = obj.rows ? obj.rows : obj.columns;
  } else {
    charts = [obj];
  }
  var isDate = charts.every(function (chart) {
    return chart.ordered && chart.ordered.date;
  });
  var isOrdered = charts.every(function (chart) {
    return chart.ordered;
  });
  var initXValue = function initXValue(key, index) {
    uniqueXValues.set(key, {
      index: index,
      isDate: isDate,
      isOrdered: isOrdered,
      isNumber: Object(lodash__WEBPACK_IMPORTED_MODULE_0__["isNumber"])(key),
      sum: 0
    });
  };

  // Populate `uniqueXValues` with the preserved x key order from the
  // original tabified data. `flattenedData` only contains the first
  // non-zero values in each series, and therefore is not guaranteed
  // to match the order that came back from OpenSearch.
  if (obj.xAxisOrderedValues) {
    obj.xAxisOrderedValues.forEach(initXValue);
  }

  // Generate a sum for each value
  flattenedData.forEach(function (d) {
    var key = d.x;
    var prev = uniqueXValues.get(key);
    if (!prev) {
      // Value doesn't exist in xAxisOrderedValues, so we create it
      // and index it at the end.
      initXValue(key, uniqueXValues.size);
      prev = uniqueXValues.get(key);
    }
    uniqueXValues.set(key, _objectSpread(_objectSpread({}, prev), {}, {
      sum: prev.sum + d.y
    }));
  });
  return uniqueXValues;
}

/***/ }),

/***/ "./public/vislib/components/zero_injection/zero_fill_data_array.js":
/*!*************************************************************************!*\
  !*** ./public/vislib/components/zero_injection/zero_fill_data_array.js ***!
  \*************************************************************************/
/*! exports provided: zeroFillDataArray */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "zeroFillDataArray", function() { return zeroFillDataArray; });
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



/*
 * Accepts an array of zero-filled y value objects (arr1)
 * and a OpenSearch Dashboards data.series[i].values array of objects (arr2).
 * Return a zero-filled array of objects (arr1).
 */

function zeroFillDataArray(arr1, arr2) {
  if (!Array.isArray(arr1) || !Array.isArray(arr2)) {
    throw new TypeError('zeroFillDataArray expects 2 arrays');
  }
  var i;
  var val;
  var index;
  var max = arr2.length;
  var getX = function getX(d) {
    return d.x === val.x;
  };
  for (i = 0; i < max; i++) {
    val = arr2[i];
    index = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.findIndex(arr1, getX);
    arr1.splice(index, 1, val);
  }
  return arr1;
}

/***/ }),

/***/ "./public/vislib/components/zero_injection/zero_filled_array.js":
/*!**********************************************************************!*\
  !*** ./public/vislib/components/zero_injection/zero_filled_array.js ***!
  \**********************************************************************/
/*! exports provided: createZeroFilledArray */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createZeroFilledArray", function() { return createZeroFilledArray; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Accepts an array of x axis values (strings or numbers).
 * Returns a zero filled array.
 */
function createZeroFilledArray(arr, label) {
  if (!Array.isArray(arr)) {
    throw new Error('createZeroFilledArray expects an array of strings or numbers');
  }
  var zeroFilledArray = [];
  arr.forEach(function (val) {
    zeroFilledArray.push({
      x: val,
      xi: Infinity,
      y: 0,
      series: label
    });
  });
  return zeroFilledArray;
}

/***/ }),

/***/ "./public/vislib/errors.ts":
/*!*********************************!*\
  !*** ./public/vislib/errors.ts ***!
  \*********************************/
/*! exports provided: VislibError, InvalidLogScaleValues, ContainerTooSmall, PieContainsAllZeros, NoResults */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VislibError", function() { return VislibError; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "InvalidLogScaleValues", function() { return InvalidLogScaleValues; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ContainerTooSmall", function() { return ContainerTooSmall; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PieContainsAllZeros", function() { return PieContainsAllZeros; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "NoResults", function() { return NoResults; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../opensearch_dashboards_utils/public */ "plugin/opensearchDashboardsUtils/public");
/* harmony import */ var _opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_1__);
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

/* eslint-disable max-classes-per-file */



var VislibError = /*#__PURE__*/function (_OsdError) {
  _inherits(VislibError, _OsdError);
  var _super = _createSuper(VislibError);
  function VislibError(message) {
    _classCallCheck(this, VislibError);
    return _super.call(this, message);
  }
  _createClass(VislibError, [{
    key: "displayToScreen",
    value: function displayToScreen(handler) {
      handler.error(this.message);
    }
  }]);
  return VislibError;
}(_opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_1__["OsdError"]);
var InvalidLogScaleValues = /*#__PURE__*/function (_VislibError) {
  _inherits(InvalidLogScaleValues, _VislibError);
  var _super2 = _createSuper(InvalidLogScaleValues);
  function InvalidLogScaleValues() {
    _classCallCheck(this, InvalidLogScaleValues);
    return _super2.call(this, 'Values less than 1 cannot be displayed on a log scale');
  }
  return _createClass(InvalidLogScaleValues);
}(VislibError);
var ContainerTooSmall = /*#__PURE__*/function (_VislibError2) {
  _inherits(ContainerTooSmall, _VislibError2);
  var _super3 = _createSuper(ContainerTooSmall);
  function ContainerTooSmall() {
    _classCallCheck(this, ContainerTooSmall);
    return _super3.call(this, 'This container is too small to render the visualization');
  }
  return _createClass(ContainerTooSmall);
}(VislibError);
var PieContainsAllZeros = /*#__PURE__*/function (_VislibError3) {
  _inherits(PieContainsAllZeros, _VislibError3);
  var _super4 = _createSuper(PieContainsAllZeros);
  function PieContainsAllZeros() {
    _classCallCheck(this, PieContainsAllZeros);
    return _super4.call(this, 'No results displayed because all values equal 0.');
  }
  return _createClass(PieContainsAllZeros);
}(VislibError);
var NoResults = /*#__PURE__*/function (_VislibError4) {
  _inherits(NoResults, _VislibError4);
  var _super5 = _createSuper(NoResults);
  function NoResults() {
    _classCallCheck(this, NoResults);
    return _super5.call(this, _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('visTypeVislib.vislib.errors.noResultsFoundTitle', {
      defaultMessage: 'No results found'
    }));
  }
  return _createClass(NoResults);
}(VislibError);

/***/ }),

/***/ "./public/vislib/lib/_data_label.js":
/*!******************************************!*\
  !*** ./public/vislib/lib/_data_label.js ***!
  \******************************************/
/*! exports provided: dataLabel */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "dataLabel", function() { return dataLabel; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Creates a string based on the hex color passed in
 *
 * @method dataLabel
 * @param d {Object} object to wrap in d3.select
 * @returns {string} label value
 */
function dataLabel(selection, label) {
  d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(selection).attr('data-label', label);
}

/***/ }),

/***/ "./public/vislib/lib/_error_handler.js":
/*!*********************************************!*\
  !*** ./public/vislib/lib/_error_handler.js ***!
  \*********************************************/
/*! exports provided: ErrorHandler */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ErrorHandler", function() { return ErrorHandler; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _errors__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../errors */ "./public/vislib/errors.ts");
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




/**
 * Common errors shared between constructors
 *
 * @class ErrorHandler
 * @constructor
 */
var ErrorHandler = /*#__PURE__*/function () {
  function ErrorHandler() {
    _classCallCheck(this, ErrorHandler);
  }

  /**
   * Validates the height and width are > 0
   * min size must be at least 1 px
   *
   * @method validateWidthandHeight
   * @param width {Number} HTMLElement width
   * @param height {Number} HTMLElement height
   * @returns {HTMLElement} HTML div with an error message
   */
  _createClass(ErrorHandler, [{
    key: "validateWidthandHeight",
    value: function validateWidthandHeight(width, height) {
      var badWidth = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isNaN(width) || width <= 0;
      var badHeight = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isNaN(height) || height <= 0;
      if (badWidth || badHeight) {
        throw new _errors__WEBPACK_IMPORTED_MODULE_1__["ContainerTooSmall"]();
      }
    }
  }]);
  return ErrorHandler;
}();

/***/ }),

/***/ "./public/vislib/lib/alerts.js":
/*!*************************************!*\
  !*** ./public/vislib/lib/alerts.js ***!
  \*************************************/
/*! exports provided: Alerts */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Alerts", function() { return Alerts; });
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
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




/**
 * Adds alerts that float in front of a visualization
 *
 * @class Alerts
 * @constructor
 * @param el {HTMLElement} Reference to DOM element
 */
var Alerts = /*#__PURE__*/function () {
  function Alerts(vis, alertDefs) {
    var _this = this;
    _classCallCheck(this, Alerts);
    this.vis = vis;
    this.data = vis.data;
    this.alertDefs = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.cloneDeep(alertDefs);
    this.alerts = lodash__WEBPACK_IMPORTED_MODULE_1___default()(alertDefs).map(function (alertDef) {
      if (!alertDef) return;
      if (alertDef.test && !alertDef.test(vis, _this.data)) return;
      return _this._addAlert(alertDef);
    }).compact();
  }
  _createClass(Alerts, [{
    key: "_addAlert",
    value: function _addAlert(alertDef) {
      var type = alertDef.type || 'info';
      var icon = alertDef.icon || type;
      var msg = alertDef.msg;
      // alert container
      var $icon = jquery__WEBPACK_IMPORTED_MODULE_0___default()('<i>').addClass('visAlerts__icon fa fa-' + icon);
      var $text = jquery__WEBPACK_IMPORTED_MODULE_0___default()('<p>').addClass('visAlerts__text').text(msg);
      var $closeIcon = jquery__WEBPACK_IMPORTED_MODULE_0___default()('<i>').addClass('fa fa-close');
      var $closeDiv = jquery__WEBPACK_IMPORTED_MODULE_0___default()('<div>').addClass('visAlerts__close').append($closeIcon);
      var $alert = jquery__WEBPACK_IMPORTED_MODULE_0___default()('<div>').addClass('visAlert visAlert--' + type).append([$icon, $text, $closeDiv]);
      $closeDiv.on('click', function () {
        $alert.remove();
      });
      return $alert;
    }

    // renders initial alerts
  }, {
    key: "render",
    value: function render() {
      var alerts = this.alerts;
      var vis = this.vis;
      jquery__WEBPACK_IMPORTED_MODULE_0___default()(vis.element).find('.visWrapper__alerts').append(jquery__WEBPACK_IMPORTED_MODULE_0___default()('<div>').addClass('visAlerts__tray'));
      if (!alerts.size()) return;
      jquery__WEBPACK_IMPORTED_MODULE_0___default()(vis.element).find('.visAlerts__tray').append(alerts.value());
    }

    // shows new alert
  }, {
    key: "show",
    value: function show(msg, type) {
      var vis = this.vis;
      var alert = {
        msg: msg,
        type: type
      };
      if (this.alertDefs.find(function (alertDef) {
        return alertDef.msg === alert.msg;
      })) return;
      this.alertDefs.push(alert);
      jquery__WEBPACK_IMPORTED_MODULE_0___default()(vis.element).find('.visAlerts__tray').append(this._addAlert(alert));
    }
  }, {
    key: "destroy",
    value: function destroy() {
      jquery__WEBPACK_IMPORTED_MODULE_0___default()(this.vis.element).find('.visWrapper__alerts').remove();
    }
  }]);
  return Alerts;
}();

/***/ }),

/***/ "./public/vislib/lib/axis/axis.js":
/*!****************************************!*\
  !*** ./public/vislib/lib/axis/axis.js ***!
  \****************************************/
/*! exports provided: Axis */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Axis", function() { return Axis; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _error_handler__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../_error_handler */ "./public/vislib/lib/_error_handler.js");
/* harmony import */ var _axis_title__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./axis_title */ "./public/vislib/lib/axis/axis_title.js");
/* harmony import */ var _axis_labels__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./axis_labels */ "./public/vislib/lib/axis/axis_labels.js");
/* harmony import */ var _axis_scale__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./axis_scale */ "./public/vislib/lib/axis/axis_scale.js");
/* harmony import */ var _axis_config__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./axis_config */ "./public/vislib/lib/axis/axis_config.js");
/* harmony import */ var _errors__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../errors */ "./public/vislib/errors.ts");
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










var Axis = /*#__PURE__*/function (_ErrorHandler) {
  _inherits(Axis, _ErrorHandler);
  var _super = _createSuper(Axis);
  function Axis(visConfig, axisConfigArgs) {
    var _this;
    _classCallCheck(this, Axis);
    _this = _super.call(this);
    _this.visConfig = visConfig;
    _this.axisConfig = new _axis_config__WEBPACK_IMPORTED_MODULE_7__["AxisConfig"](_this.visConfig, axisConfigArgs);
    if (_this.axisConfig.get('type') === 'category') {
      _this.values = _this.axisConfig.values;
      _this.ordered = _this.axisConfig.ordered;
    }
    _this.axisScale = new _axis_scale__WEBPACK_IMPORTED_MODULE_6__["AxisScale"](_this.axisConfig, visConfig);
    _this.axisTitle = new _axis_title__WEBPACK_IMPORTED_MODULE_4__["AxisTitle"](_this.axisConfig);
    _this.axisLabels = new _axis_labels__WEBPACK_IMPORTED_MODULE_5__["AxisLabels"](_this.axisConfig, _this.axisScale);
    _this.stack = d3__WEBPACK_IMPORTED_MODULE_0___default.a.layout.stack().x(function (d) {
      return d.x;
    }).y(function (d) {
      if (typeof _this.axisConfig.get('scale.offset') === 'function' && _this.axisConfig.get('scale.offset').name === 'expand') {
        return Math.abs(d.y);
      }
      return d.y;
    }).offset(_this.axisConfig.get('scale.offset', 'zero'));
    var stackedMode = ['normal', 'grouped'].includes(_this.axisConfig.get('scale.mode'));
    if (stackedMode) {
      _this.stack = _this._stackNegAndPosVals;
    }
    return _this;
  }
  _createClass(Axis, [{
    key: "_stackNegAndPosVals",
    value: function _stackNegAndPosVals(data) {
      var cache = {};
      data.forEach(function (series) {
        series.forEach(function (value) {
          if (!cache[value.x]) cache[value.x] = [0, 0];
          value.y0 = cache[value.x][value.y < 0 ? 0 : 1];
          cache[value.x][value.y < 0 ? 0 : 1] += value.y;
        });
      });
      return data;
    }
  }, {
    key: "render",
    value: function render() {
      var elSelector = this.axisConfig.get('elSelector');
      var rootEl = this.axisConfig.get('rootEl');
      d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(rootEl).selectAll(elSelector).call(this.draw());
    }
  }, {
    key: "destroy",
    value: function destroy() {
      var elSelector = this.axisConfig.get('elSelector');
      var rootEl = this.axisConfig.get('rootEl');
      jquery__WEBPACK_IMPORTED_MODULE_2___default()(rootEl).find(elSelector).find('svg').remove();
      this.axisTitle.destroy();
    }
  }, {
    key: "getAxis",
    value: function getAxis(length) {
      var scale = this.axisScale.getScale(length);
      var position = this.axisConfig.get('position');
      var axisFormatter = this.axisConfig.get('labels.axisFormatter');
      var d3Axis = d3__WEBPACK_IMPORTED_MODULE_0___default.a.svg.axis().scale(scale).tickFormat(axisFormatter).orient(position);
      if (this.axisConfig.isTimeDomain()) {
        // use custom overwritten tick function on time domains to get nice
        // tick positions (e.g. at the start of the day) even for custom timezones
        d3Axis.tickValues(scale.timezoneCorrectedTicks(this.tickScale(length)));
      } else {
        d3Axis.ticks(this.tickScale(length));
      }
      return d3Axis;
    }
  }, {
    key: "getScale",
    value: function getScale() {
      return this.axisScale.scale;
    }
  }, {
    key: "addInterval",
    value: function addInterval(interval) {
      return this.axisScale.addInterval(interval);
    }
  }, {
    key: "substractInterval",
    value: function substractInterval(interval) {
      return this.axisScale.substractInterval(interval);
    }
  }, {
    key: "tickScale",
    value: function tickScale(length) {
      var yTickScale = d3__WEBPACK_IMPORTED_MODULE_0___default.a.scale.linear().clamp(true).domain([20, 40, 1000]).range([0, 3, 11]);
      return Math.ceil(yTickScale(length));
    }
  }, {
    key: "getLength",
    value: function getLength(el) {
      if (this.axisConfig.isHorizontal()) {
        return jquery__WEBPACK_IMPORTED_MODULE_2___default()(el).width();
      } else {
        return jquery__WEBPACK_IMPORTED_MODULE_2___default()(el).height();
      }
    }
  }, {
    key: "adjustSize",
    value: function adjustSize() {
      var config = this.axisConfig;
      var style = config.get('style');
      var chartEl = this.visConfig.get('el');
      var position = config.get('position');
      var axisPadding = 5;
      return function (selection) {
        var text = selection.selectAll('.tick text');
        var lengths = [];
        text.each(function textWidths() {
          var _this2 = this;
          lengths.push(function () {
            if (config.isHorizontal()) {
              return d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(_this2.parentNode).node().getBBox().height;
            } else {
              return d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(_this2.parentNode).node().getBBox().width;
            }
          }());
        });
        var length = lengths.length > 0 ? lodash__WEBPACK_IMPORTED_MODULE_1___default.a.max(lengths) : 0;
        length += axisPadding;
        if (config.isHorizontal()) {
          selection.attr('height', Math.ceil(length));
          if (position === 'top') {
            selection.select('g').attr('transform', "translate(0, ".concat(length - parseInt(style.lineWidth), ")"));
            selection.select('path').attr('transform', 'translate(1,0)');
          }
          if (config.get('type') === 'value') {
            var spacerNodes = jquery__WEBPACK_IMPORTED_MODULE_2___default()(chartEl).find(".visAxis__spacer--y-".concat(position));
            var elHeight = jquery__WEBPACK_IMPORTED_MODULE_2___default()(chartEl).find(".visAxis__column--".concat(position)).height();
            spacerNodes.height(elHeight);
          }
        } else {
          var axisWidth = Math.ceil(length);
          selection.attr('width', axisWidth);
          if (position === 'left') {
            selection.select('g').attr('transform', "translate(".concat(axisWidth, ",0)"));
          }
        }
      };
    }
  }, {
    key: "validate",
    value: function validate() {
      if (this.axisConfig.isLogScale() && this.axisConfig.isPercentage()) {
        throw new _errors__WEBPACK_IMPORTED_MODULE_8__["VislibError"]("Can't mix percentage mode with log scale.");
      }
    }
  }, {
    key: "draw",
    value: function draw() {
      var svgs = [];
      var self = this;
      var config = this.axisConfig;
      var style = config.get('style');
      return function (selection) {
        var n = selection[0].length;
        if (config.get('show') && self.axisTitle && ['left', 'top'].includes(config.get('position'))) {
          self.axisTitle.render(selection);
        }
        selection.each(function () {
          var el = this;
          var div = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(el);
          var width = jquery__WEBPACK_IMPORTED_MODULE_2___default()(el).width();
          var height = jquery__WEBPACK_IMPORTED_MODULE_2___default()(el).height();
          var length = self.getLength(el, n);
          self.validate();
          var axis = self.getAxis(length);
          if (config.get('show')) {
            var svg = div.append('svg').attr('focusable', 'false').attr('width', width).attr('height', height);
            svgs.push(svg);
            var axisClass = self.axisConfig.isHorizontal() ? 'x' : 'y';
            svg.append('g').attr('class', "".concat(axisClass, " axis ").concat(config.get('id'))).call(axis);
            var container = svg.select('g.axis').node();
            if (container) {
              svg.select('path').style('stroke', style.color).style('stroke-width', style.lineWidth).style('stroke-opacity', style.opacity);
              svg.selectAll('line').style('stroke', style.tickColor).style('stroke-width', style.tickWidth).style('stroke-opacity', style.opacity);
            }
            if (self.axisLabels) self.axisLabels.render(svg);
          }
        });
        if (self.axisTitle && ['right', 'bottom'].includes(config.get('position'))) {
          self.axisTitle.render(selection);
        }
        svgs.forEach(function (svg) {
          return svg.call(self.adjustSize());
        });
      };
    }
  }]);
  return Axis;
}(_error_handler__WEBPACK_IMPORTED_MODULE_3__["ErrorHandler"]);

/***/ }),

/***/ "./public/vislib/lib/axis/axis_config.js":
/*!***********************************************!*\
  !*** ./public/vislib/lib/axis/axis_config.js ***!
  \***********************************************/
/*! exports provided: AxisConfig */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AxisConfig", function() { return AxisConfig; });
/* harmony import */ var _elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/safer-lodash-set */ "../../../packages/opensearch-safer-lodash-set/index.js");
/* harmony import */ var _elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _scale_modes__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./scale_modes */ "./public/vislib/lib/axis/scale_modes.js");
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





var defaults = {
  show: true,
  type: 'value',
  elSelector: '.visAxis__column--{pos} .axis-div',
  position: 'left',
  scale: {
    type: 'linear',
    expandLastBucket: true,
    inverted: false,
    defaultYExtents: null,
    boundsMargin: 0,
    setYExtents: null,
    min: null,
    max: null,
    mode: _scale_modes__WEBPACK_IMPORTED_MODULE_3__["SCALE_MODES"].NORMAL
  },
  style: {
    color: '#ddd',
    lineWidth: '1px',
    opacity: 1,
    tickColor: '#ddd',
    tickWidth: '1px',
    tickLength: '6px',
    rangePadding: 0.1,
    rangeOuterPadding: 0
  },
  labels: {
    axisFormatter: null,
    show: true,
    rotate: 0,
    rotateAnchor: 'center',
    filter: false,
    color: '#ddd',
    font: '"Open Sans", "Lato", "Helvetica Neue", Helvetica, Arial, sans-serif',
    fontSize: '8pt',
    truncate: 100
  },
  title: {
    text: '',
    elSelector: '.visAxis__column--{pos} .axis-div'
  },
  padForLabels: 0
};
var padForLabelsX = 40;
var padForLabelsY = 15;
var categoryDefaults = {
  type: 'category',
  position: 'bottom'
};
var valueDefaults = {
  labels: {
    axisFormatter: d3__WEBPACK_IMPORTED_MODULE_2___default.a.format('n')
  }
};
var horizontalDefaults = {
  labels: {
    rotate: 0,
    rotateAnchor: 'end',
    filter: true,
    truncate: 0
  }
};
var verticalDefaults = {
  labels: {
    rotateAnchor: 'middle'
  }
};
var AxisConfig = /*#__PURE__*/function () {
  function AxisConfig(chartConfig, axisConfigArgs) {
    _classCallCheck(this, AxisConfig);
    var isCategoryType = axisConfigArgs.type === 'category';
    var typeDefaults = isCategoryType ? lodash__WEBPACK_IMPORTED_MODULE_1___default.a.cloneDeep(categoryDefaults) : lodash__WEBPACK_IMPORTED_MODULE_1___default.a.cloneDeep(valueDefaults);
    // _.defaultsDeep mutates axisConfigArgs nested values so we clone it first
    var axisConfigArgsClone = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.cloneDeep(axisConfigArgs);
    var isCategoryAxis = axisConfigArgsClone.type === 'category';
    var isHorizontal = axisConfigArgsClone.position && ['top', 'bottom'].includes(axisConfigArgsClone.position);
    lodash__WEBPACK_IMPORTED_MODULE_1___default.a.merge(typeDefaults, isHorizontal || isCategoryAxis ? horizontalDefaults : verticalDefaults);
    this._values = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.defaultsDeep({}, axisConfigArgsClone, typeDefaults, defaults);
    this._values.elSelector = this._values.elSelector.replace('{pos}', this._values.position);
    this._values.rootEl = chartConfig.get('el');
    this.data = chartConfig.data;
    if (isCategoryAxis) {
      if (!this._values.values) {
        this.values = this.data.xValues(chartConfig.get('orderBucketsBySum', false));
        this.ordered = this.data.get('ordered');
      } else {
        this.values = this._values.values;
      }
      if (!this._values.labels.axisFormatter) {
        this._values.labels.axisFormatter = this.data.data.xAxisFormatter || this.data.get('xAxisFormatter');
      }
    }
    if (this.get('type') === 'value') {
      var isWiggleOrSilhouette = this.get('scale.mode') === _scale_modes__WEBPACK_IMPORTED_MODULE_3__["SCALE_MODES"].WIGGLE || this.get('scale.mode') === _scale_modes__WEBPACK_IMPORTED_MODULE_3__["SCALE_MODES"].SILHOUETTE;
      // if show was not explicitly set and wiggle or silhouette option was checked
      if (isWiggleOrSilhouette) {
        this._values.scale.defaultYExtents = false;
        if (!axisConfigArgs.show) {
          this._values.show = false;
          this._values.title.show = true;
        }
      }
      if (this.isLogScale()) {
        this._values.labels.filter = true;
      }
    }
    if (axisConfigArgs.title == null || axisConfigArgs.title.text == null) {
      var label = isCategoryAxis ? 'xAxisLabel' : 'yAxisLabel';
      this.set('title.text', this.data.get(label));
    }

    // horizontal axis with ordinal scale should have labels rotated (so we can fit more)
    // unless explicitly overridden by user
    if (this.isHorizontal() && this.isOrdinal()) {
      this._values.labels.filter = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.get(axisConfigArgs, 'labels.filter', false);
      this._values.labels.rotate = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.get(axisConfigArgs, 'labels.rotate', 90);
      this._values.labels.truncate = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.get(axisConfigArgs, 'labels.truncate', 100);
    }
    if (this.get('type') === 'category' && !this.isHorizontal()) {
      this._values.scale.inverted = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.get(axisConfigArgs, 'scale.inverted', true);
    }
    if (chartConfig.get('labels.show', false) && !isCategoryAxis) {
      this._values.padForLabels = isHorizontal ? padForLabelsX : padForLabelsY;
    }
    var offset;
    var stacked = true;
    switch (this.get('scale.mode')) {
      case _scale_modes__WEBPACK_IMPORTED_MODULE_3__["SCALE_MODES"].NORMAL:
        offset = 'zero';
        stacked = false;
        break;
      case _scale_modes__WEBPACK_IMPORTED_MODULE_3__["SCALE_MODES"].GROUPED:
        offset = 'group';
        stacked = false;
        break;
      case _scale_modes__WEBPACK_IMPORTED_MODULE_3__["SCALE_MODES"].PERCENTAGE:
        offset = function expand(data) {
          // taken from https://github.com/d3/d3/blob/v3.5.6/src/layout/stack.js#L193
          // fixed to support zeros
          var n = data.length;
          var m = data[0].length;
          var y0 = [];
          for (var j = 0; j < m; ++j) {
            var o = 0;
            for (var i = 0; i < n; i++) {
              o += data[i][j][1];
            }
            if (o) {
              for (var _i = 0; _i < n; _i++) {
                data[_i][j][1] /= o;
              }
            }
          }
          for (var _j = 0; _j < m; ++_j) {
            y0[_j] = 0;
          }
          return y0;
        };
        break;
      default:
        offset = this.get('scale.mode');
    }
    this.set('scale.offset', lodash__WEBPACK_IMPORTED_MODULE_1___default.a.get(axisConfigArgs, 'scale.offset', offset));
    /* axis.scale.stacked means that axis stacking function should be run */
    this.set('scale.stacked', stacked);
  }
  _createClass(AxisConfig, [{
    key: "get",
    value: function get(property, defaults) {
      if (typeof defaults === 'undefined' && !lodash__WEBPACK_IMPORTED_MODULE_1___default.a.has(this._values, property)) {
        throw new Error("Accessing invalid config property: ".concat(property));
      }
      var val = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.get(this._values, property, defaults);
      if (val == null && defaults != null) return defaults;
      return val;
    }
  }, {
    key: "set",
    value: function set(property, value) {
      return Object(_elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_0__["set"])(this._values, property, value);
    }
  }, {
    key: "isHorizontal",
    value: function isHorizontal() {
      return this._values.position === 'top' || this._values.position === 'bottom';
    }
  }, {
    key: "isOrdinal",
    value: function isOrdinal() {
      return !!this.values && !this.isTimeDomain();
    }
  }, {
    key: "isTimeDomain",
    value: function isTimeDomain() {
      return this.ordered && this.ordered.date;
    }
  }, {
    key: "isPercentage",
    value: function isPercentage() {
      return this._values.scale.mode === _scale_modes__WEBPACK_IMPORTED_MODULE_3__["SCALE_MODES"].PERCENTAGE;
    }
  }, {
    key: "isUserDefined",
    value: function isUserDefined() {
      return this._values.scale.setYExtents;
    }
  }, {
    key: "isYExtents",
    value: function isYExtents() {
      return this._values.scale.defaultYExtents;
    }
  }, {
    key: "isLogScale",
    value: function isLogScale() {
      return this.getScaleType() === 'log';
    }
  }, {
    key: "getScaleType",
    value: function getScaleType() {
      return this._values.scale.type;
    }
  }]);
  return AxisConfig;
}();

/***/ }),

/***/ "./public/vislib/lib/axis/axis_labels.js":
/*!***********************************************!*\
  !*** ./public/vislib/lib/axis/axis_labels.js ***!
  \***********************************************/
/*! exports provided: AxisLabels */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AxisLabels", function() { return AxisLabels; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_labels_truncate_labels__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/labels/truncate_labels */ "./public/vislib/components/labels/truncate_labels.js");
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




var AxisLabels = /*#__PURE__*/function () {
  function AxisLabels(axisConfig, scale) {
    _classCallCheck(this, AxisLabels);
    this.axisConfig = axisConfig;
    this.axisScale = scale;
  }
  _createClass(AxisLabels, [{
    key: "render",
    value: function render(selection) {
      selection.call(this.draw());
    }
  }, {
    key: "rotateAxisLabels",
    value: function rotateAxisLabels() {
      var config = this.axisConfig;
      return function (selection) {
        var text = selection.selectAll('.tick text');
        if (config.get('labels.rotate')) {
          text.style('text-anchor', function () {
            var currentValue = jquery__WEBPACK_IMPORTED_MODULE_1___default()(this).css('text-anchor');
            var rotateDeg = config.get('labels.rotate');
            if (!rotateDeg) return currentValue;else {
              var position = config.get('position');
              switch (position) {
                case 'top':
                  return 'end';
                case 'bottom':
                  return 'end';
                default:
                  if (rotateDeg === 90 || rotateDeg === -90) return 'middle';
                  return currentValue;
              }
            }
          }).attr('dy', function () {
            return config.isHorizontal() ? '0.3em' : '0';
          }).attr('transform', function rotate(d, j) {
            var position = config.get('position');
            var rotateDeg = position === 'top' ? config.get('labels.rotate') : -config.get('labels.rotate');
            if (jquery__WEBPACK_IMPORTED_MODULE_1___default()(this).css('text-anchor') === 'middle') {
              var coord = text[0][j].getBBox();
              var transX = coord.x + coord.width / 2;
              var transY = coord.y + coord.height / 2;
              return "rotate(".concat(rotateDeg, ", ").concat(transX, ", ").concat(transY, ")");
            } else {
              var _transX = this.attributes.x.nodeValue;
              var _transY = this.attributes.y.nodeValue;
              return "rotate(".concat(rotateDeg, ", ").concat(_transX, ", ").concat(_transY, ")");
            }
          });
        }
      };
    }
  }, {
    key: "truncateLabels",
    value: function truncateLabels() {
      var config = this.axisConfig;
      return function (selection) {
        if (!config.get('labels.truncate')) return;
        selection.selectAll('.tick text').text(function () {
          return Object(_components_labels_truncate_labels__WEBPACK_IMPORTED_MODULE_2__["truncateLabel"])(this, config.get('labels.truncate'));
        });
      };
    }
  }, {
    key: "filterAxisLabels",
    value: function filterAxisLabels() {
      var self = this;
      var config = this.axisConfig;
      var padding = 1.1;
      var lastTickStartEdge = Number.POSITIVE_INFINITY;
      var lastTickEndEdge = Number.NEGATIVE_INFINITY;
      return function (selection) {
        if (!config.get('labels.filter')) return;
        var el = jquery__WEBPACK_IMPORTED_MODULE_1___default()(config.get('rootEl')).find(config.get('elSelector'));
        var upperBound = config.isHorizontal() ? el.width() : el.height();
        var lowerBound = 0;
        var scaleRange = self.axisScale.scale.range();
        var scaleWidth = Math.abs(scaleRange[scaleRange.length - 1] - scaleRange[0]);
        var scaleStartPad = 0.5 * (upperBound - scaleWidth);
        selection.selectAll('.tick text').text(function (d) {
          var parentNode = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this.parentNode).node();
          var currentTickCenter = config.isHorizontal() ? scaleStartPad + self.axisScale.scale(d) : upperBound - scaleStartPad - self.axisScale.scale(d);
          var currentTickSize = (config.isHorizontal() ? parentNode.getBBox().width : parentNode.getBBox().height) * padding;
          var currentTickHalfSize = currentTickSize / 2;
          var currentTickStartEdge = currentTickCenter - currentTickHalfSize;
          var currentTickEndEdge = currentTickCenter + currentTickHalfSize;
          var outsideUpperBound = currentTickEndEdge > upperBound;
          var outsideLowerBound = currentTickStartEdge < lowerBound;
          var overlapsLastTick = currentTickEndEdge >= lastTickStartEdge && currentTickStartEdge <= lastTickEndEdge;
          if (outsideUpperBound || outsideLowerBound || overlapsLastTick) {
            d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this.parentNode).remove();
          } else {
            lastTickStartEdge = currentTickCenter - currentTickHalfSize;
            lastTickEndEdge = currentTickCenter + currentTickHalfSize;
            return this.textContent;
          }
        });
      };
    }
  }, {
    key: "draw",
    value: function draw() {
      var self = this;
      var config = this.axisConfig;
      return function (selection) {
        selection.each(function () {
          selection.selectAll('text').attr('style', function () {
            var currentStyle = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this).attr('style');
            return "".concat(currentStyle, " font-size: ").concat(config.get('labels.fontSize'), ";");
          });
          if (!config.get('labels.show')) selection.selectAll('text').attr('style', 'display: none;');
          selection.call(self.truncateLabels());
          selection.call(self.rotateAxisLabels());
          selection.call(self.filterAxisLabels());
        });
      };
    }
  }]);
  return AxisLabels;
}();

/***/ }),

/***/ "./public/vislib/lib/axis/axis_scale.js":
/*!**********************************************!*\
  !*** ./public/vislib/lib/axis/axis_scale.js ***!
  \**********************************************/
/*! exports provided: AxisScale */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AxisScale", function() { return AxisScale; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! moment */ "moment");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _errors__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../errors */ "./public/vislib/errors.ts");
/* harmony import */ var _time_ticks__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./time_ticks */ "./public/vislib/lib/axis/time_ticks.js");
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






var AxisScale = /*#__PURE__*/function () {
  function AxisScale(axisConfig, visConfig) {
    _classCallCheck(this, AxisScale);
    this.axisConfig = axisConfig;
    this.visConfig = visConfig;
    if (this.axisConfig.get('type') === 'category') {
      this.values = this.axisConfig.values;
      this.ordered = this.axisConfig.ordered;
    }
  }
  _createClass(AxisScale, [{
    key: "getScaleType",
    value: function getScaleType() {
      return this.axisConfig.getScaleType();
    }
  }, {
    key: "validateUserExtents",
    value: function validateUserExtents(domain) {
      var config = this.axisConfig;
      return domain.map(function (val) {
        val = parseFloat(val);
        if (isNaN(val)) throw new Error(val + ' is not a valid number');
        if (config.isPercentage() && config.isUserDefined()) return val / 100;
        return val;
      });
    }
  }, {
    key: "getTimeDomain",
    value: function getTimeDomain(data) {
      return [this.minExtent(data), this.maxExtent(data)];
    }
  }, {
    key: "minExtent",
    value: function minExtent(data) {
      return this.calculateExtent(data || this.values, 'min');
    }
  }, {
    key: "maxExtent",
    value: function maxExtent(data) {
      return this.calculateExtent(data || this.values, 'max');
    }
  }, {
    key: "calculateExtent",
    value: function calculateExtent(data, extent) {
      var ordered = this.ordered;
      var opts = [ordered[extent]];
      var point = d3__WEBPACK_IMPORTED_MODULE_0___default.a[extent](data);
      if (this.axisConfig.get('scale.expandLastBucket') && extent === 'max') {
        point = this.addInterval(point);
      }
      opts.push(point);
      return d3__WEBPACK_IMPORTED_MODULE_0___default.a[extent](opts.reduce(function (opts, v) {
        if (!lodash__WEBPACK_IMPORTED_MODULE_1___default.a.isNumber(v)) v = +v;
        if (!isNaN(v)) opts.push(v);
        return opts;
      }, []));
    }
  }, {
    key: "addInterval",
    value: function addInterval(x) {
      return this.modByInterval(x, +1);
    }
  }, {
    key: "subtractInterval",
    value: function subtractInterval(x) {
      return this.modByInterval(x, -1);
    }
  }, {
    key: "modByInterval",
    value: function modByInterval(x, n) {
      var ordered = this.ordered;
      if (!ordered) return x;
      var interval = ordered.interval;
      if (!interval) return x;
      if (!ordered.date) {
        return x += ordered.interval * n;
      }
      var y = moment__WEBPACK_IMPORTED_MODULE_2___default()(x);
      var method = n > 0 ? 'add' : 'subtract';
      lodash__WEBPACK_IMPORTED_MODULE_1___default.a.times(Math.abs(n), function () {
        y[method](interval);
      });
      return y.valueOf();
    }
  }, {
    key: "getAllPoints",
    value: function getAllPoints() {
      var _this = this;
      var config = this.axisConfig;
      var data = this.visConfig.data.chartData();
      var chartPoints = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.reduce(data, function (chartPoints, chart, chartIndex) {
        var points = chart.series.reduce(function (points, seri, seriIndex) {
          var seriConfig = _this.visConfig.get("charts[".concat(chartIndex, "].series[").concat(seriIndex, "]"));
          var matchingValueAxis = !!seriConfig.valueAxis && seriConfig.valueAxis === config.get('id');
          var isFirstAxis = config.get('id') === _this.visConfig.get('valueAxes[0].id');
          if (matchingValueAxis || !seriConfig.valueAxis && isFirstAxis) {
            var axisPoints = seri.values.map(function (val) {
              if (val.y0) {
                return val.y0 + val.y;
              }
              return val.y;
            });
            return points.concat(axisPoints);
          }
          return points;
        }, []);
        return chartPoints.concat(points);
      }, []);
      return chartPoints;
    }
  }, {
    key: "getYMin",
    value: function getYMin() {
      return d3__WEBPACK_IMPORTED_MODULE_0___default.a.min(this.getAllPoints());
    }
  }, {
    key: "getYMax",
    value: function getYMax() {
      return d3__WEBPACK_IMPORTED_MODULE_0___default.a.max(this.getAllPoints());
    }
  }, {
    key: "getExtents",
    value: function getExtents() {
      if (this.axisConfig.get('type') === 'category') {
        if (this.axisConfig.isTimeDomain()) return this.getTimeDomain(this.values);
        if (this.axisConfig.isOrdinal()) return this.values;
      }
      var min = this.axisConfig.get('scale.min', this.getYMin());
      var max = this.axisConfig.get('scale.max', this.getYMax());
      var domain = [min, max];
      if (this.axisConfig.isUserDefined()) return this.validateUserExtents(domain);
      if (this.axisConfig.isLogScale()) return this.logDomain(min, max);
      if (this.axisConfig.isYExtents()) {
        var scaleBoundsMargin = this.axisConfig.get('scale.boundsMargin');
        if (scaleBoundsMargin === 0) {
          return domain;
        } else {
          if (max < 0) {
            domain[1] = domain[1] + scaleBoundsMargin;
          }
          if (min > 0) {
            domain[0] = domain[0] - scaleBoundsMargin;
          }
          return domain;
        }
      }
      return [Math.min(0, min), Math.max(0, max)];
    }
  }, {
    key: "getDomain",
    value: function getDomain(length) {
      var domain = this.getExtents();
      var pad = this.axisConfig.get('padForLabels');
      if (pad > 0 && this.canApplyNice()) {
        var domainLength = domain[1] - domain[0];
        var valuePerPixel = domainLength / length;
        var padValue = valuePerPixel * pad;
        if (domain[0] < 0) {
          domain[0] -= padValue;
        }
        domain[1] += padValue;
      }
      return domain;
    }
  }, {
    key: "getRange",
    value: function getRange(length) {
      if (this.axisConfig.isHorizontal()) {
        return !this.axisConfig.get('scale.inverted') ? [0, length] : [length, 0];
      } else {
        return this.axisConfig.get('scale.inverted') ? [0, length] : [length, 0];
      }
    }
  }, {
    key: "throwCustomError",
    value: function throwCustomError(message) {
      throw new Error(message);
    }
  }, {
    key: "throwLogScaleValuesError",
    value: function throwLogScaleValuesError() {
      throw new _errors__WEBPACK_IMPORTED_MODULE_3__["InvalidLogScaleValues"]();
    }
  }, {
    key: "logDomain",
    value: function logDomain(min, max) {
      if (min < 0 || max < 0) return this.throwLogScaleValuesError();
      return [1, max];
    }
  }, {
    key: "getD3Scale",
    value: function getD3Scale(scaleTypeArg) {
      var scaleType = scaleTypeArg || 'linear';
      if (scaleType === 'square root') scaleType = 'sqrt';
      if (this.axisConfig.isTimeDomain()) {
        return d3__WEBPACK_IMPORTED_MODULE_0___default.a.time.scale.utc(); // allow time scale
      }

      if (this.axisConfig.isOrdinal()) return d3__WEBPACK_IMPORTED_MODULE_0___default.a.scale.ordinal();
      if (typeof d3__WEBPACK_IMPORTED_MODULE_0___default.a.scale[scaleType] !== 'function') {
        return this.throwCustomError("Axis.getScaleType: ".concat(scaleType, " is not a function"));
      }
      return d3__WEBPACK_IMPORTED_MODULE_0___default.a.scale[scaleType]();
    }
  }, {
    key: "canApplyNice",
    value: function canApplyNice() {
      var config = this.axisConfig;
      return !config.isUserDefined() && !config.isYExtents() && !config.isOrdinal() && !config.isTimeDomain();
    }
  }, {
    key: "getScale",
    value: function getScale(length) {
      var config = this.axisConfig;
      var scale = this.getD3Scale(config.getScaleType());
      var domain = this.getDomain(length);
      var range = this.getRange(length);
      var padding = config.get('style.rangePadding');
      var outerPadding = config.get('style.rangeOuterPadding');
      this.scale = scale.domain(domain);
      if (config.isOrdinal()) {
        this.scale.rangeBands(range, padding, outerPadding);
      } else {
        this.scale.range(range);
      }
      if (this.canApplyNice()) this.scale.nice();
      // Prevents bars from going off the chart when the y extents are within the domain range
      if (this.scale.clamp) this.scale.clamp(true);
      this.validateScale(this.scale);
      if (this.axisConfig.isTimeDomain()) {
        this.scale.timezoneCorrectedTicks = Object(_time_ticks__WEBPACK_IMPORTED_MODULE_4__["timeTicks"])(scale);
      }
      return this.scale;
    }
  }, {
    key: "validateScale",
    value: function validateScale(scale) {
      if (!scale || lodash__WEBPACK_IMPORTED_MODULE_1___default.a.isNaN(scale)) throw new Error('scale is ' + scale);
    }
  }]);
  return AxisScale;
}();

/***/ }),

/***/ "./public/vislib/lib/axis/axis_title.js":
/*!**********************************************!*\
  !*** ./public/vislib/lib/axis/axis_title.js ***!
  \**********************************************/
/*! exports provided: AxisTitle */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AxisTitle", function() { return AxisTitle; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_1__);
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



var AxisTitle = /*#__PURE__*/function () {
  function AxisTitle(axisConfig) {
    _classCallCheck(this, AxisTitle);
    this.axisConfig = axisConfig;
    this.elSelector = this.axisConfig.get('title.elSelector').replace('{pos}', this.axisConfig.get('position'));
  }
  _createClass(AxisTitle, [{
    key: "render",
    value: function render() {
      d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this.axisConfig.get('rootEl')).selectAll(this.elSelector).call(this.draw());
    }
  }, {
    key: "destroy",
    value: function destroy() {
      jquery__WEBPACK_IMPORTED_MODULE_1___default()(this.axisConfig.get('rootEl')).find(this.elSelector).find('svg').remove();
    }
  }, {
    key: "draw",
    value: function draw() {
      var config = this.axisConfig;
      return function (selection) {
        selection.each(function () {
          if (!config.get('show') && !config.get('title.show', false)) return;
          var el = this;
          var div = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(el);
          var width = jquery__WEBPACK_IMPORTED_MODULE_1___default()(el).width();
          var height = jquery__WEBPACK_IMPORTED_MODULE_1___default()(el).height();
          var axisPrefix = config.isHorizontal() ? 'x' : 'y';
          var svg = div.append('svg').attr('focusable', 'false').attr('width', width).attr('height', height).attr('class', "axis-title ".concat(axisPrefix, "-axis-title"));
          var bbox = svg.append('text').attr('transform', function () {
            if (config.isHorizontal()) {
              return "translate(".concat(width / 2, ",0)");
            }
            return "translate(0,".concat(height / 2, ") rotate(270)");
          }).attr('text-anchor', 'middle').attr('dominant-baseline', 'hanging').text(config.get('title.text')).node().getBBox();
          if (config.isHorizontal()) {
            svg.attr('height', Math.ceil(bbox.height));
          } else {
            svg.attr('width', Math.ceil(bbox.height));
          }
        });
      };
    }
  }]);
  return AxisTitle;
}();

/***/ }),

/***/ "./public/vislib/lib/axis/index.js":
/*!*****************************************!*\
  !*** ./public/vislib/lib/axis/index.js ***!
  \*****************************************/
/*! exports provided: Axis */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _axis__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./axis */ "./public/vislib/lib/axis/axis.js");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "Axis", function() { return _axis__WEBPACK_IMPORTED_MODULE_0__["Axis"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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

/***/ "./public/vislib/lib/axis/scale_modes.js":
/*!***********************************************!*\
  !*** ./public/vislib/lib/axis/scale_modes.js ***!
  \***********************************************/
/*! exports provided: SCALE_MODES */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SCALE_MODES", function() { return SCALE_MODES; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

var SCALE_MODES = {
  NORMAL: 'normal',
  PERCENTAGE: 'percentage',
  WIGGLE: 'wiggle',
  SILHOUETTE: 'silhouette',
  GROUPED: 'grouped',
  // this should not be a scale mode but it is at this point to make it compatible with old charts
  ALL: ['normal', 'percentage', 'wiggle', 'silhouette']
};

/***/ }),

/***/ "./public/vislib/lib/axis/time_ticks.js":
/*!**********************************************!*\
  !*** ./public/vislib/lib/axis/time_ticks.js ***!
  \**********************************************/
/*! exports provided: timeTicks */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "timeTicks", function() { return timeTicks; });
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! moment */ "moment");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_0__);
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */


var timeTicks = function timeTicks(scale) {
  // on a time domain shift it to have the buckets start at nice points in time (e.g. at the start of the day) in UTC
  // then shift the calculated tick positions back into the real domain to have a nice tick position in the actual
  // time zone. This is necessary because the d3 time scale doesn't provide a function to get nice time positions in
  // a configurable time zone directly.
  var domain = scale.domain();
  var startOffset = moment__WEBPACK_IMPORTED_MODULE_0___default()(domain[0]).utcOffset();
  var shiftedDomain = domain.map(function (val) {
    return moment__WEBPACK_IMPORTED_MODULE_0___default()(val).add(startOffset, 'minute');
  });
  var tickScale = scale.copy().domain(shiftedDomain);
  return function (n) {
    var ticks = tickScale.ticks(n);
    var timePerTick = (domain[1] - domain[0]) / ticks.length;
    var hourTicks = timePerTick < 1000 * 60 * 60 * 12;
    return ticks.map(function (d) {
      // To get a nice date for the tick, we have to shift the offset of the current UTC tick. This is
      // relevant in cases where the domain spans various DSTs.
      // However if there are multiple ticks per day, this would cause a gap because the ticks are placed
      // in UTC which doesn't have DST. In this case, always shift by the offset of the beginning of the domain.
      var currentOffset = moment__WEBPACK_IMPORTED_MODULE_0___default()(d).utcOffset();
      return moment__WEBPACK_IMPORTED_MODULE_0___default()(d).subtract(hourTicks ? startOffset : currentOffset, 'minute').valueOf();
    });
  };
};

/***/ }),

/***/ "./public/vislib/lib/binder.ts":
/*!*************************************!*\
  !*** ./public/vislib/lib/binder.ts ***!
  \*************************************/
/*! exports provided: Binder */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Binder", function() { return Binder; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_1__);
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



var Binder = /*#__PURE__*/function () {
  function Binder() {
    _classCallCheck(this, Binder);
    _defineProperty(this, "disposal", []);
  }
  _createClass(Binder, [{
    key: "on",
    value: function on(emitter) {
      for (var _len = arguments.length, args = new Array(_len > 1 ? _len - 1 : 0), _key = 1; _key < _len; _key++) {
        args[_key - 1] = arguments[_key];
      }
      var on = emitter.on || emitter.addListener;
      var off = emitter.off || emitter.removeListener;
      on.apply(emitter, args);
      this.disposal.push(function () {
        return off.apply(emitter, args);
      });
    }
  }, {
    key: "destroy",
    value: function destroy() {
      var destroyers = this.disposal;
      this.disposal = [];
      destroyers.forEach(function (fn) {
        return fn();
      });
    }
  }, {
    key: "jqOn",
    value: function jqOn(el) {
      for (var _len2 = arguments.length, args = new Array(_len2 > 1 ? _len2 - 1 : 0), _key2 = 1; _key2 < _len2; _key2++) {
        args[_key2 - 1] = arguments[_key2];
      }
      var $el = jquery__WEBPACK_IMPORTED_MODULE_1___default()(el);
      $el.on.apply($el, args);
      this.disposal.push(function () {
        return $el.off.apply($el, args);
      });
    }
  }, {
    key: "fakeD3Bind",
    value: function fakeD3Bind(el, event, handler) {
      var _this = this;
      this.jqOn(el, event, function (e) {
        // mimic https://github.com/mbostock/d3/blob/3abb00113662463e5c19eb87cd33f6d0ddc23bc0/src/selection/on.js#L87-L94
        var o = d3__WEBPACK_IMPORTED_MODULE_0___default.a.event; // Events can be reentrant (e.g., focus).
        d3__WEBPACK_IMPORTED_MODULE_0___default.a.event = e;
        try {
          // @ts-ignore
          handler.apply(_this, [_this.__data__]);
        } finally {
          d3__WEBPACK_IMPORTED_MODULE_0___default.a.event = o;
        }
      });
    }
  }]);
  return Binder;
}();

/***/ }),

/***/ "./public/vislib/lib/chart_grid.js":
/*!*****************************************!*\
  !*** ./public/vislib/lib/chart_grid.js ***!
  \*****************************************/
/*! exports provided: ChartGrid */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ChartGrid", function() { return ChartGrid; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/safer-lodash-set */ "../../../packages/opensearch-safer-lodash-set/index.js");
/* harmony import */ var _elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_2__);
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




var defaults = {
  style: {
    color: 'rgba(105,112,125,0.2)'
  },
  categoryLines: false,
  valueAxis: undefined
};
var ChartGrid = /*#__PURE__*/function () {
  function ChartGrid(handler, gridConfig) {
    _classCallCheck(this, ChartGrid);
    if (!gridConfig) return;
    this._handler = handler;
    this._values = lodash__WEBPACK_IMPORTED_MODULE_2___default.a.defaultsDeep({}, gridConfig, defaults);
  }
  _createClass(ChartGrid, [{
    key: "drawLine",
    value: function drawLine(svg, tick, axis, width, height) {
      var isHorizontal = axis.axisConfig.isHorizontal();
      var scale = axis.getScale();
      svg.append('path').attr('d', function () {
        var x0 = isHorizontal ? tick : 0;
        var x1 = isHorizontal ? tick : width;
        var y0 = !isHorizontal ? tick : 0;
        var y1 = !isHorizontal ? tick : height;
        var d3Line = d3__WEBPACK_IMPORTED_MODULE_0___default.a.svg.line().x(function (d) {
          return isHorizontal ? scale(d[0]) : d[0];
        }).y(function (d) {
          return !isHorizontal ? scale(d[1]) : d[1];
        });
        return d3Line([[x0, y0], [x1, y1]]);
      }).attr('fill', 'none').attr('stroke', this.get('style.color')).attr('stroke-width', 1);
    }
  }, {
    key: "drawCategoryLines",
    value: function drawCategoryLines(svg, width, height) {
      var _this = this;
      var axis = this._handler.categoryAxes[0];
      if (!axis) return;
      var ticks = axis.getScale().ticks;
      if (!ticks) return;
      ticks().forEach(function (tick) {
        _this.drawLine(svg, tick, axis, width, height);
      });
    }
  }, {
    key: "drawValueLines",
    value: function drawValueLines(svg, width, height) {
      var _this2 = this;
      var axis = this._handler.valueAxes.find(function (axis) {
        return axis.axisConfig.get('id') === _this2.get('valueAxis');
      });
      if (!axis) return;
      var ticks = axis.getScale().ticks;
      if (!ticks) return;
      ticks().forEach(function (tick) {
        _this2.drawLine(svg, tick, axis, width, height);
      });
    }
  }, {
    key: "draw",
    value: function draw(width, height) {
      var self = this;
      return function (selection) {
        if (!self._values) return;
        selection.each(function () {
          if (self.get('categoryLines')) self.drawCategoryLines(d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this), width, height);
          if (self.get('valueAxis', false)) self.drawValueLines(d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this), width, height);
        });
      };
    }
  }, {
    key: "get",
    value: function get(property, defaults) {
      if (lodash__WEBPACK_IMPORTED_MODULE_2___default.a.has(this._values, property) || typeof defaults !== 'undefined') {
        return lodash__WEBPACK_IMPORTED_MODULE_2___default.a.get(this._values, property, defaults);
      } else {
        throw new Error("Accessing invalid config property: ".concat(property));
        return defaults;
      }
    }
  }, {
    key: "set",
    value: function set(property, value) {
      return Object(_elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_1__["set"])(this._values, property, value);
    }
  }]);
  return ChartGrid;
}();

/***/ }),

/***/ "./public/vislib/lib/chart_title.js":
/*!******************************************!*\
  !*** ./public/vislib/lib/chart_title.js ***!
  \******************************************/
/*! exports provided: ChartTitle */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ChartTitle", function() { return ChartTitle; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _error_handler__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./_error_handler */ "./public/vislib/lib/_error_handler.js");
/* harmony import */ var _components_tooltip__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/tooltip */ "./public/vislib/components/tooltip/index.js");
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





var ChartTitle = /*#__PURE__*/function (_ErrorHandler) {
  _inherits(ChartTitle, _ErrorHandler);
  var _super = _createSuper(ChartTitle);
  function ChartTitle(visConfig) {
    var _this;
    _classCallCheck(this, ChartTitle);
    _this = _super.call(this);
    _this.el = visConfig.get('el');
    _this.tooltip = new _components_tooltip__WEBPACK_IMPORTED_MODULE_3__["Tooltip"]('chart-title', _this.el, function (d) {
      return '<p>' + lodash__WEBPACK_IMPORTED_MODULE_1___default.a.escape(d.label) + '</p>';
    });
    return _this;
  }
  _createClass(ChartTitle, [{
    key: "render",
    value: function render() {
      var el = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this.el).select('.chart-title').node();
      var width = el ? el.clientWidth : 0;
      var height = el ? el.clientHeight : 0;
      return d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this.el).selectAll('.chart-title').call(this.draw(width, height));
    }
  }, {
    key: "truncate",
    value: function truncate(size) {
      var self = this;
      return function (selection) {
        selection.each(function () {
          var text = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this);
          var n = text[0].length;
          var maxWidth = size / n * 0.9;
          var length = this.getComputedTextLength();
          var str;
          var avg;
          var end;
          if (length > maxWidth) {
            str = text.text();
            avg = length / str.length;
            end = Math.floor(maxWidth / avg) - 5;
            str = str.substr(0, end) + '...';
            self.addMouseEvents(text);
            return text.text(str);
          }
          return text.text();
        });
      };
    }
  }, {
    key: "addMouseEvents",
    value: function addMouseEvents(target) {
      if (this.tooltip) {
        return target.call(this.tooltip.render());
      }
    }
  }, {
    key: "draw",
    value: function draw(width, height) {
      var self = this;
      return function (selection) {
        selection.each(function () {
          var div = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this);
          var dataType = this.parentNode.__data__.rows ? 'rows' : 'columns';
          var size = dataType === 'rows' ? height : width;
          var txtHtOffset = 11;
          self.validateWidthandHeight(width, height);
          div.append('svg').attr('focusable', 'false').attr('width', width).attr('height', height).append('text').attr('transform', function () {
            if (dataType === 'rows') {
              return 'translate(' + txtHtOffset + ',' + height / 2 + ')rotate(270)';
            }
            return 'translate(' + width / 2 + ',' + txtHtOffset + ')';
          }).attr('text-anchor', 'middle').text(function (d) {
            return d.label;
          });

          // truncate long chart titles
          div.selectAll('text').call(self.truncate(size));
        });
      };
    }
  }]);
  return ChartTitle;
}(_error_handler__WEBPACK_IMPORTED_MODULE_2__["ErrorHandler"]);

/***/ }),

/***/ "./public/vislib/lib/data.js":
/*!***********************************!*\
  !*** ./public/vislib/lib/data.js ***!
  \***********************************/
/*! exports provided: Data */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Data", function() { return Data; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_zero_injection_inject_zeros__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../components/zero_injection/inject_zeros */ "./public/vislib/components/zero_injection/inject_zeros.js");
/* harmony import */ var _components_zero_injection_ordered_x_keys__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/zero_injection/ordered_x_keys */ "./public/vislib/components/zero_injection/ordered_x_keys.js");
/* harmony import */ var _components_labels_labels__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../components/labels/labels */ "./public/vislib/components/labels/labels.js");
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services */ "./public/services.ts");
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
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








// X axis and split series values in a data table can sometimes be objects,
// e.g. when working with date ranges. d3 casts all ordinal values to strings
// which is a problem for these objects because they just return `[object Object]`
// and thus all map to the same value.
// This little helper overwrites the toString method of an object and keeps it the
// same otherwise - allowing d3 to correctly work with the values.
var D3MappableObject = /*#__PURE__*/function () {
  function D3MappableObject(data) {
    _classCallCheck(this, D3MappableObject);
    for (var key in data) {
      if (data.hasOwnProperty(key)) {
        this[key] = data[key];
      }
    }
  }
  _createClass(D3MappableObject, [{
    key: "toString",
    value: function toString() {
      return JSON.stringify(this);
    }
  }]);
  return D3MappableObject;
}();
/**
 * Provides an API for pulling values off the data
 * and calculating values using the data
 *
 * @class Data
 * @constructor
 * @param data {Object} Elasticsearch query results
 * @param attr {Object|*} Visualization options
 */
var Data = /*#__PURE__*/function () {
  function Data(data, uiState, createColorLookupFunction) {
    _classCallCheck(this, Data);
    this.uiState = uiState;
    this.createColorLookupFunction = createColorLookupFunction;
    this.data = this.copyDataObj(data);
    this.type = this.getDataType();
    this._cleanVisData();
    this.labels = this._getLabels(this.data);
    this.color = this.labels ? createColorLookupFunction(this.labels, uiState.get('vis.colors')) : undefined;
    this._normalizeOrdered();
  }
  _createClass(Data, [{
    key: "copyDataObj",
    value: function copyDataObj(data) {
      var copyChart = function copyChart(data) {
        var newData = {};
        Object.keys(data).forEach(function (key) {
          if (key === 'xAxisOrderedValues') {
            newData[key] = data[key].map(function (val) {
              if (_typeof(val) === 'object') {
                return new D3MappableObject(val);
              }
              return val;
            });
          } else if (key === 'series') {
            newData[key] = data[key].map(function (seri) {
              var converter = Object(_services__WEBPACK_IMPORTED_MODULE_5__["getFormatService"])().deserialize(seri.format);
              var zConverter = Object(_services__WEBPACK_IMPORTED_MODULE_5__["getFormatService"])().deserialize(seri.zFormat);
              return {
                id: seri.id,
                rawId: seri.rawId,
                label: seri.label,
                zLabel: seri.zLabel,
                values: seri.values.map(function (val) {
                  var newVal = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.clone(val);
                  newVal.extraMetrics = val.extraMetrics;
                  newVal.series = val.series || seri.label;
                  if (_typeof(newVal.x) === 'object') {
                    newVal.x = new D3MappableObject(newVal.x);
                  }
                  return newVal;
                }),
                yAxisFormatter: function yAxisFormatter(val) {
                  return converter.convert(val);
                },
                zAxisFormatter: function zAxisFormatter(val) {
                  return zConverter.convert(val);
                }
              };
            });
          } else {
            newData[key] = data[key];
          }
        });
        var xConverter = Object(_services__WEBPACK_IMPORTED_MODULE_5__["getFormatService"])().deserialize(newData.xAxisFormat);
        var yConverter = Object(_services__WEBPACK_IMPORTED_MODULE_5__["getFormatService"])().deserialize(newData.yAxisFormat);
        var zConverter = Object(_services__WEBPACK_IMPORTED_MODULE_5__["getFormatService"])().deserialize(newData.zAxisFormat);
        newData.xAxisFormatter = function (val) {
          return xConverter.convert(val);
        };
        newData.yAxisFormatter = function (val) {
          return yConverter.convert(val);
        };
        newData.zAxisFormatter = function (val) {
          return zConverter.convert(val);
        };
        return newData;
      };
      if (!data.series) {
        var newData = {};
        Object.keys(data).forEach(function (key) {
          if (!['rows', 'columns'].includes(key)) {
            newData[key] = data[key];
          } else {
            newData[key] = data[key].map(function (chart) {
              return copyChart(chart);
            });
          }
        });
        return newData;
      }
      return copyChart(data);
    }
  }, {
    key: "_getLabels",
    value: function _getLabels(data) {
      if (this.type === 'series') {
        return Object(_components_labels_labels__WEBPACK_IMPORTED_MODULE_4__["labels"])(data);
      }
      return [];
    }
  }, {
    key: "getDataType",
    value: function getDataType() {
      var data = this.getVisData();
      var type;
      data.forEach(function (obj) {
        if (obj.series) {
          type = 'series';
        } else if (obj.slices) {
          type = 'slices';
        } else if (obj.geoJson) {
          type = 'geoJson';
        }
      });
      return type;
    }

    /**
     * Returns an array of the actual x and y data value objects
     * from data with series keys
     *
     * @method chartData
     * @returns {*} Array of data objects
     */
  }, {
    key: "chartData",
    value: function chartData() {
      if (!this.data.series) {
        var arr = this.data.rows ? this.data.rows : this.data.columns;
        return lodash__WEBPACK_IMPORTED_MODULE_1___default.a.toArray(arr);
      }
      return [this.data];
    }
  }, {
    key: "shouldBeStacked",
    value: function shouldBeStacked(seriesConfig) {
      if (!seriesConfig) return false;
      return seriesConfig.mode === 'stacked';
    }
  }, {
    key: "getStackedSeries",
    value: function getStackedSeries(chartConfig, axis, series) {
      var _this = this;
      var first = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
      var matchingSeries = [];
      chartConfig.series.forEach(function (seriArgs, i) {
        var matchingAxis = seriArgs.valueAxis === axis.axisConfig.get('id') || !seriArgs.valueAxis && first;
        if (matchingAxis && (_this.shouldBeStacked(seriArgs) || axis.axisConfig.get('scale.stacked'))) {
          matchingSeries.push(series[i]);
        }
      });
      return matchingSeries;
    }
  }, {
    key: "stackChartData",
    value: function stackChartData(handler, data, chartConfig) {
      var _this2 = this;
      var stackedData = {};
      handler.valueAxes.forEach(function (axis, i) {
        var id = axis.axisConfig.get('id');
        stackedData[id] = _this2.getStackedSeries(chartConfig, axis, data, i === 0);
        stackedData[id] = _this2.injectZeros(stackedData[id], handler.visConfig.get('orderBucketsBySum', false));
        axis.axisConfig.set('stackedSeries', stackedData[id].length);
        axis.stack(lodash__WEBPACK_IMPORTED_MODULE_1___default.a.map(stackedData[id], 'values'));
      });
      return stackedData;
    }
  }, {
    key: "stackData",
    value: function stackData(handler) {
      var _this3 = this;
      var data = this.data;
      if (data.rows || data.columns) {
        var charts = data.rows ? data.rows : data.columns;
        charts.forEach(function (chart, i) {
          _this3.stackChartData(handler, chart.series, handler.visConfig.get("charts[".concat(i, "]")));
        });
      } else {
        this.stackChartData(handler, data.series, handler.visConfig.get('charts[0]'));
      }
    }

    /**
     * Returns an array of chart data objects
     *
     * @method getVisData
     * @returns {*} Array of chart data objects
     */
  }, {
    key: "getVisData",
    value: function getVisData() {
      var visData;
      if (this.data.rows) {
        visData = this.data.rows;
      } else if (this.data.columns) {
        visData = this.data.columns;
      } else {
        visData = [this.data];
      }
      return visData;
    }

    /**
     * get min and max for all cols, rows of data
     *
     * @method getMaxMin
     * @return {Object}
     */
  }, {
    key: "getGeoExtents",
    value: function getGeoExtents() {
      var visData = this.getVisData();
      return lodash__WEBPACK_IMPORTED_MODULE_1___default.a.reduce(lodash__WEBPACK_IMPORTED_MODULE_1___default.a.map(visData, 'geoJson.properties'), function (minMax, props) {
        return {
          min: Math.min(props.min, minMax.min),
          max: Math.max(props.max, minMax.max)
        };
      }, {
        min: Infinity,
        max: -Infinity
      });
    }

    /**
     * Returns array of chart data objects for pie data objects
     *
     * @method pieData
     * @returns {*} Array of chart data objects
     */
  }, {
    key: "pieData",
    value: function pieData() {
      if (!this.data.slices) {
        return this.data.rows ? this.data.rows : this.data.columns;
      }
      return [this.data];
    }

    /**
     * Get attributes off the data, e.g. `tooltipFormatter` or `xAxisFormatter`
     * pulls the value off the first item in the array
     * these values are typically the same between data objects of the same chart
     * TODO: May need to verify this or refactor
     *
     * @method get
     * @param thing {String} Data object key
     * @returns {*} Data object value
     */
  }, {
    key: "get",
    value: function get(thing, def) {
      var source = (this.data.rows || this.data.columns || [this.data])[0];
      return lodash__WEBPACK_IMPORTED_MODULE_1___default.a.get(source, thing, def);
    }

    /**
     * Returns true if null values are present
     * @returns {*}
     */
  }, {
    key: "hasNullValues",
    value: function hasNullValues() {
      var chartData = this.chartData();
      return chartData.some(function (chart) {
        return chart.series.some(function (obj) {
          return obj.values.some(function (d) {
            return d.y === null;
          });
        });
      });
    }

    /**
     * Return an array of all value objects
     * Pluck the data.series array from each data object
     * Create an array of all the value objects from the series array
     *
     * @method flatten
     * @returns {Array} Value objects
     */
  }, {
    key: "flatten",
    value: function flatten() {
      return lodash__WEBPACK_IMPORTED_MODULE_1___default()(this.chartData()).map('series').flattenDeep().map('values').flattenDeep().value();
    }

    /**
     * Validates that the Y axis min value defined by user input
     * is a number.
     *
     * @param val {Number} Y axis min value
     * @returns {Number} Y axis min value
     */
  }, {
    key: "validateUserDefinedYMin",
    value: function validateUserDefinedYMin(val) {
      if (!lodash__WEBPACK_IMPORTED_MODULE_1___default.a.isNumber(val)) {
        throw new Error('validateUserDefinedYMin expects a number');
      }
      return val;
    }

    /**
     * Helper function for getNames
     * Returns an array of objects with a name (key) value and an index value.
     * The index value allows us to sort the names in the correct nested order.
     *
     * @method returnNames
     * @param array {Array} Array of data objects
     * @param index {Number} Number of times the object is nested
     * @param columns {Object} Contains name formatter information
     * @returns {Array} Array of labels (strings)
     */
  }, {
    key: "returnNames",
    value: function returnNames(array, index, columns) {
      var names = [];
      var self = this;
      lodash__WEBPACK_IMPORTED_MODULE_1___default.a.forEach(array, function (obj) {
        names.push({
          label: obj.name,
          values: [obj.rawData],
          index: index
        });
        if (obj.children) {
          var plusIndex = index + 1;
          lodash__WEBPACK_IMPORTED_MODULE_1___default.a.forEach(self.returnNames(obj.children, plusIndex, columns), function (namedObj) {
            names.push(namedObj);
          });
        }
      });
      return names;
    }

    /**
     * Flattens hierarchical data into an array of objects with a name and index value.
     * The indexed value determines the order of nesting in the data.
     * Returns an array with names sorted by the index value.
     *
     * @method getNames
     * @param data {Object} Chart data object
     * @param columns {Object} Contains formatter information
     * @returns {Array} Array of names (strings)
     */
  }, {
    key: "getNames",
    value: function getNames(data, columns) {
      var slices = data.slices;
      if (slices.children) {
        var namedObj = this.returnNames(slices.children, 0, columns);
        return lodash__WEBPACK_IMPORTED_MODULE_1___default()(namedObj).sortBy(function (obj) {
          return obj.index;
        }).uniqBy(function (d) {
          return d.label;
        }).value();
      }
    }

    /**
     * Clean visualization data from missing/wrong values.
     * Currently used only to clean remove zero slices from
     * pie chart.
     */
  }, {
    key: "_cleanVisData",
    value: function _cleanVisData() {
      var visData = this.getVisData();
      if (this.type === 'slices') {
        this._cleanPieChartData(visData);
      }
    }

    /**
     * Mutate the current pie chart vis data to remove slices with
     * zero values.
     * @param {Array} data
     */
  }, {
    key: "_cleanPieChartData",
    value: function _cleanPieChartData(data) {
      var _this4 = this;
      lodash__WEBPACK_IMPORTED_MODULE_1___default.a.forEach(data, function (obj) {
        obj.slices = _this4._removeZeroSlices(obj.slices);
      });
    }

    /**
     * Removes zeros from pie chart data, mutating the passed values.
     * @param slices
     * @returns {*}
     */
  }, {
    key: "_removeZeroSlices",
    value: function _removeZeroSlices(slices) {
      var _this5 = this;
      if (!slices.children) {
        return slices;
      }
      slices = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.clone(slices);
      slices.children = slices.children.reduce(function (children, child) {
        if (child.size !== 0) {
          return [].concat(_toConsumableArray(children), [_this5._removeZeroSlices(child)]);
        }
        return children;
      }, []);
      return slices;
    }

    /**
     * Returns an array of names ordered by appearance in the nested array
     * of objects
     *
     * @method pieNames
     * @returns {Array} Array of unique names (strings)
     */
  }, {
    key: "pieNames",
    value: function pieNames(data) {
      var self = this;
      var names = [];
      lodash__WEBPACK_IMPORTED_MODULE_1___default.a.forEach(data, function (obj) {
        var columns = obj.raw ? obj.raw.columns : undefined;
        lodash__WEBPACK_IMPORTED_MODULE_1___default.a.forEach(self.getNames(obj, columns), function (name) {
          names.push(name);
        });
      });
      return lodash__WEBPACK_IMPORTED_MODULE_1___default.a.uniqBy(names, 'label');
    }

    /**
     * Inject zeros into the data
     *
     * @method injectZeros
     * @returns {Object} Data object with zeros injected
     */
  }, {
    key: "injectZeros",
    value: function injectZeros(data) {
      var orderBucketsBySum = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
      return Object(_components_zero_injection_inject_zeros__WEBPACK_IMPORTED_MODULE_2__["injectZeros"])(data, this.data, orderBucketsBySum);
    }

    /**
     * Returns an array of all x axis values from the data
     *
     * @method xValues
     * @returns {Array} Array of x axis values
     */
  }, {
    key: "xValues",
    value: function xValues() {
      var orderBucketsBySum = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : false;
      return Object(_components_zero_injection_ordered_x_keys__WEBPACK_IMPORTED_MODULE_3__["orderXValues"])(this.data, orderBucketsBySum);
    }

    /**
     * Return an array of unique labels
     * Currently, only used for vertical bar and line charts,
     * or any data object with series values
     *
     * @method getLabels
     * @returns {Array} Array of labels (strings)
     */
  }, {
    key: "getLabels",
    value: function getLabels() {
      return Object(_components_labels_labels__WEBPACK_IMPORTED_MODULE_4__["labels"])(this.data);
    }

    /**
     * Returns a function that does color lookup on labels
     *
     * @method getColorFunc
     * @returns {Function} Performs lookup on string and returns hex color
     */
  }, {
    key: "getColorFunc",
    value: function getColorFunc() {
      if (this.type === 'slices') {
        return this.getPieColorFunc();
      }
      var defaultColors = this.uiState.get('vis.defaultColors');
      var overwriteColors = this.uiState.get('vis.colors');
      var colors = defaultColors ? lodash__WEBPACK_IMPORTED_MODULE_1___default.a.defaults({}, overwriteColors, defaultColors) : overwriteColors;
      return this.createColorLookupFunction(this.getLabels(), colors);
    }

    /**
     * Returns a function that does color lookup on names for pie charts
     *
     * @method getPieColorFunc
     * @returns {Function} Performs lookup on string and returns hex color
     */
  }, {
    key: "getPieColorFunc",
    value: function getPieColorFunc() {
      return this.createColorLookupFunction(this.pieNames(this.getVisData()).map(function (d) {
        return d.label;
      }), this.uiState.get('vis.colors'));
    }

    /**
     * ensure that the datas ordered property has a min and max
     * if the data represents an ordered date range.
     *
     * @return {undefined}
     */
  }, {
    key: "_normalizeOrdered",
    value: function _normalizeOrdered() {
      var data = this.getVisData();
      var self = this;
      data.forEach(function (d) {
        if (!d.ordered || !d.ordered.date) return;
        var missingMin = d.ordered.min == null;
        var missingMax = d.ordered.max == null;
        if (missingMax || missingMin) {
          var extent = d3__WEBPACK_IMPORTED_MODULE_0___default.a.extent(self.xValues());
          if (missingMin) d.ordered.min = extent[0];
          if (missingMax) d.ordered.max = extent[1];
        }
      });
    }

    /**
     * Calculates min and max values for all map data
     * series.rows is an array of arrays
     * each row is an array of values
     * last value in row array is bucket count
     *
     * @method mapDataExtents
     * @param series {Array} Array of data objects
     * @returns {Array} min and max values
     */
  }, {
    key: "mapDataExtents",
    value: function mapDataExtents(series) {
      var values = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.map(series.rows, function (row) {
        return row[row.length - 1];
      });
      return [lodash__WEBPACK_IMPORTED_MODULE_1___default.a.min(values), lodash__WEBPACK_IMPORTED_MODULE_1___default.a.max(values)];
    }

    /**
     * Get the maximum number of series, considering each chart
     * individually.
     *
     * @return {number} - the largest number of series from all charts
     */
  }, {
    key: "maxNumberOfSeries",
    value: function maxNumberOfSeries() {
      return this.chartData().reduce(function (max, chart) {
        return Math.max(max, chart.series.length);
      }, 0);
    }
  }]);
  return Data;
}();

/***/ }),

/***/ "./public/vislib/lib/dispatch.js":
/*!***************************************!*\
  !*** ./public/vislib/lib/dispatch.js ***!
  \***************************************/
/*! exports provided: Dispatch */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Dispatch", function() { return Dispatch; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../common */ "./common/index.ts");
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
 * Handles event responses
 *
 * @class Dispatch
 * @constructor
 * @param handler {Object} Reference to Handler Class Object
 */
var Dispatch = /*#__PURE__*/function () {
  function Dispatch(handler, uiSettings) {
    _classCallCheck(this, Dispatch);
    /**
     * Emit an event and all arguments to all listeners for an event name
     *
     * @param  {string} name
     * @param  {*} [arg...] - any number of arguments that will be applied to each handler
     * @return {Dispatch} - this, for chaining
     */
    _defineProperty(this, "emit", Object(lodash__WEBPACK_IMPORTED_MODULE_1__["rest"])(function (name, args) {
      if (!this._listeners[name]) {
        return this;
      }
      var listeners = this.listeners(name);
      var i = -1;
      while (++i < listeners.length) {
        listeners[i].apply(this, args);
      }
      return this;
    }));
    this.handler = handler;
    this.uiSettings = uiSettings;
    this._listeners = {};
  }

  /**
   * Add an event handler
   *
   * @param  {string} name
   * @param  {function} handler
   * @return {Dispatch} - this, for chaining
   */
  _createClass(Dispatch, [{
    key: "on",
    value: function on(name, handler) {
      var handlers = this._listeners[name];
      if (!handlers) {
        this._listeners[name] = [];
        handlers = this._listeners[name];
      }
      handlers.push(handler);
      return this;
    }

    /**
     * Remove an event handler
     *
     * @param  {string} name
     * @param  {function} [handler] - optional handler to remove, if no handler is
     *                              passed then all are removed
     * @return {Dispatch} - this, for chaining
     */
  }, {
    key: "off",
    value: function off(name, handler) {
      if (!this._listeners[name]) {
        return this;
      }

      // remove a specific handler
      if (handler) {
        Object(lodash__WEBPACK_IMPORTED_MODULE_1__["pull"])(this._listeners[name], handler);
      }
      // or remove all listeners
      else {
        this._listeners[name] = null;
      }
      return this;
    }

    /**
     * Remove all event listeners bound to this emitter.
     *
     * @return {Dispatch} - this, for chaining
     */
  }, {
    key: "removeAllListeners",
    value: function removeAllListeners() {
      this._listeners = {};
      return this;
    }
  }, {
    key: "listeners",
    value:
    /**
     * Get a list of the handler functions for a specific event
     *
     * @param  {string} name
     * @return {array[function]}
     */
    function listeners(name) {
      return this._listeners[name] ? this._listeners[name].slice(0) : [];
    }

    /**
     * Get the count of handlers for a specific event
     *
     * @param  {string} [name] - optional event name to filter by
     * @return {number}
     */
  }, {
    key: "listenerCount",
    value: function listenerCount(name) {
      if (name) {
        return Object(lodash__WEBPACK_IMPORTED_MODULE_1__["size"])(this._listeners[name]);
      }
      return Object(lodash__WEBPACK_IMPORTED_MODULE_1__["reduce"])(this._listeners, function (count, handlers) {
        return count + Object(lodash__WEBPACK_IMPORTED_MODULE_1__["size"])(handlers);
      }, 0);
    }
  }, {
    key: "_pieClickResponse",
    value: function _pieClickResponse(data) {
      var points = [];
      var dataPointer = data;
      while (dataPointer && dataPointer.rawData) {
        points.push(dataPointer.rawData);
        dataPointer = dataPointer.parent;
      }
      if (Object(lodash__WEBPACK_IMPORTED_MODULE_1__["get"])(data, 'rawData.table.$parent')) {
        var _get = Object(lodash__WEBPACK_IMPORTED_MODULE_1__["get"])(data, 'rawData.table.$parent'),
          table = _get.table,
          column = _get.column,
          row = _get.row,
          key = _get.key;
        points.push({
          table: table,
          column: column,
          row: row,
          value: key
        });
      }
      return points;
    }
  }, {
    key: "_seriesClickResponse",
    value: function _seriesClickResponse(data) {
      var points = [];
      ['xRaw', 'yRaw', 'zRaw', 'seriesRaw', 'rawData', 'tableRaw'].forEach(function (val) {
        if (data[val] && data[val].column !== undefined && data[val].row !== undefined) {
          points.push(data[val]);
        }
      });
      return points;
    }

    /**
     * Response to click  events
     *
     * @param d {Object} Data point
     * @returns event with list of data points related to the click
     */
  }, {
    key: "clickEventResponse",
    value: function clickEventResponse(d) {
      var props = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
      var isSlices = props.isSlices;
      if (isSlices === undefined) {
        var _data = d3__WEBPACK_IMPORTED_MODULE_0___default.a.event.target.nearestViewportElement ? d3__WEBPACK_IMPORTED_MODULE_0___default.a.event.target.nearestViewportElement.__data__ : d3__WEBPACK_IMPORTED_MODULE_0___default.a.event.target.__data__;
        isSlices = !!(_data && _data.slices);
      }
      var data = d.input || d;
      return {
        e: d3__WEBPACK_IMPORTED_MODULE_0___default.a.event,
        data: isSlices ? this._pieClickResponse(data) : this._seriesClickResponse(data)
      };
    }

    /**
     * Determine whether rendering a series is configured in percentage mode
     * Used to display a value percentage formatted in it's popover
     *
     * @param rawId {string} The rawId of series to check
     * @param series {Array} Array of all series data
     * @param visConfig {VisConfig}
     * @returns {Boolean}
     */
  }, {
    key: "_isSeriesInPercentageMode",
    value: function _isSeriesInPercentageMode(rawId, series, visConfig) {
      if (!rawId || !Array.isArray(series) || !visConfig) {
        return false;
      }
      //find the primary id by the rawId, that id is used in the config's seriesParams
      var _series$find = series.find(function (series) {
          return series.rawId === rawId;
        }),
        id = _series$find.id;
      if (!id) {
        return false;
      }

      //find the matching seriesParams of the series, to get the id of the valueAxis
      var seriesParams = visConfig.get('seriesParams', []);
      var _ref = seriesParams.find(function (param) {
          return param.data.id === id;
        }) || {},
        valueAxisId = _ref.valueAxis;
      if (!valueAxisId) {
        return false;
      }
      var usedValueAxis = visConfig.get('valueAxes', []).find(function (valueAxis) {
        return valueAxis.id === valueAxisId;
      });
      return Object(lodash__WEBPACK_IMPORTED_MODULE_1__["get"])(usedValueAxis, 'scale.mode') === 'percentage';
    }

    /**
     * Response to hover events
     *
     * @param d {Object} Data point
     * @param i {Number} Index number of data point
     * @returns {{value: *, point: *, label: *, color: *, pointIndex: *,
     * series: *, config: *, data: (Object|*),
     * e: (d3.event|*), handler: (Object|*)}} Event response object
     */
  }, {
    key: "eventResponse",
    value: function eventResponse(d, i) {
      var datum = d._input || d;
      var data = d3__WEBPACK_IMPORTED_MODULE_0___default.a.event.target.nearestViewportElement ? d3__WEBPACK_IMPORTED_MODULE_0___default.a.event.target.nearestViewportElement.__data__ : d3__WEBPACK_IMPORTED_MODULE_0___default.a.event.target.__data__;
      var label = d.label ? d.label : d.series || 'Count';
      var isSeries = !!(data && data.series);
      var isSlices = !!(data && data.slices);
      var series = isSeries ? data.series : undefined;
      var slices = isSlices ? data.slices : undefined;
      var handler = this.handler;
      var color = Object(lodash__WEBPACK_IMPORTED_MODULE_1__["get"])(handler, 'data.color');
      var config = handler && handler.visConfig;
      var isPercentageMode = this._isSeriesInPercentageMode(d.seriesId, series, config);
      var eventData = {
        value: d.y,
        point: datum,
        datum: datum,
        label: label,
        color: color ? color(label) : undefined,
        pointIndex: i,
        series: series,
        slices: slices,
        config: config,
        data: data,
        e: d3__WEBPACK_IMPORTED_MODULE_0___default.a.event,
        handler: handler,
        isPercentageMode: isPercentageMode
      };
      return eventData;
    }

    /**
     * Returns a function that adds events and listeners to a D3 selection
     *
     * @method addEvent
     * @param event {String}
     * @param callback {Function}
     * @returns {Function}
     */
  }, {
    key: "addEvent",
    value: function addEvent(event, callback) {
      return function (selection) {
        selection.each(function () {
          var element = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this);
          if (typeof callback === 'function') {
            return element.on(event, callback);
          }
        });
      };
    }

    /**
     *
     * @method addHoverEvent
     * @returns {Function}
     */
  }, {
    key: "addHoverEvent",
    value: function addHoverEvent() {
      var self = this;
      var isClickable = this.listenerCount('click') > 0;
      var addEvent = this.addEvent;
      var $el = this.handler.el;
      if (!this.handler.highlight) {
        this.handler.highlight = self.getHighlighter(self.uiSettings);
      }
      function hover(d, i) {
        // Add pointer if item is clickable
        if (isClickable) {
          self.addMousePointer.call(this, arguments);
        }
        self.handler.highlight.call(this, $el);
        self.emit('hover', self.eventResponse(d, i));
      }
      return addEvent('mouseover', hover);
    }

    /**
     *
     * @method addMouseoutEvent
     * @returns {Function}
     */
  }, {
    key: "addMouseoutEvent",
    value: function addMouseoutEvent() {
      var self = this;
      var addEvent = this.addEvent;
      var $el = this.handler.el;
      if (!this.handler.unHighlight) {
        this.handler.unHighlight = self.unHighlight;
      }
      function mouseout() {
        self.handler.unHighlight.call(this, $el);
      }
      return addEvent('mouseout', mouseout);
    }

    /**
     *
     * @method addClickEvent
     * @returns {Function}
     */
  }, {
    key: "addClickEvent",
    value: function addClickEvent() {
      var _this = this;
      var onClick = function onClick(d) {
        return _this.emit('click', _this.clickEventResponse(d));
      };
      return this.addEvent('click', onClick);
    }

    /**
     * Determine if we will allow brushing
     *
     * @method allowBrushing
     * @returns {Boolean}
     */
  }, {
    key: "allowBrushing",
    value: function allowBrushing() {
      var xAxis = this.handler.categoryAxes[0];

      //Allow brushing for ordered axis - date histogram and histogram
      return Boolean(xAxis.ordered);
    }

    /**
     * Determine if brushing is currently enabled
     *
     * @method isBrushable
     * @returns {Boolean}
     */
  }, {
    key: "isBrushable",
    value: function isBrushable() {
      return this.allowBrushing() && this.listenerCount('brush') > 0;
    }

    /**
     *
     * @param svg
     * @returns {Function}
     */
  }, {
    key: "addBrushEvent",
    value: function addBrushEvent(svg) {
      if (!this.isBrushable()) return;
      var xScale = this.handler.categoryAxes[0].getScale();
      this.createBrush(xScale, svg);
    }

    /**
     * Mouseover Behavior
     *
     * @method addMousePointer
     * @returns {d3.Selection}
     */
  }, {
    key: "addMousePointer",
    value: function addMousePointer() {
      return d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this).style('cursor', 'pointer');
    }

    /**
     * return function to Highlight the element that is under the cursor
     * by reducing the opacity of all the elements on the graph.
     * @param uiSettings
     * @method getHighlighter
     */
  }, {
    key: "getHighlighter",
    value: function getHighlighter(uiSettings) {
      return function highlight(element) {
        var label = this.getAttribute('data-label');
        if (!label) return;
        var dimming = uiSettings.get(_common__WEBPACK_IMPORTED_MODULE_3__["DIMMING_OPACITY_SETTING"]);
        jquery__WEBPACK_IMPORTED_MODULE_2___default()(element).parent().find('[data-label]').css('opacity', 1) //Opacity 1 is needed to avoid the css application
        .not(function (els, el) {
          return String(jquery__WEBPACK_IMPORTED_MODULE_2___default()(el).data('label')) === label;
        }).css('opacity', justifyOpacity(dimming));
      };
    }

    /**
     * Mouseout Behavior
     *
     * @param element {d3.Selection}
     * @method unHighlight
     */
  }, {
    key: "unHighlight",
    value: function unHighlight(element) {
      jquery__WEBPACK_IMPORTED_MODULE_2___default()('[data-label]', element.parentNode).css('opacity', 1);
    }

    /**
     * Adds D3 brush to SVG and returns the brush function
     *
     * @param xScale {Function} D3 xScale function
     * @param svg {HTMLElement} Reference to SVG
     * @returns {*} Returns a D3 brush function and a SVG with a brush group attached
     */
  }, {
    key: "createBrush",
    value: function createBrush(xScale, svg) {
      var self = this;
      var visConfig = self.handler.visConfig;
      var _svg$node$getBBox = svg.node().getBBox(),
        width = _svg$node$getBBox.width,
        height = _svg$node$getBBox.height;
      var isHorizontal = self.handler.categoryAxes[0].axisConfig.isHorizontal();

      // Brush scale
      var brush = d3__WEBPACK_IMPORTED_MODULE_0___default.a.svg.brush();
      if (isHorizontal) {
        brush.x(xScale);
      } else {
        brush.y(xScale);
      }
      brush.on('brushend', function brushEnd() {
        // Assumes data is selected at the chart level
        // In this case, the number of data objects should always be 1
        var data = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this).data()[0];
        var isTimeSeries = data.ordered && data.ordered.date;

        // Allows for brushing on d3.scale.ordinal()
        var selected = xScale.domain().filter(function (d) {
          return brush.extent()[0] <= xScale(d) && xScale(d) <= brush.extent()[1];
        });
        var range = isTimeSeries ? brush.extent() : selected;
        return self.emit('brush', {
          range: range,
          config: visConfig,
          e: d3__WEBPACK_IMPORTED_MODULE_0___default.a.event,
          data: data
        });
      });

      // if `addBrushing` is true, add brush canvas
      if (self.listenerCount('brush')) {
        var rect = svg.insert('g', 'g').attr('class', 'brush').call(brush).call(function (brushG) {
          // hijack the brush start event to filter out right/middle clicks
          var brushHandler = brushG.on('mousedown.brush');
          if (!brushHandler) return; // touch events in use
          brushG.on('mousedown.brush', function () {
            if (validBrushClick(d3__WEBPACK_IMPORTED_MODULE_0___default.a.event)) brushHandler.apply(this, arguments);
          });
        }).selectAll('rect');
        if (isHorizontal) {
          rect.attr('height', height);
        } else {
          rect.attr('width', width);
        }
        return brush;
      }
    }
  }]);
  return Dispatch;
}();
function validBrushClick(event) {
  return event.button === 0;
}
function justifyOpacity(opacity) {
  var decimalNumber = parseFloat(opacity, 10);
  var fallbackOpacity = 0.5;
  return 0 <= decimalNumber && decimalNumber <= 1 ? decimalNumber : fallbackOpacity;
}

/***/ }),

/***/ "./public/vislib/lib/handler.js":
/*!**************************************!*\
  !*** ./public/vislib/lib/handler.js ***!
  \**************************************/
/*! exports provided: Handler */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Handler", function() { return Handler; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var markdown_it__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! markdown-it */ "../../../node_modules/markdown-it/index.js");
/* harmony import */ var markdown_it__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(markdown_it__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _errors__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../errors */ "./public/vislib/errors.ts");
/* harmony import */ var _layout_layout__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./layout/layout */ "./public/vislib/lib/layout/layout.js");
/* harmony import */ var _chart_title__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./chart_title */ "./public/vislib/lib/chart_title.js");
/* harmony import */ var _alerts__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./alerts */ "./public/vislib/lib/alerts.js");
/* harmony import */ var _axis_axis__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./axis/axis */ "./public/vislib/lib/axis/axis.js");
/* harmony import */ var _chart_grid__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./chart_grid */ "./public/vislib/lib/chart_grid.js");
/* harmony import */ var _visualizations_vis_types__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../visualizations/vis_types */ "./public/vislib/visualizations/vis_types.js");
/* harmony import */ var _binder__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./binder */ "./public/vislib/lib/binder.ts");
/* harmony import */ var _opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../opensearch_dashboards_utils/public */ "plugin/opensearchDashboardsUtils/public");
/* harmony import */ var _opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_11__);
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













var markdownIt = new markdown_it__WEBPACK_IMPORTED_MODULE_2___default.a({
  html: false,
  linkify: true
});

/**
 * Handles building all the components of the visualization
 *
 * @class Handler
 * @constructor
 * @param vis {Object} Reference to the Vis Class Constructor
 * @param opts {Object} Reference to Visualization constructors needed to
 * create the visualization
 */
var Handler = /*#__PURE__*/function () {
  function Handler(vis, visConfig, deps) {
    _classCallCheck(this, Handler);
    this.el = visConfig.get('el');
    this.ChartClass = _visualizations_vis_types__WEBPACK_IMPORTED_MODULE_9__["visTypes"][visConfig.get('type')];
    this.deps = deps;
    this.charts = [];
    this.vis = vis;
    this.visConfig = visConfig;
    this.data = visConfig.data;
    this.categoryAxes = visConfig.get('categoryAxes').map(function (axisArgs) {
      return new _axis_axis__WEBPACK_IMPORTED_MODULE_7__["Axis"](visConfig, axisArgs);
    });
    this.valueAxes = visConfig.get('valueAxes').map(function (axisArgs) {
      return new _axis_axis__WEBPACK_IMPORTED_MODULE_7__["Axis"](visConfig, axisArgs);
    });
    this.chartTitle = new _chart_title__WEBPACK_IMPORTED_MODULE_5__["ChartTitle"](visConfig);
    this.alerts = new _alerts__WEBPACK_IMPORTED_MODULE_6__["Alerts"](this, visConfig.get('alerts'));
    this.grid = new _chart_grid__WEBPACK_IMPORTED_MODULE_8__["ChartGrid"](this, visConfig.get('grid'));
    if (visConfig.get('type') === 'point_series') {
      this.data.stackData(this);
    }
    if (visConfig.get('resize', false)) {
      this.resize = visConfig.get('resize');
    }
    this.layout = new _layout_layout__WEBPACK_IMPORTED_MODULE_4__["Layout"](visConfig);
    this.binder = new _binder__WEBPACK_IMPORTED_MODULE_10__["Binder"]();
    this.renderArray = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.filter([this.layout, this.chartTitle, this.alerts], Boolean);
    this.renderArray = this.renderArray.concat(this.valueAxes)
    // category axes need to render in reverse order https://github.com/elastic/kibana/issues/13551
    .concat(this.categoryAxes.slice().reverse());

    // memoize so that the same function is returned every time,
    // allowing us to remove/re-add the same function
    this.getProxyHandler = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.memoize(function (eventType) {
      var self = this;
      return function (eventPayload) {
        switch (eventType) {
          case 'brush':
            var xRaw = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.get(eventPayload.data, 'series[0].values[0].xRaw');
            if (!xRaw) return; // not sure if this is possible?
            return self.vis.emit(eventType, {
              table: xRaw.table,
              range: eventPayload.range,
              column: xRaw.column
            });
          case 'click':
            return self.vis.emit(eventType, eventPayload);
        }
      };
    });

    /**
     * Enables events, i.e. binds specific events to the chart
     * object(s) `on` method. For example, `click` or `mousedown` events.
     *
     * @method enable
     * @param event {String} Event type
     * @param chart {Object} Chart
     * @returns {*}
     */
    this.enable = this.chartEventProxyToggle('on');

    /**
     * Disables events for all charts
     *
     * @method disable
     * @param event {String} Event type
     * @param chart {Object} Chart
     * @returns {*}
     */
    this.disable = this.chartEventProxyToggle('off');
  }
  /**
   * Validates whether data is actually present in the data object
   * used to render the Vis. Throws a no results error if data is not
   * present.
   *
   * @private
   */
  _createClass(Handler, [{
    key: "_validateData",
    value: function _validateData() {
      var dataType = this.data.type;
      if (!dataType) {
        throw new _errors__WEBPACK_IMPORTED_MODULE_3__["NoResults"]();
      }
    }

    /**
     * Renders the constructors that create the visualization,
     * including the chart constructor
     *
     * @method render
     * @returns {HTMLElement} With the visualization child element
     */
  }, {
    key: "render",
    value: function render() {
      if (this.visConfig.get('error', null)) return this.error(this.visConfig.get('error'));
      var self = this;
      var binder = this.binder,
        _this$charts = this.charts,
        charts = _this$charts === void 0 ? [] : _this$charts;
      var selection = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this.el);
      selection.selectAll('*').remove();
      this._validateData();
      this.renderArray.forEach(function (property) {
        if (typeof property.render === 'function') {
          property.render();
        }
      });

      // render the chart(s)
      var loadedCount = 0;
      var chartSelection = selection.selectAll('.chart');
      chartSelection.each(function (chartData) {
        var chart = new self.ChartClass(self, this, chartData, self.deps);
        self.vis.eventNames().forEach(function (event) {
          self.enable(event, chart);
        });
        binder.on(chart.events, 'rendered', function () {
          loadedCount++;
          if (loadedCount === chartSelection.length) {
            // events from all charts are propagated to vis, we only need to fire renderComplete once they all finish
            self.vis.emit('renderComplete');
          }
        });
        charts.push(chart);
        chart.render();
      });
    }
  }, {
    key: "chartEventProxyToggle",
    value: function chartEventProxyToggle(method) {
      return function (event, chart) {
        var proxyHandler = this.getProxyHandler(event);
        lodash__WEBPACK_IMPORTED_MODULE_1___default.a.each(chart ? [chart] : this.charts, function (chart) {
          chart.events[method](event, proxyHandler);
        });
      };
    }

    /**
     * Removes all DOM elements from the HTML element provided
     *
     * @method removeAll
     * @param el {HTMLElement} Reference to the HTML Element that
     * contains the chart
     * @returns {D3.Selection|D3.Transition.Transition} With the chart
     * child element removed
     */
  }, {
    key: "removeAll",
    value: function removeAll(el) {
      return d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(el).selectAll('*').remove();
    }

    /**
     * Displays an error message in the DOM
     *
     * @method error
     * @param message {String} Error message to display
     * @returns {HTMLElement} Displays the input message
     */
  }, {
    key: "error",
    value: function error(message) {
      this.removeAll(this.el);
      var div = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this.el).append('div')
      // class name needs `chart` in it for the polling checkSize function
      // to continuously call render on resize
      .attr('class', 'visError chart error').attr('data-test-subj', 'visLibVisualizeError');
      div.append('h4').text(markdownIt.renderInline(message));
      Object(_opensearch_dashboards_utils_public__WEBPACK_IMPORTED_MODULE_11__["dispatchRenderComplete"])(this.el);
      return div;
    }

    /**
     * Destroys all the charts in the visualization
     *
     * @method destroy
     */
  }, {
    key: "destroy",
    value: function destroy() {
      this.binder.destroy();
      this.renderArray.forEach(function (renderable) {
        if (lodash__WEBPACK_IMPORTED_MODULE_1___default.a.isFunction(renderable.destroy)) {
          renderable.destroy();
        }
      });
      this.charts.splice(0).forEach(function (chart) {
        if (lodash__WEBPACK_IMPORTED_MODULE_1___default.a.isFunction(chart.destroy)) {
          chart.destroy();
        }
      });
    }
  }]);
  return Handler;
}();

/***/ }),

/***/ "./public/vislib/lib/layout/layout.js":
/*!********************************************!*\
  !*** ./public/vislib/lib/layout/layout.js ***!
  \********************************************/
/*! exports provided: Layout */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Layout", function() { return Layout; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _layout_types__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./layout_types */ "./public/vislib/lib/layout/layout_types.js");
/* harmony import */ var _axis__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../axis */ "./public/vislib/lib/axis/index.js");
/* harmony import */ var _chart_title__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../chart_title */ "./public/vislib/lib/chart_title.js");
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








/**
 * Builds the visualization DOM layout
 *
 * The Layout Constructor is responsible for rendering the visualization
 * layout, which includes all the DOM div elements.
 * Input:
 *   1. DOM div - parent element for which the layout is attached
 *   2. data - data is bound to the div element
 *   3. chartType (e.g. 'histogram') - specifies the layout type to grab
 *
 * @class Layout
 * @constructor
 * @param el {HTMLElement} HTML element to which the chart will be appended
 * @param data {Object} Elasticsearch query results for this specific chart
 * @param chartType {Object} Reference to chart functions, i.e. Pie
 */
var Layout = /*#__PURE__*/function () {
  function Layout(config) {
    _classCallCheck(this, Layout);
    this.el = config.get('el');
    this.data = config.data.data;
    this.opts = config;
    this.layoutType = _layout_types__WEBPACK_IMPORTED_MODULE_3__["layoutTypes"][config.get('type')](this.el, this.data);
  }

  // Render the layout
  /**
   * Renders visualization HTML layout
   * Remove all elements from the current visualization and creates the layout
   *
   * @method render
   */
  _createClass(Layout, [{
    key: "render",
    value: function render() {
      this.removeAll(this.el);
      this.createLayout(this.layoutType);
      // update y-axis-spacer height based on precalculated horizontal axis heights
      if (this.opts.get('type') === 'point_series') {
        this.updateCategoryAxisSize();
      }
    }

    /**
     * Create the layout based on the json array provided
     * for each object in the layout array, call the layout function
     *
     * @method createLayout
     * @param arr {Array} Json array
     * @returns {*} Creates the visualization layout
     */
  }, {
    key: "createLayout",
    value: function createLayout(arr) {
      var _this = this;
      return lodash__WEBPACK_IMPORTED_MODULE_1___default.a.each(arr, function (obj) {
        _this.layout(obj);
      });
    }
  }, {
    key: "updateCategoryAxisSize",
    value: function updateCategoryAxisSize() {
      var visConfig = this.opts;
      var axisConfig = visConfig.get('categoryAxes[0]');
      var axis = new _axis__WEBPACK_IMPORTED_MODULE_4__["Axis"](visConfig, axisConfig);
      var position = axis.axisConfig.get('position');
      var chartTitle = new _chart_title__WEBPACK_IMPORTED_MODULE_5__["ChartTitle"](visConfig);
      var axisWrapperElement = jquery__WEBPACK_IMPORTED_MODULE_2___default()(this.el).find(".visAxis__column--".concat(position));
      axisWrapperElement.css('visibility', 'hidden');
      axis.render();
      chartTitle.render();
      var width = axisWrapperElement.width();
      var height = axisWrapperElement.height();
      axis.destroy();
      jquery__WEBPACK_IMPORTED_MODULE_2___default()(this.el).find('.chart-title svg').remove();
      axisWrapperElement.css('visibility', '');
      if (axis.axisConfig.isHorizontal()) {
        var spacerNodes = jquery__WEBPACK_IMPORTED_MODULE_2___default()(this.el).find(".visAxis__spacer--y-".concat(position));
        spacerNodes.height("".concat(height, "px"));
      } else {
        axisWrapperElement.find('.visAxis__splitAxes--y').width("".concat(width, "px"));
      }
    }

    /**
     * Appends a DOM element based on the object keys
     * check to see if reference to DOM element is string but not class selector
     * Create a class selector
     *
     * @method layout
     * @param obj {Object} Instructions for creating the layout of a DOM Element
     * @returns {*} DOM Element
     */
  }, {
    key: "layout",
    value: function layout(obj) {
      if (!obj.parent) {
        throw new Error('No parent element provided');
      }
      if (!obj.type) {
        throw new Error('No element type provided');
      }
      if (typeof obj.type !== 'string') {
        throw new Error(obj.type + ' must be a string');
      }
      if (typeof obj.parent === 'string' && obj.parent.charAt(0) !== '.') {
        obj.parent = '.' + obj.parent;
      }
      var childEl = this.appendElem(obj.parent, obj.type, obj["class"]);
      if (obj.datum) {
        childEl.datum(obj.datum);
      }
      if (obj.splits) {
        childEl.call(obj.splits, obj.parent, this.opts);
      }
      if (obj.children) {
        var newParent = childEl[0][0];
        lodash__WEBPACK_IMPORTED_MODULE_1___default.a.forEach(obj.children, function (obj) {
          if (!obj.parent) {
            obj.parent = newParent;
          }
        });
        this.createLayout(obj.children);
      }
      return childEl;
    }

    /**
     * Appends a `type` of DOM element to `el` and gives it a class name attribute `className`
     *
     * @method appendElem
     * @param el {HTMLElement} Reference to a DOM Element
     * @param type {String} DOM element type
     * @param className {String} CSS class name
     * @returns {*} Reference to D3 Selection
     */
  }, {
    key: "appendElem",
    value: function appendElem(el, type, className) {
      if (!el || !type || !className) {
        throw new Error('Function requires that an el, type, and class be provided');
      }
      if (typeof el === 'string') {
        // Create a DOM reference with a d3 selection
        // Need to make sure that the `el` is bound to this object
        // to prevent it from being appended to another Layout
        el = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this.el).select(el)[0][0];
      }
      return d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(el).append(type).attr('class', className);
    }

    /**
     * Removes all DOM elements from DOM element
     *
     * @method removeAll
     * @param el {HTMLElement} Reference to DOM element
     * @returns {D3.Selection|D3.Transition.Transition} Reference to an empty DOM element
     */
  }, {
    key: "removeAll",
    value: function removeAll(el) {
      return d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(el).selectAll('*').remove();
    }
  }]);
  return Layout;
}();

/***/ }),

/***/ "./public/vislib/lib/layout/layout_types.js":
/*!**************************************************!*\
  !*** ./public/vislib/lib/layout/layout_types.js ***!
  \**************************************************/
/*! exports provided: layoutTypes */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "layoutTypes", function() { return layoutTypes; });
/* harmony import */ var _types_column_layout__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./types/column_layout */ "./public/vislib/lib/layout/types/column_layout.js");
/* harmony import */ var _types_pie_layout__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./types/pie_layout */ "./public/vislib/lib/layout/types/pie_layout.js");
/* harmony import */ var _types_gauge_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./types/gauge_layout */ "./public/vislib/lib/layout/types/gauge_layout.js");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */




var layoutTypes = {
  pie: _types_pie_layout__WEBPACK_IMPORTED_MODULE_1__["pieLayout"],
  gauge: _types_gauge_layout__WEBPACK_IMPORTED_MODULE_2__["gaugeLayout"],
  goal: _types_gauge_layout__WEBPACK_IMPORTED_MODULE_2__["gaugeLayout"],
  metric: _types_gauge_layout__WEBPACK_IMPORTED_MODULE_2__["gaugeLayout"],
  point_series: _types_column_layout__WEBPACK_IMPORTED_MODULE_0__["columnLayout"]
};

/***/ }),

/***/ "./public/vislib/lib/layout/splits/column_chart/chart_split.js":
/*!*********************************************************************!*\
  !*** ./public/vislib/lib/layout/splits/column_chart/chart_split.js ***!
  \*********************************************************************/
/*! exports provided: chartSplit */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "chartSplit", function() { return chartSplit; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Adds div DOM elements to the `.visWrapper__chart` element based on the data layout.
 * For example, if the data has rows, it returns the same number of
 * `.chart` elements as row objects.
 */
function chartSplit(selection, parent) {
  selection.each(function (data) {
    var div = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this).attr('class', function () {
      if (data.rows) {
        return 'visWrapper__splitCharts--row';
      } else if (data.columns) {
        return 'visWrapper__splitCharts--column';
      } else {
        if (parent) {
          return 'visWrapper__chart--first visWrapper__chart--last visWrapper__chart';
        }
        return this.className + ' visWrapper__chart';
      }
    });
    var divClass = '';
    var chartsNumber;
    var charts = div.selectAll('charts').append('div').data(function (d) {
      if (d.rows) {
        chartsNumber = d.rows.length;
        return d.rows;
      } else if (d.columns) {
        chartsNumber = d.columns.length;
        return d.columns;
      } else {
        divClass = 'chart';
        chartsNumber = 1;
        return [d];
      }
    }).enter().append('div').attr('class', function (d, i) {
      var fullDivClass = divClass;
      if (fullDivClass !== 'chart') {
        if (chartsNumber > 1) {
          if (i === 0) {
            fullDivClass += ' visWrapper__chart--first';
          } else if (i === chartsNumber - 1) {
            fullDivClass += ' visWrapper__chart--last';
          }
        } else {
          fullDivClass += ' visWrapper__chart--first visWrapper__chart--last';
        }
      }
      return fullDivClass;
    });
    if (!data.series) {
      charts.call(chartSplit);
    }
  });
}

/***/ }),

/***/ "./public/vislib/lib/layout/splits/column_chart/chart_title_split.js":
/*!***************************************************************************!*\
  !*** ./public/vislib/lib/layout/splits/column_chart/chart_title_split.js ***!
  \***************************************************************************/
/*! exports provided: chartTitleSplit */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "chartTitleSplit", function() { return chartTitleSplit; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_1__);
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Adds div DOM elements to either the `.visAxis__splitTitles--y` element or the
 * `.visAxis__splitTitles--x` element based on the data layout.
 * For example, if the data has rows, it returns the same number of
 * `.chart-title` elements as row objects.
 * if not data.rows or data.columns, return no chart titles
 */
function chartTitleSplit(selection) {
  selection.each(function (data) {
    var div = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this);
    var parent = jquery__WEBPACK_IMPORTED_MODULE_1___default()(this).parents('.visWrapper');
    if (!data.series) {
      div.selectAll('.chart-title').data(function (d) {
        return d.rows ? d.rows : d.columns;
      }).enter().append('div').attr('class', 'chart-title');
      if (data.rows) {
        parent.find('.visAxis__splitTitles--x').remove();
      } else {
        parent.find('.visAxis__splitTitles--y').remove();
      }
      return div;
    }
    return d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this).remove();
  });
}

/***/ }),

/***/ "./public/vislib/lib/layout/splits/column_chart/x_axis_split.js":
/*!**********************************************************************!*\
  !*** ./public/vislib/lib/layout/splits/column_chart/x_axis_split.js ***!
  \**********************************************************************/
/*! exports provided: xAxisSplit */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "xAxisSplit", function() { return xAxisSplit; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Adds div DOM elements to the `.visAxis__splitAxes--x` element based on the data layout.
 * For example, if the data has rows, it returns the same number of
 * `.x-axis-div` elements as row objects.
 */

function xAxisSplit(selection) {
  selection.each(function () {
    var div = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this);
    var columns;
    div.selectAll('.x-axis-div').append('div').data(function (d) {
      columns = d.columns ? d.columns.length : 1;
      return d.columns ? d.columns : [d];
    }).enter().append('div').attr('class', function (d, i) {
      var divClass = '';
      if (i === 0) {
        divClass += ' visWrapper__chart--first';
      }
      if (i === columns - 1) {
        divClass += ' visWrapper__chart--last';
      }
      return 'x-axis-div axis-div' + divClass;
    });
  });
}

/***/ }),

/***/ "./public/vislib/lib/layout/splits/column_chart/y_axis_split.js":
/*!**********************************************************************!*\
  !*** ./public/vislib/lib/layout/splits/column_chart/y_axis_split.js ***!
  \**********************************************************************/
/*! exports provided: yAxisSplit */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "yAxisSplit", function() { return yAxisSplit; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Adds div DOM elements to the `.visAxis__splitAxes--y` element based on the data layout.
 * For example, if the data has rows, it returns the same number of
 * `.y-axis-div` elements as row objects.
 */

// render and get bounding box width
function yAxisSplit(selection) {
  selection.each(function () {
    var div = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this);
    var rows;
    div.selectAll('.y-axis-div').append('div').data(function (d) {
      rows = d.rows ? d.rows.length : 1;
      return d.rows ? d.rows : [d];
    }).enter().append('div').attr('class', function (d, i) {
      var divClass = '';
      if (i === 0) {
        divClass += ' visWrapper__chart--first';
      }
      if (i === rows - 1) {
        divClass += ' visWrapper__chart--last';
      }
      return 'y-axis-div axis-div' + divClass;
    });
  });
}

/***/ }),

/***/ "./public/vislib/lib/layout/splits/gauge_chart/chart_split.js":
/*!********************************************************************!*\
  !*** ./public/vislib/lib/layout/splits/gauge_chart/chart_split.js ***!
  \********************************************************************/
/*! exports provided: chartSplit */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "chartSplit", function() { return chartSplit; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Adds div DOM elements to the `.visWrapper__chart` element based on the data layout.
 * For example, if the data has rows, it returns the same number of
 * `.chart` elements as row objects.
 */

function chartSplit(selection) {
  selection.each(function (data) {
    var div = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this).attr('class', function () {
      if (data.rows) {
        return 'visWrapper__splitCharts--row';
      } else if (data.columns) {
        return 'visWrapper__splitCharts--column';
      } else {
        return 'visWrapper__chart';
      }
    });
    var divClass;
    var charts = div.selectAll('charts').append('div').data(function (d) {
      if (d.rows) {
        divClass = 'chart-row';
        return d.rows;
      } else if (d.columns) {
        divClass = 'chart-column';
        return d.columns;
      } else {
        divClass = 'chart';
        return [d];
      }
    }).enter().append('div').attr('class', function () {
      return divClass;
    });
    if (!data.series) {
      charts.call(chartSplit);
    }
  });
}

/***/ }),

/***/ "./public/vislib/lib/layout/splits/pie_chart/chart_split.js":
/*!******************************************************************!*\
  !*** ./public/vislib/lib/layout/splits/pie_chart/chart_split.js ***!
  \******************************************************************/
/*! exports provided: chartSplit */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "chartSplit", function() { return chartSplit; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Adds div DOM elements to the `.visWrapper__chart` element based on the data layout.
 * For example, if the data has rows, it returns the same number of
 * `.chart` elements as row objects.
 */

function chartSplit(selection) {
  selection.each(function (data) {
    var div = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this).attr('class', function () {
      if (data.rows) {
        return 'visWrapper__splitCharts--row';
      } else if (data.columns) {
        return 'visWrapper__splitCharts--column';
      } else {
        return 'visWrapper__chart';
      }
    });
    var divClass;
    var charts = div.selectAll('charts').append('div').data(function (d) {
      if (d.rows) {
        divClass = 'chart-row';
        return d.rows;
      } else if (d.columns) {
        divClass = 'chart-column';
        return d.columns;
      } else {
        divClass = 'chart';
        return [d];
      }
    }).enter().append('div').attr('class', function () {
      return divClass;
    });
    if (!data.slices) {
      charts.call(chartSplit);
    }
  });
}

/***/ }),

/***/ "./public/vislib/lib/layout/splits/pie_chart/chart_title_split.js":
/*!************************************************************************!*\
  !*** ./public/vislib/lib/layout/splits/pie_chart/chart_title_split.js ***!
  \************************************************************************/
/*! exports provided: chartTitleSplit */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "chartTitleSplit", function() { return chartTitleSplit; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Adds div DOM elements to either the `.visAxis__splitTitles--y` element or the
 * `.visAxis__splitTitles--x` element based on the data layout.
 * For example, if the data has rows, it returns the same number of
 * `.chart-title` elements as row objects.
 * if not data.rows or data.columns, return no chart titles
 */

function chartTitleSplit(selection, parent) {
  selection.each(function (data) {
    var div = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this);
    if (!data.slices) {
      div.selectAll('.chart-title').append('div').data(function (d) {
        return d.rows ? d.rows : d.columns;
      }).enter().append('div').attr('class', 'chart-title');
      if (data.rows) {
        d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(parent).select('.visAxis__splitTitles--x').remove();
      } else {
        d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(parent).select('.visAxis__splitTitles--y').remove();
      }
      return div;
    }
    return d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this).remove();
  });
}

/***/ }),

/***/ "./public/vislib/lib/layout/types/column_layout.js":
/*!*********************************************************!*\
  !*** ./public/vislib/lib/layout/types/column_layout.js ***!
  \*********************************************************/
/*! exports provided: columnLayout */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "columnLayout", function() { return columnLayout; });
/* harmony import */ var _splits_column_chart_chart_split__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../splits/column_chart/chart_split */ "./public/vislib/lib/layout/splits/column_chart/chart_split.js");
/* harmony import */ var _splits_column_chart_y_axis_split__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../splits/column_chart/y_axis_split */ "./public/vislib/lib/layout/splits/column_chart/y_axis_split.js");
/* harmony import */ var _splits_column_chart_x_axis_split__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../splits/column_chart/x_axis_split */ "./public/vislib/lib/layout/splits/column_chart/x_axis_split.js");
/* harmony import */ var _splits_column_chart_chart_title_split__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../splits/column_chart/chart_title_split */ "./public/vislib/lib/layout/splits/column_chart/chart_title_split.js");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Specifies the visualization layout for column charts.
 *
 * This is done using an array of objects. The first object has
 * a `parent` DOM element,  a DOM `type` (e.g. div, svg, etc),
 * and a `class` (required). Each child can omit the parent object,
 * but must include a type and class.
 *
 * Optionally, you can specify `datum` to be bound to the DOM
 * element, a `splits` function that divides the selected element
 * into more DOM elements based on a callback function provided, or
 * a children array which nests other layout objects.
 *
 * Objects in children arrays are children of the current object and return
 * DOM elements which are children of their respective parent element.
 */

function columnLayout(el, data) {
  if (!el || !data) {
    throw new Error('Both an el and data need to be specified');
  }
  return [{
    parent: el,
    type: 'div',
    "class": 'visWrapper',
    datum: data,
    children: [{
      type: 'div',
      "class": 'visAxis--y',
      children: [{
        type: 'div',
        "class": 'visAxis__spacer--y visAxis__spacer--y-top'
      }, {
        type: 'div',
        "class": 'visAxis__column--y visAxis__column--left',
        children: [{
          type: 'div',
          "class": 'visAxis__splitTitles--y',
          splits: _splits_column_chart_chart_title_split__WEBPACK_IMPORTED_MODULE_3__["chartTitleSplit"]
        }, {
          type: 'div',
          "class": 'visAxis__splitAxes--y',
          splits: _splits_column_chart_y_axis_split__WEBPACK_IMPORTED_MODULE_1__["yAxisSplit"]
        }]
      }, {
        type: 'div',
        "class": 'visAxis__spacer--y visAxis__spacer--y-bottom'
      }]
    }, {
      type: 'div',
      "class": 'visWrapper__column',
      children: [{
        type: 'div',
        "class": 'visAxis--x visAxis__column--top',
        children: [{
          type: 'div',
          "class": 'visAxis__splitAxes--x',
          splits: _splits_column_chart_x_axis_split__WEBPACK_IMPORTED_MODULE_2__["xAxisSplit"]
        }]
      }, {
        type: 'div',
        "class": 'visWrapper__chart',
        splits: _splits_column_chart_chart_split__WEBPACK_IMPORTED_MODULE_0__["chartSplit"]
      }, {
        type: 'div',
        "class": 'visWrapper__alerts'
      }, {
        type: 'div',
        "class": 'visAxis--x visAxis__column--bottom',
        children: [{
          type: 'div',
          "class": 'visAxis__splitAxes--x',
          splits: _splits_column_chart_x_axis_split__WEBPACK_IMPORTED_MODULE_2__["xAxisSplit"]
        }, {
          type: 'div',
          "class": 'visAxis__splitTitles--x',
          splits: _splits_column_chart_chart_title_split__WEBPACK_IMPORTED_MODULE_3__["chartTitleSplit"]
        }]
      }]
    }, {
      type: 'div',
      "class": 'visAxis--y',
      children: [{
        type: 'div',
        "class": 'visAxis__spacer--y visAxis__spacer--y-top'
      }, {
        type: 'div',
        "class": 'visAxis__column--y visAxis__column--right',
        children: [{
          type: 'div',
          "class": 'visAxis__splitAxes--y',
          splits: _splits_column_chart_y_axis_split__WEBPACK_IMPORTED_MODULE_1__["yAxisSplit"]
        }]
      }, {
        type: 'div',
        "class": 'visAxis__spacer--y visAxis__spacer--y-bottom'
      }]
    }]
  }];
}

/***/ }),

/***/ "./public/vislib/lib/layout/types/gauge_layout.js":
/*!********************************************************!*\
  !*** ./public/vislib/lib/layout/types/gauge_layout.js ***!
  \********************************************************/
/*! exports provided: gaugeLayout */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "gaugeLayout", function() { return gaugeLayout; });
/* harmony import */ var _splits_gauge_chart_chart_split__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../splits/gauge_chart/chart_split */ "./public/vislib/lib/layout/splits/gauge_chart/chart_split.js");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Specifies the visualization layout for column charts.
 *
 * This is done using an array of objects. The first object has
 * a `parent` DOM element,  a DOM `type` (e.g. div, svg, etc),
 * and a `class` (required). Each child can omit the parent object,
 * but must include a type and class.
 *
 * Optionally, you can specify `datum` to be bound to the DOM
 * element, a `splits` function that divides the selected element
 * into more DOM elements based on a callback function provided, or
 * a children array which nests other layout objects.
 *
 * Objects in children arrays are children of the current object and return
 * DOM elements which are children of their respective parent element.
 */

function gaugeLayout(el, data) {
  if (!el || !data) {
    throw new Error('Both an el and data need to be specified');
  }
  return [{
    parent: el,
    type: 'div',
    "class": 'visWrapper',
    datum: data,
    children: [{
      type: 'div',
      "class": 'visAxis__splitTitles--y'
      //splits: chartTitleSplit
    }, {
      type: 'div',
      "class": 'visWrapper__column',
      children: [{
        type: 'div',
        "class": 'visWrapper__chart',
        splits: _splits_gauge_chart_chart_split__WEBPACK_IMPORTED_MODULE_0__["chartSplit"]
      }, {
        type: 'div',
        "class": 'visWrapper__alerts'
      }, {
        type: 'div',
        "class": 'visAxis__splitTitles--x'
        //splits: chartTitleSplit
      }]
    }]
  }];
}

/***/ }),

/***/ "./public/vislib/lib/layout/types/pie_layout.js":
/*!******************************************************!*\
  !*** ./public/vislib/lib/layout/types/pie_layout.js ***!
  \******************************************************/
/*! exports provided: pieLayout */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "pieLayout", function() { return pieLayout; });
/* harmony import */ var _splits_pie_chart_chart_split__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../splits/pie_chart/chart_split */ "./public/vislib/lib/layout/splits/pie_chart/chart_split.js");
/* harmony import */ var _splits_pie_chart_chart_title_split__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../splits/pie_chart/chart_title_split */ "./public/vislib/lib/layout/splits/pie_chart/chart_title_split.js");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Specifies the visualization layout for column charts.
 *
 * This is done using an array of objects. The first object has
 * a `parent` DOM element,  a DOM `type` (e.g. div, svg, etc),
 * and a `class` (required). Each child can omit the parent object,
 * but must include a type and class.
 *
 * Optionally, you can specify `datum` to be bound to the DOM
 * element, a `splits` function that divides the selected element
 * into more DOM elements based on a callback function provided, or
 * a children array which nests other layout objects.
 *
 * Objects in children arrays are children of the current object and return
 * DOM elements which are children of their respective parent element.
 */

function pieLayout(el, data) {
  if (!el || !data) {
    throw new Error('Both an el and data need to be specified');
  }
  return [{
    parent: el,
    type: 'div',
    "class": 'visWrapper',
    datum: data,
    children: [{
      type: 'div',
      "class": 'visAxis__splitTitles--y',
      splits: _splits_pie_chart_chart_title_split__WEBPACK_IMPORTED_MODULE_1__["chartTitleSplit"]
    }, {
      type: 'div',
      "class": 'visWrapper__column',
      children: [{
        type: 'div',
        "class": 'visWrapper__chart',
        splits: _splits_pie_chart_chart_split__WEBPACK_IMPORTED_MODULE_0__["chartSplit"]
      }, {
        type: 'div',
        "class": 'visAxis__splitTitles--x',
        splits: _splits_pie_chart_chart_title_split__WEBPACK_IMPORTED_MODULE_1__["chartTitleSplit"]
      }]
    }]
  }];
}

/***/ }),

/***/ "./public/vislib/lib/types/gauge.js":
/*!******************************************!*\
  !*** ./public/vislib/lib/types/gauge.js ***!
  \******************************************/
/*! exports provided: vislibGaugeConfig */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "vislibGaugeConfig", function() { return vislibGaugeConfig; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

function vislibGaugeConfig(config) {
  return config;
}

/***/ }),

/***/ "./public/vislib/lib/types/index.js":
/*!******************************************!*\
  !*** ./public/vislib/lib/types/index.js ***!
  \******************************************/
/*! exports provided: vislibTypesConfig */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "vislibTypesConfig", function() { return vislibTypesConfig; });
/* harmony import */ var _point_series__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./point_series */ "./public/vislib/lib/types/point_series.js");
/* harmony import */ var _pie__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./pie */ "./public/vislib/lib/types/pie.js");
/* harmony import */ var _gauge__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./gauge */ "./public/vislib/lib/types/gauge.js");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */




var vislibTypesConfig = {
  histogram: _point_series__WEBPACK_IMPORTED_MODULE_0__["vislibPointSeriesTypes"].column,
  horizontal_bar: _point_series__WEBPACK_IMPORTED_MODULE_0__["vislibPointSeriesTypes"].column,
  line: _point_series__WEBPACK_IMPORTED_MODULE_0__["vislibPointSeriesTypes"].line,
  pie: _pie__WEBPACK_IMPORTED_MODULE_1__["vislibPieConfig"],
  area: _point_series__WEBPACK_IMPORTED_MODULE_0__["vislibPointSeriesTypes"].area,
  point_series: _point_series__WEBPACK_IMPORTED_MODULE_0__["vislibPointSeriesTypes"].line,
  heatmap: _point_series__WEBPACK_IMPORTED_MODULE_0__["vislibPointSeriesTypes"].heatmap,
  gauge: _gauge__WEBPACK_IMPORTED_MODULE_2__["vislibGaugeConfig"],
  goal: _gauge__WEBPACK_IMPORTED_MODULE_2__["vislibGaugeConfig"],
  metric: _gauge__WEBPACK_IMPORTED_MODULE_2__["vislibGaugeConfig"]
};

/***/ }),

/***/ "./public/vislib/lib/types/pie.js":
/*!****************************************!*\
  !*** ./public/vislib/lib/types/pie.js ***!
  \****************************************/
/*! exports provided: vislibPieConfig */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "vislibPieConfig", function() { return vislibPieConfig; });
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


function vislibPieConfig(config) {
  if (!config.chart) {
    config.chart = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.defaults({}, config, {
      type: 'pie',
      labels: {
        show: false,
        truncate: 100
      }
    });
  }
  return config;
}

/***/ }),

/***/ "./public/vislib/lib/types/point_series.js":
/*!*************************************************!*\
  !*** ./public/vislib/lib/types/point_series.js ***!
  \*************************************************/
/*! exports provided: vislibPointSeriesTypes */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "vislibPointSeriesTypes", function() { return vislibPointSeriesTypes; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__);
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



function getSeriId(seri) {
  if (!seri.id) {
    return;
  }
  // Ideally the format should be either ID or "ID.SERIES"
  // but for some values the SERIES components gets a bit more complex

  // Float values are serialized as strings tuples (i.e. ['99.1']) rather than regular numbers (99.1)
  // so the complete ids are in the format ID.['SERIES']: hence the specific brackets handler
  var bracketsMarker = seri.id.indexOf('[');
  if (bracketsMarker > -1) {
    return seri.id.substring(0, bracketsMarker);
  }
  // Here's the dot check is enough
  if (seri.id.indexOf('.') > -1) {
    return seri.id.split('.')[0];
  }
  return seri.id;
}
var createSeriesFromParams = function createSeriesFromParams(cfg, seri) {
  //percentile data id format is {mainId}.{percentileValue}, this has to be cleaned
  //up to match with ids in cfg.seriesParams entry that contain only {mainId}
  var seriId = getSeriId(seri);
  var matchingSeriesParams = cfg.seriesParams ? cfg.seriesParams.find(function (seriConfig) {
    return seriId === seriConfig.data.id;
  }) : null;
  var interpolate = cfg.smoothLines ? 'cardinal' : cfg.interpolate;
  if (!matchingSeriesParams) {
    var seriesParams0 = Array.isArray(cfg.seriesParams) && cfg.seriesParams[0] ? cfg.seriesParams[0] : cfg;
    var stacked = ['stacked', 'percentage', 'wiggle', 'silhouette'].includes(cfg.mode);
    return {
      show: true,
      type: cfg.type || 'line',
      mode: stacked ? 'stacked' : 'normal',
      interpolate: interpolate,
      drawLinesBetweenPoints: seriesParams0.drawLinesBetweenPoints,
      showCircles: seriesParams0.showCircles,
      radiusRatio: cfg.radiusRatio,
      data: seri
    };
  }
  return _objectSpread(_objectSpread({}, matchingSeriesParams), {}, {
    data: seri,
    radiusRatio: cfg.radiusRatio
  });
};
var createSeries = function createSeries(cfg, series) {
  return {
    type: 'point_series',
    addTimeMarker: cfg.addTimeMarker,
    series: lodash__WEBPACK_IMPORTED_MODULE_0___default.a.map(series, function (seri) {
      return createSeriesFromParams(cfg, seri);
    })
  };
};
var createCharts = function createCharts(cfg, data) {
  if (data.rows || data.columns) {
    var charts = data.rows ? data.rows : data.columns;
    return charts.map(function (chart) {
      return createSeries(cfg, chart.series);
    });
  }
  return [createSeries(cfg, data.series)];
};
/*
 * Create handlers for Area, Column, and Line charts which
 * are all nearly the same minus a few details
 */
function create(opts) {
  opts = opts || {};
  return function (cfg, data) {
    var isUserDefinedYAxis = cfg.setYExtents;
    var defaultYExtents = cfg.defaultYExtents;
    var config = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.cloneDeep(cfg);
    lodash__WEBPACK_IMPORTED_MODULE_0___default.a.defaultsDeep(config, {
      chartTitle: {},
      mode: 'normal'
    }, opts);
    config.type = 'point_series';
    if (!config.tooltip) {
      config.tooltip = {
        show: cfg.addTooltip
      };
    }
    if (!config.valueAxes) {
      var mode = config.mode;
      if (['stacked', 'overlap'].includes(mode)) mode = 'normal';
      config.valueAxes = [{
        id: 'ValueAxis-1',
        type: 'value',
        scale: {
          type: config.scale,
          setYExtents: config.setYExtents,
          defaultYExtents: config.defaultYExtents,
          boundsMargin: defaultYExtents ? config.boundsMargin : 0,
          min: isUserDefinedYAxis ? config.yAxis.min : undefined,
          max: isUserDefinedYAxis ? config.yAxis.max : undefined,
          mode: mode
        },
        labels: {
          axisFormatter: data.data.yAxisFormatter || data.get('yAxisFormatter')
        },
        title: {
          text: data.get('yAxisLabel')
        }
      }];
    } else {
      config.valueAxes.forEach(function (axis) {
        if (axis.labels) {
          axis.labels.axisFormatter = data.data.yAxisFormatter || data.get('yAxisFormatter');
          var seriesParams = config.seriesParams && config.seriesParams.find(function (seriesParams) {
            return seriesParams.valueAxis === axis.id;
          });
          // if there are series assigned to this axis, get the format from the first one
          if (seriesParams) {
            var seriesDataId = seriesParams.data.id;
            var series = (data.data.series || data.get('series')).find(function (series) {
              return getSeriId(series) === seriesDataId;
            });
            if (series) {
              axis.labels.axisFormatter = series.yAxisFormatter;
            }
          }
        }
      });
    }
    if (!config.categoryAxes) {
      config.categoryAxes = [{
        id: 'CategoryAxis-1',
        type: 'category',
        labels: {
          axisFormatter: data.data.xAxisFormatter || data.get('xAxisFormatter')
        },
        scale: {
          expandLastBucket: opts.expandLastBucket
        },
        title: {
          text: data.get('xAxisLabel')
        }
      }];
    } else {
      var categoryAxis1 = config.categoryAxes.find(function (categoryAxis) {
        return categoryAxis.id === 'CategoryAxis-1';
      });
      if (categoryAxis1) {
        categoryAxis1.title.text = data.get('xAxisLabel');
      }
    }
    if (!config.charts) {
      config.charts = createCharts(cfg, data.data);
    }
    if (typeof config.enableHover === 'undefined') config.enableHover = true;
    return config;
  };
}
var vislibPointSeriesTypes = {
  line: create(),
  column: create({
    expandLastBucket: true
  }),
  area: create({
    alerts: [{
      type: 'warning',
      msg: 'Positive and negative values are not accurately represented by stacked ' + 'area charts. Either changing the chart mode to "overlap" or using a ' + 'bar chart is recommended.',
      test: function test(_, data) {
        if (!data.shouldBeStacked() || data.maxNumberOfSeries() < 2) return;
        var hasPos = data.getYMax(data._getY) > 0;
        var hasNeg = data.getYMin(data._getY) < 0;
        return hasPos && hasNeg;
      }
    }, {
      type: 'warning',
      msg: 'Parts of or the entire area chart might not be displayed due to null ' + 'values in the data. A line chart is recommended when displaying data ' + 'with null values.',
      test: function test(_, data) {
        return data.hasNullValues();
      }
    }]
  }),
  heatmap: function heatmap(cfg, data) {
    var defaults = create()(cfg, data);
    var hasCharts = defaults.charts.length;
    var tooManySeries = defaults.charts.length && defaults.charts[0].series.length > cfg.heatmapMaxBuckets;
    if (hasCharts && tooManySeries) {
      defaults.error = _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('visTypeVislib.vislib.heatmap.maxBucketsText', {
        defaultMessage: 'There are too many series defined ({nr}). The configured maximum is {max}.',
        values: {
          max: cfg.heatmapMaxBuckets,
          nr: defaults.charts[0].series.length
        },
        description: 'This message appears at heatmap visualizations'
      });
    }
    defaults.valueAxes[0].show = false;
    defaults.categoryAxes[0].style = {
      rangePadding: 0,
      rangeOuterPadding: 0
    };
    defaults.categoryAxes.push({
      id: 'CategoryAxis-2',
      type: 'category',
      position: 'left',
      values: data.getLabels(),
      scale: {
        inverted: true
      },
      labels: {
        filter: false,
        axisFormatter: function axisFormatter(val) {
          return val;
        }
      },
      style: {
        rangePadding: 0,
        rangeOuterPadding: 0
      },
      title: {
        text: data.get('zAxisLabel') || ''
      }
    });
    return defaults;
  }
};

/***/ }),

/***/ "./public/vislib/lib/vis_config.js":
/*!*****************************************!*\
  !*** ./public/vislib/lib/vis_config.js ***!
  \*****************************************/
/*! exports provided: VisConfig */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "VisConfig", function() { return VisConfig; });
/* harmony import */ var _elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/safer-lodash-set */ "../../../packages/opensearch-safer-lodash-set/index.js");
/* harmony import */ var _elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./types */ "./public/vislib/lib/types/index.js");
/* harmony import */ var _data__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./data */ "./public/vislib/lib/data.js");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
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

/**
 * Provides vislib configuration, throws error if invalid property is accessed without providing defaults
 */




var DEFAULT_VIS_CONFIG = {
  style: {
    margin: {
      top: 10,
      right: 3,
      bottom: 5,
      left: 3
    }
  },
  alerts: [],
  categoryAxes: [],
  valueAxes: [],
  grid: {}
};
var VisConfig = /*#__PURE__*/function () {
  function VisConfig(visConfigArgs, data, uiState, el, createColorLookupFunction) {
    _classCallCheck(this, VisConfig);
    this.data = new _data__WEBPACK_IMPORTED_MODULE_3__["Data"](data, uiState, createColorLookupFunction);
    var visType = _types__WEBPACK_IMPORTED_MODULE_2__["vislibTypesConfig"][visConfigArgs.type];
    var typeDefaults = visType(visConfigArgs, this.data);
    this._values = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.defaultsDeep(_objectSpread({}, typeDefaults), DEFAULT_VIS_CONFIG);
    this._values.el = el;
  }
  _createClass(VisConfig, [{
    key: "get",
    value: function get(property, defaults) {
      if (lodash__WEBPACK_IMPORTED_MODULE_1___default.a.has(this._values, property) || typeof defaults !== 'undefined') {
        return lodash__WEBPACK_IMPORTED_MODULE_1___default.a.get(this._values, property, defaults);
      } else {
        throw new Error("Accessing invalid config property: ".concat(property));
        return defaults;
      }
    }
  }, {
    key: "set",
    value: function set(property, value) {
      return Object(_elastic_safer_lodash_set__WEBPACK_IMPORTED_MODULE_0__["set"])(this._values, property, value);
    }
  }]);
  return VisConfig;
}();

/***/ }),

/***/ "./public/vislib/partials/touchdown.tmpl.html":
/*!****************************************************!*\
  !*** ./public/vislib/partials/touchdown.tmpl.html ***!
  \****************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<p class=\"visTooltip__header\">\n  <i class=\"fa fa-info-circle visTooltip__headerIcon\"></i>\n  <span class=\"visTooltip__headerText\">\n    <%= wholeBucket ? 'Part of this bucket' : 'This area' %>\n    may contain partial data. The selected time range does not fully cover it.\n  </span>\n</p>\n");

/***/ }),

/***/ "./public/vislib/vis.js":
/*!******************************!*\
  !*** ./public/vislib/vis.js ***!
  \******************************/
/*! exports provided: Vis */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Vis", function() { return Vis; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var events__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! events */ "../../../node_modules/node-libs-browser/node_modules/events/events.js");
/* harmony import */ var events__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(events__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _errors__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./errors */ "./public/vislib/errors.ts");
/* harmony import */ var _lib_vis_config__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./lib/vis_config */ "./public/vislib/lib/vis_config.js");
/* harmony import */ var _lib_handler__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./lib/handler */ "./public/vislib/lib/handler.js");
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../common */ "./common/index.ts");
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
 * Creates the visualizations.
 *
 * @class Vis
 * @constructor
 * @param element {HTMLElement} jQuery selected HTML element
 * @param config {Object} Parameters that define the chart type and chart options
 */
var Vis = /*#__PURE__*/function (_EventEmitter) {
  _inherits(Vis, _EventEmitter);
  var _super = _createSuper(Vis);
  function Vis(element, visConfigArgs, deps) {
    var _this;
    _classCallCheck(this, Vis);
    _this = _super.call(this);
    _this.element = element.get ? element.get(0) : element;
    _this.visConfigArgs = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.cloneDeep(visConfigArgs);
    _this.visConfigArgs.dimmingOpacity = deps.uiSettings.get(_common__WEBPACK_IMPORTED_MODULE_6__["DIMMING_OPACITY_SETTING"]);
    _this.visConfigArgs.heatmapMaxBuckets = deps.uiSettings.get(_common__WEBPACK_IMPORTED_MODULE_6__["HEATMAP_MAX_BUCKETS_SETTING"]);
    _this.deps = deps;
    return _this;
  }
  _createClass(Vis, [{
    key: "hasLegend",
    value: function hasLegend() {
      return this.visConfigArgs.addLegend;
    }
  }, {
    key: "initVisConfig",
    value: function initVisConfig(data, uiState) {
      this.data = data;
      this.uiState = uiState;
      this.visConfig = new _lib_vis_config__WEBPACK_IMPORTED_MODULE_4__["VisConfig"](this.visConfigArgs, this.data, this.uiState, this.element, this.deps.charts.colors.createColorLookupFunction.bind(this.deps.charts.colors));
    }

    /**
     * Renders the visualization
     *
     * @method render
     * @param data {Object} Elasticsearch query results
     */
  }, {
    key: "render",
    value: function render(data, uiState) {
      if (!data) {
        throw new Error('No valid data!');
      }
      if (this.handler) {
        this.data = null;
        this._runOnHandler('destroy');
      }
      this.initVisConfig(data, uiState);
      this.handler = new _lib_handler__WEBPACK_IMPORTED_MODULE_5__["Handler"](this, this.visConfig, this.deps);
      this._runOnHandler('render');
    }
  }, {
    key: "getLegendLabels",
    value: function getLegendLabels() {
      return this.visConfig ? this.visConfig.get('legend.labels', null) : null;
    }
  }, {
    key: "getLegendColors",
    value: function getLegendColors() {
      return this.visConfig ? this.visConfig.get('legend.colors', null) : null;
    }
  }, {
    key: "_runOnHandler",
    value: function _runOnHandler(method) {
      try {
        this.handler[method]();
      } catch (error) {
        if (error instanceof _errors__WEBPACK_IMPORTED_MODULE_3__["VislibError"]) {
          error.displayToScreen(this.handler);
        } else {
          throw error;
        }
      }
    }

    /**
     * Destroys the visualization
     * Removes chart and all elements associated with it.
     * Removes chart and all elements associated with it.
     * Remove event listeners and pass destroy call down to owned objects.
     *
     * @method destroy
     */
  }, {
    key: "destroy",
    value: function destroy() {
      var selection = d3__WEBPACK_IMPORTED_MODULE_1___default.a.select(this.element).select('.visWrapper');
      if (this.handler) this._runOnHandler('destroy');
      selection.remove();
    }

    /**
     * Sets attributes on the visualization
     *
     * @method set
     * @param name {String} An attribute name
     * @param val {*} Value to which the attribute name is set
     */
  }, {
    key: "set",
    value: function set(name, val) {
      this.visConfigArgs[name] = val;
      this.render(this.data, this.uiState);
    }

    /**
     * Gets attributes from the visualization
     *
     * @method get
     * @param name {String} An attribute name
     * @returns {*} The value of the attribute name
     */
  }, {
    key: "get",
    value: function get(name) {
      return this.visConfig.get(name);
    }

    /**
     * Turns on event listeners.
     *
     * @param event {String}
     * @param listener{Function}
     * @returns {*}
     */
  }, {
    key: "on",
    value: function on(event, listener) {
      var first = this.listenerCount(event) === 0;
      var ret = events__WEBPACK_IMPORTED_MODULE_2__["EventEmitter"].prototype.on.call(this, event, listener);
      var added = this.listenerCount(event) > 0;

      // if this is the first listener added for the event
      // enable the event in the handler
      if (first && added && this.handler) this.handler.enable(event);
      return ret;
    }

    /**
     * Turns off event listeners.
     *
     * @param event {String}
     * @param listener{Function}
     * @returns {*}
     */
  }, {
    key: "off",
    value: function off(event, listener) {
      var last = this.listenerCount(event) === 1;
      var ret = events__WEBPACK_IMPORTED_MODULE_2__["EventEmitter"].prototype.off.call(this, event, listener);
      var removed = this.listenerCount(event) === 0;

      // Once all listeners are removed, disable the events in the handler
      if (last && removed && this.handler) this.handler.disable(event);
      return ret;
    }
  }, {
    key: "removeAllListeners",
    value: function removeAllListeners(event) {
      var ret = events__WEBPACK_IMPORTED_MODULE_2__["EventEmitter"].prototype.removeAllListeners.call(this, event);
      this.handler.disable(event);
      return ret;
    }
  }]);
  return Vis;
}(events__WEBPACK_IMPORTED_MODULE_2__["EventEmitter"]);

/***/ }),

/***/ "./public/vislib/visualizations/_chart.js":
/*!************************************************!*\
  !*** ./public/vislib/visualizations/_chart.js ***!
  \************************************************/
/*! exports provided: Chart */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "Chart", function() { return Chart; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _lib_data_label__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../lib/_data_label */ "./public/vislib/lib/_data_label.js");
/* harmony import */ var _lib_dispatch__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../lib/dispatch */ "./public/vislib/lib/dispatch.js");
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services */ "./public/services.ts");
/* harmony import */ var _components_tooltip__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../components/tooltip */ "./public/vislib/components/tooltip/index.js");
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








/**
 * The Base Class for all visualizations.
 *
 * @class Chart
 * @constructor
 * @param handler {Object} Reference to the Handler Class Constructor
 * @param el {HTMLElement} HTML element to which the chart will be appended
 * @param chartData {Object} Elasticsearch query results for this specific chart
 */
var Chart = /*#__PURE__*/function () {
  function Chart(handler, element, chartData, deps) {
    _classCallCheck(this, Chart);
    this.handler = handler;
    this.chartEl = element;
    this.chartData = chartData;
    this.tooltips = [];
    var events = this.events = new _lib_dispatch__WEBPACK_IMPORTED_MODULE_3__["Dispatch"](handler, deps.uiSettings);
    var fieldFormatter = Object(_services__WEBPACK_IMPORTED_MODULE_4__["getFormatService"])().deserialize(this.handler.data.get('tooltipFormatter'));
    var tooltipFormatterProvider = this.handler.visConfig.get('type') === 'pie' ? _components_tooltip__WEBPACK_IMPORTED_MODULE_5__["hierarchicalTooltipFormatter"] : _components_tooltip__WEBPACK_IMPORTED_MODULE_5__["pointSeriesTooltipFormatter"];
    var tooltipFormatter = tooltipFormatterProvider(fieldFormatter);
    if (this.handler.visConfig && this.handler.visConfig.get('addTooltip', false)) {
      var _element = this.handler.el;

      // Add tooltip
      this.tooltip = new _components_tooltip__WEBPACK_IMPORTED_MODULE_5__["Tooltip"]('chart', _element, tooltipFormatter, events);
      this.tooltips.push(this.tooltip);
    }
    this._addIdentifier = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.bind(this._addIdentifier, this);
  }

  /**
   * Renders the chart(s)
   *
   * @method render
   * @returns {HTMLElement} Contains the D3 chart
   */
  _createClass(Chart, [{
    key: "render",
    value: function render() {
      var selection = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this.chartEl);
      selection.selectAll('*').remove();
      selection.call(this.draw());
    }

    /**
     * Append the data label to the element
     *
     * @method _addIdentifier
     * @param selection {Object} d3 select object
     */
  }, {
    key: "_addIdentifier",
    value: function _addIdentifier(selection, labelProp) {
      labelProp = labelProp || 'label';
      var labels = this.handler.data.labels;
      function resolveLabel(datum) {
        if (labels.length === 1) return labels[0];
        if (datum[0]) return datum[0][labelProp];
        return datum[labelProp];
      }
      selection.each(function (datum) {
        var label = resolveLabel(datum);
        if (label != null) Object(_lib_data_label__WEBPACK_IMPORTED_MODULE_2__["dataLabel"])(this, label);
      });
    }

    /**
     * Removes all DOM elements from the root element
     *
     * @method destroy
     */
  }, {
    key: "destroy",
    value: function destroy() {
      var selection = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this.chartEl);
      this.events.removeAllListeners();
      this.tooltips.forEach(function (tooltip) {
        tooltip.destroy();
      });
      selection.remove();
    }
  }]);
  return Chart;
}();

/***/ }),

/***/ "./public/vislib/visualizations/gauge_chart.js":
/*!*****************************************************!*\
  !*** ./public/vislib/visualizations/gauge_chart.js ***!
  \*****************************************************/
/*! exports provided: GaugeChart */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GaugeChart", function() { return GaugeChart; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _chart__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./_chart */ "./public/vislib/visualizations/_chart.js");
/* harmony import */ var _gauges_gauge_types__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./gauges/gauge_types */ "./public/vislib/visualizations/gauges/gauge_types.js");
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




var GaugeChart = /*#__PURE__*/function (_Chart) {
  _inherits(GaugeChart, _Chart);
  var _super = _createSuper(GaugeChart);
  function GaugeChart(handler, chartEl, chartData, deps) {
    var _this;
    _classCallCheck(this, GaugeChart);
    _this = _super.call(this, handler, chartEl, chartData, deps);
    _this.gaugeConfig = handler.visConfig.get('gauge', {});
    _this.gauge = new _gauges_gauge_types__WEBPACK_IMPORTED_MODULE_2__["gaugeTypes"][_this.gaugeConfig.type](_assertThisInitialized(_this));
    return _this;
  }
  _createClass(GaugeChart, [{
    key: "addEvents",
    value: function addEvents(element) {
      var events = this.events;
      return element.call(events.addHoverEvent()).call(events.addMouseoutEvent());
    }

    /**
     * returns the displayed width and height of a single gauge depending on selected alignment
     * @param alignment - automatic | horizontal | vertical
     * @param containerDom
     * @param nrOfItems
     * @returns {{width: number, height: number}}
     */
  }, {
    key: "calcGaugeDim",
    value: function calcGaugeDim(alignment, containerDom, nrOfItems) {
      var containerWidth = containerDom.clientWidth;
      var containerHeight = containerDom.clientHeight;
      var containerMargin = 25;

      //there are a few pixel of margin between multiple gauges
      //subtracting this margin prevents displaying scrollbars
      //this is because of the "chart-title" element,
      //that's inserted after the gauges
      var gaugeBottomMargin = Math.ceil(25 / nrOfItems);
      var availableWidth = containerWidth - containerMargin;
      var availableHeight = containerHeight - containerMargin;
      var adaptedWidth = Math.floor(availableWidth / nrOfItems);
      var adaptedHeight = Math.floor(availableHeight / nrOfItems) - gaugeBottomMargin;
      switch (alignment) {
        case 'vertical':
          return {
            width: containerWidth,
            //for compatiblity with tests
            height: adaptedHeight,
            alignment: alignment
          };
        case 'horizontal':
          return {
            width: adaptedWidth,
            height: availableHeight,
            alignment: alignment
          };
        default:
          return {
            width: availableWidth < availableHeight ? containerWidth : adaptedWidth,
            height: availableWidth < availableHeight ? adaptedHeight : availableHeight,
            alignment: availableWidth < availableHeight ? 'vertical' : 'horizontal'
          };
      }
    }
  }, {
    key: "draw",
    value: function draw() {
      var self = this;
      var gaugeConfig = this.gaugeConfig;
      return function (selection) {
        selection.each(function (data) {
          var div = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this);
          var _self$calcGaugeDim = self.calcGaugeDim(gaugeConfig.alignment, this, data.series.length),
            width = _self$calcGaugeDim.width,
            height = _self$calcGaugeDim.height;
          if (height < 0 || width < 0) return;
          div.style('text-align', 'center').style('overflow-y', 'auto');
          data.series.forEach(function (series) {
            var svg = div.append('svg').style('display', 'inline-block').style('overflow', 'hidden').attr('focusable', 'false').attr('width', width);
            var g = svg.append('g');
            var gauges = self.gauge.drawGauge(g, series, width, height);
            svg.attr('height', height);
            self.addEvents(gauges);
          });
          div.append('div').attr('class', 'chart-title').style('text-align', 'center').text(data.label || data.yAxisLabel);
          self.events.emit('rendered', {
            chart: data
          });
          return div;
        });
      };
    }
  }]);
  return GaugeChart;
}(_chart__WEBPACK_IMPORTED_MODULE_1__["Chart"]);

/***/ }),

/***/ "./public/vislib/visualizations/gauges/gauge_types.js":
/*!************************************************************!*\
  !*** ./public/vislib/visualizations/gauges/gauge_types.js ***!
  \************************************************************/
/*! exports provided: gaugeTypes */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "gaugeTypes", function() { return gaugeTypes; });
/* harmony import */ var _meter__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./meter */ "./public/vislib/visualizations/gauges/meter.js");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */


var gaugeTypes = {
  meter: _meter__WEBPACK_IMPORTED_MODULE_0__["MeterGauge"]
};

/***/ }),

/***/ "./public/vislib/visualizations/gauges/meter.js":
/*!******************************************************!*\
  !*** ./public/vislib/visualizations/gauges/meter.js ***!
  \******************************************************/
/*! exports provided: MeterGauge */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "MeterGauge", function() { return MeterGauge; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _charts_public__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../charts/public */ "plugin/charts/public");
/* harmony import */ var _charts_public__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_charts_public__WEBPACK_IMPORTED_MODULE_2__);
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




var arcAngles = {
  angleFactor: 0.75,
  maxAngle: 2 * Math.PI * 1.3,
  minAngle: 2 * Math.PI * 0.7
};
var circleAngles = {
  angleFactor: 1,
  maxAngle: 2 * Math.PI,
  minAngle: 0
};
var defaultConfig = {
  showTooltip: true,
  percentageMode: true,
  innerSpace: 5,
  extents: [0, 10000],
  outline: false,
  scale: {
    show: true,
    color: '#666',
    width: 2,
    ticks: 10,
    tickLength: 8
  },
  labels: {
    show: true,
    color: '#666'
  },
  style: {
    bgWidth: 0.5,
    width: 0.9
  }
};
var MeterGauge = /*#__PURE__*/function () {
  function MeterGauge(gaugeChart) {
    _classCallCheck(this, MeterGauge);
    this.gaugeChart = gaugeChart;
    this.gaugeConfig = gaugeChart.gaugeConfig;
    this.gaugeConfig = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.defaultsDeep(this.gaugeConfig, defaultConfig);
    this.gaugeChart.handler.visConfig.set('legend', {
      labels: this.getLabels(),
      colors: this.getColors()
    });
    var colors = this.gaugeChart.handler.visConfig.get('legend.colors', null);
    if (colors) {
      this.gaugeChart.handler.vis.uiState.setSilent('vis.defaultColors', null);
      this.gaugeChart.handler.vis.uiState.setSilent('vis.defaultColors', colors);
    }
    this.colorFunc = this.gaugeChart.handler.data.getColorFunc();
  }
  _createClass(MeterGauge, [{
    key: "getLabels",
    value: function getLabels() {
      var isPercentageMode = this.gaugeConfig.percentageMode;
      var colorsRange = this.gaugeConfig.colorsRange;
      var max = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.last(colorsRange).to;
      var labels = [];
      colorsRange.forEach(function (range) {
        var from = isPercentageMode ? Math.round(100 * range.from / max) : range.from;
        var to = isPercentageMode ? Math.round(100 * range.to / max) : range.to;
        labels.push("".concat(from, " - ").concat(to));
      });
      return labels;
    }
  }, {
    key: "getColors",
    value: function getColors() {
      var invertColors = this.gaugeConfig.invertColors;
      var colorSchema = this.gaugeConfig.colorSchema;
      var colorsRange = this.gaugeConfig.colorsRange;
      var labels = this.getLabels();
      var colors = {};
      for (var i = 0; i < labels.length; i += 1) {
        var divider = Math.max(colorsRange.length - 1, 1);
        var val = invertColors ? 1 - i / divider : i / divider;
        colors[labels[i]] = Object(_charts_public__WEBPACK_IMPORTED_MODULE_2__["getHeatmapColors"])(val, colorSchema);
      }
      return colors;
    }
  }, {
    key: "getBucket",
    value: function getBucket(val) {
      var bucket = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.findIndex(this.gaugeConfig.colorsRange, function (range) {
        return range.from <= val && range.to > val;
      });
      if (bucket === -1) {
        if (val < this.gaugeConfig.colorsRange[0].from) bucket = 0;else bucket = this.gaugeConfig.colorsRange.length - 1;
      }
      return bucket;
    }
  }, {
    key: "getLabel",
    value: function getLabel(val) {
      var bucket = this.getBucket(val);
      var labels = this.gaugeChart.handler.visConfig.get('legend.labels');
      return labels[bucket];
    }
  }, {
    key: "getColorBucket",
    value: function getColorBucket(val) {
      var bucket = this.getBucket(val);
      var labels = this.gaugeChart.handler.visConfig.get('legend.labels');
      return this.colorFunc(labels[bucket]);
    }
  }, {
    key: "drawScale",
    value: function drawScale(svg, radius, angle) {
      var _this = this;
      var scaleWidth = this.gaugeConfig.scale.width;
      var tickLength = this.gaugeConfig.scale.tickLength;
      var scaleTicks = this.gaugeConfig.scale.ticks;
      var scale = svg.append('g');
      this.gaugeConfig.colorsRange.forEach(function (range) {
        var color = _this.getColorBucket(range.from);
        var scaleArc = d3__WEBPACK_IMPORTED_MODULE_0___default.a.svg.arc().startAngle(angle(range.from)).endAngle(angle(range.to)).innerRadius(radius).outerRadius(radius + scaleWidth);
        scale.append('path').attr('d', scaleArc).style('stroke', color).style('fill', color);
      });
      var extents = angle.domain();
      for (var i = 0; i <= scaleTicks; i++) {
        var val = i * (extents[1] - extents[0]) / scaleTicks;
        var tickAngle = angle(val) - Math.PI / 2;
        var x0 = Math.cos(tickAngle) * radius;
        var x1 = Math.cos(tickAngle) * (radius - tickLength);
        var y0 = Math.sin(tickAngle) * radius;
        var y1 = Math.sin(tickAngle) * (radius - tickLength);
        var color = this.getColorBucket(val);
        scale.append('line').attr('x1', x0).attr('x2', x1).attr('y1', y0).attr('y2', y1).style('stroke-width', scaleWidth).style('stroke', color);
      }
      return scale;
    }
  }, {
    key: "drawGauge",
    value: function drawGauge(svg, data, width, height) {
      var _this2 = this;
      var marginFactor = 0.95;
      var tooltip = this.gaugeChart.tooltip;
      var isTooltip = this.gaugeChart.handler.visConfig.get('addTooltip');
      var isDisplayWarning = this.gaugeChart.handler.visConfig.get('isDisplayWarning', false);
      var _ref = this.gaugeConfig.gaugeType === 'Circle' ? circleAngles : arcAngles,
        angleFactor = _ref.angleFactor,
        maxAngle = _ref.maxAngle,
        minAngle = _ref.minAngle;
      var maxRadius = Math.min(width, height / angleFactor) / 2 * marginFactor;
      var extendRange = this.gaugeConfig.extendRange;
      var maxY = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.max(data.values, 'y').y;
      var min = this.gaugeConfig.colorsRange[0].from;
      var max = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.last(this.gaugeConfig.colorsRange).to;
      var angle = d3__WEBPACK_IMPORTED_MODULE_0___default.a.scale.linear().range([minAngle, maxAngle]).domain([min, extendRange && max < maxY ? maxY : max]);
      var radius = d3__WEBPACK_IMPORTED_MODULE_0___default.a.scale.linear().range([0, maxRadius]).domain([this.gaugeConfig.innerSpace + 1, 0]);
      var totalWidth = Math.abs(radius(0) - radius(1));
      var bgPadding = totalWidth * (1 - this.gaugeConfig.style.bgWidth) / 2;
      var gaugePadding = totalWidth * (1 - this.gaugeConfig.style.width) / 2;

      /**
       * Function to calculate the free space in the center of the gauge. This takes into account
       * whether ticks are enabled or not.
       *
       * This is calculated using the inner diameter (radius(1) * 2) of the gauge.
       * If ticks/scale are enabled we need to still subtract the tick length * 2 to make space for a tick
       * on every side. If ticks/scale are disabled, the radius(1) function actually leaves space for the scale,
       * so we add that free space (which is expressed via the paddings, we just use the larger of those) to the diameter.
       */
      var getInnerFreeSpace = function getInnerFreeSpace() {
        return radius(1) * 2 - (_this2.gaugeConfig.scale.show ? _this2.gaugeConfig.scale.tickLength * 2 : -Math.max(bgPadding, gaugePadding) * 2);
      };
      var arc = d3__WEBPACK_IMPORTED_MODULE_0___default.a.svg.arc().startAngle(minAngle).endAngle(function (d) {
        return Math.max(0, Math.min(maxAngle, angle(Math.max(min, d.y))));
      }).innerRadius(function (d, i, j) {
        return Math.max(0, radius(j + 1) + gaugePadding);
      }).outerRadius(function (d, i, j) {
        return Math.max(0, radius(j) - gaugePadding);
      });
      var bgArc = d3__WEBPACK_IMPORTED_MODULE_0___default.a.svg.arc().startAngle(minAngle).endAngle(maxAngle).innerRadius(function (d, i, j) {
        return Math.max(0, radius(j + 1) + bgPadding);
      }).outerRadius(function (d, i, j) {
        return Math.max(0, radius(j) - bgPadding);
      });
      var gaugeHolders = svg.selectAll('path').data([data]).enter().append('g').attr('data-label', function (d) {
        return _this2.getLabel(d.values[0].y);
      });
      var gauges = gaugeHolders.selectAll('g').data(function (d) {
        return d.values;
      }).enter();
      gauges.append('path').attr('d', bgArc).attr('class', this.gaugeConfig.outline ? 'visGauge__meter--outline' : undefined).style('fill', this.gaugeConfig.style.bgFill);
      var series = gauges.append('path').attr('d', arc).attr('class', this.gaugeConfig.outline ? 'visGauge__meter--outline' : undefined).style('fill', function (d) {
        return _this2.getColorBucket(Math.max(min, d.y));
      });
      var smallContainer = svg.node().getBBox().height < 70;
      var hiddenLabels = smallContainer;

      // If the value label is hidden we later want to hide also all other labels
      // since they don't make sense as long as the actual value is hidden.
      var valueLabelHidden = false;
      gauges.append('text').attr('class', 'chart-label').attr('y', -5).text(function (d) {
        if (_this2.gaugeConfig.percentageMode) {
          var percentage = (d.y - min) / (max - min);
          return data.yAxisFormatter(percentage);
        }
        return data.yAxisFormatter(d.y);
      }).attr('style', 'dominant-baseline: central;').style('text-anchor', 'middle').style('font-size', '2em').style('display', function () {
        var textLength = this.getBBox().width;
        // The text is too long if it's larger than the inner free space minus a couple of random pixels for padding.
        var textTooLong = textLength >= getInnerFreeSpace() - 6;
        if (textTooLong) {
          hiddenLabels = true;
          valueLabelHidden = true;
        }
        return textTooLong ? 'none' : 'initial';
      });
      if (this.gaugeConfig.labels.show) {
        svg.append('text').attr('class', 'chart-label').text(data.label).attr('y', -30).attr('style', 'dominant-baseline: central; text-anchor: middle;').style('display', function () {
          var textLength = this.getBBox().width;
          var textTooLong = textLength > maxRadius;
          if (textTooLong) {
            hiddenLabels = true;
          }
          return smallContainer || textTooLong ? 'none' : 'initial';
        });
        svg.append('text').attr('class', 'chart-label').text(this.gaugeConfig.style.subText).attr('y', 20).attr('style', 'dominant-baseline: central; text-anchor: middle;').style('display', function () {
          var textLength = this.getBBox().width;
          var textTooLong = textLength > maxRadius;
          if (textTooLong) {
            hiddenLabels = true;
          }
          return valueLabelHidden || smallContainer || textTooLong ? 'none' : 'initial';
        });
      }
      if (this.gaugeConfig.scale.show) {
        this.drawScale(svg, radius(1), angle);
      }
      if (isTooltip) {
        series.each(function () {
          var gauge = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this);
          gauge.call(tooltip.render());
        });
      }
      if (hiddenLabels && isDisplayWarning) {
        this.gaugeChart.handler.alerts.show('Some labels were hidden due to size constraints');
      }

      //center the visualization
      var transformX = width / 2;
      var transformY = height / 2 > maxRadius ? height / 2 : maxRadius;
      svg.attr('transform', "translate(".concat(transformX, ", ").concat(transformY, ")"));
      return series;
    }
  }]);
  return MeterGauge;
}();

/***/ }),

/***/ "./public/vislib/visualizations/pie_chart.js":
/*!***************************************************!*\
  !*** ./public/vislib/visualizations/pie_chart.js ***!
  \***************************************************/
/*! exports provided: PieChart */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PieChart", function() { return PieChart; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _elastic_numeral__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @elastic/numeral */ "@elastic/numeral");
/* harmony import */ var _elastic_numeral__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_elastic_numeral__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _errors__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../errors */ "./public/vislib/errors.ts");
/* harmony import */ var _chart__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./_chart */ "./public/vislib/visualizations/_chart.js");
/* harmony import */ var _components_labels_truncate_labels__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../components/labels/truncate_labels */ "./public/vislib/components/labels/truncate_labels.js");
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








var defaults = {
  isDonut: false,
  showTooltip: true,
  color: undefined,
  fillColor: undefined
};
/**
 * Pie Chart Visualization
 *
 * @class PieChart
 * @constructor
 * @extends Chart
 * @param handler {Object} Reference to the Handler Class Constructor
 * @param el {HTMLElement} HTML element to which the chart will be appended
 * @param chartData {Object} Elasticsearch query results for this specific chart
 */
var PieChart = /*#__PURE__*/function (_Chart) {
  _inherits(PieChart, _Chart);
  var _super = _createSuper(PieChart);
  function PieChart(handler, chartEl, chartData, deps) {
    var _this;
    _classCallCheck(this, PieChart);
    _this = _super.call(this, handler, chartEl, chartData, deps);
    var charts = _this.handler.data.getVisData();
    _this._validatePieData(charts);
    _this._attr = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.defaults(handler.visConfig.get('chart', {}), defaults);
    return _this;
  }

  /**
   * Checks whether pie slices have all zero values.
   * If so, an error is thrown.
   */
  _createClass(PieChart, [{
    key: "_validatePieData",
    value: function _validatePieData(charts) {
      var isAllZeros = charts.every(function (chart) {
        return chart.slices.children.length === 0;
      });
      if (isAllZeros) {
        throw new _errors__WEBPACK_IMPORTED_MODULE_4__["PieContainsAllZeros"]();
      }
    }

    /**
     * Adds Events to SVG paths
     *
     * @method addPathEvents
     * @param element {D3.Selection} Reference to SVG path
     * @returns {D3.Selection} SVG path with event listeners attached
     */
  }, {
    key: "addPathEvents",
    value: function addPathEvents(element) {
      var events = this.events;
      return element.call(events.addHoverEvent()).call(events.addMouseoutEvent()).call(events.addClickEvent());
    }
  }, {
    key: "convertToPercentage",
    value: function convertToPercentage(slices) {
      (function assignPercentages(slices) {
        if (slices.sumOfChildren != null) return;
        var parent = slices;
        var children = parent.children;
        var parentPercent = parent.percentOfParent;
        var sum = parent.sumOfChildren = Math.abs(children.reduce(function (sum, child) {
          return sum + Math.abs(child.size);
        }, 0));
        children.forEach(function (child) {
          child.percentOfGroup = Math.abs(child.size) / sum;
          child.percentOfParent = child.percentOfGroup;
          if (parentPercent != null) {
            child.percentOfParent *= parentPercent;
          }
          if (child.children) {
            assignPercentages(child);
          }
        });
      })(slices);
    }

    /**
     * Adds pie paths to SVG
     *
     * @method addPath
     * @param width {Number} Width of SVG
     * @param height {Number} Height of SVG
     * @param svg {HTMLElement} Chart SVG
     * @param slices {Object} Chart data
     * @returns {D3.Selection} SVG with paths attached
     */
  }, {
    key: "addPath",
    value: function addPath(width, height, svg, slices) {
      var self = this;
      var marginFactor = 0.95;
      var isDonut = self._attr.isDonut;
      var radius = Math.min(width, height) / 2 * marginFactor;
      var color = self.handler.data.getPieColorFunc();
      var tooltip = self.tooltip;
      var isTooltip = self._attr.addTooltip;
      var arcs = svg.append('g').attr('class', 'arcs');
      var labels = svg.append('g').attr('class', 'labels');
      var showLabels = self._attr.labels.show;
      var showValues = self._attr.labels.values;
      var truncateLabelLength = self._attr.labels.truncate;
      var showOnlyOnLastLevel = self._attr.labels.last_level;
      var partition = d3__WEBPACK_IMPORTED_MODULE_0___default.a.layout.partition().sort(null).value(function (d) {
        return d.percentOfParent * 100;
      });
      var x = d3__WEBPACK_IMPORTED_MODULE_0___default.a.scale.linear().range([0, 2 * Math.PI]);
      var y = d3__WEBPACK_IMPORTED_MODULE_0___default.a.scale.sqrt().range([0, showLabels ? radius * 0.7 : radius]);
      var startAngle = function startAngle(d) {
        return Math.max(0, Math.min(2 * Math.PI, x(d.x)));
      };
      var endAngle = function endAngle(d) {
        if (d.dx < 1e-8) return x(d.x);
        return Math.max(0, Math.min(2 * Math.PI, x(d.x + d.dx)));
      };
      var arc = d3__WEBPACK_IMPORTED_MODULE_0___default.a.svg.arc().startAngle(startAngle).endAngle(endAngle).innerRadius(function (d) {
        // option for a single layer, i.e pie chart
        if (d.depth === 1 && !isDonut) {
          // return no inner radius
          return 0;
        }
        return Math.max(0, y(d.y));
      }).outerRadius(function (d) {
        return Math.max(0, y(d.y + d.dy));
      });
      var outerArc = d3__WEBPACK_IMPORTED_MODULE_0___default.a.svg.arc().startAngle(startAngle).endAngle(endAngle).innerRadius(radius * 0.8).outerRadius(radius * 0.8);
      var maxDepth = 0;
      var path = arcs.datum(slices).selectAll('path').data(partition.nodes).enter().append('path').attr('d', arc).attr('class', function (d) {
        if (d.depth === 0) {
          return;
        }
        if (d.depth > maxDepth) maxDepth = d.depth;
        return 'slice';
      }).attr('data-test-subj', function (d) {
        if (d.name) {
          return "pieSlice-".concat(d.name.split(' ').join('-'));
        }
      }).call(self._addIdentifier, 'name').style('fill', function (d) {
        if (d.depth === 0) {
          return 'none';
        }
        return color(d.name);
      });

      // add labels
      if (showLabels) {
        var labelGroups = labels.datum(slices).selectAll('.label').data(partition.nodes);

        // create an empty quadtree to hold label positions
        var svgParentNode = svg.node().parentNode.parentNode;
        var svgBBox = {
          width: svgParentNode.clientWidth,
          height: svgParentNode.clientHeight
        };
        var labelLayout = d3__WEBPACK_IMPORTED_MODULE_0___default.a.geom.quadtree().extent([[-svgBBox.width, -svgBBox.height], [svgBBox.width, svgBBox.height]]).x(function (d) {
          return d.position.x;
        }).y(function (d) {
          return d.position.y;
        })([]);
        labelGroups.enter().append('g').attr('class', 'label').append('text').text(function (d) {
          if (d.depth === 0) {
            d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this.parentNode).remove();
            return;
          }
          if (showValues) {
            var value = _elastic_numeral__WEBPACK_IMPORTED_MODULE_3___default()(d.value / 100).format('0.[00]%');
            return "".concat(d.name, " (").concat(value, ")");
          }
          return d.name;
        }).text(function () {
          return Object(_components_labels_truncate_labels__WEBPACK_IMPORTED_MODULE_6__["truncateLabel"])(this, truncateLabelLength);
        }).attr('text-anchor', function (d) {
          var midAngle = startAngle(d) + (endAngle(d) - startAngle(d)) / 2;
          return midAngle < Math.PI ? 'start' : 'end';
        }).attr('class', 'label-text').each(function resolveConflicts(d) {
          if (d.depth === 0) return;
          var parentNode = this.parentNode;
          if (showOnlyOnLastLevel && maxDepth !== d.depth) {
            d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(parentNode).remove();
            return;
          }
          var bbox = this.getBBox();
          var pos = outerArc.centroid(d);
          var midAngle = startAngle(d) + (endAngle(d) - startAngle(d)) / 2;
          pos[1] += 4;
          pos[0] = (0.7 + d.depth / 10) * radius * (midAngle < Math.PI ? 1 : -1);
          d.position = {
            x: pos[0],
            y: pos[1],
            left: midAngle < Math.PI ? pos[0] : pos[0] - bbox.width,
            right: midAngle > Math.PI ? pos[0] + bbox.width : pos[0],
            bottom: pos[1] + 5,
            top: pos[1] - bbox.height - 5
          };
          var conflicts = [];
          labelLayout.visit(function (node) {
            if (!node.point) return;
            if (conflicts.length) return true;
            var point = node.point.position;
            var current = d.position;
            if (point) {
              var horizontalConflict = point.left < 0 && current.left < 0 || point.left > 0 && current.left > 0;
              var verticalConflict = point.top >= current.top && point.top <= current.bottom || point.top <= current.top && point.bottom >= current.top;
              if (horizontalConflict && verticalConflict) {
                point.point = node.point;
                conflicts.push(point);
              }
              return true;
            }
          });
          if (conflicts.length) {
            d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(parentNode).remove();
            return;
          }
          labelLayout.add(d);
        }).attr('x', function (d) {
          if (d.depth === 0 || !d.position) {
            return;
          }
          return d.position.x;
        }).attr('y', function (d) {
          if (d.depth === 0 || !d.position) {
            return;
          }
          return d.position.y;
        });
        labelGroups.append('polyline').attr('points', function (d) {
          if (d.depth === 0 || !d.position) {
            return;
          }
          var pos1 = outerArc.centroid(d);
          var x2 = d.position.x > 0 ? d.position.x - 10 : d.position.x + 10;
          var pos2 = [x2, d.position.y - 4];
          pos1[1] = pos2[1];
          return [arc.centroid(d), pos1, pos2];
        }).attr('class', 'label-line');
      }
      if (isTooltip) {
        path.call(tooltip.render());
      }
      return path;
    }
  }, {
    key: "_validateContainerSize",
    value: function _validateContainerSize(width, height) {
      var minWidth = 20;
      var minHeight = 20;
      if (width <= minWidth || height <= minHeight) {
        throw new _errors__WEBPACK_IMPORTED_MODULE_4__["ContainerTooSmall"]();
      }
    }

    /**
     * Renders d3 visualization
     *
     * @method draw
     * @returns {Function} Creates the pie chart
     */
  }, {
    key: "draw",
    value: function draw() {
      var self = this;
      return function (selection) {
        selection.each(function (data) {
          var slices = data.slices;
          var div = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this);
          var width = jquery__WEBPACK_IMPORTED_MODULE_2___default()(this).width();
          var height = jquery__WEBPACK_IMPORTED_MODULE_2___default()(this).height();
          if (!slices.children.length) return;
          self.convertToPercentage(slices);
          self._validateContainerSize(width, height);
          var svg = div.append('svg').attr('width', width).attr('height', height).attr('focusable', 'false').append('g').attr('transform', 'translate(' + width / 2 + ',' + height / 2 + ')');
          var path = self.addPath(width, height, svg, slices);
          self.addPathEvents(path);
          self.events.emit('rendered', {
            chart: data
          });
          return svg;
        });
      };
    }
  }]);
  return PieChart;
}(_chart__WEBPACK_IMPORTED_MODULE_5__["Chart"]);

/***/ }),

/***/ "./public/vislib/visualizations/point_series.js":
/*!******************************************************!*\
  !*** ./public/vislib/visualizations/point_series.js ***!
  \******************************************************/
/*! exports provided: PointSeries */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PointSeries", function() { return PointSeries; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _components_tooltip__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../components/tooltip */ "./public/vislib/components/tooltip/index.js");
/* harmony import */ var _chart__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./_chart */ "./public/vislib/visualizations/_chart.js");
/* harmony import */ var _time_marker__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./time_marker */ "./public/vislib/visualizations/time_marker.js");
/* harmony import */ var _point_series_series_types__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./point_series/series_types */ "./public/vislib/visualizations/point_series/series_types.js");
/* harmony import */ var _partials_touchdown_tmpl_html__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../partials/touchdown.tmpl.html */ "./public/vislib/partials/touchdown.tmpl.html");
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









var seriTypes = _point_series_series_types__WEBPACK_IMPORTED_MODULE_6__["seriesTypes"];
var touchdownTmpl = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.template(_partials_touchdown_tmpl_html__WEBPACK_IMPORTED_MODULE_7__["default"]);
/**
 * Line Chart Visualization
 *
 * @class PointSeries
 * @constructor
 * @extends Chart
 * @param handler {Object} Reference to the Handler Class Constructor
 * @param el {HTMLElement} HTML element to which the chart will be appended
 * @param chartData {Object} Elasticsearch query results for this specific chart
 */
var PointSeries = /*#__PURE__*/function (_Chart) {
  _inherits(PointSeries, _Chart);
  var _super = _createSuper(PointSeries);
  function PointSeries(handler, chartEl, chartData, deps) {
    var _this;
    _classCallCheck(this, PointSeries);
    _this = _super.call(this, handler, chartEl, chartData, deps);
    _this.deps = deps;
    _this.handler = handler;
    _this.chartData = chartData;
    _this.chartEl = chartEl;
    _this.chartConfig = _this.findChartConfig();
    _this.handler.pointSeries = _assertThisInitialized(_this);
    return _this;
  }
  _createClass(PointSeries, [{
    key: "findChartConfig",
    value: function findChartConfig() {
      var charts = this.handler.visConfig.get('charts');
      var chartIndex = this.handler.data.chartData().indexOf(this.chartData);
      return charts[chartIndex];
    }
  }, {
    key: "getSeries",
    value: function getSeries(seriesId) {
      return this.series.find(function (series) {
        return series.chartData.aggId === seriesId;
      });
    }
  }, {
    key: "addBackground",
    value: function addBackground(svg, width, height) {
      var startX = 0;
      var startY = 0;
      return svg.append('rect').attr('x', startX).attr('y', startY).attr('width', width).attr('height', height).attr('fill', 'transparent').attr('class', 'background');
    }
  }, {
    key: "addGrid",
    value: function addGrid(svg) {
      var _svg$node$getBBox = svg.node().getBBox(),
        width = _svg$node$getBBox.width,
        height = _svg$node$getBBox.height;
      return svg.append('g').attr('class', 'grid').call(this.handler.grid.draw(width, height));
    }
  }, {
    key: "addClipPath",
    value: function addClipPath(svg) {
      var _svg$node$getBBox2 = svg.node().getBBox(),
        width = _svg$node$getBBox2.width,
        height = _svg$node$getBBox2.height;
      var startX = 0;
      var startY = 0;
      this.clipPathId = 'chart-area' + lodash__WEBPACK_IMPORTED_MODULE_1___default.a.uniqueId();

      // Creating clipPath
      return svg.append('clipPath').attr('id', this.clipPathId).append('rect').attr('x', startX).attr('y', startY).attr('width', width).attr('height', height);
    }
  }, {
    key: "addEvents",
    value: function addEvents(svg) {
      var isBrushable = this.events.isBrushable();
      if (isBrushable) {
        this.events.addBrushEvent(svg);
      }
    }
  }, {
    key: "createEndZones",
    value: function createEndZones(svg) {
      var self = this;
      var xAxis = this.handler.categoryAxes[0];
      var xScale = xAxis.getScale();
      var ordered = xAxis.ordered;
      var isHorizontal = xAxis.axisConfig.isHorizontal();
      var missingMinMax = !ordered || lodash__WEBPACK_IMPORTED_MODULE_1___default.a.isUndefined(ordered.min) || lodash__WEBPACK_IMPORTED_MODULE_1___default.a.isUndefined(ordered.max);
      if (missingMinMax || ordered.endzones === false) return;
      var _svg$node$getBBox3 = svg.node().getBBox(),
        width = _svg$node$getBBox3.width,
        height = _svg$node$getBBox3.height;

      // we don't want to draw endzones over our min and max values, they
      // are still a part of the dataset. We want to start the endzones just
      // outside of them so we will use these values rather than ordered.min/max
      var oneUnit = (ordered.units || lodash__WEBPACK_IMPORTED_MODULE_1___default.a.identity)(1);
      var drawInverted = isHorizontal || xAxis.axisConfig.get('scale.inverted', false);
      var size = isHorizontal ? width : height;
      // points on this axis represent the amount of time they cover,
      // so draw the endzones at the actual time bounds
      var leftEndzone = {
        x: drawInverted ? 0 : Math.max(xScale(ordered.min), 0),
        w: drawInverted ? Math.max(xScale(ordered.min), 0) : height - Math.max(xScale(ordered.min), 0)
      };
      var expandLastBucket = xAxis.axisConfig.get('scale.expandLastBucket');
      var rightLastVal = expandLastBucket ? ordered.max : Math.min(ordered.max, lodash__WEBPACK_IMPORTED_MODULE_1___default.a.last(xAxis.values));
      var rightStart = rightLastVal + oneUnit;
      var rightEndzone = {
        x: drawInverted ? xScale(rightStart) : 0,
        w: drawInverted ? Math.max(size - xScale(rightStart), 0) : xScale(rightStart)
      };
      this.endzones = svg.selectAll('.layer').data([leftEndzone, rightEndzone]).enter().insert('g', '.brush').attr('class', 'endzone').append('rect').attr('class', 'zone').attr('x', function (d) {
        return isHorizontal ? d.x : 0;
      }).attr('y', function (d) {
        return isHorizontal ? 0 : d.x;
      }).attr('height', function (d) {
        return isHorizontal ? height : d.w;
      }).attr('width', function (d) {
        return isHorizontal ? d.w : width;
      });
      function callPlay(event) {
        var boundData = event.target.__data__;
        var mouseChartXCoord = event.clientX - self.chartEl.getBoundingClientRect().left;
        var mouseChartYCoord = event.clientY - self.chartEl.getBoundingClientRect().top;
        var wholeBucket = boundData && boundData.x != null;

        // the min and max that the endzones start in
        var min = drawInverted ? leftEndzone.w : rightEndzone.w;
        var max = drawInverted ? rightEndzone.x : leftEndzone.x;

        // bounds of the cursor to consider
        var xLeft = isHorizontal ? mouseChartXCoord : mouseChartYCoord;
        var xRight = isHorizontal ? mouseChartXCoord : mouseChartYCoord;
        if (wholeBucket) {
          xLeft = xScale(boundData.x);
          xRight = xScale(xAxis.addInterval(boundData.x));
        }
        return {
          wholeBucket: wholeBucket,
          touchdown: min > xLeft || max < xRight
        };
      }
      function textFormatter() {
        return touchdownTmpl(callPlay(d3__WEBPACK_IMPORTED_MODULE_0___default.a.event));
      }
      var endzoneTT = new _components_tooltip__WEBPACK_IMPORTED_MODULE_3__["Tooltip"]('endzones', this.handler.el, textFormatter, null);
      this.tooltips.push(endzoneTT);
      endzoneTT.order = 0;
      endzoneTT.showCondition = function inEndzone() {
        return callPlay(d3__WEBPACK_IMPORTED_MODULE_0___default.a.event).touchdown;
      };
      endzoneTT.render()(svg);
    }
  }, {
    key: "calculateRadiusLimits",
    value: function calculateRadiusLimits(data) {
      this.radii = lodash__WEBPACK_IMPORTED_MODULE_1___default()(data.series).map(function (series) {
        return lodash__WEBPACK_IMPORTED_MODULE_1___default.a.map(series.values, 'z');
      }).flattenDeep().reduce(function (result, val) {
        if (result.min > val) result.min = val;
        if (result.max < val) result.max = val;
        return result;
      }, {
        min: Infinity,
        max: -Infinity
      });
    }
  }, {
    key: "draw",
    value: function draw() {
      var self = this;
      var $elem = jquery__WEBPACK_IMPORTED_MODULE_2___default()(this.chartEl);
      var width = this.chartConfig.width = $elem.width();
      var height = this.chartConfig.height = $elem.height();
      var xScale = this.handler.categoryAxes[0].getScale();
      var addTimeMarker = this.chartConfig.addTimeMarker;
      var times = this.chartConfig.times || [];
      var div;
      var svg;
      return function (selection) {
        selection.each(function (data) {
          var el = this;
          div = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(el);
          svg = div.append('svg').attr('focusable', 'false').attr('width', width).attr('height', height);
          self.addBackground(svg, width, height);
          self.addGrid(svg);
          self.addClipPath(svg);
          self.addEvents(svg);
          self.createEndZones(svg);
          self.calculateRadiusLimits(data);
          self.series = [];
          lodash__WEBPACK_IMPORTED_MODULE_1___default.a.each(self.chartConfig.series, function (seriArgs, i) {
            if (!seriArgs.show) return;
            var SeriClass = seriTypes[seriArgs.type || self.handler.visConfig.get('chart.type')] || seriTypes.line;
            var series = new SeriClass(self.handler, svg, data.series[i], seriArgs, self.deps);
            series.events = self.events;
            svg.call(series.draw());
            self.series.push(series);
          });
          if (addTimeMarker) {
            //Domain end of 'now' will be milliseconds behind current time
            //Extend toTime by 1 minute to ensure those cases have a TimeMarker
            var toTime = new Date(xScale.domain()[1].getTime() + 60000);
            var currentTime = new Date();
            if (toTime > currentTime) {
              new _time_marker__WEBPACK_IMPORTED_MODULE_5__["TimeMarker"](times, xScale, height).render(svg);
            }
          }
          return svg;
        });
      };
    }
  }]);
  return PointSeries;
}(_chart__WEBPACK_IMPORTED_MODULE_4__["Chart"]);

/***/ }),

/***/ "./public/vislib/visualizations/point_series/_point_series.js":
/*!********************************************************************!*\
  !*** ./public/vislib/visualizations/point_series/_point_series.js ***!
  \********************************************************************/
/*! exports provided: PointSeries */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PointSeries", function() { return PointSeries; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui_lib_services__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui/lib/services */ "@elastic/eui/lib/services");
/* harmony import */ var _elastic_eui_lib_services__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui_lib_services__WEBPACK_IMPORTED_MODULE_1__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it["return"] != null) it["return"](); } finally { if (didErr) throw err; } } }; }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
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



var thresholdLineDefaults = {
  show: false,
  value: 10,
  width: 1,
  style: 'full',
  color: Object(_elastic_eui_lib_services__WEBPACK_IMPORTED_MODULE_1__["euiPaletteColorBlind"])()[9]
};
var PointSeries = /*#__PURE__*/function () {
  function PointSeries(handler, seriesEl, seriesData, seriesConfig) {
    _classCallCheck(this, PointSeries);
    this.handler = handler;
    this.baseChart = handler.pointSeries;
    this.chartEl = seriesEl;
    this.chartData = seriesData;
    this.seriesConfig = seriesConfig;
    this.thresholdLineOptions = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.defaults(handler.visConfig.get('thresholdLine', {}), thresholdLineDefaults);
  }
  _createClass(PointSeries, [{
    key: "getGroupedCount",
    value: function getGroupedCount() {
      var _this = this;
      var stacks = [];
      return this.baseChart.chartConfig.series.reduce(function (sum, series) {
        var valueAxis = series.valueAxis || _this.baseChart.handler.valueAxes[0].id;
        var isStacked = series.mode === 'stacked';
        var isHistogram = series.type === 'histogram';
        if (!isHistogram) return sum;
        if (isStacked && stacks.includes(valueAxis)) return sum;
        if (isStacked) stacks.push(valueAxis);
        return sum + 1;
      }, 0);
    }
  }, {
    key: "getGroupedNum",
    value: function getGroupedNum(seriesId) {
      var i = 0;
      var stacks = [];
      var _iterator = _createForOfIteratorHelper(this.baseChart.chartConfig.series),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var seri = _step.value;
          var valueAxis = seri.valueAxis || this.baseChart.handler.valueAxes[0].id;
          var isStacked = seri.mode === 'stacked';
          if (!isStacked) {
            if (seri.data.rawId === seriesId) return i;
            i++;
          } else {
            if (!(valueAxis in stacks)) stacks[valueAxis] = i++;
            if (seri.data.rawId === seriesId) return stacks[valueAxis];
          }
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      return 0;
    }
  }, {
    key: "getValueAxis",
    value: function getValueAxis() {
      var _this2 = this;
      return lodash__WEBPACK_IMPORTED_MODULE_0___default.a.find(this.handler.valueAxes, function (axis) {
        return axis.axisConfig.get('id') === _this2.seriesConfig.valueAxis;
      }) || this.handler.valueAxes[0];
    }
  }, {
    key: "getCategoryAxis",
    value: function getCategoryAxis() {
      var _this3 = this;
      return lodash__WEBPACK_IMPORTED_MODULE_0___default.a.find(this.handler.categoryAxes, function (axis) {
        return axis.axisConfig.get('id') === _this3.seriesConfig.categoryAxis;
      }) || this.handler.categoryAxes[0];
    }
  }, {
    key: "addCircleEvents",
    value: function addCircleEvents(element) {
      var events = this.events;
      if (this.handler.visConfig.get('enableHover')) {
        var hover = events.addHoverEvent();
        var mouseout = events.addMouseoutEvent();
        element.call(hover).call(mouseout);
      }
      var click = events.addClickEvent();
      return element.call(click);
    }
  }, {
    key: "addThresholdLine",
    value: function addThresholdLine(svgElem) {
      var chartData = this.chartData;
      var isHorizontal = this.getCategoryAxis().axisConfig.isHorizontal();
      var valueAxisDomain = this.getValueAxis().axisScale.getDomain(chartData.values.length);
      var yScale = this.getValueAxis().getScale();
      var svgParentWidth = svgElem[0][0].attributes.width.value;
      var svgParentHeight = svgElem[0][0].attributes.height.value;
      var thresholdLineWidth = this.thresholdLineOptions.width;
      var thresholdLineStyle = '0';
      if (this.thresholdLineOptions.style === 'dashed') {
        thresholdLineStyle = '10,5';
      } else if (this.thresholdLineOptions.style === 'dot-dashed') {
        thresholdLineStyle = '20,5,5,5';
      }
      var thresholdValue = this.thresholdLineOptions.value;
      var lineColor = this.thresholdLineOptions.color;
      function y(y) {
        return yScale(y);
      }
      if (valueAxisDomain && valueAxisDomain[0] <= thresholdValue && valueAxisDomain[1] >= thresholdValue) {
        svgElem.append('line').attr('x1', isHorizontal ? 0 : y(thresholdValue)).attr('y1', isHorizontal ? y(thresholdValue) : 0).attr('x2', isHorizontal ? svgParentWidth : y(thresholdValue)).attr('y2', isHorizontal ? y(thresholdValue) : svgParentHeight).attr('stroke-width', thresholdLineWidth).attr('stroke-dasharray', thresholdLineStyle).attr('stroke', lineColor);
      }
    }
  }]);
  return PointSeries;
}();

/***/ }),

/***/ "./public/vislib/visualizations/point_series/area_chart.js":
/*!*****************************************************************!*\
  !*** ./public/vislib/visualizations/point_series/area_chart.js ***!
  \*****************************************************************/
/*! exports provided: AreaChart */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AreaChart", function() { return AreaChart; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _point_series__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./_point_series */ "./public/vislib/visualizations/point_series/_point_series.js");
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





var defaults = {
  mode: 'normal',
  showCircles: true,
  radiusRatio: 9,
  showLines: true,
  interpolate: 'linear',
  color: undefined,
  fillColor: undefined
};
/**
 * Area chart visualization
 *
 * @class AreaChart
 * @constructor
 * @extends Chart
 * @param handler {Object} Reference to the Handler Class Constructor
 * @param el {HTMLElement} HTML element to which the chart will be appended
 * @param chartData {Object} Elasticsearch query results for this specific
 * chart
 */
var AreaChart = /*#__PURE__*/function (_PointSeries) {
  _inherits(AreaChart, _PointSeries);
  var _super = _createSuper(AreaChart);
  function AreaChart(handler, chartEl, chartData, seriesConfigArgs, deps) {
    var _this;
    _classCallCheck(this, AreaChart);
    _this = _super.call(this, handler, chartEl, chartData, seriesConfigArgs, deps);
    _this.seriesConfig = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.defaults(seriesConfigArgs || {}, defaults);
    _this.isOverlapping = _this.seriesConfig.mode !== 'stacked';
    if (_this.isOverlapping) {
      // Default opacity should return to 0.6 on mouseout
      var defaultOpacity = 0.6;
      _this.seriesConfig.defaultOpacity = defaultOpacity;
      handler.highlight = function (element) {
        var label = this.getAttribute('data-label');
        if (!label) return;
        var highlightOpacity = 0.8;
        var highlightElements = jquery__WEBPACK_IMPORTED_MODULE_2___default()('[data-label]', element.parentNode).filter(function (els, el) {
          return "".concat(jquery__WEBPACK_IMPORTED_MODULE_2___default()(el).data('label')) === label;
        });
        jquery__WEBPACK_IMPORTED_MODULE_2___default()('[data-label]', element.parentNode).not(highlightElements).css('opacity', defaultOpacity / 2); // half of the default opacity
        highlightElements.css('opacity', highlightOpacity);
      };
      handler.unHighlight = function (element) {
        jquery__WEBPACK_IMPORTED_MODULE_2___default()('[data-label]', element).css('opacity', defaultOpacity);

        //The legend should keep max opacity
        jquery__WEBPACK_IMPORTED_MODULE_2___default()('[data-label]', jquery__WEBPACK_IMPORTED_MODULE_2___default()(element).siblings()).css('opacity', 1);
      };
    }
    return _this;
  }
  _createClass(AreaChart, [{
    key: "addPath",
    value: function addPath(svg, data) {
      var ordered = this.handler.data.get('ordered');
      var isTimeSeries = ordered && ordered.date;
      var isOverlapping = this.isOverlapping;
      var color = this.handler.data.getColorFunc();
      var xScale = this.getCategoryAxis().getScale();
      var yScale = this.getValueAxis().getScale();
      var interpolate = this.seriesConfig.interpolate;
      var isHorizontal = this.getCategoryAxis().axisConfig.isHorizontal();

      // Data layers
      var layer = svg.append('g').attr('class', function (d, i) {
        return 'series series-' + i;
      });

      // Append path
      var path = layer.append('path').attr('data-label', data.label).style('fill', function () {
        return color(data.label);
      }).style('stroke', function () {
        return color(data.label);
      }).classed('visAreaChart__overlapArea', function () {
        return isOverlapping;
      }).attr('clip-path', 'url(#' + this.baseChart.clipPathId + ')');
      function x(d) {
        if (isTimeSeries) {
          return xScale(d.x);
        }
        return xScale(d.x) + xScale.rangeBand() / 2;
      }
      function y1(d) {
        var y0 = d.y0 || 0;
        var y = d.y || 0;
        return yScale(y0 + y);
      }
      function y0(d) {
        var y0 = d.y0 || 0;
        return yScale(y0);
      }
      function getArea() {
        if (isHorizontal) {
          return d3__WEBPACK_IMPORTED_MODULE_0___default.a.svg.area().x(x).y0(y0).y1(y1);
        } else {
          return d3__WEBPACK_IMPORTED_MODULE_0___default.a.svg.area().y(x).x0(y0).x1(y1);
        }
      }

      // update
      path.attr('d', function () {
        var area = getArea().defined(function (d) {
          return !lodash__WEBPACK_IMPORTED_MODULE_1___default.a.isNull(d.y);
        }).interpolate(interpolate);
        return area(data.values);
      }).style('stroke-width', '1px');
      return path;
    }

    /**
     * Adds SVG circles to area chart
     *
     * @method addCircles
     * @param svg {HTMLElement} SVG to which circles are appended
     * @param data {Array} Chart data array
     * @returns {D3.UpdateSelection} SVG with circles added
     */
  }, {
    key: "addCircles",
    value: function addCircles(svg, data) {
      var color = this.handler.data.getColorFunc();
      var xScale = this.getCategoryAxis().getScale();
      var yScale = this.getValueAxis().getScale();
      var ordered = this.handler.data.get('ordered');
      var circleRadius = 12;
      var circleStrokeWidth = 0;
      var tooltip = this.baseChart.tooltip;
      var isTooltip = this.handler.visConfig.get('tooltip.show');
      var isOverlapping = this.isOverlapping;
      var isHorizontal = this.getCategoryAxis().axisConfig.isHorizontal();
      var layer = svg.append('g').attr('class', 'points area').attr('clip-path', 'url(#' + this.baseChart.clipPathId + ')');

      // append the circles
      var circles = layer.selectAll('circles').data(function appendData() {
        return data.values.filter(function isZeroOrNull(d) {
          return d.y !== 0 && !lodash__WEBPACK_IMPORTED_MODULE_1___default.a.isNull(d.y);
        });
      });

      // exit
      circles.exit().remove();

      // enter
      circles.enter().append('circle').attr('data-label', data.label).attr('stroke', function () {
        return color(data.label);
      }).attr('fill', 'transparent').attr('stroke-width', circleStrokeWidth);
      function cx(d) {
        if (ordered && ordered.date) {
          return xScale(d.x);
        }
        return xScale(d.x) + xScale.rangeBand() / 2;
      }
      function cy(d) {
        var y = d.y || 0;
        if (isOverlapping) {
          return yScale(y);
        }
        return yScale(d.y0 + y);
      }

      // update
      circles.attr('cx', isHorizontal ? cx : cy).attr('cy', isHorizontal ? cy : cx).attr('r', circleRadius);

      // Add tooltip
      if (isTooltip) {
        circles.call(tooltip.render());
      }
      return circles;
    }
  }, {
    key: "addPathEvents",
    value: function addPathEvents(path) {
      var events = this.events;
      if (this.handler.visConfig.get('enableHover')) {
        var hover = events.addHoverEvent();
        var mouseout = events.addMouseoutEvent();
        path.call(hover).call(mouseout);
      }
    }

    /**
     * Renders d3 visualization
     *
     * @method draw
     * @returns {Function} Creates the area chart
     */
  }, {
    key: "draw",
    value: function draw() {
      var self = this;
      return function (selection) {
        selection.each(function () {
          var svg = self.chartEl.append('g');
          svg.data([self.chartData]);
          var path = self.addPath(svg, self.chartData);
          self.addPathEvents(path);
          var circles = self.addCircles(svg, self.chartData);
          self.addCircleEvents(circles);
          if (self.thresholdLineOptions.show) {
            self.addThresholdLine(self.chartEl);
          }
          self.events.emit('rendered', {
            chart: self.chartData
          });
          return svg;
        });
      };
    }
  }]);
  return AreaChart;
}(_point_series__WEBPACK_IMPORTED_MODULE_3__["PointSeries"]);

/***/ }),

/***/ "./public/vislib/visualizations/point_series/column_chart.js":
/*!*******************************************************************!*\
  !*** ./public/vislib/visualizations/point_series/column_chart.js ***!
  \*******************************************************************/
/*! exports provided: ColumnChart */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ColumnChart", function() { return ColumnChart; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _elastic_eui_lib_services__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @elastic/eui/lib/services */ "@elastic/eui/lib/services");
/* harmony import */ var _elastic_eui_lib_services__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui_lib_services__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _point_series__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./_point_series */ "./public/vislib/visualizations/point_series/_point_series.js");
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





var defaults = {
  mode: 'normal',
  showTooltip: true,
  color: undefined,
  fillColor: undefined,
  showLabel: true
};

/**
 * Histogram intervals are not always equal widths, e.g, monthly time intervals.
 * It is more visually appealing to vary bar width so that gutter width is constant.
 */
function datumWidth(defaultWidth, datum, nextDatum, scale, gutterWidth) {
  var groupCount = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : 1;
  var datumWidth = defaultWidth;
  if (nextDatum) {
    datumWidth = (scale(nextDatum.x) - scale(datum.x) - gutterWidth) / groupCount;
    // To handle data-sets with holes, do not let width be larger than default.
    if (datumWidth > defaultWidth) {
      datumWidth = defaultWidth;
    }
  }
  return datumWidth;
}

/**
 * Vertical Bar Chart Visualization: renders vertical and/or stacked bars
 *
 * @class ColumnChart
 * @constructor
 * @extends Chart
 * @param handler {Object} Reference to the Handler Class Constructor
 * @param el {HTMLElement} HTML element to which the chart will be appended
 * @param chartData {Object} Elasticsearch query results for this specific chart
 */
var ColumnChart = /*#__PURE__*/function (_PointSeries) {
  _inherits(ColumnChart, _PointSeries);
  var _super = _createSuper(ColumnChart);
  function ColumnChart(handler, chartEl, chartData, seriesConfigArgs, deps) {
    var _this;
    _classCallCheck(this, ColumnChart);
    _this = _super.call(this, handler, chartEl, chartData, seriesConfigArgs, deps);
    _this.seriesConfig = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.defaults(seriesConfigArgs || {}, defaults);
    _this.labelOptions = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.defaults(handler.visConfig.get('labels', {}), defaults.showLabel);
    return _this;
  }
  _createClass(ColumnChart, [{
    key: "addBars",
    value: function addBars(svg, data) {
      var self = this;
      var color = this.handler.data.getColorFunc();
      var tooltip = this.baseChart.tooltip;
      var isTooltip = this.handler.visConfig.get('tooltip.show');
      var layer = svg.append('g').attr('class', 'series histogram').attr('clip-path', 'url(#' + this.baseChart.clipPathId + ')');
      var bars = layer.selectAll('rect').data(data.values.filter(function (d) {
        return !lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isNull(d.y);
      }));
      bars.exit().remove();
      bars.enter().append('rect').attr('data-label', data.label).attr('fill', function () {
        return color(data.label);
      }).attr('stroke', function () {
        return color(data.label);
      });
      self.updateBars(bars);

      // Add tooltip
      if (isTooltip) {
        bars.call(tooltip.render());
      }
      return bars;
    }

    /**
     * Determines whether bars are grouped or stacked and updates the D3
     * selection
     *
     * @method updateBars
     * @param bars {D3.UpdateSelection} SVG with rect added
     * @returns {D3.UpdateSelection}
     */
  }, {
    key: "updateBars",
    value: function updateBars(bars) {
      if (this.seriesConfig.mode === 'stacked') {
        return this.addStackedBars(bars);
      }
      return this.addGroupedBars(bars);
    }

    /**
     * Adds stacked bars to column chart visualization
     *
     * @method addStackedBars
     * @param bars {D3.UpdateSelection} SVG with rect added
     * @returns {D3.UpdateSelection}
     */
  }, {
    key: "addStackedBars",
    value: function addStackedBars(bars) {
      var xScale = this.getCategoryAxis().getScale();
      var yScale = this.getValueAxis().getScale();
      var isHorizontal = this.getCategoryAxis().axisConfig.isHorizontal();
      var isTimeScale = this.getCategoryAxis().axisConfig.isTimeDomain();
      var isLabels = this.labelOptions.show;
      var yMin = yScale.domain()[0];
      var gutterSpacingPercentage = 0.15;
      var chartData = this.chartData;
      var getGroupedNum = this.getGroupedNum.bind(this);
      var groupCount = this.getGroupedCount();
      var barWidth;
      var gutterWidth;
      if (isTimeScale) {
        var _this$handler$data$ge = this.handler.data.get('ordered'),
          min = _this$handler$data$ge.min,
          interval = _this$handler$data$ge.interval;
        var intervalWidth = xScale(min + interval) - xScale(min);
        intervalWidth = Math.abs(intervalWidth);
        gutterWidth = intervalWidth * gutterSpacingPercentage;
        barWidth = (intervalWidth - gutterWidth) / groupCount;
      }
      function x(d, i) {
        var groupNum = getGroupedNum(d.seriesId);
        if (isTimeScale) {
          return xScale(d.x) + datumWidth(barWidth, d, bars.data()[i + 1], xScale, gutterWidth, groupCount) * groupNum;
        }
        return xScale(d.x) + xScale.rangeBand() / groupCount * groupNum;
      }
      function y(d) {
        if (isHorizontal && d.y < 0 || !isHorizontal && d.y > 0) {
          return yScale(d.y0);
        }
        return yScale(d.y0 + d.y);
      }
      function labelX(d, i) {
        return x(d, i) + widthFunc(d, i) / 2;
      }
      function labelY(d) {
        return y(d) + heightFunc(d) / 2;
      }
      function labelDisplay(d, i) {
        if (isHorizontal && this.getBBox().width > widthFunc(d, i)) return 'none';
        if (!isHorizontal && this.getBBox().width > heightFunc(d)) return 'none';
        if (isHorizontal && this.getBBox().height > heightFunc(d)) return 'none';
        if (!isHorizontal && this.getBBox().height > widthFunc(d, i)) return 'none';
        return 'block';
      }
      function widthFunc(d, i) {
        if (isTimeScale) {
          return datumWidth(barWidth, d, bars.data()[i + 1], xScale, gutterWidth, groupCount);
        }
        return xScale.rangeBand() / groupCount;
      }
      function heightFunc(d) {
        // for split bars or for one series,
        // last series will have d.y0 = 0
        if (d.y0 === 0 && yMin > 0) {
          return yScale(yMin) - yScale(d.y);
        }
        return Math.abs(yScale(d.y0) - yScale(d.y0 + d.y));
      }
      function formatValue(d) {
        return chartData.yAxisFormatter(d.y);
      }

      // update
      bars.attr('x', isHorizontal ? x : y).attr('width', isHorizontal ? widthFunc : heightFunc).attr('y', isHorizontal ? y : x).attr('height', isHorizontal ? heightFunc : widthFunc);
      var layer = d3__WEBPACK_IMPORTED_MODULE_1___default.a.select(bars[0].parentNode);
      var barLabels = layer.selectAll('text').data(chartData.values.filter(function (d) {
        return !lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isNull(d.y);
      }));
      if (isLabels) {
        var colorFunc = this.handler.data.getColorFunc();
        var d3Color = d3__WEBPACK_IMPORTED_MODULE_1___default.a.rgb(colorFunc(chartData.label));
        var labelClass;
        if (Object(_elastic_eui_lib_services__WEBPACK_IMPORTED_MODULE_2__["isColorDark"])(d3Color.r, d3Color.g, d3Color.b)) {
          labelClass = 'visColumnChart__bar-label--light';
        } else {
          labelClass = 'visColumnChart__bar-label--dark';
        }
        barLabels.enter().append('text').text(formatValue).attr('class', "visColumnChart__barLabel visColumnChart__barLabel--stack ".concat(labelClass)).attr('x', isHorizontal ? labelX : labelY).attr('y', isHorizontal ? labelY : labelX)

        // display must apply last, because labelDisplay decision it based
        // on text bounding box which depends on actual applied style.
        .attr('display', labelDisplay);
      }
      return bars;
    }

    /**
     * Adds grouped bars to column chart visualization
     *
     * @method addGroupedBars
     * @param bars {D3.UpdateSelection} SVG with rect added
     * @returns {D3.UpdateSelection}
     */
  }, {
    key: "addGroupedBars",
    value: function addGroupedBars(bars) {
      var xScale = this.getCategoryAxis().getScale();
      var yScale = this.getValueAxis().getScale();
      var chartData = this.chartData;
      var groupCount = this.getGroupedCount();
      var gutterSpacingPercentage = 0.15;
      var isTimeScale = this.getCategoryAxis().axisConfig.isTimeDomain();
      var isHorizontal = this.getCategoryAxis().axisConfig.isHorizontal();
      var isLogScale = this.getValueAxis().axisConfig.isLogScale();
      var isLabels = this.labelOptions.show;
      var getGroupedNum = this.getGroupedNum.bind(this);
      var barWidth;
      var gutterWidth;
      if (isTimeScale) {
        var _this$handler$data$ge2 = this.handler.data.get('ordered'),
          min = _this$handler$data$ge2.min,
          interval = _this$handler$data$ge2.interval;
        var intervalWidth = xScale(min + interval) - xScale(min);
        intervalWidth = Math.abs(intervalWidth);
        gutterWidth = intervalWidth * gutterSpacingPercentage;
        barWidth = (intervalWidth - gutterWidth) / groupCount;
      }
      function x(d, i) {
        var groupNum = getGroupedNum(d.seriesId);
        if (isTimeScale) {
          return xScale(d.x) + datumWidth(barWidth, d, bars.data()[i + 1], xScale, gutterWidth, groupCount) * groupNum;
        }
        return xScale(d.x) + xScale.rangeBand() / groupCount * groupNum;
      }
      function y(d) {
        if (isHorizontal && d.y < 0 || !isHorizontal && d.y > 0) {
          return yScale(0);
        }
        return yScale(d.y);
      }
      function labelX(d, i) {
        return x(d, i) + widthFunc(d, i) / 2;
      }
      function labelY(d) {
        if (isHorizontal) {
          return d.y >= 0 ? y(d) - 4 : y(d) + heightFunc(d) + this.getBBox().height;
        }
        return d.y >= 0 ? y(d) + heightFunc(d) + 4 : y(d) - this.getBBox().width - 4;
      }
      function labelDisplay(d, i) {
        if (isHorizontal && this.getBBox().width > widthFunc(d, i)) {
          return 'none';
        }
        if (!isHorizontal && this.getBBox().height > widthFunc(d)) {
          return 'none';
        }
        return 'block';
      }
      function widthFunc(d, i) {
        if (isTimeScale) {
          return datumWidth(barWidth, d, bars.data()[i + 1], xScale, gutterWidth, groupCount);
        }
        return xScale.rangeBand() / groupCount;
      }
      function heightFunc(d) {
        var baseValue = isLogScale ? 1 : 0;
        return Math.abs(yScale(baseValue) - yScale(d.y));
      }
      function formatValue(d) {
        return chartData.yAxisFormatter(d.y);
      }

      // update
      bars.attr('x', isHorizontal ? x : y).attr('width', isHorizontal ? widthFunc : heightFunc).attr('y', isHorizontal ? y : x).attr('height', isHorizontal ? heightFunc : widthFunc);
      var layer = d3__WEBPACK_IMPORTED_MODULE_1___default.a.select(bars[0].parentNode);
      var barLabels = layer.selectAll('text').data(chartData.values.filter(function (d) {
        return !lodash__WEBPACK_IMPORTED_MODULE_0___default.a.isNull(d.y);
      }));
      barLabels.exit().remove();
      if (isLabels) {
        var labelColor = this.handler.data.getColorFunc()(chartData.label);
        barLabels.enter().append('text').text(formatValue).attr('class', 'visColumnChart__barLabel').attr('x', isHorizontal ? labelX : labelY).attr('y', isHorizontal ? labelY : labelX).attr('dominant-baseline', isHorizontal ? 'auto' : 'central').attr('text-anchor', isHorizontal ? 'middle' : 'start').attr('fill', labelColor)

        // display must apply last, because labelDisplay decision it based
        // on text bounding box which depends on actual applied style.
        .attr('display', labelDisplay);
      }
      return bars;
    }

    /**
     * Renders d3 visualization
     *
     * @method draw
     * @returns {Function} Creates the vertical bar chart
     */
  }, {
    key: "draw",
    value: function draw() {
      var self = this;
      return function (selection) {
        selection.each(function () {
          var svg = self.chartEl.append('g');
          svg.data([self.chartData]);
          var bars = self.addBars(svg, self.chartData);
          self.addCircleEvents(bars);
          if (self.thresholdLineOptions.show) {
            self.addThresholdLine(self.chartEl);
          }
          self.events.emit('rendered', {
            chart: self.chartData
          });
          return svg;
        });
      };
    }
  }]);
  return ColumnChart;
}(_point_series__WEBPACK_IMPORTED_MODULE_3__["PointSeries"]);

/***/ }),

/***/ "./public/vislib/visualizations/point_series/heatmap_chart.js":
/*!********************************************************************!*\
  !*** ./public/vislib/visualizations/point_series/heatmap_chart.js ***!
  \********************************************************************/
/*! exports provided: HeatmapChart */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HeatmapChart", function() { return HeatmapChart; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! moment */ "moment");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _point_series__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./_point_series */ "./public/vislib/visualizations/point_series/_point_series.js");
/* harmony import */ var _charts_public__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../../charts/public */ "plugin/charts/public");
/* harmony import */ var _charts_public__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_charts_public__WEBPACK_IMPORTED_MODULE_4__);
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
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






var defaults = {
  color: undefined,
  // todo
  fillColor: undefined // todo
};
/**
 * Line Chart Visualization
 *
 * @class HeatmapChart
 * @constructor
 * @extends Chart
 * @param handler {Object} Reference to the Handler Class Constructor
 * @param el {HTMLElement} HTML element to which the chart will be appended
 * @param chartData {Object} Elasticsearch query results for this specific chart
 */
var HeatmapChart = /*#__PURE__*/function (_PointSeries) {
  _inherits(HeatmapChart, _PointSeries);
  var _super = _createSuper(HeatmapChart);
  function HeatmapChart(handler, chartEl, chartData, seriesConfigArgs, deps) {
    var _this;
    _classCallCheck(this, HeatmapChart);
    _this = _super.call(this, handler, chartEl, chartData, seriesConfigArgs, deps);
    _this.seriesConfig = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.defaults(seriesConfigArgs || {}, defaults);
    _this.handler.visConfig.set('legend', {
      labels: _this.getHeatmapLabels(_this.handler.visConfig),
      colors: _this.getHeatmapColors(_this.handler.visConfig)
    });
    var colors = _this.handler.visConfig.get('legend.colors', null);
    if (colors) {
      _this.handler.vis.uiState.setSilent('vis.defaultColors', null);
      _this.handler.vis.uiState.setSilent('vis.defaultColors', colors);
    }
    return _this;
  }
  _createClass(HeatmapChart, [{
    key: "getHeatmapLabels",
    value: function getHeatmapLabels(cfg) {
      var percentageMode = cfg.get('percentageMode');
      var colorsNumber = cfg.get('colorsNumber');
      var colorsRange = cfg.get('colorsRange');
      var zAxisConfig = this.getValueAxis().axisConfig;
      var zAxisFormatter = zAxisConfig.get('labels.axisFormatter');
      var zScale = this.getValueAxis().getScale();
      var _zScale$domain = zScale.domain(),
        _zScale$domain2 = _slicedToArray(_zScale$domain, 2),
        min = _zScale$domain2[0],
        max = _zScale$domain2[1];
      var labels = [];
      var maxColorCnt = 10;
      if (cfg.get('setColorRange')) {
        colorsRange.forEach(function (range) {
          var from = isFinite(range.from) ? zAxisFormatter(range.from) : range.from;
          var to = isFinite(range.to) ? zAxisFormatter(range.to) : range.to;
          labels.push("".concat(from, " - ").concat(to));
        });
      } else {
        if (max === min) {
          return [min.toString()];
        }
        for (var i = 0; i < colorsNumber; i++) {
          var label = void 0;
          var val = i / colorsNumber;
          var nextVal = (i + 1) / colorsNumber;
          if (percentageMode) {
            val = Math.ceil(val * 100);
            nextVal = Math.ceil(nextVal * 100);
            label = "".concat(val, "% - ").concat(nextVal, "%");
          } else {
            val = val * (max - min) + min;
            nextVal = nextVal * (max - min) + min;
            if (max - min > maxColorCnt) {
              var valInt = Math.ceil(val);
              if (i === 0) {
                val = valInt === val ? val : valInt - 1;
              } else {
                val = valInt;
              }
              nextVal = Math.ceil(nextVal);
            }
            if (isFinite(val)) val = zAxisFormatter(val);
            if (isFinite(nextVal)) nextVal = zAxisFormatter(nextVal);
            label = "".concat(val, " - ").concat(nextVal);
          }
          labels.push(label);
        }
      }
      return labels;
    }
  }, {
    key: "getHeatmapColors",
    value: function getHeatmapColors(cfg) {
      var invertColors = cfg.get('invertColors');
      var colorSchema = cfg.get('colorSchema');
      var labels = this.getHeatmapLabels(cfg);
      var colors = {};
      for (var i in labels) {
        if (labels[i]) {
          var val = invertColors ? 1 - i / labels.length : i / labels.length;
          colors[labels[i]] = Object(_charts_public__WEBPACK_IMPORTED_MODULE_4__["getHeatmapColors"])(val, colorSchema);
        }
      }
      return colors;
    }
  }, {
    key: "addSquares",
    value: function addSquares(svg, data) {
      var xScale = this.getCategoryAxis().getScale();
      var yScale = this.handler.categoryAxes[1].getScale();
      var zScale = this.getValueAxis().getScale();
      var tooltip = this.baseChart.tooltip;
      var isTooltip = this.handler.visConfig.get('tooltip.show');
      var isHorizontal = this.getCategoryAxis().axisConfig.isHorizontal();
      var colorsNumber = this.handler.visConfig.get('colorsNumber');
      var setColorRange = this.handler.visConfig.get('setColorRange');
      var colorsRange = this.handler.visConfig.get('colorsRange');
      var color = this.handler.data.getColorFunc();
      var labels = this.handler.visConfig.get('legend.labels');
      var zAxisConfig = this.getValueAxis().axisConfig;
      var zAxisFormatter = zAxisConfig.get('labels.axisFormatter');
      var showLabels = zAxisConfig.get('labels.show');
      var overwriteLabelColor = zAxisConfig.get('labels.overwriteColor', false);
      var layer = svg.append('g').attr('class', 'series');
      var squares = layer.selectAll('g.square').data(data.values);
      squares.exit().remove();
      var barWidth;
      if (this.getCategoryAxis().axisConfig.isTimeDomain()) {
        var _this$handler$data$ge = this.handler.data.get('ordered'),
          _min = _this$handler$data$ge.min,
          interval = _this$handler$data$ge.interval;
        var start = _min;
        var end = moment__WEBPACK_IMPORTED_MODULE_1___default()(_min).add(interval).valueOf();
        barWidth = xScale(end) - xScale(start);
        if (!isHorizontal) barWidth *= -1;
      }
      function x(d) {
        return xScale(d.x);
      }
      function y(d) {
        return yScale(d.series);
      }
      var _zScale$domain3 = zScale.domain(),
        _zScale$domain4 = _slicedToArray(_zScale$domain3, 2),
        min = _zScale$domain4[0],
        max = _zScale$domain4[1];
      function getColorBucket(d) {
        var val = 0;
        if (setColorRange && colorsRange.length) {
          var bucket = lodash__WEBPACK_IMPORTED_MODULE_0___default.a.find(colorsRange, function (range) {
            return range.from <= d.y && range.to > d.y;
          });
          return bucket ? colorsRange.indexOf(bucket) : -1;
        } else {
          if (isNaN(min) || isNaN(max)) {
            val = colorsNumber - 1;
          } else if (min === max) {
            val = 0;
          } else {
            val = (d.y - min) / (max - min); /* get val from 0 - 1 */
            val = Math.min(colorsNumber - 1, Math.floor(val * colorsNumber));
          }
        }
        if (d.y == null) {
          return -1;
        }
        return !isNaN(val) ? val : -1;
      }
      function label(d) {
        var colorBucket = getColorBucket(d);
        // colorBucket id should always GTE 0
        if (colorBucket < 0) d.hide = true;
        return labels[colorBucket];
      }
      function z(d) {
        if (label(d) === '') return 'transparent';
        return color(label(d));
      }
      var squareWidth = barWidth || xScale.rangeBand();
      var squareHeight = yScale.rangeBand();
      squares.enter().append('g').attr('class', 'square');
      squares.append('rect').attr('x', x).attr('width', squareWidth).attr('y', y).attr('height', squareHeight).attr('data-label', label).attr('fill', z).attr('style', 'cursor: pointer; stroke: black; stroke-width: 0.1px').style('display', function (d) {
        return d.hide ? 'none' : 'initial';
      });

      // todo: verify that longest label is not longer than the barwidth
      // or barwidth is not smaller than textheight (and vice versa)
      //
      if (showLabels) {
        var rotate = zAxisConfig.get('labels.rotate');
        var rotateRad = rotate * Math.PI / 180;
        var cellPadding = 5;
        var maxLength = Math.min(Math.abs(squareWidth / Math.cos(rotateRad)), Math.abs(squareHeight / Math.sin(rotateRad))) - cellPadding;
        var maxHeight = Math.min(Math.abs(squareWidth / Math.sin(rotateRad)), Math.abs(squareHeight / Math.cos(rotateRad))) - cellPadding;
        var labelColor;
        if (overwriteLabelColor) {
          // If overwriteLabelColor is true, use the manual specified color
          labelColor = zAxisConfig.get('labels.color');
        } else {
          // Otherwise provide a function that will calculate a light or dark color
          labelColor = function labelColor(d) {
            var bgColor = z(d);
            var color = /rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/.exec(bgColor);
            return color && Object(_elastic_eui__WEBPACK_IMPORTED_MODULE_2__["isColorDark"])(parseInt(color[1]), parseInt(color[2]), parseInt(color[3])) ? '#FFF' : '#222';
          };
        }
        var hiddenLabels = false;
        squares.append('text').text(function (d) {
          return zAxisFormatter(d.y);
        }).style('display', function (d) {
          var textLength = this.getBBox().width;
          var textHeight = this.getBBox().height;
          var textTooLong = textLength > maxLength;
          var textTooWide = textHeight > maxHeight;
          if (!d.hide && (textTooLong || textTooWide)) {
            hiddenLabels = true;
          }
          return d.hide || textTooLong || textTooWide ? 'none' : 'initial';
        }).style('dominant-baseline', 'central').style('text-anchor', 'middle').style('fill', labelColor).attr('x', function (d) {
          var center = x(d) + squareWidth / 2;
          return center;
        }).attr('y', function (d) {
          var center = y(d) + squareHeight / 2;
          return center;
        }).attr('transform', function (d) {
          var horizontalCenter = x(d) + squareWidth / 2;
          var verticalCenter = y(d) + squareHeight / 2;
          return "rotate(".concat(rotate, ",").concat(horizontalCenter, ",").concat(verticalCenter, ")");
        });
        if (hiddenLabels) {
          this.baseChart.handler.alerts.show('Some labels were hidden due to size constraints');
        }
      }
      if (isTooltip) {
        squares.call(tooltip.render());
      }
      return squares.selectAll('rect');
    }

    /**
     * Renders d3 visualization
     *
     * @method draw
     * @returns {Function} Creates the line chart
     */
  }, {
    key: "draw",
    value: function draw() {
      var self = this;
      return function (selection) {
        selection.each(function () {
          var svg = self.chartEl.append('g');
          svg.data([self.chartData]);
          var squares = self.addSquares(svg, self.chartData);
          self.addCircleEvents(squares);
          self.events.emit('rendered', {
            chart: self.chartData
          });
          return svg;
        });
      };
    }
  }]);
  return HeatmapChart;
}(_point_series__WEBPACK_IMPORTED_MODULE_3__["PointSeries"]);

/***/ }),

/***/ "./public/vislib/visualizations/point_series/line_chart.js":
/*!*****************************************************************!*\
  !*** ./public/vislib/visualizations/point_series/line_chart.js ***!
  \*****************************************************************/
/*! exports provided: LineChart */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "LineChart", function() { return LineChart; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _point_series__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./_point_series */ "./public/vislib/visualizations/point_series/_point_series.js");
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




var defaults = {
  mode: 'normal',
  showCircles: true,
  radiusRatio: 9,
  showLines: true,
  interpolate: 'linear',
  lineWidth: 2,
  color: undefined,
  fillColor: undefined
};
/**
 * Line Chart Visualization
 *
 * @class LineChart
 * @constructor
 * @extends Chart
 * @param handler {Object} Reference to the Handler Class Constructor
 * @param el {HTMLElement} HTML element to which the chart will be appended
 * @param chartData {Object} Elasticsearch query results for this specific chart
 */
var LineChart = /*#__PURE__*/function (_PointSeries) {
  _inherits(LineChart, _PointSeries);
  var _super = _createSuper(LineChart);
  function LineChart(handler, chartEl, chartData, seriesConfigArgs, deps) {
    var _this;
    _classCallCheck(this, LineChart);
    _this = _super.call(this, handler, chartEl, chartData, seriesConfigArgs, deps);
    _this.seriesConfig = lodash__WEBPACK_IMPORTED_MODULE_1___default.a.defaults(seriesConfigArgs || {}, defaults);
    return _this;
  }
  _createClass(LineChart, [{
    key: "addCircles",
    value: function addCircles(svg, data) {
      var self = this;
      var showCircles = this.seriesConfig.showCircles;
      var color = this.handler.data.getColorFunc();
      var xScale = this.getCategoryAxis().getScale();
      var yScale = this.getValueAxis().getScale();
      var ordered = this.handler.data.get('ordered');
      var tooltip = this.baseChart.tooltip;
      var isTooltip = this.handler.visConfig.get('tooltip.show');
      var isHorizontal = this.getCategoryAxis().axisConfig.isHorizontal();
      var lineWidth = this.seriesConfig.lineWidth;
      var radii = this.baseChart.radii;
      var radiusStep = (radii.max - radii.min || radii.max * 100) / Math.pow(this.seriesConfig.radiusRatio, 2);
      var layer = svg.append('g').attr('class', 'points line').attr('clip-path', 'url(#' + this.baseChart.clipPathId + ')');
      var circles = layer.selectAll('circle').data(function appendData() {
        return data.values.filter(function (d) {
          return !lodash__WEBPACK_IMPORTED_MODULE_1___default.a.isNull(d.y) && (d.y || !d.y0);
        });
      });
      circles.exit().remove();
      function cx(d) {
        if (ordered && ordered.date) {
          return xScale(d.x);
        }
        return xScale(d.x) + xScale.rangeBand() / 2;
      }
      function cy(d) {
        var y0 = d.y0 || 0;
        var y = d.y || 0;
        return yScale(y0 + y);
      }
      function cColor() {
        return color(data.label);
      }
      function colorCircle() {
        var parent = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this).node().parentNode;
        var lengthOfParent = d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(parent).data()[0].length;
        var isVisible = lengthOfParent === 1;

        // If only 1 point exists, show circle
        if (!showCircles && !isVisible) return 'none';
        return cColor();
      }
      function getCircleRadiusFn(modifier) {
        return function getCircleRadius(d) {
          var width = self.baseChart.chartConfig.width;
          var height = self.baseChart.chartConfig.height;
          var circleRadius = (d.z - radii.min) / radiusStep;
          var baseMagicNumber = 2;
          var base = circleRadius ? Math.sqrt(circleRadius + baseMagicNumber) + lineWidth : lineWidth;
          return lodash__WEBPACK_IMPORTED_MODULE_1___default.a.min([base, width, height]) + (modifier || 0);
        };
      }
      circles.enter().append('circle').attr('r', getCircleRadiusFn()).attr('fill-opacity', this.seriesConfig.drawLinesBetweenPoints ? 1 : 0.7).attr('cx', isHorizontal ? cx : cy).attr('cy', isHorizontal ? cy : cx).attr('class', 'circle-decoration').attr('data-label', data.label).attr('fill', colorCircle);
      circles.enter().append('circle').attr('r', getCircleRadiusFn(10)).attr('cx', isHorizontal ? cx : cy).attr('cy', isHorizontal ? cy : cx).attr('fill', 'transparent').attr('class', 'circle').attr('data-label', data.label).attr('stroke', cColor).attr('stroke-width', 0);
      if (isTooltip) {
        circles.call(tooltip.render());
      }
      return circles;
    }

    /**
     * Adds path to SVG
     *
     * @method addLines
     * @param svg {HTMLElement} SVG to which path are appended
     * @param data {Array} Array of object data points
     * @returns {D3.UpdateSelection} SVG with paths added
     */
  }, {
    key: "addLine",
    value: function addLine(svg, data) {
      var xScale = this.getCategoryAxis().getScale();
      var yScale = this.getValueAxis().getScale();
      var color = this.handler.data.getColorFunc();
      var ordered = this.handler.data.get('ordered');
      var lineWidth = this.seriesConfig.lineWidth;
      var interpolate = this.seriesConfig.interpolate;
      var isHorizontal = this.getCategoryAxis().axisConfig.isHorizontal();
      var line = svg.append('g').attr('class', 'pathgroup lines').attr('clip-path', 'url(#' + this.baseChart.clipPathId + ')');
      function cx(d) {
        if (ordered && ordered.date) {
          return xScale(d.x);
        }
        return xScale(d.x) + xScale.rangeBand() / 2;
      }
      function cy(d) {
        var y = d.y || 0;
        var y0 = d.y0 || 0;
        return yScale(y0 + y);
      }
      line.append('path').attr('data-label', data.label).attr('d', function () {
        var d3Line = d3__WEBPACK_IMPORTED_MODULE_0___default.a.svg.line().defined(function (d) {
          return !lodash__WEBPACK_IMPORTED_MODULE_1___default.a.isNull(d.y);
        }).interpolate(interpolate).x(isHorizontal ? cx : cy).y(isHorizontal ? cy : cx);
        return d3Line(data.values);
      }).attr('fill', 'none').attr('stroke', function () {
        return color(data.label);
      }).attr('stroke-width', lineWidth);
      return line;
    }

    /**
     * Renders d3 visualization
     *
     * @method draw
     * @returns {Function} Creates the line chart
     */
  }, {
    key: "draw",
    value: function draw() {
      var self = this;
      return function (selection) {
        selection.each(function () {
          var svg = self.chartEl.append('g');
          svg.data([self.chartData]);
          if (self.seriesConfig.drawLinesBetweenPoints) {
            self.addLine(svg, self.chartData);
          }
          var circles = self.addCircles(svg, self.chartData);
          self.addCircleEvents(circles);
          if (self.thresholdLineOptions.show) {
            self.addThresholdLine(self.chartEl);
          }
          self.events.emit('rendered', {
            chart: self.chartData
          });
          return svg;
        });
      };
    }
  }]);
  return LineChart;
}(_point_series__WEBPACK_IMPORTED_MODULE_2__["PointSeries"]);

/***/ }),

/***/ "./public/vislib/visualizations/point_series/series_types.js":
/*!*******************************************************************!*\
  !*** ./public/vislib/visualizations/point_series/series_types.js ***!
  \*******************************************************************/
/*! exports provided: seriesTypes */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "seriesTypes", function() { return seriesTypes; });
/* harmony import */ var _column_chart__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./column_chart */ "./public/vislib/visualizations/point_series/column_chart.js");
/* harmony import */ var _line_chart__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./line_chart */ "./public/vislib/visualizations/point_series/line_chart.js");
/* harmony import */ var _area_chart__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./area_chart */ "./public/vislib/visualizations/point_series/area_chart.js");
/* harmony import */ var _heatmap_chart__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./heatmap_chart */ "./public/vislib/visualizations/point_series/heatmap_chart.js");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */





var seriesTypes = {
  histogram: _column_chart__WEBPACK_IMPORTED_MODULE_0__["ColumnChart"],
  line: _line_chart__WEBPACK_IMPORTED_MODULE_1__["LineChart"],
  area: _area_chart__WEBPACK_IMPORTED_MODULE_2__["AreaChart"],
  heatmap: _heatmap_chart__WEBPACK_IMPORTED_MODULE_3__["HeatmapChart"]
};

/***/ }),

/***/ "./public/vislib/visualizations/time_marker.js":
/*!*****************************************************!*\
  !*** ./public/vislib/visualizations/time_marker.js ***!
  \*****************************************************/
/*! exports provided: TimeMarker */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "TimeMarker", function() { return TimeMarker; });
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! d3 */ "../../../node_modules/d3/d3.js");
/* harmony import */ var d3__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(d3__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_datemath__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/datemath */ "../../../node_modules/@elastic/datemath/target/index.js");
/* harmony import */ var _elastic_datemath__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_datemath__WEBPACK_IMPORTED_MODULE_1__);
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



var TimeMarker = /*#__PURE__*/function () {
  function TimeMarker(times, xScale, height) {
    _classCallCheck(this, TimeMarker);
    var currentTimeArr = [{
      time: new Date().getTime(),
      "class": 'time-marker',
      color: '#c80000',
      opacity: 0.3,
      width: 2
    }];
    this.xScale = xScale;
    this.height = height;
    this.times = times.length ? times.map(function (d) {
      return {
        time: _elastic_datemath__WEBPACK_IMPORTED_MODULE_1___default.a.parse(d.time),
        "class": d["class"] || 'time-marker',
        color: d.color || '#c80000',
        opacity: d.opacity || 0.3,
        width: d.width || 2
      };
    }) : currentTimeArr;
  }
  _createClass(TimeMarker, [{
    key: "_isTimeBasedChart",
    value: function _isTimeBasedChart(selection) {
      var data = selection.data();
      return data.every(function (datum) {
        return datum.ordered && datum.ordered.date;
      });
    }
  }, {
    key: "render",
    value: function render(selection) {
      var self = this;

      // return if not time based chart
      if (!self._isTimeBasedChart(selection)) return;
      selection.each(function () {
        d3__WEBPACK_IMPORTED_MODULE_0___default.a.select(this).selectAll('time-marker').data(self.times).enter().append('line').attr('class', function (d) {
          return d["class"];
        }).attr('pointer-events', 'none').attr('stroke', function (d) {
          return d.color;
        }).attr('stroke-width', function (d) {
          return d.width;
        }).attr('stroke-opacity', function (d) {
          return d.opacity;
        }).attr('x1', function (d) {
          return self.xScale(d.time);
        }).attr('x2', function (d) {
          return self.xScale(d.time);
        }).attr('y1', self.height).attr('y2', self.xScale.range()[0]);
      });
    }
  }]);
  return TimeMarker;
}();

/***/ }),

/***/ "./public/vislib/visualizations/vis_types.js":
/*!***************************************************!*\
  !*** ./public/vislib/visualizations/vis_types.js ***!
  \***************************************************/
/*! exports provided: visTypes */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "visTypes", function() { return visTypes; });
/* harmony import */ var _point_series__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./point_series */ "./public/vislib/visualizations/point_series.js");
/* harmony import */ var _pie_chart__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./pie_chart */ "./public/vislib/visualizations/pie_chart.js");
/* harmony import */ var _gauge_chart__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./gauge_chart */ "./public/vislib/visualizations/gauge_chart.js");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */




var visTypes = {
  pie: _pie_chart__WEBPACK_IMPORTED_MODULE_1__["PieChart"],
  point_series: _point_series__WEBPACK_IMPORTED_MODULE_0__["PointSeries"],
  gauge: _gauge_chart__WEBPACK_IMPORTED_MODULE_2__["GaugeChart"],
  goal: _gauge_chart__WEBPACK_IMPORTED_MODULE_2__["GaugeChart"],
  metric: _gauge_chart__WEBPACK_IMPORTED_MODULE_2__["GaugeChart"]
};

/***/ })

}]);
//# sourceMappingURL=visTypeVislib.chunk.1.js.map