(window["data_bundle_jsonpfunction"] = window["data_bundle_jsonpfunction"] || []).push([[2],{

/***/ "./public/ui/filter_bar/filter_bar.tsx":
/*!*********************************************!*\
  !*** ./public/ui/filter_bar/filter_bar.tsx ***!
  \*********************************************/
/*! exports provided: FilterBar */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FilterBar", function() { return FilterBar; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _osd_std__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @osd/std */ "../../../packages/osd-std/target/web/index.js");
/* harmony import */ var _filter_editor__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./filter_editor */ "./public/ui/filter_bar/filter_editor/index.tsx");
/* harmony import */ var _filter_item__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./filter_item */ "./public/ui/filter_bar/filter_item.tsx");
/* harmony import */ var _filter_options__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./filter_options */ "./public/ui/filter_bar/filter_options.tsx");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../../common */ "./common/index.ts");
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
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











var maxFilterWidth = 600;
function FilterBarUI(props) {
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_3__["useState"])(false),
    _useState2 = _slicedToArray(_useState, 2),
    isAddFilterPopoverOpen = _useState2[0],
    setIsAddFilterPopoverOpen = _useState2[1];
  var opensearchDashboards = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_8__["useOpenSearchDashboards"])();
  var _useState3 = Object(react__WEBPACK_IMPORTED_MODULE_3__["useState"])(maxFilterWidth),
    _useState4 = _slicedToArray(_useState3, 2),
    filterWidth = _useState4[0],
    setFilterWidth = _useState4[1];
  var uiSettings = opensearchDashboards.services.uiSettings;
  if (!uiSettings) return null;
  function onFiltersUpdated(filters) {
    if (props.onFiltersUpdated) {
      props.onFiltersUpdated(filters);
    }
  }
  function renderItems() {
    return props.filters.map(function (filter, i) {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
        key: i,
        grow: false,
        className: "globalFilterBar__flexItem"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_filter_item__WEBPACK_IMPORTED_MODULE_6__["FilterItem"], {
        id: "".concat(i),
        intl: props.intl,
        filter: filter,
        onUpdate: function onUpdate(newFilter) {
          return _onUpdate(i, newFilter);
        },
        onRemove: function onRemove() {
          return _onRemove(i);
        },
        indexPatterns: props.indexPatterns,
        uiSettings: uiSettings
      }));
    });
  }
  function onResize(dimensions) {
    setFilterWidth(dimensions.width);
  }
  function renderAddFilter() {
    var isPinned = uiSettings.get(_common__WEBPACK_IMPORTED_MODULE_9__["UI_SETTINGS"].FILTERS_PINNED_BY_DEFAULT);
    var _props$indexPatterns = _slicedToArray(props.indexPatterns, 1),
      indexPattern = _props$indexPatterns[0];
    var index = indexPattern && indexPattern.id;
    var newFilter = Object(_common__WEBPACK_IMPORTED_MODULE_9__["buildEmptyFilter"])(isPinned, index);
    var button = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiButtonEmpty"], {
      size: "xs",
      onClick: function onClick() {
        return setIsAddFilterPopoverOpen(true);
      },
      "data-test-subj": "addFilter",
      className: "globalFilterBar__addButton"
    }, "+", ' ', /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
      id: "data.filter.filterBar.addFilterButtonLabel",
      defaultMessage: "Add filter"
    }));
    return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
      grow: false
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiPopover"], {
      id: "addFilterPopover",
      button: button,
      isOpen: isAddFilterPopoverOpen,
      closePopover: function closePopover() {
        return setIsAddFilterPopoverOpen(false);
      },
      anchorPosition: "downLeft",
      panelPaddingSize: "none",
      ownFocus: true,
      initialFocus: ".globalFilterEditor__fieldInput input",
      repositionOnScroll: true
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiResizeObserver"], {
      onResize: onResize
    }, function (resizeRef) {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement("div", {
        style: {
          width: maxFilterWidth,
          maxWidth: '100%'
        },
        ref: resizeRef
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
        style: {
          width: filterWidth
        },
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_filter_editor__WEBPACK_IMPORTED_MODULE_5__["FilterEditor"], {
        filter: newFilter,
        indexPatterns: props.indexPatterns,
        onSubmit: onAdd,
        onCancel: function onCancel() {
          return setIsAddFilterPopoverOpen(false);
        },
        key: Object(_osd_std__WEBPACK_IMPORTED_MODULE_4__["stringify"])(newFilter)
      })));
    })));
  }
  function onAdd(filter) {
    setIsAddFilterPopoverOpen(false);
    var filters = [].concat(_toConsumableArray(props.filters), [filter]);
    onFiltersUpdated(filters);
  }
  function _onRemove(i) {
    var filters = _toConsumableArray(props.filters);
    filters.splice(i, 1);
    onFiltersUpdated(filters);
  }
  function _onUpdate(i, filter) {
    var filters = _toConsumableArray(props.filters);
    filters[i] = filter;
    onFiltersUpdated(filters);
  }
  function onEnableAll() {
    var filters = props.filters.map(_common__WEBPACK_IMPORTED_MODULE_9__["enableFilter"]);
    onFiltersUpdated(filters);
  }
  function onDisableAll() {
    var filters = props.filters.map(_common__WEBPACK_IMPORTED_MODULE_9__["disableFilter"]);
    onFiltersUpdated(filters);
  }
  function onPinAll() {
    var filters = props.filters.map(_common__WEBPACK_IMPORTED_MODULE_9__["pinFilter"]);
    onFiltersUpdated(filters);
  }
  function onUnpinAll() {
    var filters = props.filters.map(_common__WEBPACK_IMPORTED_MODULE_9__["unpinFilter"]);
    onFiltersUpdated(filters);
  }
  function onToggleAllNegated() {
    var filters = props.filters.map(_common__WEBPACK_IMPORTED_MODULE_9__["toggleFilterNegated"]);
    onFiltersUpdated(filters);
  }
  function onToggleAllDisabled() {
    var filters = props.filters.map(_common__WEBPACK_IMPORTED_MODULE_9__["toggleFilterDisabled"]);
    onFiltersUpdated(filters);
  }
  function onRemoveAll() {
    onFiltersUpdated([]);
  }
  var classes = classnames__WEBPACK_IMPORTED_MODULE_2___default()('globalFilterBar', props.className);
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexGroup"], {
    className: "globalFilterGroup",
    gutterSize: "none",
    alignItems: "flexStart",
    responsive: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
    className: "globalFilterGroup__branch",
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_filter_options__WEBPACK_IMPORTED_MODULE_7__["FilterOptions"], {
    onEnableAll: onEnableAll,
    onDisableAll: onDisableAll,
    onPinAll: onPinAll,
    onUnpinAll: onUnpinAll,
    onToggleAllNegated: onToggleAllNegated,
    onToggleAllDisabled: onToggleAllDisabled,
    onRemoveAll: onRemoveAll
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
    className: "globalFilterGroup__filterFlexItem"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexGroup"], {
    className: classes,
    wrap: true,
    responsive: false,
    gutterSize: "xs",
    alignItems: "center"
  }, renderItems(), renderAddFilter())));
}
var FilterBar = Object(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["injectI18n"])(FilterBarUI);

/***/ }),

/***/ "./public/ui/filter_bar/filter_editor/generic_combo_box.tsx":
/*!******************************************************************!*\
  !*** ./public/ui/filter_bar/filter_editor/generic_combo_box.tsx ***!
  \******************************************************************/
/*! exports provided: GenericComboBox */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "GenericComboBox", function() { return GenericComboBox; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
var _excluded = ["options", "selectedOptions", "getLabel", "onChange"];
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
 * A generic combo box. Instead of accepting a set of options that contain a `label`, it accepts
 * any type of object. It also accepts a `getLabel` function that each object will be sent through
 * to get the label to be passed to the combo box. The `onChange` will trigger with the actual
 * selected objects, rather than an option object.
 */
function GenericComboBox(props) {
  var options = props.options,
    selectedOptions = props.selectedOptions,
    getLabel = props.getLabel,
    onChange = props.onChange,
    otherProps = _objectWithoutProperties(props, _excluded);
  var labels = options.map(getLabel);
  var euiOptions = labels.map(function (label) {
    return {
      label: label
    };
  });
  var selectedEuiOptions = selectedOptions.filter(function (option) {
    return options.indexOf(option) !== -1;
  }).map(function (option) {
    return euiOptions[options.indexOf(option)];
  });
  var onComboBoxChange = function onComboBoxChange(newOptions) {
    var newValues = newOptions.map(function (_ref) {
      var label = _ref.label;
      return options[labels.indexOf(label)];
    });
    onChange(newValues);
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiComboBox"], _extends({
    options: euiOptions,
    selectedOptions: selectedEuiOptions,
    onChange: onComboBoxChange,
    sortMatchesBy: "startsWith"
  }, otherProps));
}

/***/ }),

/***/ "./public/ui/filter_bar/filter_editor/index.tsx":
/*!******************************************************!*\
  !*** ./public/ui/filter_bar/filter_editor/index.tsx ***!
  \******************************************************/
/*! exports provided: FilterEditor */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FilterEditor", function() { return FilterEditor; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _osd_std__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @osd/std */ "../../../packages/osd-std/target/web/index.js");
/* harmony import */ var _generic_combo_box__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./generic_combo_box */ "./public/ui/filter_bar/filter_editor/generic_combo_box.tsx");
/* harmony import */ var _lib_filter_editor_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./lib/filter_editor_utils */ "./public/ui/filter_bar/filter_editor/lib/filter_editor_utils.ts");
/* harmony import */ var _phrase_value_input__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./phrase_value_input */ "./public/ui/filter_bar/filter_editor/phrase_value_input.tsx");
/* harmony import */ var _phrases_values_input__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./phrases_values_input */ "./public/ui/filter_bar/filter_editor/phrases_values_input.tsx");
/* harmony import */ var _range_value_input__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./range_value_input */ "./public/ui/filter_bar/filter_editor/range_value_input.tsx");
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../../../common */ "./common/index.ts");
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













var FilterEditorUI = /*#__PURE__*/function (_Component) {
  _inherits(FilterEditorUI, _Component);
  var _super = _createSuper(FilterEditorUI);
  function FilterEditorUI(props) {
    var _this;
    _classCallCheck(this, FilterEditorUI);
    _this = _super.call(this, props);
    _defineProperty(_assertThisInitialized(_this), "toggleCustomEditor", function () {
      var isCustomEditorOpen = !_this.state.isCustomEditorOpen;
      _this.setState({
        isCustomEditorOpen: isCustomEditorOpen
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onIndexPatternChange", function (_ref) {
      var _ref2 = _slicedToArray(_ref, 1),
        selectedIndexPattern = _ref2[0];
      var selectedField = undefined;
      var selectedOperator = undefined;
      var params = undefined;
      _this.setState({
        selectedIndexPattern: selectedIndexPattern,
        selectedField: selectedField,
        selectedOperator: selectedOperator,
        params: params
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onFieldChange", function (_ref3) {
      var _ref4 = _slicedToArray(_ref3, 1),
        selectedField = _ref4[0];
      var selectedOperator = undefined;
      var params = undefined;
      _this.setState({
        selectedField: selectedField,
        selectedOperator: selectedOperator,
        params: params
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onOperatorChange", function (_ref5) {
      var _ref6 = _slicedToArray(_ref5, 1),
        selectedOperator = _ref6[0];
      // Only reset params when the operator type changes
      var params = Object(lodash__WEBPACK_IMPORTED_MODULE_3__["get"])(_this.state.selectedOperator, 'type') === Object(lodash__WEBPACK_IMPORTED_MODULE_3__["get"])(selectedOperator, 'type') ? _this.state.params : undefined;
      _this.setState({
        selectedOperator: selectedOperator,
        params: params
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onCustomLabelSwitchChange", function (event) {
      var useCustomLabel = event.target.checked;
      var customLabel = event.target.checked ? '' : null;
      _this.setState({
        useCustomLabel: useCustomLabel,
        customLabel: customLabel
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onCustomLabelChange", function (event) {
      var customLabel = event.target.value;
      _this.setState({
        customLabel: customLabel
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onParamsChange", function (params) {
      _this.setState({
        params: params
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onQueryDslChange", function (queryDsl) {
      _this.setState({
        queryDsl: queryDsl
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onSubmit", function () {
      var _this$state = _this.state,
        indexPattern = _this$state.selectedIndexPattern,
        field = _this$state.selectedField,
        operator = _this$state.selectedOperator,
        params = _this$state.params,
        useCustomLabel = _this$state.useCustomLabel,
        customLabel = _this$state.customLabel,
        isCustomEditorOpen = _this$state.isCustomEditorOpen,
        queryDsl = _this$state.queryDsl;
      var $state = _this.props.filter.$state;
      if (!$state || !$state.store) {
        return; // typescript validation
      }

      var alias = useCustomLabel ? customLabel : null;
      if (isCustomEditorOpen) {
        var _this$props$filter$me = _this.props.filter.meta,
          index = _this$props$filter$me.index,
          disabled = _this$props$filter$me.disabled,
          negate = _this$props$filter$me.negate;
        var newIndex = index || _this.props.indexPatterns[0].id;
        var body = Object(_osd_std__WEBPACK_IMPORTED_MODULE_5__["parse"])(queryDsl);
        var _filter = Object(_common__WEBPACK_IMPORTED_MODULE_11__["buildCustomFilter"])(newIndex, body, disabled, negate, alias, $state.store);
        _this.props.onSubmit(_filter);
      } else if (indexPattern && field && operator) {
        var _filter2 = Object(_common__WEBPACK_IMPORTED_MODULE_11__["buildFilter"])(indexPattern, field, operator.type, operator.negate, _this.props.filter.meta.disabled, params !== null && params !== void 0 ? params : '', alias, $state.store);
        _this.props.onSubmit(_filter2);
      }
    });
    _this.state = {
      selectedIndexPattern: _this.getIndexPatternFromFilter(),
      selectedField: _this.getFieldFromFilter(),
      selectedOperator: _this.getSelectedOperator(),
      params: Object(_common__WEBPACK_IMPORTED_MODULE_11__["getFilterParams"])(props.filter),
      useCustomLabel: props.filter.meta.alias !== null,
      customLabel: props.filter.meta.alias,
      queryDsl: Object(_osd_std__WEBPACK_IMPORTED_MODULE_5__["stringify"])(Object(_common__WEBPACK_IMPORTED_MODULE_11__["cleanFilter"])(props.filter), null, 2),
      isCustomEditorOpen: _this.isUnknownFilterType()
    };
    return _this;
  }
  _createClass(FilterEditorUI, [{
    key: "render",
    value: function render() {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiPopoverTitle"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexGroup"], {
        alignItems: "baseline",
        responsive: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
        id: "data.filter.filterEditor.editFilterPopupTitle",
        defaultMessage: "Edit filter"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
        grow: false,
        className: "filterEditor__hiddenItem"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiButtonEmpty"], {
        size: "xs",
        "data-test-subj": "editQueryDSL",
        onClick: this.toggleCustomEditor
      }, this.state.isCustomEditorOpen ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
        id: "data.filter.filterEditor.editFilterValuesButtonLabel",
        defaultMessage: "Edit filter values"
      }) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
        id: "data.filter.filterEditor.editQueryDslButtonLabel",
        defaultMessage: "Edit as Query DSL"
      }))))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("div", {
        className: "globalFilterItem__editorForm"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiForm"], null, this.renderIndexPatternInput(), this.state.isCustomEditorOpen ? this.renderCustomEditor() : this.renderRegularEditor(), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiSpacer"], {
        size: "m"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiSwitch"], {
        id: "filterEditorCustomLabelSwitch",
        "data-test-subj": "createCustomLabel",
        label: this.props.intl.formatMessage({
          id: 'data.filter.filterEditor.createCustomLabelSwitchLabel',
          defaultMessage: 'Create custom label?'
        }),
        checked: this.state.useCustomLabel,
        onChange: this.onCustomLabelSwitchChange
      }), this.state.useCustomLabel && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiSpacer"], {
        size: "m"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFormRow"], {
        fullWidth: true,
        label: this.props.intl.formatMessage({
          id: 'data.filter.filterEditor.createCustomLabelInputLabel',
          defaultMessage: 'Custom label'
        })
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFieldText"], {
        fullWidth: true,
        value: "".concat(this.state.customLabel),
        onChange: this.onCustomLabelChange
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiSpacer"], {
        size: "m"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexGroup"], {
        direction: "rowReverse",
        alignItems: "center",
        responsive: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiButton"], {
        fill: true,
        onClick: this.onSubmit,
        isDisabled: !this.isFilterValid(),
        "data-test-subj": "saveFilter"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
        id: "data.filter.filterEditor.saveButtonLabel",
        defaultMessage: "Save"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
        grow: false
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiButtonEmpty"], {
        flush: "right",
        onClick: this.props.onCancel,
        "data-test-subj": "cancelSaveFilter"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["FormattedMessage"], {
        id: "data.filter.filterEditor.cancelButtonLabel",
        defaultMessage: "Cancel"
      }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], null)))));
    }
  }, {
    key: "renderIndexPatternInput",
    value: function renderIndexPatternInput() {
      var _this2 = this;
      if (this.props.indexPatterns.length <= 1 && this.props.indexPatterns.find(function (indexPattern) {
        return indexPattern === _this2.getIndexPatternFromFilter();
      })) {
        /**
         * Don't render the index pattern selector if there's just one \ zero index patterns
         * and if the index pattern the filter was LOADED with is in the indexPatterns list.
         **/

        return '';
      }
      var selectedIndexPattern = this.state.selectedIndexPattern;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexGroup"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFormRow"], {
        label: this.props.intl.formatMessage({
          id: 'data.filter.filterEditor.indexPatternSelectLabel',
          defaultMessage: 'Index Pattern'
        })
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(IndexPatternComboBox, {
        placeholder: this.props.intl.formatMessage({
          id: 'data.filter.filterBar.indexPatternSelectPlaceholder',
          defaultMessage: 'Select an index pattern'
        }),
        options: this.props.indexPatterns,
        selectedOptions: selectedIndexPattern ? [selectedIndexPattern] : [],
        getLabel: function getLabel(indexPattern) {
          return indexPattern.title;
        },
        onChange: this.onIndexPatternChange,
        singleSelection: {
          asPlainText: true
        },
        isClearable: false,
        "data-test-subj": "filterIndexPatternsSelect"
      }))));
    }
  }, {
    key: "renderRegularEditor",
    value: function renderRegularEditor() {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexGroup"], {
        responsive: false,
        gutterSize: "s"
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
        grow: 2
      }, this.renderFieldInput()), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
        grow: false,
        style: {
          flexBasis: 160
        }
      }, this.renderOperatorInput())), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiSpacer"], {
        size: "s"
      }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("div", {
        "data-test-subj": "filterParams"
      }, this.renderParamsEditor()));
    }
  }, {
    key: "renderFieldInput",
    value: function renderFieldInput() {
      var _this$state2 = this.state,
        selectedIndexPattern = _this$state2.selectedIndexPattern,
        selectedField = _this$state2.selectedField;
      var fields = selectedIndexPattern ? Object(_lib_filter_editor_utils__WEBPACK_IMPORTED_MODULE_7__["getFilterableFields"])(selectedIndexPattern) : [];
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFormRow"], {
        label: this.props.intl.formatMessage({
          id: 'data.filter.filterEditor.fieldSelectLabel',
          defaultMessage: 'Field'
        })
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(FieldComboBox, {
        id: "fieldInput",
        fullWidth: true,
        isDisabled: !selectedIndexPattern,
        placeholder: this.props.intl.formatMessage({
          id: 'data.filter.filterEditor.fieldSelectPlaceholder',
          defaultMessage: 'Select a field first'
        }),
        options: fields,
        selectedOptions: selectedField ? [selectedField] : [],
        getLabel: function getLabel(field) {
          return field.name;
        },
        onChange: this.onFieldChange,
        singleSelection: {
          asPlainText: true
        },
        isClearable: false,
        className: "globalFilterEditor__fieldInput",
        "data-test-subj": "filterFieldSuggestionList"
      }));
    }
  }, {
    key: "renderOperatorInput",
    value: function renderOperatorInput() {
      var _this$state3 = this.state,
        selectedField = _this$state3.selectedField,
        selectedOperator = _this$state3.selectedOperator;
      var operators = selectedField ? Object(_lib_filter_editor_utils__WEBPACK_IMPORTED_MODULE_7__["getOperatorOptions"])(selectedField) : [];
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFormRow"], {
        label: this.props.intl.formatMessage({
          id: 'data.filter.filterEditor.operatorSelectLabel',
          defaultMessage: 'Operator'
        })
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(OperatorComboBox, {
        isDisabled: !selectedField,
        placeholder: selectedField ? this.props.intl.formatMessage({
          id: 'data.filter.filterEditor.operatorSelectPlaceholderSelect',
          defaultMessage: 'Select'
        }) : this.props.intl.formatMessage({
          id: 'data.filter.filterEditor.operatorSelectPlaceholderWaiting',
          defaultMessage: 'Waiting'
        }),
        options: operators,
        selectedOptions: selectedOperator ? [selectedOperator] : [],
        getLabel: function getLabel(_ref7) {
          var message = _ref7.message;
          return message;
        },
        onChange: this.onOperatorChange,
        singleSelection: {
          asPlainText: true
        },
        isClearable: false,
        "data-test-subj": "filterOperatorList"
      }));
    }
  }, {
    key: "renderCustomEditor",
    value: function renderCustomEditor() {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFormRow"], {
        label: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.filter.filterEditor.queryDslLabel', {
          defaultMessage: 'OpenSearch Query DSL'
        }),
        fullWidth: true
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiCodeEditor"], {
        value: this.state.queryDsl,
        onChange: this.onQueryDslChange,
        mode: "json",
        width: "100%",
        height: "250px"
      }));
    }
  }, {
    key: "renderParamsEditor",
    value: function renderParamsEditor() {
      var indexPattern = this.state.selectedIndexPattern;
      if (!indexPattern || !this.state.selectedOperator) {
        return '';
      }
      switch (this.state.selectedOperator.type) {
        case 'exists':
          return '';
        case 'phrase':
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_phrase_value_input__WEBPACK_IMPORTED_MODULE_8__["PhraseValueInput"], {
            indexPattern: indexPattern,
            field: this.state.selectedField,
            value: this.state.params,
            onChange: this.onParamsChange,
            "data-test-subj": "phraseValueInput"
          });
        case 'phrases':
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_phrases_values_input__WEBPACK_IMPORTED_MODULE_9__["PhrasesValuesInput"], {
            indexPattern: indexPattern,
            field: this.state.selectedField,
            values: this.state.params,
            onChange: this.onParamsChange
          });
        case 'range':
          return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_range_value_input__WEBPACK_IMPORTED_MODULE_10__["RangeValueInput"], {
            field: this.state.selectedField,
            value: this.state.params,
            onChange: this.onParamsChange
          });
      }
    }
  }, {
    key: "isUnknownFilterType",
    value: function isUnknownFilterType() {
      var type = this.props.filter.meta.type;
      return !!type && !['phrase', 'phrases', 'range', 'exists'].includes(type);
    }
  }, {
    key: "getIndexPatternFromFilter",
    value: function getIndexPatternFromFilter() {
      return Object(_common__WEBPACK_IMPORTED_MODULE_11__["getIndexPatternFromFilter"])(this.props.filter, this.props.indexPatterns);
    }
  }, {
    key: "getFieldFromFilter",
    value: function getFieldFromFilter() {
      var indexPattern = this.getIndexPatternFromFilter();
      return indexPattern && Object(_lib_filter_editor_utils__WEBPACK_IMPORTED_MODULE_7__["getFieldFromFilter"])(this.props.filter, indexPattern);
    }
  }, {
    key: "getSelectedOperator",
    value: function getSelectedOperator() {
      return Object(_lib_filter_editor_utils__WEBPACK_IMPORTED_MODULE_7__["getOperatorFromFilter"])(this.props.filter);
    }
  }, {
    key: "isFilterValid",
    value: function isFilterValid() {
      var _this$state4 = this.state,
        isCustomEditorOpen = _this$state4.isCustomEditorOpen,
        queryDsl = _this$state4.queryDsl,
        indexPattern = _this$state4.selectedIndexPattern,
        field = _this$state4.selectedField,
        operator = _this$state4.selectedOperator,
        params = _this$state4.params;
      if (isCustomEditorOpen) {
        try {
          return Boolean(Object(_osd_std__WEBPACK_IMPORTED_MODULE_5__["parse"])(queryDsl));
        } catch (e) {
          return false;
        }
      }
      return Object(_lib_filter_editor_utils__WEBPACK_IMPORTED_MODULE_7__["isFilterValid"])(indexPattern, field, operator, params);
    }
  }]);
  return FilterEditorUI;
}(react__WEBPACK_IMPORTED_MODULE_4__["Component"]);
function IndexPatternComboBox(props) {
  return Object(_generic_combo_box__WEBPACK_IMPORTED_MODULE_6__["GenericComboBox"])(props);
}
function FieldComboBox(props) {
  return Object(_generic_combo_box__WEBPACK_IMPORTED_MODULE_6__["GenericComboBox"])(props);
}
function OperatorComboBox(props) {
  return Object(_generic_combo_box__WEBPACK_IMPORTED_MODULE_6__["GenericComboBox"])(props);
}
var FilterEditor = Object(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["injectI18n"])(FilterEditorUI);

/***/ }),

/***/ "./public/ui/filter_bar/filter_editor/lib/filter_editor_utils.ts":
/*!***********************************************************************!*\
  !*** ./public/ui/filter_bar/filter_editor/lib/filter_editor_utils.ts ***!
  \***********************************************************************/
/*! exports provided: getFieldFromFilter, getOperatorFromFilter, getFilterableFields, getOperatorOptions, validateParams, isFilterValid */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getFieldFromFilter", function() { return getFieldFromFilter; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getOperatorFromFilter", function() { return getOperatorFromFilter; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getFilterableFields", function() { return getFilterableFields; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "getOperatorOptions", function() { return getOperatorOptions; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "validateParams", function() { return validateParams; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isFilterValid", function() { return isFilterValid; });
/* harmony import */ var _elastic_datemath__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/datemath */ "../../../node_modules/@elastic/datemath/target/index.js");
/* harmony import */ var _elastic_datemath__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_datemath__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _filter_operators__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./filter_operators */ "./public/ui/filter_bar/filter_editor/lib/filter_operators.ts");
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../common */ "./common/index.ts");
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




function getFieldFromFilter(filter, indexPattern) {
  return indexPattern.fields.find(function (field) {
    return field.name === filter.meta.key;
  });
}
function getOperatorFromFilter(filter) {
  return _filter_operators__WEBPACK_IMPORTED_MODULE_1__["FILTER_OPERATORS"].find(function (operator) {
    return filter.meta.type === operator.type && filter.meta.negate === operator.negate;
  });
}
function getFilterableFields(indexPattern) {
  return indexPattern.fields.filter(_common__WEBPACK_IMPORTED_MODULE_2__["isFilterable"]);
}
function getOperatorOptions(field) {
  return _filter_operators__WEBPACK_IMPORTED_MODULE_1__["FILTER_OPERATORS"].filter(function (operator) {
    return !operator.fieldTypes || operator.fieldTypes.includes(field.type);
  });
}
function validateParams(params, type) {
  switch (type) {
    case 'date':
      var moment = typeof params === 'string' ? _elastic_datemath__WEBPACK_IMPORTED_MODULE_0___default.a.parse(params) : null;
      return Boolean(typeof params === 'string' && moment && moment.isValid());
    case 'ip':
      try {
        return params.includes('/') ? Boolean(new _common__WEBPACK_IMPORTED_MODULE_2__["CidrMask"](params)) : Boolean(new _common__WEBPACK_IMPORTED_MODULE_2__["Ipv4Address"](params));
      } catch (e) {
        return false;
      }
    default:
      return true;
  }
}
function isFilterValid(indexPattern, field, operator, params) {
  if (!indexPattern || !field || !operator) {
    return false;
  }
  switch (operator.type) {
    case 'phrase':
      return validateParams(params, field.type);
    case 'phrases':
      if (!Array.isArray(params) || !params.length) {
        return false;
      }
      return params.every(function (phrase) {
        return validateParams(phrase, field.type);
      });
    case 'range':
      if (_typeof(params) !== 'object') {
        return false;
      }
      return (!params.from || validateParams(params.from, field.type)) && (!params.to || validateParams(params.to, field.type));
    case 'exists':
      return true;
    default:
      throw new Error("Unknown operator type: ".concat(operator.type));
  }
}

/***/ }),

/***/ "./public/ui/filter_bar/filter_editor/lib/filter_operators.ts":
/*!********************************************************************!*\
  !*** ./public/ui/filter_bar/filter_editor/lib/filter_operators.ts ***!
  \********************************************************************/
/*! exports provided: isOperator, isNotOperator, isOneOfOperator, isNotOneOfOperator, isBetweenOperator, isNotBetweenOperator, existsOperator, doesNotExistOperator, FILTER_OPERATORS */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isOperator", function() { return isOperator; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isNotOperator", function() { return isNotOperator; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isOneOfOperator", function() { return isOneOfOperator; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isNotOneOfOperator", function() { return isNotOneOfOperator; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isBetweenOperator", function() { return isBetweenOperator; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "isNotBetweenOperator", function() { return isNotBetweenOperator; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "existsOperator", function() { return existsOperator; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "doesNotExistOperator", function() { return doesNotExistOperator; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FILTER_OPERATORS", function() { return FILTER_OPERATORS; });
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _common_opensearch_query_filters__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../../../common/opensearch_query/filters */ "./common/opensearch_query/filters/index.ts");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */



var isOperator = {
  message: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('data.filter.filterEditor.isOperatorOptionLabel', {
    defaultMessage: 'is'
  }),
  type: _common_opensearch_query_filters__WEBPACK_IMPORTED_MODULE_1__["FILTERS"].PHRASE,
  negate: false
};
var isNotOperator = {
  message: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('data.filter.filterEditor.isNotOperatorOptionLabel', {
    defaultMessage: 'is not'
  }),
  type: _common_opensearch_query_filters__WEBPACK_IMPORTED_MODULE_1__["FILTERS"].PHRASE,
  negate: true
};
var isOneOfOperator = {
  message: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('data.filter.filterEditor.isOneOfOperatorOptionLabel', {
    defaultMessage: 'is one of'
  }),
  type: _common_opensearch_query_filters__WEBPACK_IMPORTED_MODULE_1__["FILTERS"].PHRASES,
  negate: false,
  fieldTypes: ['string', 'number', 'date', 'ip', 'geo_point', 'geo_shape']
};
var isNotOneOfOperator = {
  message: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('data.filter.filterEditor.isNotOneOfOperatorOptionLabel', {
    defaultMessage: 'is not one of'
  }),
  type: _common_opensearch_query_filters__WEBPACK_IMPORTED_MODULE_1__["FILTERS"].PHRASES,
  negate: true,
  fieldTypes: ['string', 'number', 'date', 'ip', 'geo_point', 'geo_shape']
};
var isBetweenOperator = {
  message: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('data.filter.filterEditor.isBetweenOperatorOptionLabel', {
    defaultMessage: 'is between'
  }),
  type: _common_opensearch_query_filters__WEBPACK_IMPORTED_MODULE_1__["FILTERS"].RANGE,
  negate: false,
  fieldTypes: ['number', 'date', 'ip']
};
var isNotBetweenOperator = {
  message: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('data.filter.filterEditor.isNotBetweenOperatorOptionLabel', {
    defaultMessage: 'is not between'
  }),
  type: _common_opensearch_query_filters__WEBPACK_IMPORTED_MODULE_1__["FILTERS"].RANGE,
  negate: true,
  fieldTypes: ['number', 'date', 'ip']
};
var existsOperator = {
  message: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('data.filter.filterEditor.existsOperatorOptionLabel', {
    defaultMessage: 'exists'
  }),
  type: _common_opensearch_query_filters__WEBPACK_IMPORTED_MODULE_1__["FILTERS"].EXISTS,
  negate: false
};
var doesNotExistOperator = {
  message: _osd_i18n__WEBPACK_IMPORTED_MODULE_0__["i18n"].translate('data.filter.filterEditor.doesNotExistOperatorOptionLabel', {
    defaultMessage: 'does not exist'
  }),
  type: _common_opensearch_query_filters__WEBPACK_IMPORTED_MODULE_1__["FILTERS"].EXISTS,
  negate: true
};
var FILTER_OPERATORS = [isOperator, isNotOperator, isOneOfOperator, isNotOneOfOperator, isBetweenOperator, isNotBetweenOperator, existsOperator, doesNotExistOperator];

/***/ }),

/***/ "./public/ui/filter_bar/filter_editor/phrase_suggestor.tsx":
/*!*****************************************************************!*\
  !*** ./public/ui/filter_bar/filter_editor/phrase_suggestor.tsx ***!
  \*****************************************************************/
/*! exports provided: PhraseSuggestorUI, PhraseSuggestor */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PhraseSuggestorUI", function() { return PhraseSuggestorUI; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PhraseSuggestor", function() { return PhraseSuggestor; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../common */ "./common/index.ts");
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
 * Since both "phrase" and "phrases" filter inputs suggest values (if enabled and the field is
 * aggregatable), we pull out the common logic for requesting suggestions into this component
 * which both of them extend.
 */
var PhraseSuggestorUI = /*#__PURE__*/function (_React$Component) {
  _inherits(PhraseSuggestorUI, _React$Component);
  var _super = _createSuper(PhraseSuggestorUI);
  function PhraseSuggestorUI() {
    var _this;
    _classCallCheck(this, PhraseSuggestorUI);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call.apply(_super, [this].concat(args));
    _defineProperty(_assertThisInitialized(_this), "services", _this.props.opensearchDashboards.services);
    _defineProperty(_assertThisInitialized(_this), "abortController", void 0);
    _defineProperty(_assertThisInitialized(_this), "state", {
      suggestions: [],
      isLoading: false
    });
    _defineProperty(_assertThisInitialized(_this), "onSearchChange", function (value) {
      _this.updateSuggestions("".concat(value));
    });
    _defineProperty(_assertThisInitialized(_this), "updateSuggestions", Object(lodash__WEBPACK_IMPORTED_MODULE_1__["debounce"])( /*#__PURE__*/_asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
      var query,
        _ref2,
        indexPattern,
        field,
        suggestions,
        _args = arguments;
      return _regeneratorRuntime().wrap(function _callee$(_context) {
        while (1) switch (_context.prev = _context.next) {
          case 0:
            query = _args.length > 0 && _args[0] !== undefined ? _args[0] : '';
            if (_this.abortController) _this.abortController.abort();
            _this.abortController = new AbortController();
            _ref2 = _this.props, indexPattern = _ref2.indexPattern, field = _ref2.field;
            if (!(!field || !_this.isSuggestingValues())) {
              _context.next = 6;
              break;
            }
            return _context.abrupt("return");
          case 6:
            _this.setState({
              isLoading: true
            });
            _context.next = 9;
            return _this.services.data.autocomplete.getValueSuggestions({
              indexPattern: indexPattern,
              field: field,
              query: query,
              signal: _this.abortController.signal
            });
          case 9:
            suggestions = _context.sent;
            _this.setState({
              suggestions: suggestions,
              isLoading: false
            });
          case 11:
          case "end":
            return _context.stop();
        }
      }, _callee);
    })), 500));
    return _this;
  }
  _createClass(PhraseSuggestorUI, [{
    key: "componentDidMount",
    value: function componentDidMount() {
      this.updateSuggestions();
    }
  }, {
    key: "componentWillUnmount",
    value: function componentWillUnmount() {
      if (this.abortController) this.abortController.abort();
    }
  }, {
    key: "isSuggestingValues",
    value: function isSuggestingValues() {
      var shouldSuggestValues = this.services.uiSettings.get(_common__WEBPACK_IMPORTED_MODULE_3__["UI_SETTINGS"].FILTERS_EDITOR_SUGGEST_VALUES);
      var field = this.props.field;
      return shouldSuggestValues && field && field.aggregatable && field.type === 'string';
    }
  }]);
  return PhraseSuggestorUI;
}(react__WEBPACK_IMPORTED_MODULE_0___default.a.Component);
var PhraseSuggestor = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_2__["withOpenSearchDashboards"])(PhraseSuggestorUI);

/***/ }),

/***/ "./public/ui/filter_bar/filter_editor/phrase_value_input.tsx":
/*!*******************************************************************!*\
  !*** ./public/ui/filter_bar/filter_editor/phrase_value_input.tsx ***!
  \*******************************************************************/
/*! exports provided: PhraseValueInput */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PhraseValueInput", function() { return PhraseValueInput; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _generic_combo_box__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./generic_combo_box */ "./public/ui/filter_bar/filter_editor/generic_combo_box.tsx");
/* harmony import */ var _phrase_suggestor__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./phrase_suggestor */ "./public/ui/filter_bar/filter_editor/phrase_suggestor.tsx");
/* harmony import */ var _value_input_type__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./value_input_type */ "./public/ui/filter_bar/filter_editor/value_input_type.tsx");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__);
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









var PhraseValueInputUI = /*#__PURE__*/function (_PhraseSuggestorUI) {
  _inherits(PhraseValueInputUI, _PhraseSuggestorUI);
  var _super = _createSuper(PhraseValueInputUI);
  function PhraseValueInputUI() {
    _classCallCheck(this, PhraseValueInputUI);
    return _super.apply(this, arguments);
  }
  _createClass(PhraseValueInputUI, [{
    key: "render",
    value: function render() {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFormRow"], {
        fullWidth: true,
        label: this.props.intl.formatMessage({
          id: 'data.filter.filterEditor.valueInputLabel',
          defaultMessage: 'Value'
        })
      }, this.isSuggestingValues() ? this.renderWithSuggestions() : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_value_input_type__WEBPACK_IMPORTED_MODULE_6__["ValueInputType"], {
        fullWidth: true,
        placeholder: this.props.intl.formatMessage({
          id: 'data.filter.filterEditor.valueInputPlaceholder',
          defaultMessage: 'Enter a value'
        }),
        value: this.props.value,
        onChange: this.props.onChange,
        type: this.props.field ? this.props.field.type : 'string'
      }));
    }
  }, {
    key: "renderWithSuggestions",
    value: function renderWithSuggestions() {
      var suggestions = this.state.suggestions;
      var _this$props = this.props,
        value = _this$props.value,
        intl = _this$props.intl,
        _onChange = _this$props.onChange;
      // there are cases when the value is a number, this would cause an exception
      var valueAsStr = String(value);
      var options = value ? Object(lodash__WEBPACK_IMPORTED_MODULE_2__["uniq"])([valueAsStr].concat(_toConsumableArray(suggestions))) : suggestions;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(StringComboBox, {
        placeholder: intl.formatMessage({
          id: 'data.filter.filterEditor.valueSelectPlaceholder',
          defaultMessage: 'Select a value'
        }),
        fullWidth: true,
        options: options,
        getLabel: function getLabel(option) {
          return option;
        },
        selectedOptions: value ? [valueAsStr] : [],
        onChange: function onChange(_ref) {
          var _ref2 = _slicedToArray(_ref, 1),
            _ref2$ = _ref2[0],
            newValue = _ref2$ === void 0 ? '' : _ref2$;
          return _onChange(newValue);
        },
        onSearchChange: this.onSearchChange,
        singleSelection: {
          asPlainText: true
        },
        onCreateOption: _onChange,
        isClearable: false,
        "data-test-subj": "filterParamsComboBox phraseParamsComboxBox"
      });
    }
  }]);
  return PhraseValueInputUI;
}(_phrase_suggestor__WEBPACK_IMPORTED_MODULE_5__["PhraseSuggestorUI"]);
function StringComboBox(props) {
  return Object(_generic_combo_box__WEBPACK_IMPORTED_MODULE_4__["GenericComboBox"])(props);
}
var PhraseValueInput = Object(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["injectI18n"])(Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_7__["withOpenSearchDashboards"])(PhraseValueInputUI));

/***/ }),

/***/ "./public/ui/filter_bar/filter_editor/phrases_values_input.tsx":
/*!*********************************************************************!*\
  !*** ./public/ui/filter_bar/filter_editor/phrases_values_input.tsx ***!
  \*********************************************************************/
/*! exports provided: PhrasesValuesInput */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "PhrasesValuesInput", function() { return PhrasesValuesInput; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _generic_combo_box__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./generic_combo_box */ "./public/ui/filter_bar/filter_editor/generic_combo_box.tsx");
/* harmony import */ var _phrase_suggestor__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./phrase_suggestor */ "./public/ui/filter_bar/filter_editor/phrase_suggestor.tsx");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__);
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








var PhrasesValuesInputUI = /*#__PURE__*/function (_PhraseSuggestorUI) {
  _inherits(PhrasesValuesInputUI, _PhraseSuggestorUI);
  var _super = _createSuper(PhrasesValuesInputUI);
  function PhrasesValuesInputUI() {
    _classCallCheck(this, PhrasesValuesInputUI);
    return _super.apply(this, arguments);
  }
  _createClass(PhrasesValuesInputUI, [{
    key: "render",
    value: function render() {
      var suggestions = this.state.suggestions;
      var _this$props = this.props,
        values = _this$props.values,
        intl = _this$props.intl,
        onChange = _this$props.onChange;
      var options = values ? Object(lodash__WEBPACK_IMPORTED_MODULE_2__["uniq"])([].concat(_toConsumableArray(values), _toConsumableArray(suggestions))) : suggestions;
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFormRow"], {
        fullWidth: true,
        label: intl.formatMessage({
          id: 'data.filter.filterEditor.valuesSelectLabel',
          defaultMessage: 'Values'
        })
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(StringComboBox, {
        placeholder: intl.formatMessage({
          id: 'data.filter.filterEditor.valuesSelectPlaceholder',
          defaultMessage: 'Select values'
        }),
        fullWidth: true,
        options: options,
        getLabel: function getLabel(option) {
          return option;
        },
        selectedOptions: values || [],
        onSearchChange: this.onSearchChange,
        onCreateOption: function onCreateOption(option) {
          return onChange([].concat(_toConsumableArray(values || []), [option]));
        },
        onChange: onChange,
        isClearable: false,
        "data-test-subj": "filterParamsComboBox phrasesParamsComboxBox",
        delimiter: ","
      }));
    }
  }]);
  return PhrasesValuesInputUI;
}(_phrase_suggestor__WEBPACK_IMPORTED_MODULE_5__["PhraseSuggestorUI"]);
function StringComboBox(props) {
  return Object(_generic_combo_box__WEBPACK_IMPORTED_MODULE_4__["GenericComboBox"])(props);
}
var PhrasesValuesInput = Object(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["injectI18n"])(Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_6__["withOpenSearchDashboards"])(PhrasesValuesInputUI));

/***/ }),

/***/ "./public/ui/filter_bar/filter_editor/range_value_input.tsx":
/*!******************************************************************!*\
  !*** ./public/ui/filter_bar/filter_editor/range_value_input.tsx ***!
  \******************************************************************/
/*! exports provided: RangeValueInput */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "RangeValueInput", function() { return RangeValueInput; });
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! moment */ "moment");
/* harmony import */ var moment__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(moment__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _value_input_type__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./value_input_type */ "./public/ui/filter_bar/filter_editor/value_input_type.tsx");
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */








function RangeValueInputUI(props) {
  var opensearchDashboards = Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_5__["useOpenSearchDashboards"])();
  var type = props.field ? props.field.type : 'string';
  var tzConfig = opensearchDashboards.services.uiSettings.get('dateFormat:tz');
  var formatDateChange = function formatDateChange(value) {
    if (typeof value !== 'string' && typeof value !== 'number') return value;
    var momentParsedValue = moment__WEBPACK_IMPORTED_MODULE_0___default()(value).tz(tzConfig);
    if (momentParsedValue.isValid()) return momentParsedValue === null || momentParsedValue === void 0 ? void 0 : momentParsedValue.format('YYYY-MM-DDTHH:mm:ss.SSSZ');
    return value;
  };
  var onFromChange = function onFromChange(value) {
    if (typeof value !== 'string' && typeof value !== 'number') {
      throw new Error('Range params must be a string or number');
    }
    props.onChange({
      from: value,
      to: Object(lodash__WEBPACK_IMPORTED_MODULE_3__["get"])(props, 'value.to')
    });
  };
  var onToChange = function onToChange(value) {
    if (typeof value !== 'string' && typeof value !== 'number') {
      throw new Error('Range params must be a string or number');
    }
    props.onChange({
      from: Object(lodash__WEBPACK_IMPORTED_MODULE_3__["get"])(props, 'value.from'),
      to: value
    });
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormControlLayoutDelimited"], {
    fullWidth: true,
    "aria-label": props.intl.formatMessage({
      id: 'data.filter.filterEditor.rangeInputLabel',
      defaultMessage: 'Range'
    }),
    startControl: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_value_input_type__WEBPACK_IMPORTED_MODULE_6__["ValueInputType"], {
      controlOnly: true,
      type: type,
      value: props.value ? props.value.from : undefined,
      onChange: onFromChange,
      onBlur: function onBlur(value) {
        onFromChange(formatDateChange(value));
      },
      placeholder: props.intl.formatMessage({
        id: 'data.filter.filterEditor.rangeStartInputPlaceholder',
        defaultMessage: 'Start of the range'
      })
    }),
    endControl: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_4___default.a.createElement(_value_input_type__WEBPACK_IMPORTED_MODULE_6__["ValueInputType"], {
      controlOnly: true,
      type: type,
      value: props.value ? props.value.to : undefined,
      onChange: onToChange,
      onBlur: function onBlur(value) {
        onToChange(formatDateChange(value));
      },
      placeholder: props.intl.formatMessage({
        id: 'data.filter.filterEditor.rangeEndInputPlaceholder',
        defaultMessage: 'End of the range'
      })
    })
  }));
}
var RangeValueInput = Object(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_2__["injectI18n"])(RangeValueInputUI);

/***/ }),

/***/ "./public/ui/filter_bar/filter_editor/value_input_type.tsx":
/*!*****************************************************************!*\
  !*** ./public/ui/filter_bar/filter_editor/value_input_type.tsx ***!
  \*****************************************************************/
/*! exports provided: ValueInputType */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "ValueInputType", function() { return ValueInputType; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _lib_filter_editor_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./lib/filter_editor_utils */ "./public/ui/filter_bar/filter_editor/lib/filter_editor_utils.ts");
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






var ValueInputTypeUI = /*#__PURE__*/function (_Component) {
  _inherits(ValueInputTypeUI, _Component);
  var _super = _createSuper(ValueInputTypeUI);
  function ValueInputTypeUI() {
    var _this;
    _classCallCheck(this, ValueInputTypeUI);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call.apply(_super, [this].concat(args));
    _defineProperty(_assertThisInitialized(_this), "onBoolChange", function (event) {
      var boolValue = event.target.value === 'true';
      _this.props.onChange(boolValue);
    });
    _defineProperty(_assertThisInitialized(_this), "onChange", function (event) {
      var params = event.target.value;
      _this.props.onChange(params);
    });
    _defineProperty(_assertThisInitialized(_this), "onBlur", function (event) {
      if (_this.props.onBlur) {
        var params = event.target.value;
        _this.props.onBlur(params);
      }
    });
    return _this;
  }
  _createClass(ValueInputTypeUI, [{
    key: "render",
    value: function render() {
      var value = this.props.value;
      var inputElement;
      switch (this.props.type) {
        case 'string':
          inputElement = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFieldText"], {
            fullWidth: this.props.fullWidth,
            placeholder: this.props.placeholder,
            value: value,
            onChange: this.onChange,
            controlOnly: this.props.controlOnly,
            className: this.props.className
          });
          break;
        case 'number':
          inputElement = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFieldNumber"], {
            fullWidth: this.props.fullWidth,
            placeholder: this.props.placeholder,
            value: typeof value === 'string' ? parseFloat(value) : typeof value === 'bigint' ? value.toString() : value,
            onChange: this.onChange,
            controlOnly: this.props.controlOnly,
            className: this.props.className
          });
          break;
        case 'date':
          inputElement = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFieldText"], {
            fullWidth: this.props.fullWidth,
            placeholder: this.props.placeholder,
            value: value,
            onChange: this.onChange,
            onBlur: this.onBlur,
            isInvalid: !Object(lodash__WEBPACK_IMPORTED_MODULE_2__["isEmpty"])(value) && !Object(_lib_filter_editor_utils__WEBPACK_IMPORTED_MODULE_4__["validateParams"])(value, this.props.type),
            controlOnly: this.props.controlOnly,
            className: this.props.className
          });
          break;
        case 'ip':
          inputElement = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFieldText"], {
            fullWidth: this.props.fullWidth,
            placeholder: this.props.placeholder,
            value: value,
            onChange: this.onChange,
            isInvalid: !Object(lodash__WEBPACK_IMPORTED_MODULE_2__["isEmpty"])(value) && !Object(_lib_filter_editor_utils__WEBPACK_IMPORTED_MODULE_4__["validateParams"])(value, this.props.type),
            controlOnly: this.props.controlOnly,
            className: this.props.className
          });
          break;
        case 'boolean':
          inputElement = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiSelect"], {
            fullWidth: this.props.fullWidth,
            options: [{
              value: undefined,
              text: this.props.placeholder
            }, {
              value: 'true',
              text: this.props.intl.formatMessage({
                id: 'data.filter.filterEditor.trueOptionLabel',
                defaultMessage: 'true'
              })
            }, {
              value: 'false',
              text: this.props.intl.formatMessage({
                id: 'data.filter.filterEditor.falseOptionLabel',
                defaultMessage: 'false'
              })
            }],
            value: value,
            onChange: this.onBoolChange,
            className: this.props.className
          });
          break;
        default:
          break;
      }
      return inputElement;
    }
  }]);
  return ValueInputTypeUI;
}(react__WEBPACK_IMPORTED_MODULE_3__["Component"]);
var ValueInputType = Object(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["injectI18n"])(ValueInputTypeUI);

/***/ }),

/***/ "./public/ui/filter_bar/filter_item.tsx":
/*!**********************************************!*\
  !*** ./public/ui/filter_bar/filter_item.tsx ***!
  \**********************************************/
/*! exports provided: FilterItem */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FilterItem", function() { return FilterItem; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _filter_editor__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./filter_editor */ "./public/ui/filter_bar/filter_editor/index.tsx");
/* harmony import */ var _filter_view__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./filter_view */ "./public/ui/filter_bar/filter_view/index.tsx");
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../common */ "./common/index.ts");
/* harmony import */ var _services__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../services */ "./public/services.ts");
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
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








var FILTER_ITEM_OK = '';
var FILTER_ITEM_WARNING = 'warn';
var FILTER_ITEM_ERROR = 'error';
function FilterItem(props) {
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_2__["useState"])(false),
    _useState2 = _slicedToArray(_useState, 2),
    isPopoverOpen = _useState2[0],
    setIsPopoverOpen = _useState2[1];
  var _useState3 = Object(react__WEBPACK_IMPORTED_MODULE_2__["useState"])(undefined),
    _useState4 = _slicedToArray(_useState3, 2),
    indexPatternExists = _useState4[0],
    setIndexPatternExists = _useState4[1];
  var id = props.id,
    filter = props.filter,
    indexPatterns = props.indexPatterns;
  Object(react__WEBPACK_IMPORTED_MODULE_2__["useEffect"])(function () {
    var index = props.filter.meta.index;
    if (index) {
      Object(_services__WEBPACK_IMPORTED_MODULE_6__["getIndexPatterns"])().get(index).then(function (indexPattern) {
        setIndexPatternExists(!!indexPattern);
      })["catch"](function () {
        setIndexPatternExists(false);
      });
    } else {
      // Allow filters without an index pattern and don't validate them.
      setIndexPatternExists(true);
    }
  }, [props.filter.meta.index]);
  function handleBadgeClick(e) {
    if (e.shiftKey) {
      onToggleDisabled();
    } else {
      setIsPopoverOpen(!isPopoverOpen);
    }
  }
  function onSubmit(f) {
    setIsPopoverOpen(false);
    props.onUpdate(f);
  }
  function onTogglePinned() {
    var f = Object(_common__WEBPACK_IMPORTED_MODULE_5__["toggleFilterPinned"])(filter);
    props.onUpdate(f);
  }
  function onToggleNegated() {
    var f = Object(_common__WEBPACK_IMPORTED_MODULE_5__["toggleFilterNegated"])(filter);
    props.onUpdate(f);
  }
  function onToggleDisabled() {
    var f = Object(_common__WEBPACK_IMPORTED_MODULE_5__["toggleFilterDisabled"])(filter);
    props.onUpdate(f);
  }
  function isValidLabel(labelConfig) {
    return labelConfig.status === FILTER_ITEM_OK;
  }
  function isDisabled(labelConfig) {
    var disabled = filter.meta.disabled;
    return disabled || labelConfig.status === FILTER_ITEM_ERROR;
  }
  function getClasses(negate, labelConfig) {
    return classnames__WEBPACK_IMPORTED_MODULE_1___default()('globalFilterItem', {
      'globalFilterItem-isDisabled': isDisabled(labelConfig),
      'globalFilterItem-isError': labelConfig.status === FILTER_ITEM_ERROR,
      'globalFilterItem-isWarning': labelConfig.status === FILTER_ITEM_WARNING,
      'globalFilterItem-isPinned': Object(_common__WEBPACK_IMPORTED_MODULE_5__["isFilterPinned"])(filter),
      'globalFilterItem-isExcluded': negate
    }, props.className);
  }
  function getDataTestSubj(labelConfig) {
    var dataTestSubjKey = filter.meta.key ? "filter-key-".concat(filter.meta.key) : '';
    var dataTestSubjValue = filter.meta.value ? "filter-value-".concat(isValidLabel(labelConfig) ? labelConfig.title : labelConfig.status) : '';
    var dataTestSubjNegated = filter.meta.negate ? 'filter-negated' : '';
    var dataTestSubjDisabled = "filter-".concat(isDisabled(labelConfig) ? 'disabled' : 'enabled');
    var dataTestSubjPinned = "filter-".concat(Object(_common__WEBPACK_IMPORTED_MODULE_5__["isFilterPinned"])(filter) ? 'pinned' : 'unpinned');
    return "filter ".concat(dataTestSubjDisabled, " ").concat(dataTestSubjKey, " ").concat(dataTestSubjValue, " ").concat(dataTestSubjPinned, " ").concat(dataTestSubjNegated);
  }
  function getPanels() {
    var _filter$meta = filter.meta,
      negate = _filter$meta.negate,
      disabled = _filter$meta.disabled;
    return [{
      id: 0,
      items: [{
        name: Object(_common__WEBPACK_IMPORTED_MODULE_5__["isFilterPinned"])(filter) ? props.intl.formatMessage({
          id: 'data.filter.filterBar.unpinFilterButtonLabel',
          defaultMessage: 'Unpin'
        }) : props.intl.formatMessage({
          id: 'data.filter.filterBar.pinFilterButtonLabel',
          defaultMessage: 'Pin across all apps'
        }),
        icon: 'pin',
        onClick: function onClick() {
          setIsPopoverOpen(false);
          onTogglePinned();
        },
        'data-test-subj': 'pinFilter'
      }, {
        name: props.intl.formatMessage({
          id: 'data.filter.filterBar.editFilterButtonLabel',
          defaultMessage: 'Edit filter'
        }),
        icon: 'pencil',
        panel: 1,
        'data-test-subj': 'editFilter'
      }, {
        name: negate ? props.intl.formatMessage({
          id: 'data.filter.filterBar.includeFilterButtonLabel',
          defaultMessage: 'Include results'
        }) : props.intl.formatMessage({
          id: 'data.filter.filterBar.excludeFilterButtonLabel',
          defaultMessage: 'Exclude results'
        }),
        icon: negate ? 'plusInCircle' : 'minusInCircle',
        onClick: function onClick() {
          setIsPopoverOpen(false);
          onToggleNegated();
        },
        'data-test-subj': 'negateFilter'
      }, {
        name: disabled ? props.intl.formatMessage({
          id: 'data.filter.filterBar.enableFilterButtonLabel',
          defaultMessage: 'Re-enable'
        }) : props.intl.formatMessage({
          id: 'data.filter.filterBar.disableFilterButtonLabel',
          defaultMessage: 'Temporarily disable'
        }),
        icon: "".concat(disabled ? 'eye' : 'eyeClosed'),
        onClick: function onClick() {
          setIsPopoverOpen(false);
          onToggleDisabled();
        },
        'data-test-subj': 'disableFilter'
      }, {
        name: props.intl.formatMessage({
          id: 'data.filter.filterBar.deleteFilterButtonLabel',
          defaultMessage: 'Delete'
        }),
        icon: 'trash',
        onClick: function onClick() {
          setIsPopoverOpen(false);
          props.onRemove();
        },
        'data-test-subj': 'deleteFilter'
      }]
    }, {
      id: 1,
      width: 600,
      content: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_filter_editor__WEBPACK_IMPORTED_MODULE_3__["FilterEditor"], {
        filter: filter,
        indexPatterns: indexPatterns,
        onSubmit: onSubmit,
        onCancel: function onCancel() {
          setIsPopoverOpen(false);
        }
      }))
    }];
  }

  /**
   * Checks if filter field exists in any of the index patterns provided,
   * Because if so, a filter for the wrong index pattern may still be applied.
   * This function makes this behavior explicit, but it needs to be revised.
   */
  function isFilterApplicable() {
    var _filter$meta2;
    // Any filter is applicable if no index patterns were provided to FilterBar.
    if (!props.indexPatterns.length) return true;
    var ip = Object(_common__WEBPACK_IMPORTED_MODULE_5__["getIndexPatternFromFilter"])(filter, indexPatterns);
    if (ip) return true;
    var allFields = indexPatterns.map(function (indexPattern) {
      return indexPattern.fields.map(function (field) {
        return field.name;
      });
    });
    var flatFields = allFields.reduce(function (acc, it) {
      return [].concat(_toConsumableArray(acc), _toConsumableArray(it));
    }, []);
    return flatFields.includes(((_filter$meta2 = filter.meta) === null || _filter$meta2 === void 0 ? void 0 : _filter$meta2.key) || '');
  }
  function getValueLabel() {
    var label = {
      title: '',
      message: '',
      status: FILTER_ITEM_OK
    };
    if (indexPatternExists === false) {
      label.status = FILTER_ITEM_ERROR;
      label.title = props.intl.formatMessage({
        id: 'data.filter.filterBar.labelErrorText',
        defaultMessage: "Error"
      });
      label.message = props.intl.formatMessage({
        id: 'data.filter.filterBar.labelErrorInfo',
        defaultMessage: 'Index pattern {indexPattern} not found'
      }, {
        indexPattern: filter.meta.index
      });
    } else if (isFilterApplicable()) {
      try {
        label.title = Object(_common__WEBPACK_IMPORTED_MODULE_5__["getDisplayValueFromFilter"])(filter, indexPatterns);
      } catch (e) {
        label.status = FILTER_ITEM_ERROR;
        label.title = props.intl.formatMessage({
          id: 'data.filter.filterBar.labelErrorText',
          defaultMessage: "Error"
        });
        label.message = e.message;
      }
    } else {
      label.status = FILTER_ITEM_WARNING;
      label.title = props.intl.formatMessage({
        id: 'data.filter.filterBar.labelWarningText',
        defaultMessage: "Warning"
      });
      label.message = props.intl.formatMessage({
        id: 'data.filter.filterBar.labelWarningInfo',
        defaultMessage: 'Field {fieldName} does not exist in current view'
      }, {
        fieldName: filter.meta.key
      });
    }
    return label;
  }

  // Don't render until we know if the index pattern is valid
  if (indexPatternExists === undefined) return null;
  var valueLabelConfig = getValueLabel();

  // Disable errored filters and re-render
  if (valueLabelConfig.status === FILTER_ITEM_ERROR && !filter.meta.disabled) {
    filter.meta.disabled = true;
    props.onUpdate(filter);
    return null;
  }
  var badge = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_filter_view__WEBPACK_IMPORTED_MODULE_4__["FilterView"], {
    filter: filter,
    valueLabel: valueLabelConfig.title,
    filterLabelStatus: valueLabelConfig.status,
    errorMessage: valueLabelConfig.message,
    className: getClasses(filter.meta.negate, valueLabelConfig),
    iconOnClick: function iconOnClick() {
      return props.onRemove();
    },
    onClick: handleBadgeClick,
    "data-test-subj": getDataTestSubj(valueLabelConfig)
  });
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiPopover"], {
    id: "popoverFor_filter".concat(id),
    className: "globalFilterItem__popover",
    anchorClassName: "globalFilterItem__popoverAnchor",
    isOpen: isPopoverOpen,
    closePopover: function closePopover() {
      setIsPopoverOpen(false);
    },
    button: badge,
    anchorPosition: "downLeft",
    panelPaddingSize: "none"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiContextMenu"], {
    initialPanelId: 0,
    panels: getPanels()
  }));
}

/***/ }),

/***/ "./public/ui/filter_bar/filter_options.tsx":
/*!*************************************************!*\
  !*** ./public/ui/filter_bar/filter_options.tsx ***!
  \*************************************************/
/*! exports provided: FilterOptions */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FilterOptions", function() { return FilterOptions; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__);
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





var FilterOptionsUI = /*#__PURE__*/function (_Component) {
  _inherits(FilterOptionsUI, _Component);
  var _super = _createSuper(FilterOptionsUI);
  function FilterOptionsUI() {
    var _this;
    _classCallCheck(this, FilterOptionsUI);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call.apply(_super, [this].concat(args));
    _defineProperty(_assertThisInitialized(_this), "state", {
      isPopoverOpen: false
    });
    _defineProperty(_assertThisInitialized(_this), "togglePopover", function () {
      _this.setState(function (prevState) {
        return {
          isPopoverOpen: !prevState.isPopoverOpen
        };
      });
    });
    _defineProperty(_assertThisInitialized(_this), "closePopover", function () {
      _this.setState({
        isPopoverOpen: false
      });
    });
    return _this;
  }
  _createClass(FilterOptionsUI, [{
    key: "render",
    value: function render() {
      var _this2 = this;
      var panelTree = {
        id: 0,
        items: [{
          name: this.props.intl.formatMessage({
            id: 'data.filter.options.enableAllFiltersButtonLabel',
            defaultMessage: 'Enable all'
          }),
          icon: 'eye',
          onClick: function onClick() {
            _this2.closePopover();
            _this2.props.onEnableAll();
          },
          'data-test-subj': 'enableAllFilters'
        }, {
          name: this.props.intl.formatMessage({
            id: 'data.filter.options.disableAllFiltersButtonLabel',
            defaultMessage: 'Disable all'
          }),
          icon: 'eyeClosed',
          onClick: function onClick() {
            _this2.closePopover();
            _this2.props.onDisableAll();
          },
          'data-test-subj': 'disableAllFilters'
        }, {
          name: this.props.intl.formatMessage({
            id: 'data.filter.options.pinAllFiltersButtonLabel',
            defaultMessage: 'Pin all'
          }),
          icon: 'pin',
          onClick: function onClick() {
            _this2.closePopover();
            _this2.props.onPinAll();
          },
          'data-test-subj': 'pinAllFilters'
        }, {
          name: this.props.intl.formatMessage({
            id: 'data.filter.options.unpinAllFiltersButtonLabel',
            defaultMessage: 'Unpin all'
          }),
          icon: 'pin',
          onClick: function onClick() {
            _this2.closePopover();
            _this2.props.onUnpinAll();
          },
          'data-test-subj': 'unpinAllFilters'
        }, {
          name: this.props.intl.formatMessage({
            id: 'data.filter.options.invertNegatedFiltersButtonLabel',
            defaultMessage: 'Invert inclusion'
          }),
          icon: 'invert',
          onClick: function onClick() {
            _this2.closePopover();
            _this2.props.onToggleAllNegated();
          },
          'data-test-subj': 'invertInclusionAllFilters'
        }, {
          name: this.props.intl.formatMessage({
            id: 'data.filter.options.invertDisabledFiltersButtonLabel',
            defaultMessage: 'Invert enabled/disabled'
          }),
          icon: 'eye',
          onClick: function onClick() {
            _this2.closePopover();
            _this2.props.onToggleAllDisabled();
          },
          'data-test-subj': 'invertEnableDisableAllFilters'
        }, {
          name: this.props.intl.formatMessage({
            id: 'data.filter.options.deleteAllFiltersButtonLabel',
            defaultMessage: 'Remove all'
          }),
          icon: 'trash',
          onClick: function onClick() {
            _this2.closePopover();
            _this2.props.onRemoveAll();
          },
          'data-test-subj': 'removeAllFilters'
        }]
      };
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiPopover"], {
        id: "popoverForAllFilters",
        className: "globalFilterGroup__allFiltersPopover",
        isOpen: this.state.isPopoverOpen,
        closePopover: this.closePopover,
        button: /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiButtonIcon"], {
          onClick: this.togglePopover,
          iconType: "filter",
          "aria-label": this.props.intl.formatMessage({
            id: 'data.filter.options.changeAllFiltersButtonLabel',
            defaultMessage: 'Change all filters'
          }),
          title: this.props.intl.formatMessage({
            id: 'data.filter.options.changeAllFiltersButtonLabel',
            defaultMessage: 'Change all filters'
          }),
          "data-test-subj": "showFilterActions"
        }),
        anchorPosition: "rightUp",
        panelPaddingSize: "none",
        repositionOnScroll: true
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiPopoverTitle"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["FormattedMessage"], {
        id: "data.filter.searchBar.changeAllFiltersTitle",
        defaultMessage: "Change all filters"
      })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiContextMenu"], {
        initialPanelId: 0,
        panels: [panelTree]
      }));
    }
  }]);
  return FilterOptionsUI;
}(react__WEBPACK_IMPORTED_MODULE_2__["Component"]);
var FilterOptions = Object(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["injectI18n"])(FilterOptionsUI);

/***/ }),

/***/ "./public/ui/filter_bar/filter_view/index.tsx":
/*!****************************************************!*\
  !*** ./public/ui/filter_bar/filter_view/index.tsx ***!
  \****************************************************/
/*! exports provided: FilterView */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "FilterView", function() { return FilterView; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../ */ "./public/ui/filter_bar/index.tsx");
/* harmony import */ var _common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../../../common */ "./common/index.ts");
var _excluded = ["filter", "iconOnClick", "onClick", "valueLabel", "errorMessage", "filterLabelStatus"];
function _extends() { _extends = Object.assign ? Object.assign.bind() : function (target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i]; for (var key in source) { if (Object.prototype.hasOwnProperty.call(source, key)) { target[key] = source[key]; } } } return target; }; return _extends.apply(this, arguments); }
function _slicedToArray(arr, i) { return _arrayWithHoles(arr) || _iterableToArrayLimit(arr, i) || _unsupportedIterableToArray(arr, i) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(o, minLen) { if (!o) return; if (typeof o === "string") return _arrayLikeToArray(o, minLen); var n = Object.prototype.toString.call(o).slice(8, -1); if (n === "Object" && o.constructor) n = o.constructor.name; if (n === "Map" || n === "Set") return Array.from(o); if (n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return _arrayLikeToArray(o, minLen); }
function _arrayLikeToArray(arr, len) { if (len == null || len > arr.length) len = arr.length; for (var i = 0, arr2 = new Array(len); i < len; i++) arr2[i] = arr[i]; return arr2; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(arr) { if (Array.isArray(arr)) return arr; }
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






var FilterView = function FilterView(_ref) {
  var filter = _ref.filter,
    iconOnClick = _ref.iconOnClick,
    onClick = _ref.onClick,
    valueLabel = _ref.valueLabel,
    errorMessage = _ref.errorMessage,
    filterLabelStatus = _ref.filterLabelStatus,
    rest = _objectWithoutProperties(_ref, _excluded);
  var _useInnerText = Object(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["useInnerText"])(),
    _useInnerText2 = _slicedToArray(_useInnerText, 2),
    ref = _useInnerText2[0],
    innerText = _useInnerText2[1];
  var title = errorMessage || _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.filter.filterBar.moreFilterActionsMessage', {
    defaultMessage: 'Filter: {innerText}. Select for more filter actions.',
    values: {
      innerText: innerText
    }
  });
  if (Object(_common__WEBPACK_IMPORTED_MODULE_4__["isFilterPinned"])(filter)) {
    title = "".concat(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.filter.filterBar.pinnedFilterPrefix', {
      defaultMessage: 'Pinned'
    }), " ").concat(title);
  }
  if (filter.meta.disabled) {
    title = "".concat(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.filter.filterBar.disabledFilterPrefix', {
      defaultMessage: 'Disabled'
    }), " ").concat(title);
  }
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiBadge"], _extends({
    title: title,
    color: "hollow",
    iconType: "cross",
    iconSide: "right",
    closeButtonProps: {
      // Removing tab focus on close button because the same option can be obtained through the context menu
      // Also, we may want to add a `DEL` keyboard press functionality
      tabIndex: -1
    },
    iconOnClick: iconOnClick,
    iconOnClickAriaLabel: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.filter.filterBar.filterItemBadgeIconAriaLabel', {
      defaultMessage: 'Delete'
    }),
    onClick: onClick,
    onClickAriaLabel: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.filter.filterBar.filterItemBadgeAriaLabel', {
      defaultMessage: 'Filter actions'
    })
  }, rest), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("span", {
    ref: ref
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(___WEBPACK_IMPORTED_MODULE_3__["FilterLabel"], {
    filter: filter,
    valueLabel: valueLabel,
    filterLabelStatus: filterLabelStatus
  })));
};

/***/ }),

/***/ "./public/ui/saved_query_form/index.ts":
/*!*********************************************!*\
  !*** ./public/ui/saved_query_form/index.ts ***!
  \*********************************************/
/*! exports provided: SavedQueryMeta, SaveQueryForm */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _saved_query_form_save_query_form__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../saved_query_form/save_query_form */ "./public/ui/saved_query_form/save_query_form.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedQueryMeta", function() { return _saved_query_form_save_query_form__WEBPACK_IMPORTED_MODULE_0__["SavedQueryMeta"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SaveQueryForm", function() { return _saved_query_form_save_query_form__WEBPACK_IMPORTED_MODULE_0__["SaveQueryForm"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */

// @internal


/***/ }),

/***/ "./public/ui/saved_query_form/save_query_form.tsx":
/*!********************************************************!*\
  !*** ./public/ui/saved_query_form/save_query_form.tsx ***!
  \********************************************************/
/*! exports provided: SaveQueryForm */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SaveQueryForm", function() { return SaveQueryForm; });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_3__);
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
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */





function SaveQueryForm(_ref) {
  var savedQuery = _ref.savedQuery,
    savedQueryService = _ref.savedQueryService,
    onSave = _ref.onSave,
    onClose = _ref.onClose,
    _ref$showFilterOption = _ref.showFilterOption,
    showFilterOption = _ref$showFilterOption === void 0 ? true : _ref$showFilterOption,
    _ref$showTimeFilterOp = _ref.showTimeFilterOption,
    showTimeFilterOption = _ref$showTimeFilterOp === void 0 ? true : _ref$showTimeFilterOp;
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(savedQuery ? savedQuery.title : ''),
    _useState2 = _slicedToArray(_useState, 2),
    title = _useState2[0],
    setTitle = _useState2[1];
  var _useState3 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(Boolean(savedQuery)),
    _useState4 = _slicedToArray(_useState3, 2),
    enabledSaveButton = _useState4[0],
    setEnabledSaveButton = _useState4[1];
  var _useState5 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(savedQuery ? savedQuery.description : ''),
    _useState6 = _slicedToArray(_useState5, 2),
    description = _useState6[0],
    setDescription = _useState6[1];
  var _useState7 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])([]),
    _useState8 = _slicedToArray(_useState7, 2),
    savedQueries = _useState8[0],
    setSavedQueries = _useState8[1];
  var _useState9 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(savedQuery ? !!savedQuery.filters : true),
    _useState10 = _slicedToArray(_useState9, 2),
    shouldIncludeFilters = _useState10[0],
    setShouldIncludeFilters = _useState10[1];
  // Defaults to false because saved queries are meant to be as portable as possible and loading
  // a saved query with a time filter will override whatever the current value of the global timepicker
  // is. We expect this option to be used rarely and only when the user knows they want this behavior.
  var _useState11 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])(savedQuery ? !!savedQuery.timefilter : false),
    _useState12 = _slicedToArray(_useState11, 2),
    shouldIncludeTimefilter = _useState12[0],
    setIncludeTimefilter = _useState12[1];
  var _useState13 = Object(react__WEBPACK_IMPORTED_MODULE_0__["useState"])([]),
    _useState14 = _slicedToArray(_useState13, 2),
    formErrors = _useState14[0],
    setFormErrors = _useState14[1];
  var titleConflictErrorText = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('data.search.searchBar.savedQueryForm.titleConflictText', {
    defaultMessage: 'Name conflicts with an existing saved query'
  });
  var savedQueryDescriptionText = _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('data.search.searchBar.savedQueryDescriptionText', {
    defaultMessage: 'Save query text and filters that you want to use again.'
  });
  Object(react__WEBPACK_IMPORTED_MODULE_0__["useEffect"])(function () {
    var fetchQueries = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
        var allSavedQueries, sortedAllSavedQueries;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              _context.next = 2;
              return savedQueryService.getAllSavedQueries();
            case 2:
              allSavedQueries = _context.sent;
              sortedAllSavedQueries = Object(lodash__WEBPACK_IMPORTED_MODULE_3__["sortBy"])(allSavedQueries, 'attributes.title');
              setSavedQueries(sortedAllSavedQueries);
            case 5:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      return function fetchQueries() {
        return _ref2.apply(this, arguments);
      };
    }();
    fetchQueries();
  }, [savedQueryService]);
  var validate = Object(react__WEBPACK_IMPORTED_MODULE_0__["useCallback"])(function () {
    var errors = [];
    if (!!savedQueries.find(function (existingSavedQuery) {
      return !savedQuery && existingSavedQuery.attributes.title === title;
    })) {
      errors.push(titleConflictErrorText);
    }
    if (!Object(lodash__WEBPACK_IMPORTED_MODULE_3__["isEqual"])(errors, formErrors)) {
      setFormErrors(errors);
      return false;
    }
    return !formErrors.length;
  }, [savedQueries, savedQuery, title, titleConflictErrorText, formErrors]);
  var onClickSave = Object(react__WEBPACK_IMPORTED_MODULE_0__["useCallback"])(function () {
    if (validate()) {
      onSave({
        title: title,
        description: description,
        shouldIncludeFilters: shouldIncludeFilters,
        shouldIncludeTimefilter: shouldIncludeTimefilter
      });
    }
  }, [validate, onSave, title, description, shouldIncludeFilters, shouldIncludeTimefilter]);
  var onInputChange = Object(react__WEBPACK_IMPORTED_MODULE_0__["useCallback"])(function (event) {
    setEnabledSaveButton(Boolean(event.target.value));
    setFormErrors([]);
    setTitle(event.target.value);
  }, []);
  var autoTrim = Object(react__WEBPACK_IMPORTED_MODULE_0__["useCallback"])(function () {
    var trimmedTitle = title.trim();
    if (title.length > trimmedTitle.length) {
      setTitle(trimmedTitle);
    }
  }, [title]);
  var hasErrors = formErrors.length > 0;
  var saveQueryForm = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiForm"], {
    isInvalid: hasErrors,
    error: formErrors,
    "data-test-subj": "saveQueryForm"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiText"], {
    color: "subdued"
  }, savedQueryDescriptionText)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
    label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('data.search.searchBar.savedQueryNameLabelText', {
      defaultMessage: 'Name'
    }),
    helpText: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('data.search.searchBar.savedQueryNameHelpText', {
      defaultMessage: 'Name is required. Name cannot contain leading or trailing whitespace. Name must be unique.'
    }),
    isInvalid: hasErrors
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
    disabled: !!savedQuery,
    value: title,
    name: "title",
    onChange: onInputChange,
    "data-test-subj": "saveQueryFormTitle",
    isInvalid: hasErrors,
    onBlur: autoTrim
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], {
    label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('data.search.searchBar.savedQueryDescriptionLabelText', {
      defaultMessage: 'Description'
    })
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFieldText"], {
    value: description,
    name: "description",
    onChange: function onChange(event) {
      setDescription(event.target.value);
    },
    "data-test-subj": "saveQueryFormDescription"
  })), showFilterOption && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSwitch"], {
    name: "shouldIncludeFilters",
    label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('data.search.searchBar.savedQueryIncludeFiltersLabelText', {
      defaultMessage: 'Include filters'
    }),
    checked: shouldIncludeFilters,
    onChange: function onChange() {
      setShouldIncludeFilters(!shouldIncludeFilters);
    },
    "data-test-subj": "saveQueryFormIncludeFiltersOption"
  })), showTimeFilterOption && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiFormRow"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiSwitch"], {
    name: "shouldIncludeTimefilter",
    label: _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('data.search.searchBar.savedQueryIncludeTimeFilterLabelText', {
      defaultMessage: 'Include time filter'
    }),
    checked: shouldIncludeTimefilter,
    onChange: function onChange() {
      setIncludeTimefilter(!shouldIncludeTimefilter);
    },
    "data-test-subj": "saveQueryFormIncludeTimeFilterOption"
  })));
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModal"], {
    onClose: onClose,
    initialFocus: "[name=title]"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModalHeader"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModalHeaderTitle"], null, _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('data.search.searchBar.savedQueryFormTitle', {
    defaultMessage: 'Save query'
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModalBody"], null, saveQueryForm), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiModalFooter"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButtonEmpty"], {
    onClick: onClose,
    "data-test-subj": "savedQueryFormCancelButton"
  }, _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('data.search.searchBar.savedQueryFormCancelButtonText', {
    defaultMessage: 'Cancel'
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_0___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_1__["EuiButton"], {
    onClick: onClickSave,
    fill: true,
    "data-test-subj": "savedQueryFormSaveButton",
    disabled: hasErrors || !enabledSaveButton
  }, _osd_i18n__WEBPACK_IMPORTED_MODULE_2__["i18n"].translate('data.search.searchBar.savedQueryFormSaveButtonText', {
    defaultMessage: 'Save'
  }))));
}

/***/ }),

/***/ "./public/ui/saved_query_management/index.ts":
/*!***************************************************!*\
  !*** ./public/ui/saved_query_management/index.ts ***!
  \***************************************************/
/*! exports provided: SavedQueryManagementComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _saved_query_management_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./saved_query_management_component */ "./public/ui/saved_query_management/saved_query_management_component.tsx");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "SavedQueryManagementComponent", function() { return _saved_query_management_component__WEBPACK_IMPORTED_MODULE_0__["SavedQueryManagementComponent"]; });

/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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

/***/ "./public/ui/saved_query_management/saved_query_list_item.tsx":
/*!********************************************************************!*\
  !*** ./public/ui/saved_query_management/saved_query_list_item.tsx ***!
  \********************************************************************/
/*! exports provided: SavedQueryListItem */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SavedQueryListItem", function() { return SavedQueryListItem; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_3__);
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





var SavedQueryListItem = function SavedQueryListItem(_ref) {
  var savedQuery = _ref.savedQuery,
    isSelected = _ref.isSelected,
    onSelect = _ref.onSelect,
    onDelete = _ref.onDelete,
    showWriteOperations = _ref.showWriteOperations;
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_1__["useState"])(false),
    _useState2 = _slicedToArray(_useState, 2),
    showDeletionConfirmationModal = _useState2[0],
    setShowDeletionConfirmationModal = _useState2[1];
  var selectButtonAriaLabelText = isSelected ? _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('data.search.searchBar.savedQueryPopoverSavedQueryListItemSelectedButtonAriaLabel', {
    defaultMessage: 'Saved query button selected {savedQueryName}. Press to clear any changes.',
    values: {
      savedQueryName: savedQuery.attributes.title
    }
  }) : _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('data.search.searchBar.savedQueryPopoverSavedQueryListItemButtonAriaLabel', {
    defaultMessage: 'Saved query button {savedQueryName}',
    values: {
      savedQueryName: savedQuery.attributes.title
    }
  });
  var selectButtonDataTestSubj = isSelected ? "load-saved-query-".concat(savedQuery.attributes.title, "-button saved-query-list-item-selected") : "load-saved-query-".concat(savedQuery.attributes.title, "-button");
  var classes = classnames__WEBPACK_IMPORTED_MODULE_2___default()('osdSavedQueryListItem', {
    'osdSavedQueryListItem-selected': isSelected
  });
  var label = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("span", {
    className: "osdSavedQueryListItem__label"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("span", {
    className: "osdSavedQueryListItem__labelText"
  }, savedQuery.attributes.title), ' ', savedQuery.attributes.description && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiIconTip"], {
    type: "iInCircle",
    content: savedQuery.attributes.description,
    "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('data.search.searchBar.savedQueryPopoverSavedQueryListItemDescriptionAriaLabel', {
      defaultMessage: '{savedQueryName} description',
      values: {
        savedQueryName: savedQuery.attributes.title
      }
    })
  }));
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_1__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiListGroupItem"], {
    className: classes,
    key: savedQuery.id,
    "data-test-subj": "saved-query-list-item ".concat(selectButtonDataTestSubj, " ").concat(isSelected ? 'saved-query-list-item-selected' : ''),
    isActive: isSelected,
    onClick: function onClick() {
      onSelect(savedQuery);
    },
    "aria-label": selectButtonAriaLabelText,
    label: label,
    iconType: isSelected ? 'check' : undefined,
    extraAction: showWriteOperations ? {
      color: 'danger',
      onClick: function onClick() {
        return setShowDeletionConfirmationModal(true);
      },
      iconType: 'trash',
      iconSize: 's',
      'aria-label': _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('data.search.searchBar.savedQueryPopoverDeleteButtonAriaLabel', {
        defaultMessage: 'Delete saved query {savedQueryName}',
        values: {
          savedQueryName: savedQuery.attributes.title
        }
      }),
      title: _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('data.search.searchBar.savedQueryPopoverDeleteButtonAriaLabel', {
        defaultMessage: 'Delete saved query {savedQueryName}',
        values: {
          savedQueryName: savedQuery.attributes.title
        }
      }),
      'data-test-subj': "delete-saved-query-".concat(savedQuery.attributes.title, "-button")
    } : undefined
  }), showDeletionConfirmationModal && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiConfirmModal"], {
    title: _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('data.search.searchBar.savedQueryPopoverConfirmDeletionTitle', {
      defaultMessage: 'Delete "{savedQueryName}"?',
      values: {
        savedQueryName: savedQuery.attributes.title
      }
    }),
    confirmButtonText: _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('data.search.searchBar.savedQueryPopoverConfirmDeletionConfirmButtonText', {
      defaultMessage: 'Delete'
    }),
    cancelButtonText: _osd_i18n__WEBPACK_IMPORTED_MODULE_3__["i18n"].translate('data.search.searchBar.savedQueryPopoverConfirmDeletionCancelButtonText', {
      defaultMessage: 'Cancel'
    }),
    onConfirm: function onConfirm() {
      onDelete(savedQuery);
      setShowDeletionConfirmationModal(false);
    },
    buttonColor: "danger",
    onCancel: function onCancel() {
      setShowDeletionConfirmationModal(false);
    }
  }));
};

/***/ }),

/***/ "./public/ui/saved_query_management/saved_query_management_component.tsx":
/*!*******************************************************************************!*\
  !*** ./public/ui/saved_query_management/saved_query_management_component.tsx ***!
  \*******************************************************************************/
/*! exports provided: SavedQueryManagementComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SavedQueryManagementComponent", function() { return SavedQueryManagementComponent; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n */ "@osd/i18n");
/* harmony import */ var _osd_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _saved_query_list_item__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./saved_query_list_item */ "./public/ui/saved_query_management/saved_query_list_item.tsx");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(arr) { return _arrayWithoutHoles(arr) || _iterableToArray(arr) || _unsupportedIterableToArray(arr) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(iter) { if (typeof Symbol !== "undefined" && iter[Symbol.iterator] != null || iter["@@iterator"] != null) return Array.from(iter); }
function _arrayWithoutHoles(arr) { if (Array.isArray(arr)) return _arrayLikeToArray(arr); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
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






var perPage = 50;
function SavedQueryManagementComponent(_ref) {
  var showSaveQuery = _ref.showSaveQuery,
    loadedSavedQuery = _ref.loadedSavedQuery,
    onSave = _ref.onSave,
    onSaveAsNew = _ref.onSaveAsNew,
    onLoad = _ref.onLoad,
    onClearSavedQuery = _ref.onClearSavedQuery,
    savedQueryService = _ref.savedQueryService;
  var _useState = Object(react__WEBPACK_IMPORTED_MODULE_2__["useState"])(false),
    _useState2 = _slicedToArray(_useState, 2),
    isOpen = _useState2[0],
    setIsOpen = _useState2[1];
  var _useState3 = Object(react__WEBPACK_IMPORTED_MODULE_2__["useState"])([]),
    _useState4 = _slicedToArray(_useState3, 2),
    savedQueries = _useState4[0],
    setSavedQueries = _useState4[1];
  var _useState5 = Object(react__WEBPACK_IMPORTED_MODULE_2__["useState"])(0),
    _useState6 = _slicedToArray(_useState5, 2),
    count = _useState6[0],
    setTotalCount = _useState6[1];
  var _useState7 = Object(react__WEBPACK_IMPORTED_MODULE_2__["useState"])(0),
    _useState8 = _slicedToArray(_useState7, 2),
    activePage = _useState8[0],
    setActivePage = _useState8[1];
  var cancelPendingListingRequest = Object(react__WEBPACK_IMPORTED_MODULE_2__["useRef"])(function () {});
  Object(react__WEBPACK_IMPORTED_MODULE_2__["useEffect"])(function () {
    var fetchCountAndSavedQueries = /*#__PURE__*/function () {
      var _ref2 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee() {
        var requestGotCancelled, _yield$savedQueryServ, savedQueryCount, savedQueryItems, sortedSavedQueryItems;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              cancelPendingListingRequest.current();
              requestGotCancelled = false;
              cancelPendingListingRequest.current = function () {
                requestGotCancelled = true;
              };
              _context.next = 5;
              return savedQueryService.findSavedQueries('', perPage, activePage + 1);
            case 5:
              _yield$savedQueryServ = _context.sent;
              savedQueryCount = _yield$savedQueryServ.total;
              savedQueryItems = _yield$savedQueryServ.queries;
              if (!requestGotCancelled) {
                _context.next = 10;
                break;
              }
              return _context.abrupt("return");
            case 10:
              sortedSavedQueryItems = Object(lodash__WEBPACK_IMPORTED_MODULE_3__["sortBy"])(savedQueryItems, 'attributes.title');
              setTotalCount(savedQueryCount);
              setSavedQueries(sortedSavedQueryItems);
            case 13:
            case "end":
              return _context.stop();
          }
        }, _callee);
      }));
      return function fetchCountAndSavedQueries() {
        return _ref2.apply(this, arguments);
      };
    }();
    if (isOpen) {
      fetchCountAndSavedQueries();
    }
  }, [isOpen, activePage, savedQueryService]);
  var handleTogglePopover = Object(react__WEBPACK_IMPORTED_MODULE_2__["useCallback"])(function () {
    return setIsOpen(function (currentState) {
      return !currentState;
    });
  }, [setIsOpen]);
  var handleClosePopover = Object(react__WEBPACK_IMPORTED_MODULE_2__["useCallback"])(function () {
    return setIsOpen(false);
  }, []);
  var handleSave = Object(react__WEBPACK_IMPORTED_MODULE_2__["useCallback"])(function () {
    handleClosePopover();
    onSave();
  }, [handleClosePopover, onSave]);
  var handleSaveAsNew = Object(react__WEBPACK_IMPORTED_MODULE_2__["useCallback"])(function () {
    handleClosePopover();
    onSaveAsNew();
  }, [handleClosePopover, onSaveAsNew]);
  var handleSelect = Object(react__WEBPACK_IMPORTED_MODULE_2__["useCallback"])(function (savedQueryToSelect) {
    handleClosePopover();
    onLoad(savedQueryToSelect);
  }, [handleClosePopover, onLoad]);
  var handleDelete = Object(react__WEBPACK_IMPORTED_MODULE_2__["useCallback"])(function (savedQueryToDelete) {
    var onDeleteSavedQuery = /*#__PURE__*/function () {
      var _ref3 = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee2(savedQuery) {
        return _regeneratorRuntime().wrap(function _callee2$(_context2) {
          while (1) switch (_context2.prev = _context2.next) {
            case 0:
              cancelPendingListingRequest.current();
              setSavedQueries(savedQueries.filter(function (currentSavedQuery) {
                return currentSavedQuery.id !== savedQuery.id;
              }));
              if (loadedSavedQuery && loadedSavedQuery.id === savedQuery.id) {
                onClearSavedQuery();
              }
              _context2.next = 5;
              return savedQueryService.deleteSavedQuery(savedQuery.id);
            case 5:
              setActivePage(0);
            case 6:
            case "end":
              return _context2.stop();
          }
        }, _callee2);
      }));
      return function onDeleteSavedQuery(_x) {
        return _ref3.apply(this, arguments);
      };
    }();
    onDeleteSavedQuery(savedQueryToDelete);
    handleClosePopover();
  }, [handleClosePopover, loadedSavedQuery, onClearSavedQuery, savedQueries, savedQueryService]);
  var savedQueryDescriptionText = _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.search.searchBar.savedQueryDescriptionText', {
    defaultMessage: 'Save query text and filters that you want to use again.'
  });
  var noSavedQueriesDescriptionText = _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.search.searchBar.savedQueryNoSavedQueriesText', {
    defaultMessage: 'There are no saved queries.'
  }) + ' ' + savedQueryDescriptionText;
  var savedQueryPopoverTitleText = _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.search.searchBar.savedQueryPopoverTitleText', {
    defaultMessage: 'Saved Queries'
  });
  var goToPage = function goToPage(pageNumber) {
    setActivePage(pageNumber);
  };
  var savedQueryPopoverButton = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiButtonEmpty"], {
    onClick: handleTogglePopover,
    "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.search.searchBar.savedQueryPopoverButtonText', {
      defaultMessage: 'See saved queries'
    }),
    title: _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.search.searchBar.savedQueryPopoverButtonText', {
      defaultMessage: 'See saved queries'
    }),
    "data-test-subj": "saved-query-management-popover-button"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiIcon"], {
    type: "save",
    className: "euiQuickSelectPopover__buttonText"
  }), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiIcon"], {
    type: "arrowDown"
  }));
  var savedQueryRows = function savedQueryRows() {
    var savedQueriesWithoutCurrent = savedQueries.filter(function (savedQuery) {
      if (!loadedSavedQuery) return true;
      return savedQuery.id !== loadedSavedQuery.id;
    });
    var savedQueriesReordered = loadedSavedQuery && savedQueriesWithoutCurrent.length !== savedQueries.length ? [loadedSavedQuery].concat(_toConsumableArray(savedQueriesWithoutCurrent)) : _toConsumableArray(savedQueriesWithoutCurrent);
    return savedQueriesReordered.map(function (savedQuery) {
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_saved_query_list_item__WEBPACK_IMPORTED_MODULE_4__["SavedQueryListItem"], {
        key: savedQuery.id,
        savedQuery: savedQuery,
        isSelected: !!loadedSavedQuery && loadedSavedQuery.id === savedQuery.id,
        onSelect: handleSelect,
        onDelete: handleDelete,
        showWriteOperations: !!showSaveQuery
      });
    });
  };
  return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_2__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiPopover"], {
    id: "savedQueryPopover",
    button: savedQueryPopoverButton,
    isOpen: isOpen,
    closePopover: handleClosePopover,
    anchorPosition: "downLeft",
    panelPaddingSize: "none",
    buffer: -8,
    ownFocus: true,
    repositionOnScroll: true
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", {
    className: "osdSavedQueryManagement__popover",
    "data-test-subj": "saved-query-management-popover"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiPopoverTitle"], {
    id: 'savedQueryManagementPopoverTitle'
  }, savedQueryPopoverTitleText), savedQueries.length > 0 ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_2__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiText"], {
    size: "s",
    color: "subdued",
    className: "osdSavedQueryManagement__text"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("p", null, savedQueryDescriptionText)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", {
    className: "osdSavedQueryManagement__listWrapper"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiListGroup"], {
    flush: true,
    className: "osdSavedQueryManagement__list",
    "aria-labelledby": 'savedQueryManagementPopoverTitle'
  }, savedQueryRows())), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiPagination"], {
    className: "osdSavedQueryManagement__pagination",
    pageCount: Math.ceil(count / perPage),
    activePage: activePage,
    onPageClick: goToPage
  })) : /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_2__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiText"], {
    size: "s",
    color: "subdued",
    className: "osdSavedQueryManagement__text"
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("p", null, noSavedQueriesDescriptionText)), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiSpacer"], {
    size: "s"
  })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiPopoverFooter"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexGroup"], {
    direction: "rowReverse",
    gutterSize: "s",
    alignItems: "center",
    justifyContent: "flexEnd",
    responsive: false,
    wrap: true
  }, showSaveQuery && loadedSavedQuery && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(react__WEBPACK_IMPORTED_MODULE_2__["Fragment"], null, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiButton"], {
    size: "s",
    fill: true,
    onClick: handleSave,
    "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.search.searchBar.savedQueryPopoverSaveChangesButtonAriaLabel', {
      defaultMessage: 'Save changes to {title}',
      values: {
        title: loadedSavedQuery.attributes.title
      }
    }),
    "data-test-subj": "saved-query-management-save-changes-button"
  }, _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.search.searchBar.savedQueryPopoverSaveChangesButtonText', {
    defaultMessage: 'Save changes'
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiButton"], {
    size: "s",
    onClick: handleSaveAsNew,
    "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.search.searchBar.savedQueryPopoverSaveAsNewButtonAriaLabel', {
      defaultMessage: 'Save as new saved query'
    }),
    "data-test-subj": "saved-query-management-save-as-new-button"
  }, _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.search.searchBar.savedQueryPopoverSaveAsNewButtonText', {
    defaultMessage: 'Save as new'
  })))), showSaveQuery && !loadedSavedQuery && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
    grow: false
  }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiButton"], {
    size: "s",
    fill: true,
    onClick: handleSave,
    "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.search.searchBar.savedQueryPopoverSaveButtonAriaLabel', {
      defaultMessage: 'Save a new saved query'
    }),
    "data-test-subj": "saved-query-management-save-button"
  }, _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.search.searchBar.savedQueryPopoverSaveButtonText', {
    defaultMessage: 'Save current query'
  }))), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], null), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiFlexItem"], {
    grow: false
  }, loadedSavedQuery && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiButtonEmpty"], {
    size: "s",
    flush: "left",
    onClick: onClearSavedQuery,
    "aria-label": _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.search.searchBar.savedQueryPopoverClearButtonAriaLabel', {
      defaultMessage: 'Clear current saved query'
    }),
    "data-test-subj": "saved-query-management-clear-button"
  }, _osd_i18n__WEBPACK_IMPORTED_MODULE_1__["i18n"].translate('data.search.searchBar.savedQueryPopoverClearButtonText', {
    defaultMessage: 'Clear'
  }))))))));
}

/***/ }),

/***/ "./public/ui/search_bar/search_bar.tsx":
/*!*********************************************!*\
  !*** ./public/ui/search_bar/search_bar.tsx ***!
  \*********************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @osd/i18n/react */ "@osd/i18n/react");
/* harmony import */ var _osd_i18n_react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var resize_observer_polyfill__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! resize-observer-polyfill */ "../../../node_modules/resize-observer-polyfill/dist/ResizeObserver.js");
/* harmony import */ var resize_observer_polyfill__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(resize_observer_polyfill__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../../../opensearch_dashboards_react/public */ "plugin/opensearchDashboardsReact/public");
/* harmony import */ var _opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _query_string_input_query_bar_top_row__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../query_string_input/query_bar_top_row */ "./public/ui/query_string_input/query_bar_top_row.tsx");
/* harmony import */ var _filter_bar_filter_bar__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../filter_bar/filter_bar */ "./public/ui/filter_bar/filter_bar.tsx");
/* harmony import */ var _saved_query_form__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../saved_query_form */ "./public/ui/saved_query_form/index.ts");
/* harmony import */ var _saved_query_management__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../saved_query_management */ "./public/ui/saved_query_management/index.ts");
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _regeneratorRuntime() { "use strict"; /*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */ _regeneratorRuntime = function _regeneratorRuntime() { return e; }; var t, e = {}, r = Object.prototype, n = r.hasOwnProperty, o = Object.defineProperty || function (t, e, r) { t[e] = r.value; }, i = "function" == typeof Symbol ? Symbol : {}, a = i.iterator || "@@iterator", c = i.asyncIterator || "@@asyncIterator", u = i.toStringTag || "@@toStringTag"; function define(t, e, r) { return Object.defineProperty(t, e, { value: r, enumerable: !0, configurable: !0, writable: !0 }), t[e]; } try { define({}, ""); } catch (t) { define = function define(t, e, r) { return t[e] = r; }; } function wrap(t, e, r, n) { var i = e && e.prototype instanceof Generator ? e : Generator, a = Object.create(i.prototype), c = new Context(n || []); return o(a, "_invoke", { value: makeInvokeMethod(t, r, c) }), a; } function tryCatch(t, e, r) { try { return { type: "normal", arg: t.call(e, r) }; } catch (t) { return { type: "throw", arg: t }; } } e.wrap = wrap; var h = "suspendedStart", l = "suspendedYield", f = "executing", s = "completed", y = {}; function Generator() {} function GeneratorFunction() {} function GeneratorFunctionPrototype() {} var p = {}; define(p, a, function () { return this; }); var d = Object.getPrototypeOf, v = d && d(d(values([]))); v && v !== r && n.call(v, a) && (p = v); var g = GeneratorFunctionPrototype.prototype = Generator.prototype = Object.create(p); function defineIteratorMethods(t) { ["next", "throw", "return"].forEach(function (e) { define(t, e, function (t) { return this._invoke(e, t); }); }); } function AsyncIterator(t, e) { function invoke(r, o, i, a) { var c = tryCatch(t[r], t, o); if ("throw" !== c.type) { var u = c.arg, h = u.value; return h && "object" == _typeof(h) && n.call(h, "__await") ? e.resolve(h.__await).then(function (t) { invoke("next", t, i, a); }, function (t) { invoke("throw", t, i, a); }) : e.resolve(h).then(function (t) { u.value = t, i(u); }, function (t) { return invoke("throw", t, i, a); }); } a(c.arg); } var r; o(this, "_invoke", { value: function value(t, n) { function callInvokeWithMethodAndArg() { return new e(function (e, r) { invoke(t, n, e, r); }); } return r = r ? r.then(callInvokeWithMethodAndArg, callInvokeWithMethodAndArg) : callInvokeWithMethodAndArg(); } }); } function makeInvokeMethod(e, r, n) { var o = h; return function (i, a) { if (o === f) throw new Error("Generator is already running"); if (o === s) { if ("throw" === i) throw a; return { value: t, done: !0 }; } for (n.method = i, n.arg = a;;) { var c = n.delegate; if (c) { var u = maybeInvokeDelegate(c, n); if (u) { if (u === y) continue; return u; } } if ("next" === n.method) n.sent = n._sent = n.arg;else if ("throw" === n.method) { if (o === h) throw o = s, n.arg; n.dispatchException(n.arg); } else "return" === n.method && n.abrupt("return", n.arg); o = f; var p = tryCatch(e, r, n); if ("normal" === p.type) { if (o = n.done ? s : l, p.arg === y) continue; return { value: p.arg, done: n.done }; } "throw" === p.type && (o = s, n.method = "throw", n.arg = p.arg); } }; } function maybeInvokeDelegate(e, r) { var n = r.method, o = e.iterator[n]; if (o === t) return r.delegate = null, "throw" === n && e.iterator["return"] && (r.method = "return", r.arg = t, maybeInvokeDelegate(e, r), "throw" === r.method) || "return" !== n && (r.method = "throw", r.arg = new TypeError("The iterator does not provide a '" + n + "' method")), y; var i = tryCatch(o, e.iterator, r.arg); if ("throw" === i.type) return r.method = "throw", r.arg = i.arg, r.delegate = null, y; var a = i.arg; return a ? a.done ? (r[e.resultName] = a.value, r.next = e.nextLoc, "return" !== r.method && (r.method = "next", r.arg = t), r.delegate = null, y) : a : (r.method = "throw", r.arg = new TypeError("iterator result is not an object"), r.delegate = null, y); } function pushTryEntry(t) { var e = { tryLoc: t[0] }; 1 in t && (e.catchLoc = t[1]), 2 in t && (e.finallyLoc = t[2], e.afterLoc = t[3]), this.tryEntries.push(e); } function resetTryEntry(t) { var e = t.completion || {}; e.type = "normal", delete e.arg, t.completion = e; } function Context(t) { this.tryEntries = [{ tryLoc: "root" }], t.forEach(pushTryEntry, this), this.reset(!0); } function values(e) { if (e || "" === e) { var r = e[a]; if (r) return r.call(e); if ("function" == typeof e.next) return e; if (!isNaN(e.length)) { var o = -1, i = function next() { for (; ++o < e.length;) if (n.call(e, o)) return next.value = e[o], next.done = !1, next; return next.value = t, next.done = !0, next; }; return i.next = i; } } throw new TypeError(_typeof(e) + " is not iterable"); } return GeneratorFunction.prototype = GeneratorFunctionPrototype, o(g, "constructor", { value: GeneratorFunctionPrototype, configurable: !0 }), o(GeneratorFunctionPrototype, "constructor", { value: GeneratorFunction, configurable: !0 }), GeneratorFunction.displayName = define(GeneratorFunctionPrototype, u, "GeneratorFunction"), e.isGeneratorFunction = function (t) { var e = "function" == typeof t && t.constructor; return !!e && (e === GeneratorFunction || "GeneratorFunction" === (e.displayName || e.name)); }, e.mark = function (t) { return Object.setPrototypeOf ? Object.setPrototypeOf(t, GeneratorFunctionPrototype) : (t.__proto__ = GeneratorFunctionPrototype, define(t, u, "GeneratorFunction")), t.prototype = Object.create(g), t; }, e.awrap = function (t) { return { __await: t }; }, defineIteratorMethods(AsyncIterator.prototype), define(AsyncIterator.prototype, c, function () { return this; }), e.AsyncIterator = AsyncIterator, e.async = function (t, r, n, o, i) { void 0 === i && (i = Promise); var a = new AsyncIterator(wrap(t, r, n, o), i); return e.isGeneratorFunction(r) ? a : a.next().then(function (t) { return t.done ? t.value : a.next(); }); }, defineIteratorMethods(g), define(g, u, "Generator"), define(g, a, function () { return this; }), define(g, "toString", function () { return "[object Generator]"; }), e.keys = function (t) { var e = Object(t), r = []; for (var n in e) r.push(n); return r.reverse(), function next() { for (; r.length;) { var t = r.pop(); if (t in e) return next.value = t, next.done = !1, next; } return next.done = !0, next; }; }, e.values = values, Context.prototype = { constructor: Context, reset: function reset(e) { if (this.prev = 0, this.next = 0, this.sent = this._sent = t, this.done = !1, this.delegate = null, this.method = "next", this.arg = t, this.tryEntries.forEach(resetTryEntry), !e) for (var r in this) "t" === r.charAt(0) && n.call(this, r) && !isNaN(+r.slice(1)) && (this[r] = t); }, stop: function stop() { this.done = !0; var t = this.tryEntries[0].completion; if ("throw" === t.type) throw t.arg; return this.rval; }, dispatchException: function dispatchException(e) { if (this.done) throw e; var r = this; function handle(n, o) { return a.type = "throw", a.arg = e, r.next = n, o && (r.method = "next", r.arg = t), !!o; } for (var o = this.tryEntries.length - 1; o >= 0; --o) { var i = this.tryEntries[o], a = i.completion; if ("root" === i.tryLoc) return handle("end"); if (i.tryLoc <= this.prev) { var c = n.call(i, "catchLoc"), u = n.call(i, "finallyLoc"); if (c && u) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } else if (c) { if (this.prev < i.catchLoc) return handle(i.catchLoc, !0); } else { if (!u) throw new Error("try statement without catch or finally"); if (this.prev < i.finallyLoc) return handle(i.finallyLoc); } } } }, abrupt: function abrupt(t, e) { for (var r = this.tryEntries.length - 1; r >= 0; --r) { var o = this.tryEntries[r]; if (o.tryLoc <= this.prev && n.call(o, "finallyLoc") && this.prev < o.finallyLoc) { var i = o; break; } } i && ("break" === t || "continue" === t) && i.tryLoc <= e && e <= i.finallyLoc && (i = null); var a = i ? i.completion : {}; return a.type = t, a.arg = e, i ? (this.method = "next", this.next = i.finallyLoc, y) : this.complete(a); }, complete: function complete(t, e) { if ("throw" === t.type) throw t.arg; return "break" === t.type || "continue" === t.type ? this.next = t.arg : "return" === t.type ? (this.rval = this.arg = t.arg, this.method = "return", this.next = "end") : "normal" === t.type && e && (this.next = e), y; }, finish: function finish(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.finallyLoc === t) return this.complete(r.completion, r.afterLoc), resetTryEntry(r), y; } }, "catch": function _catch(t) { for (var e = this.tryEntries.length - 1; e >= 0; --e) { var r = this.tryEntries[e]; if (r.tryLoc === t) { var n = r.completion; if ("throw" === n.type) { var o = n.arg; resetTryEntry(r); } return o; } } throw new Error("illegal catch attempt"); }, delegateYield: function delegateYield(e, r, n) { return this.delegate = { iterator: values(e), resultName: r, nextLoc: n }, "next" === this.method && (this.arg = t), y; } }, e; }
function asyncGeneratorStep(gen, resolve, reject, _next, _throw, key, arg) { try { var info = gen[key](arg); var value = info.value; } catch (error) { reject(error); return; } if (info.done) { resolve(value); } else { Promise.resolve(value).then(_next, _throw); } }
function _asyncToGenerator(fn) { return function () { var self = this, args = arguments; return new Promise(function (resolve, reject) { var gen = fn.apply(self, args); function _next(value) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "next", value); } function _throw(err) { asyncGeneratorStep(gen, resolve, reject, _next, _throw, "throw", err); } _next(undefined); }); }; }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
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












var SearchBarUI = /*#__PURE__*/function (_Component) {
  _inherits(SearchBarUI, _Component);
  var _super = _createSuper(SearchBarUI);
  function SearchBarUI() {
    var _this;
    _classCallCheck(this, SearchBarUI);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call.apply(_super, [this].concat(args));
    _defineProperty(_assertThisInitialized(_this), "services", _this.props.opensearchDashboards.services);
    _defineProperty(_assertThisInitialized(_this), "savedQueryService", _this.services.data.query.savedQueries);
    _defineProperty(_assertThisInitialized(_this), "filterBarRef", null);
    _defineProperty(_assertThisInitialized(_this), "filterBarWrapperRef", null);
    /*
     Keep the "draft" value in local state until the user actually submits the query. There are a couple advantages:
       1. Each app doesn't have to maintain its own "draft" value if it wants to put off updating the query in app state
      until the user manually submits their changes. Most apps have watches on the query value in app state so we don't
      want to trigger those on every keypress. Also, some apps (e.g. dashboard) already juggle multiple query values,
      each with slightly different semantics and I'd rather not add yet another variable to the mix.
       2. Changes to the local component state won't trigger an Angular digest cycle. Triggering digest cycles on every
      keypress has been a major source of performance issues for us in previous implementations of the query bar.
      See https://github.com/elastic/kibana/issues/14086
    */
    _defineProperty(_assertThisInitialized(_this), "state", {
      isFiltersVisible: true,
      showSaveQueryModal: false,
      showSaveNewQueryModal: false,
      showSavedQueryPopover: false,
      currentProps: _this.props,
      query: _this.props.query ? _objectSpread({}, _this.props.query) : undefined,
      dateRangeFrom: Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(_this.props, 'dateRangeFrom', 'now-15m'),
      dateRangeTo: Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(_this.props, 'dateRangeTo', 'now')
    });
    _defineProperty(_assertThisInitialized(_this), "isDirty", function () {
      if (!_this.props.showDatePicker && _this.state.query && _this.props.query) {
        return _this.state.query.query !== _this.props.query.query;
      }
      return _this.state.query && _this.props.query && _this.state.query.query !== _this.props.query.query || _this.state.dateRangeFrom !== _this.props.dateRangeFrom || _this.state.dateRangeTo !== _this.props.dateRangeTo;
    });
    _defineProperty(_assertThisInitialized(_this), "setFilterBarHeight", function () {
      requestAnimationFrame(function () {
        var height = _this.filterBarRef && _this.state.isFiltersVisible ? _this.filterBarRef.clientHeight : 0;
        if (_this.filterBarWrapperRef) {
          _this.filterBarWrapperRef.setAttribute('style', "height: ".concat(height, "px"));
        }
      });
    });
    // member-ordering rules conflict with use-before-declaration rules
    _defineProperty(_assertThisInitialized(_this), "ro", new resize_observer_polyfill__WEBPACK_IMPORTED_MODULE_4___default.a(_this.setFilterBarHeight));
    _defineProperty(_assertThisInitialized(_this), "onSave", /*#__PURE__*/function () {
      var _ref = _asyncToGenerator( /*#__PURE__*/_regeneratorRuntime().mark(function _callee(savedQueryMeta) {
        var saveAsNew,
          savedQueryAttributes,
          response,
          _args = arguments;
        return _regeneratorRuntime().wrap(function _callee$(_context) {
          while (1) switch (_context.prev = _context.next) {
            case 0:
              saveAsNew = _args.length > 1 && _args[1] !== undefined ? _args[1] : false;
              if (_this.state.query) {
                _context.next = 3;
                break;
              }
              return _context.abrupt("return");
            case 3:
              savedQueryAttributes = {
                title: savedQueryMeta.title,
                description: savedQueryMeta.description,
                query: _this.state.query
              };
              if (savedQueryMeta.shouldIncludeFilters) {
                savedQueryAttributes.filters = _this.props.filters;
              }
              if (savedQueryMeta.shouldIncludeTimefilter && _this.state.dateRangeTo !== undefined && _this.state.dateRangeFrom !== undefined && _this.props.refreshInterval !== undefined && _this.props.isRefreshPaused !== undefined) {
                savedQueryAttributes.timefilter = {
                  from: _this.state.dateRangeFrom,
                  to: _this.state.dateRangeTo,
                  refreshInterval: {
                    value: _this.props.refreshInterval,
                    pause: _this.props.isRefreshPaused
                  }
                };
              }
              _context.prev = 6;
              if (!(_this.props.savedQuery && !saveAsNew)) {
                _context.next = 13;
                break;
              }
              _context.next = 10;
              return _this.savedQueryService.saveQuery(savedQueryAttributes, {
                overwrite: true
              });
            case 10:
              response = _context.sent;
              _context.next = 16;
              break;
            case 13:
              _context.next = 15;
              return _this.savedQueryService.saveQuery(savedQueryAttributes);
            case 15:
              response = _context.sent;
            case 16:
              _this.services.notifications.toasts.addSuccess("Your query \"".concat(response.attributes.title, "\" was saved"));
              _this.setState({
                showSaveQueryModal: false,
                showSaveNewQueryModal: false
              });
              if (_this.props.onSaved) {
                _this.props.onSaved(response);
              }
              _context.next = 25;
              break;
            case 21:
              _context.prev = 21;
              _context.t0 = _context["catch"](6);
              _this.services.notifications.toasts.addDanger("An error occured while saving your query: ".concat(_context.t0.message));
              throw _context.t0;
            case 25:
            case "end":
              return _context.stop();
          }
        }, _callee, null, [[6, 21]]);
      }));
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }());
    _defineProperty(_assertThisInitialized(_this), "onInitiateSave", function () {
      _this.setState({
        showSaveQueryModal: true
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onInitiateSaveNew", function () {
      _this.setState({
        showSaveNewQueryModal: true
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onQueryBarChange", function (queryAndDateRange) {
      _this.setState({
        query: queryAndDateRange.query,
        dateRangeFrom: queryAndDateRange.dateRange.from,
        dateRangeTo: queryAndDateRange.dateRange.to
      });
      if (_this.props.onQueryChange) {
        _this.props.onQueryChange(queryAndDateRange);
      }
    });
    _defineProperty(_assertThisInitialized(_this), "onQueryBarSubmit", function (queryAndDateRange) {
      _this.setState({
        query: queryAndDateRange.query,
        dateRangeFrom: queryAndDateRange.dateRange && queryAndDateRange.dateRange.from || _this.state.dateRangeFrom,
        dateRangeTo: queryAndDateRange.dateRange && queryAndDateRange.dateRange.to || _this.state.dateRangeTo
      }, function () {
        if (_this.props.onQuerySubmit) {
          _this.props.onQuerySubmit({
            query: _this.state.query,
            dateRange: {
              from: _this.state.dateRangeFrom,
              to: _this.state.dateRangeTo
            }
          });
        }
      });
    });
    _defineProperty(_assertThisInitialized(_this), "onLoadSavedQuery", function (savedQuery) {
      var dateRangeFrom = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(savedQuery, 'attributes.timefilter.from', _this.state.dateRangeFrom);
      var dateRangeTo = Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(savedQuery, 'attributes.timefilter.to', _this.state.dateRangeTo);
      _this.setState({
        query: savedQuery.attributes.query,
        dateRangeFrom: dateRangeFrom,
        dateRangeTo: dateRangeTo
      });
      if (_this.props.onSavedQueryUpdated) {
        _this.props.onSavedQueryUpdated(savedQuery);
      }
    });
    return _this;
  }
  _createClass(SearchBarUI, [{
    key: "shouldRenderQueryBar",
    value: function shouldRenderQueryBar() {
      var showDatePicker = this.props.showDatePicker || this.props.showAutoRefreshOnly;
      var showQueryInput = this.props.showQueryInput && this.props.indexPatterns && this.state.query;
      return this.props.showQueryBar && (showDatePicker || showQueryInput);
    }
  }, {
    key: "shouldRenderFilterBar",
    value: function shouldRenderFilterBar() {
      return this.props.showFilterBar && this.props.filters && this.props.indexPatterns && Object(lodash__WEBPACK_IMPORTED_MODULE_0__["compact"])(this.props.indexPatterns).length > 0;
    }

    /*
     * This Function is here to show the toggle in saved query form
     * in case you the date range (from/to)
     */
  }, {
    key: "shouldRenderTimeFilterInSavedQueryForm",
    value: function shouldRenderTimeFilterInSavedQueryForm() {
      var _this$props = this.props,
        dateRangeFrom = _this$props.dateRangeFrom,
        dateRangeTo = _this$props.dateRangeTo,
        showDatePicker = _this$props.showDatePicker;
      return showDatePicker || !showDatePicker && dateRangeFrom !== undefined && dateRangeTo !== undefined;
    }
  }, {
    key: "componentDidMount",
    value: function componentDidMount() {
      if (this.filterBarRef) {
        this.setFilterBarHeight();
        this.ro.observe(this.filterBarRef);
      }
    }
  }, {
    key: "componentDidUpdate",
    value: function componentDidUpdate() {
      if (this.filterBarRef) {
        this.setFilterBarHeight();
        this.ro.unobserve(this.filterBarRef);
      }
    }
  }, {
    key: "render",
    value: function render() {
      var _this2 = this;
      var savedQueryManagement = this.state.query && this.props.onClearSavedQuery && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_saved_query_management__WEBPACK_IMPORTED_MODULE_9__["SavedQueryManagementComponent"], {
        showSaveQuery: this.props.showSaveQuery,
        loadedSavedQuery: this.props.savedQuery,
        onSave: this.onInitiateSave,
        onSaveAsNew: this.onInitiateSaveNew,
        onLoad: this.onLoadSavedQuery,
        savedQueryService: this.savedQueryService,
        onClearSavedQuery: this.props.onClearSavedQuery
      });
      var queryBar;
      if (this.shouldRenderQueryBar()) {
        queryBar = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_query_string_input_query_bar_top_row__WEBPACK_IMPORTED_MODULE_6__["default"], {
          timeHistory: this.props.timeHistory,
          query: this.state.query,
          screenTitle: this.props.screenTitle,
          onSubmit: this.onQueryBarSubmit,
          indexPatterns: this.props.indexPatterns,
          isLoading: this.props.isLoading,
          prepend: this.props.showFilterBar ? savedQueryManagement : undefined,
          showDatePicker: this.props.showDatePicker,
          dateRangeFrom: this.state.dateRangeFrom,
          dateRangeTo: this.state.dateRangeTo,
          isRefreshPaused: this.props.isRefreshPaused,
          refreshInterval: this.props.refreshInterval,
          showAutoRefreshOnly: this.props.showAutoRefreshOnly,
          showQueryInput: this.props.showQueryInput,
          onRefresh: this.props.onRefresh,
          onRefreshChange: this.props.onRefreshChange,
          onChange: this.onQueryBarChange,
          isDirty: this.isDirty(),
          customSubmitButton: this.props.customSubmitButton ? this.props.customSubmitButton : undefined,
          dataTestSubj: this.props.dataTestSubj,
          indicateNoData: this.props.indicateNoData
        });
      }
      var filterBar;
      if (this.shouldRenderFilterBar()) {
        var filterGroupClasses = classnames__WEBPACK_IMPORTED_MODULE_2___default()('globalFilterGroup__wrapper', {
          // eslint-disable-next-line @typescript-eslint/naming-convention
          'globalFilterGroup__wrapper-isVisible': this.state.isFiltersVisible
        });
        filterBar = /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement("div", {
          id: "GlobalFilterGroup",
          ref: function ref(node) {
            _this2.filterBarWrapperRef = node;
          },
          className: filterGroupClasses
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement("div", {
          ref: function ref(node) {
            _this2.filterBarRef = node;
          }
        }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_filter_bar_filter_bar__WEBPACK_IMPORTED_MODULE_7__["FilterBar"], {
          className: "globalFilterGroup__filterBar",
          filters: this.props.filters,
          onFiltersUpdated: this.props.onFiltersUpdated,
          indexPatterns: this.props.indexPatterns
        })));
      }
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement("div", {
        className: "globalQueryBar",
        "data-test-subj": "globalQueryBar"
      }, queryBar, filterBar, this.state.showSaveQueryModal ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_saved_query_form__WEBPACK_IMPORTED_MODULE_8__["SaveQueryForm"], {
        savedQuery: this.props.savedQuery ? this.props.savedQuery.attributes : undefined,
        savedQueryService: this.savedQueryService,
        onSave: this.onSave,
        onClose: function onClose() {
          return _this2.setState({
            showSaveQueryModal: false
          });
        },
        showFilterOption: this.props.showFilterBar,
        showTimeFilterOption: this.shouldRenderTimeFilterInSavedQueryForm()
      }) : null, this.state.showSaveNewQueryModal ? /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_3___default.a.createElement(_saved_query_form__WEBPACK_IMPORTED_MODULE_8__["SaveQueryForm"], {
        savedQueryService: this.savedQueryService,
        onSave: function onSave(savedQueryMeta) {
          return _this2.onSave(savedQueryMeta, true);
        },
        onClose: function onClose() {
          return _this2.setState({
            showSaveNewQueryModal: false
          });
        },
        showFilterOption: this.props.showFilterBar,
        showTimeFilterOption: this.shouldRenderTimeFilterInSavedQueryForm()
      }) : null);
    }
  }], [{
    key: "getDerivedStateFromProps",
    value: function getDerivedStateFromProps(nextProps, prevState) {
      if (Object(lodash__WEBPACK_IMPORTED_MODULE_0__["isEqual"])(prevState.currentProps, nextProps)) {
        return null;
      }
      var nextQuery = null;
      if (nextProps.query && nextProps.query.query !== Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(prevState, 'currentProps.query.query')) {
        nextQuery = {
          query: nextProps.query.query,
          language: nextProps.query.language
        };
      } else if (nextProps.query && prevState.query && nextProps.query.language !== prevState.query.language) {
        nextQuery = {
          query: '',
          language: nextProps.query.language
        };
      }
      var nextDateRange = null;
      if (nextProps.dateRangeFrom !== Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(prevState, 'currentProps.dateRangeFrom') || nextProps.dateRangeTo !== Object(lodash__WEBPACK_IMPORTED_MODULE_0__["get"])(prevState, 'currentProps.dateRangeTo')) {
        nextDateRange = {
          dateRangeFrom: nextProps.dateRangeFrom,
          dateRangeTo: nextProps.dateRangeTo
        };
      }
      var nextState = {
        currentProps: nextProps
      };
      if (nextQuery) {
        nextState.query = nextQuery;
      }
      if (nextDateRange) {
        nextState.dateRangeFrom = nextDateRange.dateRangeFrom;
        nextState.dateRangeTo = nextDateRange.dateRangeTo;
      }
      return nextState;
    }
  }]);
  return SearchBarUI;
}(react__WEBPACK_IMPORTED_MODULE_3__["Component"]); // Needed for React.lazy
// eslint-disable-next-line import/no-default-export
_defineProperty(SearchBarUI, "defaultProps", {
  showQueryBar: true,
  showFilterBar: true,
  showDatePicker: true,
  showAutoRefreshOnly: false
});
/* harmony default export */ __webpack_exports__["default"] = (Object(_osd_i18n_react__WEBPACK_IMPORTED_MODULE_1__["injectI18n"])(Object(_opensearch_dashboards_react_public__WEBPACK_IMPORTED_MODULE_5__["withOpenSearchDashboards"])(SearchBarUI)));

/***/ })

}]);
//# sourceMappingURL=data.chunk.2.js.map