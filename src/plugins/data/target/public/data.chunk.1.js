(window["data_bundle_jsonpfunction"] = window["data_bundle_jsonpfunction"] || []).push([[1],{

/***/ "./public/ui/query_string_input/no_data_popover.tsx":
/*!**********************************************************!*\
  !*** ./public/ui/query_string_input/no_data_popover.tsx ***!
  \**********************************************************/
/*! exports provided: NoDataPopover */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "NoDataPopover", function() { return NoDataPopover; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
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





var NO_DATA_POPOVER_STORAGE_KEY = 'data.noDataPopover';
function NoDataPopover(_ref) {
  var showNoDataPopover = _ref.showNoDataPopover,
    storage = _ref.storage,
    children = _ref.children;
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(function () {
      return Boolean(storage.get(NO_DATA_POPOVER_STORAGE_KEY));
    }),
    _useState2 = _slicedToArray(_useState, 2),
    noDataPopoverDismissed = _useState2[0],
    setNoDataPopoverDismissed = _useState2[1];
  var _useState3 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(false),
    _useState4 = _slicedToArray(_useState3, 2),
    noDataPopoverVisible = _useState4[0],
    setNoDataPopoverVisible = _useState4[1];
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(function () {
    if (showNoDataPopover && !noDataPopoverDismissed) {
      setNoDataPopoverVisible(true);
    }
  }, [noDataPopoverDismissed, showNoDataPopover]);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiTourStep"], {
    onFinish: function onFinish() {},
    closePopover: function closePopover() {
      setNoDataPopoverVisible(false);
    },
    content: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
      size: "s"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("p", {
      style: {
        maxWidth: 300
      }
    }, _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('data.noDataPopover.content', {
      defaultMessage: "This time range doesn't contain any data. Increase or adjust the time range to see more fields and create charts."
    }))),
    minWidth: 300,
    anchorPosition: "downCenter",
    anchorClassName: "eui-displayBlock",
    step: 1,
    stepsTotal: 1,
    isStepOpen: noDataPopoverVisible,
    subtitle: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('data.noDataPopover.subtitle', {
      defaultMessage: 'Tip'
    }),
    title: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('data.noDataPopover.title', {
      defaultMessage: 'Empty dataset'
    }),
    footerAction: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonEmpty"], {
      size: "xs",
      flush: "right",
      color: "text",
      "data-test-subj": "noDataPopoverDismissButton",
      onClick: function onClick() {
        storage.set(NO_DATA_POPOVER_STORAGE_KEY, true);
        setNoDataPopoverDismissed(true);
        setNoDataPopoverVisible(false);
      }
    }, _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('data.noDataPopover.dismissAction', {
      defaultMessage: "Don't show again"
    }))
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement("div", {
    onFocus: function onFocus() {
      setNoDataPopoverVisible(false);
    }
  }, children));
}

/***/ }),

/***/ "./public/ui/query_string_input/query_bar_top_row.tsx":
/*!************************************************************!*\
  !*** ./public/ui/query_string_input/query_bar_top_row.tsx ***!
  \************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return QueryBarTopRow; });
/* harmony import */ var _elastic_datemath__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/datemath */ "../../../node_modules/@elastic/datemath/target/index.js");
/* harmony import */ var _elastic_datemath__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_datemath__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _query_string_input__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./query_string_input */ "./public/ui/query_string_input/query_string_input.tsx");
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../common */ "./common/index.ts");
/* harmony import */ var _query__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../query */ "./public/query/index.tsx");
/* harmony import */ var _no_data_popover__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./no_data_popover */ "./public/ui/query_string_input/no_data_popover.tsx");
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






// @ts-ignore







var QueryStringInput = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__["withOpenSearchDashboards"])(_query_string_input__WEBPACK_IMPORTED_MODULE_7__["default"]);

// @internal

// Needed for React.lazy
// eslint-disable-next-line import/no-default-export
function QueryBarTopRow(props) {
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_2__["useState"])(false),
    _useState2 = _slicedToArray(_useState, 2),
    isDateRangeInvalid = _useState2[0],
    setIsDateRangeInvalid = _useState2[1];
  var _useState3 = Object(react__WEBPACK_IMPORTED_MODULE_2__["useState"])(false),
    _useState4 = _slicedToArray(_useState3, 2),
    isQueryInputFocused = _useState4[0],
    setIsQueryInputFocused = _useState4[1];
  var opensearchDashboards = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__["useOpenSearchDashboards"])();
  var _opensearchDashboards = opensearchDashboards.services,
    uiSettings = _opensearchDashboards.uiSettings,
    notifications = _opensearchDashboards.notifications,
    storage = _opensearchDashboards.storage,
    appName = _opensearchDashboards.appName,
    docLinks = _opensearchDashboards.docLinks;
  var osdDQLDocs = docLinks.links.opensearchDashboards.dql.base;
  var queryLanguage = props.query && props.query.language;
  var persistedLog = react__WEBPACK_IMPORTED_MODULE_2___default.a.useMemo(function () {
    return queryLanguage && uiSettings && storage && appName ? Object(_query__WEBPACK_IMPORTED_MODULE_9__["getQueryLog"])(uiSettings, storage, appName, queryLanguage) : undefined;
  }, [appName, queryLanguage, uiSettings, storage]);
  function onClickSubmitButton(event) {
    if (persistedLog && props.query) {
      persistedLog.add(props.query.query);
    }
    event.preventDefault();
    onSubmit({
      query: props.query,
      dateRange: getDateRange()
    });
  }
  function getDateRange() {
    var defaultTimeSetting = uiSettings.get(_common__WEBPACK_IMPORTED_MODULE_8__["UI_SETTINGS"].TIMEPICKER_TIME_DEFAULTS);
    return {
      from: props.dateRangeFrom || defaultTimeSetting.from,
      to: props.dateRangeTo || defaultTimeSetting.to
    };
  }
  function onQueryChange(query) {
    props.onChange({
      query: query,
      dateRange: getDateRange()
    });
  }
  function onChangeQueryInputFocus(isFocused) {
    setIsQueryInputFocused(isFocused);
  }
  function onTimeChange(_ref) {
    var start = _ref.start,
      end = _ref.end,
      isInvalid = _ref.isInvalid,
      isQuickSelection = _ref.isQuickSelection;
    setIsDateRangeInvalid(isInvalid);
    var retVal = {
      query: props.query,
      dateRange: {
        from: start,
        to: end
      }
    };
    if (isQuickSelection) {
      props.onSubmit(retVal);
    } else {
      props.onChange(retVal);
    }
  }
  function onRefresh(_ref2) {
    var start = _ref2.start,
      end = _ref2.end;
    var retVal = {
      dateRange: {
        from: start,
        to: end
      }
    };
    if (props.onRefresh) {
      props.onRefresh(retVal);
    }
  }
  function onSubmit(_ref3) {
    var query = _ref3.query,
      dateRange = _ref3.dateRange;
    handleLuceneSyntaxWarning();
    if (props.timeHistory) {
      props.timeHistory.add(dateRange);
    }
    props.onSubmit({
      query: query,
      dateRange: dateRange
    });
  }
  function onInputSubmit(query) {
    onSubmit({
      query: query,
      dateRange: getDateRange()
    });
  }
  function toAbsoluteString(value) {
    var roundUp = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    var valueAsMoment = _elastic_datemath__WEBPACK_IMPORTED_MODULE_0___default.a.parse(value, {
      roundUp: roundUp
    });
    if (!valueAsMoment) {
      return value;
    }
    return valueAsMoment.toISOString();
  }
  function renderQueryInput() {
    if (!shouldRenderQueryInput()) return;
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexItem"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(QueryStringInput, {
      disableAutoFocus: props.disableAutoFocus,
      indexPatterns: props.indexPatterns,
      prepend: props.prepend,
      query: props.query,
      screenTitle: props.screenTitle,
      onChange: onQueryChange,
      onChangeQueryInputFocus: onChangeQueryInputFocus,
      onSubmit: onInputSubmit,
      persistedLog: persistedLog,
      dataTestSubj: props.dataTestSubj
    }));
  }
  function renderSharingMetaFields() {
    var _getDateRange = getDateRange(),
      from = _getDateRange.from,
      to = _getDateRange.to;
    var dateRangePretty = Object(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["prettyDuration"])(toAbsoluteString(from), toAbsoluteString(to), [], uiSettings.get('dateFormat'));
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", {
      "data-shared-timefilter-duration": dateRangePretty,
      "data-test-subj": "dataSharedTimefilterDuration"
    });
  }
  function shouldRenderDatePicker() {
    return Boolean(props.showDatePicker || props.showAutoRefreshOnly);
  }
  function shouldRenderQueryInput() {
    return Boolean(props.showQueryInput && props.indexPatterns && props.query && storage);
  }
  function renderUpdateButton() {
    var button = props.customSubmitButton ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.cloneElement(props.customSubmitButton, {
      onClick: onClickSubmitButton
    }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiSuperUpdateButton"], {
      needsUpdate: props.isDirty,
      isDisabled: isDateRangeInvalid,
      isLoading: props.isLoading,
      onClick: onClickSubmitButton,
      "data-test-subj": "querySubmitButton"
    });
    if (!shouldRenderDatePicker()) {
      return button;
    }
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_no_data_popover__WEBPACK_IMPORTED_MODULE_10__["NoDataPopover"], {
      storage: storage,
      showNoDataPopover: props.indicateNoData
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexGroup"], {
      responsive: false,
      gutterSize: "s"
    }, renderDatePicker(), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexItem"], {
      grow: false
    }, button)));
  }
  function renderDatePicker() {
    if (!shouldRenderDatePicker()) {
      return null;
    }
    var recentlyUsedRanges;
    if (props.timeHistory) {
      recentlyUsedRanges = props.timeHistory.get().map(function (_ref4) {
        var from = _ref4.from,
          to = _ref4.to;
        return {
          start: from,
          end: to
        };
      });
    }
    var commonlyUsedRanges = uiSettings.get(_common__WEBPACK_IMPORTED_MODULE_8__["UI_SETTINGS"].TIMEPICKER_QUICK_RANGES).map(function (_ref5) {
      var from = _ref5.from,
        to = _ref5.to,
        display = _ref5.display;
      return {
        start: from,
        end: to,
        label: display
      };
    });
    var wrapperClasses = classnames__WEBPACK_IMPORTED_MODULE_1___default()('osdQueryBar__datePickerWrapper', {
      // eslint-disable-next-line @typescript-eslint/naming-convention
      'osdQueryBar__datePickerWrapper-isHidden': isQueryInputFocused
    });
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexItem"], {
      className: wrapperClasses
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiSuperDatePicker"], {
      start: props.dateRangeFrom,
      end: props.dateRangeTo,
      isPaused: props.isRefreshPaused,
      refreshInterval: props.refreshInterval,
      onTimeChange: onTimeChange,
      onRefresh: onRefresh,
      onRefreshChange: props.onRefreshChange,
      showUpdateButton: false,
      recentlyUsedRanges: recentlyUsedRanges,
      commonlyUsedRanges: commonlyUsedRanges,
      dateFormat: uiSettings.get('dateFormat'),
      isAutoRefreshOnly: props.showAutoRefreshOnly,
      className: "osdQueryBar__datePicker"
    }));
  }
  function handleLuceneSyntaxWarning() {
    if (!props.query) return;
    var _props$query = props.query,
      query = _props$query.query,
      language = _props$query.language;
    if (language === 'kuery' && typeof query === 'string' && (!storage || !storage.get('opensearchDashboards.luceneSyntaxWarningOptOut')) && Object(_common__WEBPACK_IMPORTED_MODULE_8__["doesKueryExpressionHaveLuceneSyntaxError"])(query)) {
      var toast = notifications.toasts.addWarning({
        title: _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('data.query.queryBar.luceneSyntaxWarningTitle', {
          defaultMessage: 'Lucene syntax warning'
        }),
        text: Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__["toMountPoint"])( /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("p", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_5__["FormattedMessage"], {
          id: "data.query.queryBar.luceneSyntaxWarningMessage",
          defaultMessage: "It looks like you may be trying to use Lucene query syntax, although you have opensearchDashboards Query Language (DQL) selected. Please review the DQL docs {link}.",
          values: {
            link: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiLink"], {
              href: osdDQLDocs,
              target: "_blank"
            }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_5__["FormattedMessage"], {
              id: "data.query.queryBar.syntaxOptionsDescription.docsLinkText",
              defaultMessage: "here"
            }))
          }
        })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexGroup"], {
          justifyContent: "flexEnd",
          gutterSize: "s"
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexItem"], {
          grow: false
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiButton"], {
          size: "s",
          onClick: function onClick() {
            return onLuceneSyntaxWarningOptOut(toast);
          }
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_5__["FormattedMessage"], {
          id: "data.query.queryBar.luceneSyntaxWarningOptOutText",
          defaultMessage: "Don't show again"
        }))))))
      });
    }
  }
  function onLuceneSyntaxWarningOptOut(toast) {
    if (!storage) return;
    storage.set('opensearchDashboards.luceneSyntaxWarningOptOut', true);
    notifications.toasts.remove(toast);
  }
  var classes = classnames__WEBPACK_IMPORTED_MODULE_1___default()('osdQueryBar', {
    'osdQueryBar--withDatePicker': props.showDatePicker
  });
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexGroup"], {
    className: classes,
    responsive: !!props.showDatePicker,
    gutterSize: "s",
    justifyContent: "flexEnd"
  }, renderQueryInput(), renderSharingMetaFields(), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_4__["EuiFlexItem"], {
    grow: false
  }, renderUpdateButton()));
}
QueryBarTopRow.defaultProps = {
  showQueryInput: true,
  showDatePicker: true,
  showAutoRefreshOnly: false
};

/***/ })

}]);
//# sourceMappingURL=data.chunk.1.js.map