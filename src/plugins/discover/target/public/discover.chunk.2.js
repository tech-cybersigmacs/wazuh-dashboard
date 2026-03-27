(window["discover_bundle_jsonpfunction"] = window["discover_bundle_jsonpfunction"] || []).push([[2],{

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
  const visStateAggs = [{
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
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
  const [metric, agg] = aggs.aggs;
  const {
    from,
    to
  } = data.query.timefilter.timefilter.getTime();
  agg.params.timeRange = {
    from: _elastic_datemath__WEBPACK_IMPORTED_MODULE_1___default.a.parse(from),
    to: _elastic_datemath__WEBPACK_IMPORTED_MODULE_1___default.a.parse(to, {
      roundUp: true
    })
  };
  const bounds = agg.params.timeRange ? data.query.timefilter.timefilter.calculateBounds(agg.params.timeRange) : null;
  const buckets = _data_public__WEBPACK_IMPORTED_MODULE_2__["search"].aggs.isDateHistogramBucketAggConfig(agg) ? agg.buckets : undefined;
  if (!buckets || !bounds) {
    return;
  }
  const {
    opensearchUnit,
    opensearchValue
  } = buckets.getInterval();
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


const buildPointSeriesData = (table, dimensions) => {
  const {
    x,
    y
  } = dimensions;
  const xAccessor = table.columns[x.accessor].id;
  const yAccessor = table.columns[y.accessor].id;
  const chart = {};
  chart.xAxisOrderedValues = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["uniq"])(table.rows.map(r => r[xAccessor]));
  chart.xAxisFormat = x.format;
  chart.xAxisLabel = table.columns[x.accessor].name;
  const {
    intervalOpenSearchUnit,
    intervalOpenSearchValue,
    interval,
    bounds
  } = x.params;
  chart.ordered = {
    date: true,
    interval,
    intervalOpenSearchUnit,
    intervalOpenSearchValue,
    min: bounds.min,
    max: bounds.max
  };
  chart.yAxisLabel = table.columns[y.accessor].name;
  chart.values = table.rows.filter(row => row && row[yAccessor] !== 'NaN').map(row => ({
    x: row[xAccessor],
    y: row[yAccessor]
  }));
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
  return indexPatterns.find(o => o.id === id);
}

/**
 * Checks if the given defaultIndex exists and returns
 * the first available index pattern id if not
 */
function getFallbackIndexPatternId(indexPatterns, defaultIndex = '') {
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
function getIndexPatternId(id = '', indexPatterns, defaultIndex = '') {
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
function validateTimeRange({
  from,
  to
}, toastNotifications) {
  const fromMoment = _elastic_datemath__WEBPACK_IMPORTED_MODULE_0___default.a.parse(from);
  const toMoment = _elastic_datemath__WEBPACK_IMPORTED_MODULE_0___default.a.parse(to);
  if (!fromMoment || !toMoment || !fromMoment.isValid() || !toMoment.isValid()) {
    toastNotifications.addDanger({
      title: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.notifications.invalidTimeRangeTitle', {
        defaultMessage: `Invalid time range`
      }),
      text: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.notifications.invalidTimeRangeText', {
        defaultMessage: `The provided time range is invalid. (from: '{from}', to: '{to}')`,
        values: {
          from,
          to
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



const useSelector = _data_explorer_public__WEBPACK_IMPORTED_MODULE_0__["useTypedSelector"];
const useDispatch = _data_explorer_public__WEBPACK_IMPORTED_MODULE_0__["useTypedDispatch"];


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
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */





const SearchContext = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createContext({});

// eslint-disable-next-line import/no-default-export
function DiscoverContext({
  children
}) {
  const {
    services: deServices
  } = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_1__["useOpenSearchDashboards"])();
  const services = Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_2__["getServices"])();
  const searchParams = Object(_utils_use_search__WEBPACK_IMPORTED_MODULE_3__["useSearch"])({
    ...deServices,
    ...services
  });
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_1__["OpenSearchDashboardsContextProvider"], {
    services: services
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(SearchContext.Provider, {
    value: searchParams
  }, children));
}
const useDiscoverContext = () => react__WEBPACK_IMPORTED_MODULE_0___default.a.useContext(SearchContext);

/***/ }),

/***/ "./public/application/view_components/utils/get_sort_for_search_source.ts":
/*!********************************************************************************!*\
  !*** ./public/application/view_components/utils/get_sort_for_search_source.ts ***!
  \********************************************************************************/
/*! exports provided: getSortForSearchSource */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getSortForSearchSource", function() { return getSortForSearchSource; });
/* harmony import */ var _get_sort__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./get_sort */ "./public/application/view_components/utils/get_sort.ts");
/* harmony import */ var _get_default_sort__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./get_default_sort */ "./public/application/view_components/utils/get_default_sort.ts");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Prepares sort for search source, that's sending the request to OpenSearch
 * - Adds default sort if necessary
 * - Handles the special case when there's sorting by date_nanos typed fields
 *   the addon of the numeric_type guarantees the right sort order
 *   when there are indices with date and indices with date_nanos field
 */
function getSortForSearchSource(sort, indexPattern, defaultDirection = 'desc') {
  if (!sort || !indexPattern) {
    return [];
  } else if (Array.isArray(sort) && sort.length === 0) {
    sort = Object(_get_default_sort__WEBPACK_IMPORTED_MODULE_1__["getDefaultSort"])(indexPattern, defaultDirection);
  }
  const {
    timeFieldName
  } = indexPattern;
  return Object(_get_sort__WEBPACK_IMPORTED_MODULE_0__["getSort"])(sort, indexPattern).map(sortPair => {
    if (indexPattern.isTimeNanosBased() && timeFieldName && sortPair[timeFieldName]) {
      return {
        [timeFieldName]: {
          order: sortPair[timeFieldName],
          numeric_type: 'date_nanos'
        }
      };
    }
    return sortPair;
  });
}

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
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */




const updateSearchSource = async ({
  indexPattern,
  services,
  searchSource,
  sort,
  histogramConfigs
}) => {
  const {
    uiSettings,
    data
  } = services;
  const sortForSearchSource = Object(_get_sort_for_search_source__WEBPACK_IMPORTED_MODULE_1__["getSortForSearchSource"])(sort, indexPattern, uiSettings.get(_common__WEBPACK_IMPORTED_MODULE_2__["SORT_DEFAULT_ORDER_SETTING"]));
  const size = uiSettings.get(_common__WEBPACK_IMPORTED_MODULE_2__["SAMPLE_SIZE_SETTING"]);
  const filters = data.query.filterManager.getFilters();
  const searchSourceInstance = searchSource || (await data.search.searchSource.create());

  // searchSource which applies time range
  const timeRangeSearchSource = await data.search.searchSource.create();
  const {
    isDefault
  } = _data_public__WEBPACK_IMPORTED_MODULE_0__["indexPatterns"];
  if (isDefault(indexPattern)) {
    const timefilter = data.query.timefilter.timefilter;
    timeRangeSearchSource.setField('filter', () => {
      return timefilter.createFilter(indexPattern);
    });
  }
  searchSourceInstance.setParent(timeRangeSearchSource);
  searchSourceInstance.setFields({
    index: indexPattern,
    sort: sortForSearchSource,
    size,
    query: data.query.queryString.getQuery() || null,
    highlightAll: true,
    version: true,
    filter: filters
  });
  if (histogramConfigs) {
    const dslAggs = histogramConfigs.toDsl();
    searchSourceInstance.setField('aggs', dslAggs);
  }
  return searchSourceInstance;
};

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
const useIndexPattern = services => {
  const indexPatternIdFromState = Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_2__["useSelector"])(state => state.metadata.indexPattern);
  const [indexPattern, setIndexPattern] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(undefined);
  const {
    data,
    toastNotifications,
    uiSettings: config,
    store
  } = services;
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(() => {
    let isMounted = true;
    const fetchIndexPatternDetails = id => {
      data.indexPatterns.get(id).then(result => {
        if (isMounted) {
          setIndexPattern(result);
        }
      }).catch(() => {
        if (isMounted) {
          const indexPatternMissingWarning = _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('discover.valueIsNotConfiguredIndexPatternIDWarningTitle', {
            defaultMessage: '{id} is not a configured index pattern ID',
            values: {
              id: `"${id}"`
            }
          });
          toastNotifications.addDanger({
            title: indexPatternMissingWarning
          });
        }
      });
    };
    if (!indexPatternIdFromState) {
      data.indexPatterns.getCache().then(indexPatternList => {
        const newId = Object(_helpers_get_index_pattern_id__WEBPACK_IMPORTED_MODULE_3__["getIndexPatternId"])('', indexPatternList, config.get('defaultIndex'));
        store.dispatch(Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_2__["updateIndexPattern"])(newId));
        fetchIndexPatternDetails(newId);
      });
    } else {
      fetchIndexPatternDetails(indexPatternIdFromState);
    }
    return () => {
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
/*
 * Copyright OpenSearch Contributors
 * SPDX-License-Identifier: Apache-2.0
 */

















let ResultStatus = /*#__PURE__*/function (ResultStatus) {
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
const useSearch = services => {
  const initalSearchComplete = Object(react__WEBPACK_IMPORTED_MODULE_0__["useRef"])(false);
  const [savedSearch, setSavedSearch] = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(undefined);
  const {
    savedSearch: savedSearchId,
    sort,
    interval
  } = Object(_utils_state_management__WEBPACK_IMPORTED_MODULE_12__["useSelector"])(state => state.discover);
  const {
    data,
    filterManager,
    getSavedSearchById,
    core,
    toastNotifications,
    chrome
  } = services;
  const indexPattern = Object(_use_index_pattern__WEBPACK_IMPORTED_MODULE_9__["useIndexPattern"])(services);
  const timefilter = data.query.timefilter.timefilter;
  const fetchStateRef = Object(react__WEBPACK_IMPORTED_MODULE_0__["useRef"])({
    abortController: undefined,
    fieldCounts: {}
  });
  const inspectorAdapters = {
    requests: new _inspector_public__WEBPACK_IMPORTED_MODULE_5__["RequestAdapter"]()
  };
  const shouldSearchOnPageLoad = Object(react__WEBPACK_IMPORTED_MODULE_0__["useCallback"])(() => {
    // A saved search is created on every page load, so we check the ID to see if we're loading a
    // previously saved search or if it is just transient
    return services.uiSettings.get(_common__WEBPACK_IMPORTED_MODULE_13__["SEARCH_ON_PAGE_LOAD_SETTING"]) || (savedSearch === null || savedSearch === void 0 ? void 0 : savedSearch.id) !== undefined || timefilter.getRefreshInterval().pause === false;
  }, [savedSearch, services.uiSettings, timefilter]);
  const data$ = Object(react__WEBPACK_IMPORTED_MODULE_0__["useMemo"])(() => new rxjs__WEBPACK_IMPORTED_MODULE_1__["BehaviorSubject"]({
    status: shouldSearchOnPageLoad() ? ResultStatus.LOADING : ResultStatus.UNINITIALIZED
  }), [shouldSearchOnPageLoad]);
  const refetch$ = Object(react__WEBPACK_IMPORTED_MODULE_0__["useMemo"])(() => new rxjs__WEBPACK_IMPORTED_MODULE_1__["Subject"](), []);
  const fetch = Object(react__WEBPACK_IMPORTED_MODULE_0__["useCallback"])(async () => {
    if (!indexPattern) {
      data$.next({
        status: shouldSearchOnPageLoad() ? ResultStatus.LOADING : ResultStatus.UNINITIALIZED
      });
      return;
    }
    if (!Object(_helpers_validate_time_range__WEBPACK_IMPORTED_MODULE_7__["validateTimeRange"])(timefilter.getTime(), toastNotifications)) {
      return data$.next({
        status: ResultStatus.NO_RESULTS,
        rows: []
      });
    }

    // Abort any in-progress requests before fetching again
    if (fetchStateRef.current.abortController) fetchStateRef.current.abortController.abort();
    fetchStateRef.current.abortController = new AbortController();
    const histogramConfigs = indexPattern.timeFieldName ? Object(_components_chart_utils__WEBPACK_IMPORTED_MODULE_11__["createHistogramConfigs"])(indexPattern, interval || 'auto', data) : undefined;
    const searchSource = await Object(_update_search_source__WEBPACK_IMPORTED_MODULE_8__["updateSearchSource"])({
      indexPattern,
      services,
      sort,
      searchSource: savedSearch === null || savedSearch === void 0 ? void 0 : savedSearch.searchSource,
      histogramConfigs
    });
    try {
      var _fetchStateRef$curren;
      // Only show loading indicator if we are fetching when the rows are empty
      if (((_fetchStateRef$curren = fetchStateRef.current.rows) === null || _fetchStateRef$curren === void 0 ? void 0 : _fetchStateRef$curren.length) === 0) {
        data$.next({
          status: ResultStatus.LOADING
        });
      }

      // Initialize inspect adapter for search source
      inspectorAdapters.requests.reset();
      const title = _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('discover.inspectorRequestDataTitle', {
        defaultMessage: 'data'
      });
      const description = _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('discover.inspectorRequestDescription', {
        defaultMessage: 'This request queries OpenSearch to fetch the data for the search.'
      });
      const inspectorRequest = inspectorAdapters.requests.start(title, {
        description
      });
      inspectorRequest.stats(Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_10__["getRequestInspectorStats"])(searchSource));
      searchSource.getSearchRequestBody().then(body => {
        inspectorRequest.json(body);
      });

      // Execute the search
      const fetchResp = await searchSource.fetch({
        abortSignal: fetchStateRef.current.abortController.signal,
        withLongNumeralsSupport: true
      });
      inspectorRequest.stats(Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_10__["getResponseInspectorStats"])(fetchResp, searchSource)).ok({
        json: fetchResp
      });
      const hits = fetchResp.hits.total;
      const rows = fetchResp.hits.hits;
      let bucketInterval = {};
      let chartData;
      for (const row of rows) {
        const fields = Object.keys(indexPattern.flattenHit(row));
        for (const fieldName of fields) {
          fetchStateRef.current.fieldCounts[fieldName] = (fetchStateRef.current.fieldCounts[fieldName] || 0) + 1;
        }
      }
      if (histogramConfigs) {
        const bucketAggConfig = histogramConfigs.aggs[1];
        const tabifiedData = Object(_opensearch_dashboards_services__WEBPACK_IMPORTED_MODULE_10__["tabifyAggResponse"])(histogramConfigs, fetchResp);
        const dimensions = Object(_components_chart_utils__WEBPACK_IMPORTED_MODULE_11__["getDimensions"])(histogramConfigs, data);
        if (dimensions) {
          if (bucketAggConfig && _data_public__WEBPACK_IMPORTED_MODULE_6__["search"].aggs.isDateHistogramBucketAggConfig(bucketAggConfig)) {
            var _bucketAggConfig$buck;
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
        hits,
        rows,
        bucketInterval,
        chartData
      });
    } catch (error) {
      // If the request was aborted then no need to surface this error in the UI
      if (error instanceof Error && error.name === 'AbortError') return;
      data$.next({
        status: ResultStatus.NO_RESULTS,
        rows: []
      });
      data.search.showError(error);
    } finally {
      initalSearchComplete.current = true;
    }
  }, [indexPattern, interval, timefilter, toastNotifications, data, services, savedSearch === null || savedSearch === void 0 ? void 0 : savedSearch.searchSource, data$, sort, shouldSearchOnPageLoad, inspectorAdapters.requests]);
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(() => {
    const fetch$ = Object(rxjs__WEBPACK_IMPORTED_MODULE_1__["merge"])(refetch$, filterManager.getFetches$(), timefilter.getFetch$(), timefilter.getTimeUpdate$(), timefilter.getAutoRefreshFetch$(), data.query.queryString.getUpdates$()).pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_2__["debounceTime"])(100));
    const subscription = fetch$.subscribe(() => {
      (async () => {
        try {
          await fetch();
        } catch (error) {
          core.fatalErrors.add(error);
        }
      })();
    });

    // kick off initial refetch on page load
    if (shouldSearchOnPageLoad() || initalSearchComplete.current === true) {
      refetch$.next();
    }
    return () => {
      subscription.unsubscribe();
    };
  }, [data$, data.query.queryString, filterManager, refetch$, timefilter, fetch, core.fatalErrors, shouldSearchOnPageLoad]);

  // Get savedSearch if it exists
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(() => {
    (async () => {
      const savedSearchInstance = await getSavedSearchById(savedSearchId);
      setSavedSearch(savedSearchInstance);

      // sync initial app filters from savedObject to filterManager
      const filters = Object(lodash__WEBPACK_IMPORTED_MODULE_4__["cloneDeep"])(savedSearchInstance.searchSource.getOwnField('filter'));
      const query = savedSearchInstance.searchSource.getField('query') || data.query.queryString.getDefaultQuery();
      const actualFilters = [];
      if (filters !== undefined) {
        const result = typeof filters === 'function' ? filters() : filters;
        if (result !== undefined) {
          actualFilters.push(...(Array.isArray(result) ? result : [result]));
        }
      }
      filterManager.setAppFilters(actualFilters);
      data.query.queryString.setQuery(query);
      if (savedSearchInstance !== null && savedSearchInstance !== void 0 && savedSearchInstance.id) {
        chrome.recentlyAccessed.add(savedSearchInstance.getFullPath(), savedSearchInstance.title, savedSearchInstance.id);
      }
    })();
    return () => {};
    // This effect will only run when getSavedSearchById is called, which is
    // only called when the component is first mounted.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getSavedSearchById, savedSearchId]);
  return {
    data$,
    refetch$,
    indexPattern,
    savedSearch,
    inspectorAdapters
  };
};

/***/ })

}]);
//# sourceMappingURL=discover.chunk.2.js.map