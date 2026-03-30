(window["discover_bundle_jsonpfunction"] = window["discover_bundle_jsonpfunction"] || []).push([[3],{

/***/ "./public/application/components/chart/utils/create_histogram_configs.ts":
/*!*******************************************************************************!*\
  !*** ./public/application/components/chart/utils/create_histogram_configs.ts ***!
  \*******************************************************************************/
/*! exports provided: createHistogramConfigs */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "createHistogramConfigs", function() { return createHistogramConfigs; });
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

function createHistogramConfigs(indexPattern, histogramInterval, data) {
  var visStateAggs = [{
    type: 'count',
    schema: 'metric'
  }, {
    type: 'date_histogram',
    schema: 'segment',
    params: {
      field: indexPattern.timeFieldName,
      interval: histogramInterval,
      timeRange: data.query.timefilter.timefilter.getTime()
    }
  }];

  // If index pattern is created before the index, this function will fail since the required fields for the histogram agg will be missing.
  try {
    return data.search.aggs.createAggConfigs(indexPattern, visStateAggs);
  } catch (error) {
    // Just display the error to the user but continue to render the rest of the page
    data.search.showError(error);
    return;
  }
}

/***/ }),

/***/ "./public/application/components/chart/utils/get_dimensions.ts":
/*!*********************************************************************!*\
  !*** ./public/application/components/chart/utils/get_dimensions.ts ***!
  \*********************************************************************/
/*! exports provided: getDimensions */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getDimensions", function() { return getDimensions; });
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! moment */ "moment");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_datemath__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/datemath */ "../../../node_modules/@elastic/datemath/target/index.js");
/* harmony import */ var _elastic_datemath__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_datemath__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../../data/public */ "plugin/data/public");
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_data_public__WEBPACK_IMPORTED_MODULE_2__);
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




function getDimensions(aggs, data) {
  var _aggs$aggs = _slicedToArray(aggs.aggs, 2),
    metric = _aggs$aggs[0],
    agg = _aggs$aggs[1];
  var _data$query$timefilte = data.query.timefilter.timefilter.getTime(),
    from = _data$query$timefilte.from,
    to = _data$query$timefilte.to;
  agg.params.timeRange = {
    from: _elastic_datemath__WEBPACK_IMPORTED_MODULE_1___default.a.parse(from),
    to: _elastic_datemath__WEBPACK_IMPORTED_MODULE_1___default.a.parse(to, {
      roundUp: true
    })
  };
  var bounds = agg.params.timeRange ? data.query.timefilter.timefilter.calculateBounds(agg.params.timeRange) : null;
  var buckets = _data_public__WEBPACK_IMPORTED_MODULE_2__["search"].aggs.isDateHistogramBucketAggConfig(agg) ? agg.buckets : undefined;
  if (!buckets || !bounds) {
    return;
  }
  var _buckets$getInterval = buckets.getInterval(),
    opensearchUnit = _buckets$getInterval.opensearchUnit,
    opensearchValue = _buckets$getInterval.opensearchValue;
  return {
    x: {
      accessor: 0,
      label: agg.makeLabel(),
      format: agg.toSerializedFieldFormat(),
      params: {
        date: true,
        interval: moment__WEBPACK_IMPORTED_MODULE_0___default.a.duration(opensearchValue, opensearchUnit),
        intervalOpenSearchValue: opensearchValue,
        intervalOpenSearchUnit: opensearchUnit,
        format: buckets.getScaledDateFormat(),
        bounds: buckets.getBounds()
      }
    },
    y: {
      accessor: 1,
      format: metric.toSerializedFieldFormat(),
      label: metric.makeLabel()
    }
  };
}

/***/ }),

/***/ "./public/application/components/chart/utils/index.ts":
/*!************************************************************!*\
  !*** ./public/application/components/chart/utils/index.ts ***!
  \************************************************************/
/*! exports provided: createHistogramConfigs, buildPointSeriesData, getDimensions */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _create_histogram_configs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./create_histogram_configs */ "./public/application/components/chart/utils/create_histogram_configs.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "createHistogramConfigs", function() { return _create_histogram_configs__WEBPACK_IMPORTED_MODULE_0__["createHistogramConfigs"]; });

/* harmony import */ var _point_series__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./point_series */ "./public/application/components/chart/utils/point_series.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "buildPointSeriesData", function() { return _point_series__WEBPACK_IMPORTED_MODULE_1__["buildPointSeriesData"]; });

/* harmony import */ var _get_dimensions__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./get_dimensions */ "./public/application/components/chart/utils/get_dimensions.ts");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getDimensions", function() { return _get_dimensions__WEBPACK_IMPORTED_MODULE_2__["getDimensions"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */





/***/ }),

/***/ "./public/application/components/chart/utils/point_series.ts":
/*!*******************************************************************!*\
  !*** ./public/application/components/chart/utils/point_series.ts ***!
  \*******************************************************************/
/*! exports provided: buildPointSeriesData */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "buildPointSeriesData", function() { return buildPointSeriesData; });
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


var buildPointSeriesData = function buildPointSeriesData(table, dimensions) {
  var x = dimensions.x,
    y = dimensions.y;
  var xAccessor = table.columns[x.accessor].id;
  var yAccessor = table.columns[y.accessor].id;
  var chart = {};
  chart.xAxisOrderedValues = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["uniq"])(table.rows.map(function (r) {
    return r[xAccessor];
  }));
  chart.xAxisFormat = x.format;
  chart.xAxisLabel = table.columns[x.accessor].name;
  var _x$params = x.params,
    intervalOpenSearchUnit = _x$params.intervalOpenSearchUnit,
    intervalOpenSearchValue = _x$params.intervalOpenSearchValue,
    interval = _x$params.interval,
    bounds = _x$params.bounds;
  chart.ordered = {
    date: true,
    interval: interval,
    intervalOpenSearchUnit: intervalOpenSearchUnit,
    intervalOpenSearchValue: intervalOpenSearchValue,
    min: bounds.min,
    max: bounds.max
  };
  chart.yAxisLabel = table.columns[y.accessor].name;
  chart.values = table.rows.filter(function (row) {
    return row && row[yAccessor] !== 'NaN';
  }).map(function (row) {
    return {
      x: row[xAccessor],
      y: row[yAccessor]
    };
  });
  return chart;
};

/***/ }),

/***/ "./public/application/helpers/get_index_pattern_id.ts":
/*!************************************************************!*\
  !*** ./public/application/helpers/get_index_pattern_id.ts ***!
  \************************************************************/
/*! exports provided: findIndexPatternById, getFallbackIndexPatternId, getIndexPatternId */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "findIndexPatternById", function() { return findIndexPatternById; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getFallbackIndexPatternId", function() { return getFallbackIndexPatternId; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getIndexPatternId", function() { return getIndexPatternId; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

function findIndexPatternById(indexPatterns, id) {
  if (!Array.isArray(indexPatterns) || !id) {
    return;
  }
  return indexPatterns.find(function (o) {
    return o.id === id;
  });
}

/**
 * Checks if the given defaultIndex exists and returns
 * the first available index pattern id if not
 */
function getFallbackIndexPatternId(indexPatterns) {
  var defaultIndex = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : '';
  if (defaultIndex && findIndexPatternById(indexPatterns, defaultIndex)) {
    return defaultIndex;
  }
  return !indexPatterns || !indexPatterns.length || !indexPatterns[0].id ? '' : indexPatterns[0].id;
}

/**
 * A given index pattern id is checked for existence and a fallback is provided if it doesn't exist
 * The provided defaultIndex is usually configured in Advanced Settings, if it's also invalid
 * the first entry of the given list of Indexpatterns is used
 */
function getIndexPatternId() {
  var id = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : '';
  var indexPatterns = arguments.length > 1 ? arguments[1] : undefined;
  var defaultIndex = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : '';
  if (!id || !findIndexPatternById(indexPatterns, id)) {
    return getFallbackIndexPatternId(indexPatterns, defaultIndex);
  }
  return id;
}

/***/ }),

/***/ "./public/application/helpers/validate_time_range.ts":
/*!***********************************************************!*\
  !*** ./public/application/helpers/validate_time_range.ts ***!
  \***********************************************************/
/*! exports provided: validateTimeRange */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "validateTimeRange", function() { return validateTimeRange; });
/* harmony import */ var _elastic_datemath__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/datemath */ "../../../node_modules/@elastic/datemath/target/index.js");
/* harmony import */ var _elastic_datemath__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_datemath__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__);
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Validates a given time filter range, provided by URL or UI
 * Unless valid, it returns false and displays a notification
 */
function validateTimeRange(_ref, toastNotifications) {
  var from = _ref.from,
    to = _ref.to;
  var fromMoment = _elastic_datemath__WEBPACK_IMPORTED_MODULE_0___default.a.parse(from);
  var toMoment = _elastic_datemath__WEBPACK_IMPORTED_MODULE_0___default.a.parse(to);
  if (!fromMoment || !toMoment || !fromMoment.isValid() || !toMoment.isValid()) {
    toastNotifications.addDanger({
      title: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.notifications.invalidTimeRangeTitle', {
        defaultMessage: "Invalid time range"
      }),
      text: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.notifications.invalidTimeRangeText', {
        defaultMessage: "The provided time range is invalid. (from: '{from}', to: '{to}')",
        values: {
          from: from,
          to: to
        }
      })
    });
    return false;
  }
  return true;
}

/***/ }),

/***/ "./public/application/utils/state_management/index.ts":
/*!************************************************************!*\
  !*** ./public/application/utils/state_management/index.ts ***!
  \************************************************************/
/*! exports provided: getPreloadedState, discoverSlice, addColumn, removeColumn, reorderColumn, moveColumn, setColumns, setSort, setInterval, setState, updateState, setSavedSearchId, setMetadata, reducer, useSelector, useDispatch, updateIndexPattern */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "useSelector", function() { return useSelector; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "useDispatch", function() { return useDispatch; });
/* harmony import */ var _data_explorer_public__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../data_explorer/public */ "plugin/dataExplorer/public");
/* harmony import */ var _data_explorer_public__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_data_explorer_public__WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "updateIndexPattern", function() { return _data_explorer_public__WEBPACK_IMPORTED_MODULE_0__["setIndexPattern"]; });

/* harmony import */ var _discover_slice__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./discover_slice */ "./public/application/utils/state_management/discover_slice.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "getPreloadedState", function() { return _discover_slice__WEBPACK_IMPORTED_MODULE_1__["getPreloadedState"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "discoverSlice", function() { return _discover_slice__WEBPACK_IMPORTED_MODULE_1__["discoverSlice"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "addColumn", function() { return _discover_slice__WEBPACK_IMPORTED_MODULE_1__["addColumn"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "removeColumn", function() { return _discover_slice__WEBPACK_IMPORTED_MODULE_1__["removeColumn"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "reorderColumn", function() { return _discover_slice__WEBPACK_IMPORTED_MODULE_1__["reorderColumn"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "moveColumn", function() { return _discover_slice__WEBPACK_IMPORTED_MODULE_1__["moveColumn"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "setColumns", function() { return _discover_slice__WEBPACK_IMPORTED_MODULE_1__["setColumns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "setSort", function() { return _discover_slice__WEBPACK_IMPORTED_MODULE_1__["setSort"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "setInterval", function() { return _discover_slice__WEBPACK_IMPORTED_MODULE_1__["setInterval"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "setState", function() { return _discover_slice__WEBPACK_IMPORTED_MODULE_1__["setState"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "updateState", function() { return _discover_slice__WEBPACK_IMPORTED_MODULE_1__["updateState"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "setSavedSearchId", function() { return _discover_slice__WEBPACK_IMPORTED_MODULE_1__["setSavedSearchId"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "setMetadata", function() { return _discover_slice__WEBPACK_IMPORTED_MODULE_1__["setMetadata"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "reducer", function() { return _discover_slice__WEBPACK_IMPORTED_MODULE_1__["reducer"]; });

/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */



var useSelector = _data_explorer_public__WEBPACK_IMPORTED_MODULE_0__["useTypedSelector"];
var useDispatch = _data_explorer_public__WEBPACK_IMPORTED_MODULE_0__["useTypedDispatch"];


/***/ }),

/***/ "./public/application/view_components/context/index.tsx":
/*!**************************************************************!*\
  !*** ./public/application/view_components/context/index.tsx ***!
  \**************************************************************/
/*! exports provided: default, useDiscoverContext */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return DiscoverContext; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "useDiscoverContext", function() { return useDiscoverContext; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../opensearch_dashboards_services */ "./public/opensearch_dashboards_services.ts");
/* harmony import */ var _utils_use_search__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/use_search */ "./public/application/view_components/utils/use_search.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */





var SearchContext = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createContext({});

// eslint-disable-next-line import/no-default-export
function DiscoverContext(_ref) {
  var children = _ref.children;
  var _useOpenSearchDashboa = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_1__["useOpenSearchDashboards"])(),
    deServices = _useOpenSearchDashboa.services;
  var services = Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_2__["getServices"])();
  var searchParams = Object(_utils_use_search__WEBPACK_IMPORTED_MODULE_3__["useSearch"])(_objectSpread(_objectSpread({}, deServices), services));
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_1__["OpenSearchDashboardsContextProvider"], {
    services: services
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(SearchContext.Provider, {
    value: searchParams
  }, children));
}
var useDiscoverContext = function useDiscoverContext() {
  return react__WEBPACK_IMPORTED_MODULE_0___default.a.useContext(SearchContext);
};

/***/ }),

/***/ "./public/application/view_components/utils/update_search_source.ts":
/*!**************************************************************************!*\
  !*** ./public/application/view_components/utils/update_search_source.ts ***!
  \**************************************************************************/
/*! exports provided: updateSearchSource */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "updateSearchSource", function() { return updateSearchSource; });
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../../data/public */ "plugin/data/public");
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_data_public__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _get_sort_for_search_source__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./get_sort_for_search_source */ "./public/application/view_components/utils/get_sort_for_search_source.ts");
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../common */ "./common/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */




var updateSearchSource = /*#__PURE__*/function () {
  var _ref2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(_ref) {
    var indexPattern, services, searchSource, sort, histogramConfigs, uiSettings, data, sortForSearchSource, size, filters, searchSourceInstance, timeRangeSearchSource, isDefault, timefilter, dslAggs;
    return _regeneratorRuntime().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          indexPattern = _ref.indexPattern, services = _ref.services, searchSource = _ref.searchSource, sort = _ref.sort, histogramConfigs = _ref.histogramConfigs;
          uiSettings = services.uiSettings, data = services.data;
          sortForSearchSource = Object(_get_sort_for_search_source__WEBPACK_IMPORTED_MODULE_1__["getSortForSearchSource"])(sort, indexPattern, uiSettings.get(_common__WEBPACK_IMPORTED_MODULE_2__["SORT_DEFAULT_ORDER_SETTING"]));
          size = uiSettings.get(_common__WEBPACK_IMPORTED_MODULE_2__["SAMPLE_SIZE_SETTING"]);
          filters = data.query.filterManager.getFilters();
          _context.t0 = searchSource;
          if (_context.t0) {
            _context.next = 10;
            break;
          }
          _context.next = 9;
          return data.search.searchSource.create();
        case 9:
          _context.t0 = _context.sent;
        case 10:
          searchSourceInstance = _context.t0;
          _context.next = 13;
          return data.search.searchSource.create();
        case 13:
          timeRangeSearchSource = _context.sent;
          isDefault = _data_public__WEBPACK_IMPORTED_MODULE_0__["indexPatterns"].isDefault;
          if (isDefault(indexPattern)) {
            timefilter = data.query.timefilter.timefilter;
            timeRangeSearchSource.setField('filter', function () {
              return timefilter.createFilter(indexPattern);
            });
          }
          searchSourceInstance.setParent(timeRangeSearchSource);
          searchSourceInstance.setFields({
            index: indexPattern,
            sort: sortForSearchSource,
            size: size,
            query: data.query.queryString.getQuery() || null,
            highlightAll: true,
            version: true,
            filter: filters
          });
          if (histogramConfigs) {
            dslAggs = histogramConfigs.toDsl();
            searchSourceInstance.setField('aggs', dslAggs);
          }
          return _context.abrupt("return", searchSourceInstance);
        case 20:
        case "end":
          return _context.stop();
      }
    }, _callee);
  }));
  return function updateSearchSource(_x) {
    return _ref2.apply(this, arguments);
  };
}();

/***/ }),

/***/ "./public/application/view_components/utils/use_index_pattern.ts":
/*!***********************************************************************!*\
  !*** ./public/application/view_components/utils/use_index_pattern.ts ***!
  \***********************************************************************/
/*! exports provided: useIndexPattern */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "useIndexPattern", function() { return useIndexPattern; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _utils_state_management__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../utils/state_management */ "./public/application/utils/state_management/index.ts");
/* harmony import */ var _helpers_get_index_pattern_id__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../helpers/get_index_pattern_id */ "./public/application/helpers/get_index_pattern_id.ts");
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






/**
 * Custom hook to fetch and manage the index pattern based on the provided services.
 *
 * This hook does the following:
 * 1. Check if there's an `indexPatternId` from the state.
 * 2. If not, fetch a list of index patterns, determine the default, and update the store with it.
 * 3. Once an `indexPatternId` is determined (either from the state or by fetching the default),
 *    it fetches the details of the index pattern.
 * 4. If there's any error fetching the index pattern details, a warning notification is shown.
 *
 * @param services - The services needed to fetch the index patterns and show notifications.
 * @param store - The redux store in data_explorer to dispatch actions.
 * @returns - The fetched index pattern.
 */
var useIndexPattern = function useIndexPattern(services) {
  var indexPatternIdFromState = Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_2__["useSelector"])(function (state) {
    return state.metadata.indexPattern;
  });
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(undefined),
    _useState2 = _slicedToArray(_useState, 2),
    indexPattern = _useState2[0],
    setIndexPattern = _useState2[1];
  var data = services.data,
    toastNotifications = services.toastNotifications,
    config = services.uiSettings,
    store = services.store;
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(function () {
    var isMounted = true;
    var fetchIndexPatternDetails = function fetchIndexPatternDetails(id) {
      data.indexPatterns.get(id).then(function (result) {
        if (isMounted) {
          setIndexPattern(result);
        }
      })["catch"](function () {
        if (isMounted) {
          var indexPatternMissingWarning = _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.valueIsNotConfiguredIndexPatternIDWarningTitle', {
            defaultMessage: '{id} is not a configured index pattern ID',
            values: {
              id: "\"".concat(id, "\"")
            }
          });
          toastNotifications.addDanger({
            title: indexPatternMissingWarning
          });
        }
      });
    };
    if (!indexPatternIdFromState) {
      data.indexPatterns.getCache().then(function (indexPatternList) {
        var newId = Object(_helpers_get_index_pattern_id__WEBPACK_IMPORTED_MODULE_3__["getIndexPatternId"])('', indexPatternList, config.get('defaultIndex'));
        store.dispatch(Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_2__["updateIndexPattern"])(newId));
        fetchIndexPatternDetails(newId);
      });
    } else {
      fetchIndexPatternDetails(indexPatternIdFromState);
    }
    return function () {
      isMounted = false;
    };
  }, [indexPatternIdFromState, data.indexPatterns, toastNotifications, config, store]);
  return indexPattern;
};

/***/ }),

/***/ "./public/application/view_components/utils/use_search.ts":
/*!****************************************************************!*\
  !*** ./public/application/view_components/utils/use_search.ts ***!
  \****************************************************************/
/*! exports provided: ResultStatus, useSearch */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ResultStatus", function() { return ResultStatus; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "useSearch", function() { return useSearch; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ "rxjs");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(rxjs__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ "rxjs/operators");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _inspector_public__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../../inspector/public */ "plugin/inspector/public");
/* harmony import */ var _inspector_public__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_inspector_public__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../../data/public */ "plugin/data/public");
/* harmony import */ var _data_public__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_data_public__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _helpers_validate_time_range__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../helpers/validate_time_range */ "./public/application/helpers/validate_time_range.ts");
/* harmony import */ var _update_search_source__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./update_search_source */ "./public/application/view_components/utils/update_search_source.ts");
/* harmony import */ var _use_index_pattern__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./use_index_pattern */ "./public/application/view_components/utils/use_index_pattern.ts");
/* harmony import */ var _opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../../opensearch_dashboards_services */ "./public/opensearch_dashboards_services.ts");
/* harmony import */ var _components_chart_utils__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../components/chart/utils */ "./public/application/components/chart/utils/index.ts");
/* harmony import */ var _utils_state_management__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../utils/state_management */ "./public/application/utils/state_management/index.ts");
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../../../common */ "./common/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function _createForOfIteratorHelper(o, allowArrayLike) { var it = typeof Symbol !== "undefined" && o[Symbol.iterator] || o["@@iterator"]; if (!it) { if (Array.isArray(o) || (it = _unsupportedIterableToArray(o)) || allowArrayLike && o && typeof o.length === "number") { if (it) o = it; var i = 0; var F = function F() {}; return { s: F, n: function n() { if (i >= o.length) return { done: true }; return { done: false, value: o[i++] }; }, e: function e(_e) { throw _e; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var normalCompletion = true, didErr = false, err; return { s: function s() { it = it.call(o); }, n: function n() { var step = it.next(); normalCompletion = step.done; return step; }, e: function e(_e2) { didErr = true; err = _e2; }, f: function f() { try { if (!normalCompletion && it["return"] != null) it["return"](); } finally { if (didErr) throw err; } } }; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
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

















var ResultStatus = /*#__PURE__*/function (ResultStatus) {
  ResultStatus["UNINITIALIZED"] = "uninitialized";
  ResultStatus["LOADING"] = "loading";
  ResultStatus["READY"] = "ready";
  ResultStatus["NO_RESULTS"] = "none";
  return ResultStatus;
}({}); // no results came back
/**
 * A hook that provides functionality for fetching and managing discover search data.
 * @returns { data: DataSubject, refetch$: RefetchSubject, indexPattern: IndexPattern, savedSearch?: SavedSearch, inspectorAdapters } - data is a BehaviorSubject that emits the current search data, refetch$ is a Subject that can be used to trigger a refetch, savedSearch is the saved search object if it exists
 * @example
 * const { data$, refetch$ } = useSearch();
 * useEffect(() => {
 *  const subscription = data$.subscribe((d) => {
 *   // do something with the data
 * });
 * return () => subscription.unsubscribe();
 * }, [data$]);
 */
var useSearch = function useSearch(services) {
  var initalSearchComplete = Object(react__WEBPACK_IMPORTED_MODULE_0__["useRef"])(false);
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(undefined),
    _useState2 = _slicedToArray(_useState, 2),
    savedSearch = _useState2[0],
    setSavedSearch = _useState2[1];
  var _useSelector = Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_12__["useSelector"])(function (state) {
      return state.discover;
    }),
    savedSearchId = _useSelector.savedSearch,
    sort = _useSelector.sort,
    interval = _useSelector.interval;
  var data = services.data,
    filterManager = services.filterManager,
    getSavedSearchById = services.getSavedSearchById,
    core = services.core,
    toastNotifications = services.toastNotifications,
    chrome = services.chrome;
  var indexPattern = Object(_use_index_pattern__WEBPACK_IMPORTED_MODULE_9__["useIndexPattern"])(services);
  var timefilter = data.query.timefilter.timefilter;
  var fetchStateRef = Object(react__WEBPACK_IMPORTED_MODULE_0__["useRef"])({
    abortController: undefined,
    fieldCounts: {}
  });
  var inspectorAdapters = {
    requests: new _inspector_public__WEBPACK_IMPORTED_MODULE_5__["RequestAdapter"]()
  };
  var shouldSearchOnPageLoad = Object(react__WEBPACK_IMPORTED_MODULE_0__["useCallback"])(function () {
    // A saved search is created on every page load, so we check the ID to see if we're loading a
    // previously saved search or if it is just transient
    return services.uiSettings.get(_common__WEBPACK_IMPORTED_MODULE_13__["SEARCH_ON_PAGE_LOAD_SETTING"]) || (savedSearch === null || savedSearch === void 0 ? void 0 : savedSearch.id) !== undefined || timefilter.getRefreshInterval().pause === false;
  }, [savedSearch, services.uiSettings, timefilter]);
  var data$ = Object(react__WEBPACK_IMPORTED_MODULE_0__["useMemo"])(function () {
    return new rxjs__WEBPACK_IMPORTED_MODULE_1__["BehaviorSubject"]({
      status: shouldSearchOnPageLoad() ? ResultStatus.LOADING : ResultStatus.UNINITIALIZED
    });
  }, [shouldSearchOnPageLoad]);
  var refetch$ = Object(react__WEBPACK_IMPORTED_MODULE_0__["useMemo"])(function () {
    return new rxjs__WEBPACK_IMPORTED_MODULE_1__["Subject"]();
  }, []);
  var fetch = Object(react__WEBPACK_IMPORTED_MODULE_0__["useCallback"])( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
    var histogramConfigs, searchSource, _fetchStateRef$curren, title, description, inspectorRequest, fetchResp, hits, rows, bucketInterval, chartData, _iterator, _step, row, fields, _i, _fields, fieldName, bucketAggConfig, tabifiedData, dimensions, _bucketAggConfig$buck;
    return _regeneratorRuntime().wrap(function _callee$(_context) {
      while (1) switch (_context.prev = _context.next) {
        case 0:
          if (indexPattern) {
            _context.next = 3;
            break;
          }
          data$.next({
            status: shouldSearchOnPageLoad() ? ResultStatus.LOADING : ResultStatus.UNINITIALIZED
          });
          return _context.abrupt("return");
        case 3:
          if (Object(_helpers_validate_time_range__WEBPACK_IMPORTED_MODULE_7__["validateTimeRange"])(timefilter.getTime(), toastNotifications)) {
            _context.next = 5;
            break;
          }
          return _context.abrupt("return", data$.next({
            status: ResultStatus.NO_RESULTS,
            rows: []
          }));
        case 5:
          // Abort any in-progress requests before fetching again
          if (fetchStateRef.current.abortController) fetchStateRef.current.abortController.abort();
          fetchStateRef.current.abortController = new AbortController();
          histogramConfigs = indexPattern.timeFieldName ? Object(_components_chart_utils__WEBPACK_IMPORTED_MODULE_11__["createHistogramConfigs"])(indexPattern, interval || 'auto', data) : undefined;
          _context.next = 10;
          return Object(_update_search_source__WEBPACK_IMPORTED_MODULE_8__["updateSearchSource"])({
            indexPattern: indexPattern,
            services: services,
            sort: sort,
            searchSource: savedSearch === null || savedSearch === void 0 ? void 0 : savedSearch.searchSource,
            histogramConfigs: histogramConfigs
          });
        case 10:
          searchSource = _context.sent;
          _context.prev = 11;
          // Only show loading indicator if we are fetching when the rows are empty
          if (((_fetchStateRef$curren = fetchStateRef.current.rows) === null || _fetchStateRef$curren === void 0 ? void 0 : _fetchStateRef$curren.length) === 0) {
            data$.next({
              status: ResultStatus.LOADING
            });
          }

          // Initialize inspect adapter for search source
          inspectorAdapters.requests.reset();
          title = _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('discover.inspectorRequestDataTitle', {
            defaultMessage: 'data'
          });
          description = _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('discover.inspectorRequestDescription', {
            defaultMessage: 'This request queries OpenSearch to fetch the data for the search.'
          });
          inspectorRequest = inspectorAdapters.requests.start(title, {
            description: description
          });
          inspectorRequest.stats(Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_10__["getRequestInspectorStats"])(searchSource));
          searchSource.getSearchRequestBody().then(function (body) {
            inspectorRequest.json(body);
          });

          // Execute the search
          _context.next = 21;
          return searchSource.fetch({
            abortSignal: fetchStateRef.current.abortController.signal,
            withLongNumeralsSupport: true
          });
        case 21:
          fetchResp = _context.sent;
          inspectorRequest.stats(Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_10__["getResponseInspectorStats"])(fetchResp, searchSource)).ok({
            json: fetchResp
          });
          hits = fetchResp.hits.total;
          rows = fetchResp.hits.hits;
          bucketInterval = {};
          _iterator = _createForOfIteratorHelper(rows);
          try {
            for (_iterator.s(); !(_step = _iterator.n()).done;) {
              row = _step.value;
              fields = Object.keys(indexPattern.flattenHit(row));
              for (_i = 0, _fields = fields; _i < _fields.length; _i++) {
                fieldName = _fields[_i];
                fetchStateRef.current.fieldCounts[fieldName] = (fetchStateRef.current.fieldCounts[fieldName] || 0) + 1;
              }
            }
          } catch (err) {
            _iterator.e(err);
          } finally {
            _iterator.f();
          }
          if (histogramConfigs) {
            bucketAggConfig = histogramConfigs.aggs[1];
            tabifiedData = Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_10__["tabifyAggResponse"])(histogramConfigs, fetchResp);
            dimensions = Object(_components_chart_utils__WEBPACK_IMPORTED_MODULE_11__["getDimensions"])(histogramConfigs, data);
            if (dimensions) {
              if (bucketAggConfig && _data_public__WEBPACK_IMPORTED_MODULE_6__["search"].aggs.isDateHistogramBucketAggConfig(bucketAggConfig)) {
                bucketInterval = (_bucketAggConfig$buck = bucketAggConfig.buckets) === null || _bucketAggConfig$buck === void 0 ? void 0 : _bucketAggConfig$buck.getInterval();
              }
              // @ts-ignore tabifiedData is compatible but due to the way it is typed typescript complains
              chartData = Object(_components_chart_utils__WEBPACK_IMPORTED_MODULE_11__["buildPointSeriesData"])(tabifiedData, dimensions);
            }
          }
          fetchStateRef.current.fieldCounts = fetchStateRef.current.fieldCounts;
          fetchStateRef.current.rows = rows;
          data$.next({
            status: rows.length > 0 ? ResultStatus.READY : ResultStatus.NO_RESULTS,
            fieldCounts: fetchStateRef.current.fieldCounts,
            hits: hits,
            rows: rows,
            bucketInterval: bucketInterval,
            chartData: chartData
          });
          _context.next = 40;
          break;
        case 34:
          _context.prev = 34;
          _context.t0 = _context["catch"](11);
          if (!(_context.t0 instanceof Error && _context.t0.name === 'AbortError')) {
            _context.next = 38;
            break;
          }
          return _context.abrupt("return");
        case 38:
          data$.next({
            status: ResultStatus.NO_RESULTS,
            rows: []
          });
          data.search.showError(_context.t0);
        case 40:
          _context.prev = 40;
          initalSearchComplete.current = true;
          return _context.finish(40);
        case 43:
        case "end":
          return _context.stop();
      }
    }, _callee, null, [[11, 34, 40, 43]]);
  })), [indexPattern, interval, timefilter, toastNotifications, data, services, savedSearch === null || savedSearch === void 0 ? void 0 : savedSearch.searchSource, data$, sort, shouldSearchOnPageLoad, inspectorAdapters.requests]);
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(function () {
    var fetch$ = Object(rxjs__WEBPACK_IMPORTED_MODULE_1__["merge"])(refetch$, filterManager.getFetches$(), timefilter.getFetch$(), timefilter.getTimeUpdate$(), timefilter.getAutoRefreshFetch$(), data.query.queryString.getUpdates$()).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["debounceTime"])(100));
    var subscription = fetch$.subscribe(function () {
      _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2() {
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              _context2.prev = 0;
              _context2.next = 3;
              return fetch();
            case 3:
              _context2.next = 8;
              break;
            case 5:
              _context2.prev = 5;
              _context2.t0 = _context2["catch"](0);
              core.fatalErrors.add(_context2.t0);
            case 8:
            case "end":
              return _context2.stop();
          }
        }, _callee2, null, [[0, 5]]);
      }))();
    });

    // kick off initial refetch on page load
    if (shouldSearchOnPageLoad() || initalSearchComplete.current === true) {
      refetch$.next();
    }
    return function () {
      subscription.unsubscribe();
    };
  }, [data$, data.query.queryString, filterManager, refetch$, timefilter, fetch, core.fatalErrors, shouldSearchOnPageLoad]);

  // Get savedSearch if it exists
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(function () {
    _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee3() {
      var savedSearchInstance, filters, query, actualFilters, result;
      return _regeneratorRuntime().wrap(function _callee3$(_context3) {
        while (1) switch (_context3.prev = _context3.next) {
          case 0:
            _context3.next = 2;
            return getSavedSearchById(savedSearchId);
          case 2:
            savedSearchInstance = _context3.sent;
            setSavedSearch(savedSearchInstance);

            // sync initial app filters from savedObject to filterManager
            filters = Object(lodash__WEBPACK_IMPORTED_MODULE_4__["cloneDeep"])(savedSearchInstance.searchSource.getOwnField('filter'));
            query = savedSearchInstance.searchSource.getField('query') || data.query.queryString.getDefaultQuery();
            actualFilters = [];
            if (filters !== undefined) {
              result = typeof filters === 'function' ? filters() : filters;
              if (result !== undefined) {
                actualFilters.push.apply(actualFilters, _toConsumableArray(Array.isArray(result) ? result : [result]));
              }
            }
            filterManager.setAppFilters(actualFilters);
            data.query.queryString.setQuery(query);
            if (savedSearchInstance !== null && savedSearchInstance !== void 0 && savedSearchInstance.id) {
              chrome.recentlyAccessed.add(savedSearchInstance.getFullPath(), savedSearchInstance.title, savedSearchInstance.id);
            }
          case 11:
          case "end":
            return _context3.stop();
        }
      }, _callee3);
    }))();
    return function () {};
    // This effect will only run when getSavedSearchById is called, which is
    // only called when the component is first mounted.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getSavedSearchById, savedSearchId]);
  return {
    data$: data$,
    refetch$: refetch$,
    indexPattern: indexPattern,
    savedSearch: savedSearch,
    inspectorAdapters: inspectorAdapters
  };
};

/***/ })

}]);
//# sourceMappingURL=discover.chunk.3.js.map