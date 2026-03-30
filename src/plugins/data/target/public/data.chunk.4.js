(window["data_bundle_jsonpfunction"] = window["data_bundle_jsonpfunction"] || []).push([[4],{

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

/***/ "./public/ui/typeahead/constants.ts":
/*!******************************************!*\
  !*** ./public/ui/typeahead/constants.ts ***!
  \******************************************/
/*! exports provided: SUGGESTIONS_LIST_REQUIRED_WIDTH, SUGGESTIONS_LIST_REQUIRED_BOTTOM_SPACE, SUGGESTIONS_LIST_REQUIRED_TOP_OFFSET */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SUGGESTIONS_LIST_REQUIRED_WIDTH", function() { return SUGGESTIONS_LIST_REQUIRED_WIDTH; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SUGGESTIONS_LIST_REQUIRED_BOTTOM_SPACE", function() { return SUGGESTIONS_LIST_REQUIRED_BOTTOM_SPACE; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SUGGESTIONS_LIST_REQUIRED_TOP_OFFSET", function() { return SUGGESTIONS_LIST_REQUIRED_TOP_OFFSET; });
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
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
 * Minimum width in px to display suggestion description correctly
 * @public
 */
var SUGGESTIONS_LIST_REQUIRED_WIDTH = 600;

/**
 * Minimum bottom distance in px to display list of suggestions
 * @public
 */
var SUGGESTIONS_LIST_REQUIRED_BOTTOM_SPACE = 250;

/**
 * A distance in px to display suggestions list right under the query input without a gap
 * @public
 */
var SUGGESTIONS_LIST_REQUIRED_TOP_OFFSET = 1;

/***/ }),

/***/ "./public/ui/typeahead/suggestion_component.tsx":
/*!******************************************************!*\
  !*** ./public/ui/typeahead/suggestion_component.tsx ***!
  \******************************************************/
/*! exports provided: SuggestionComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SuggestionComponent", function() { return SuggestionComponent; });
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @elastic/eui */ "@elastic/eui");
/* harmony import */ var _elastic_eui__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
/*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */

/*
 * Licensed to Elasticsearch B.V. under one or more contributor
 * license agreements. See the NOTICE file distributed with
 * this work for additional information regarding copyright
 * ownership. Elasticsearch B.V. licenses this file to you under
 * the Apache License, Version 2.0 (the "License"); you may
 * not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *    http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */




function getEuiIconType(type) {
  switch (type) {
    case 'field':
      return 'kqlField';
    case 'value':
      return 'kqlValue';
    case 'recentSearch':
      return 'search';
    case 'conjunction':
      return 'kqlSelector';
    case 'operator':
      return 'kqlOperand';
    default:
      throw new Error("Unknown type: ".concat(type));
  }
}
function SuggestionComponent(props) {
  // Removing empty suggestions from the history is for maintaining a clean user experience.
  // Empty suggestions, which typically result from inadvertent keystrokes or incomplete queries,
  // do not provide value to the user.
  if (!props.suggestion.text.trim()) {
    return null;
  }
  return (
    /*#__PURE__*/
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/interactive-supports-focus
    react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", {
      className: classnames__WEBPACK_IMPORTED_MODULE_1___default()({
        // eslint-disable-next-line @typescript-eslint/naming-convention
        osdTypeahead__item: true,
        active: props.selected
      }),
      role: "option",
      onClick: function onClick() {
        return props.onClick(props.suggestion);
      },
      onMouseEnter: props.onMouseEnter,
      ref: props.innerRef,
      id: props.ariaId,
      "aria-selected": props.selected,
      "data-test-subj": "autocompleteSuggestion-".concat(props.suggestion.type, "-").concat(props.suggestion.text.replace(/\s/g, '-'))
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", {
      className: 'osdSuggestionItem osdSuggestionItem--' + props.suggestion.type
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", {
      className: "osdSuggestionItem__type"
    }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement(_elastic_eui__WEBPACK_IMPORTED_MODULE_0__["EuiIcon"], {
      type: getEuiIconType(props.suggestion.type)
    })), /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", {
      className: "osdSuggestionItem__text",
      "data-test-subj": "autoCompleteSuggestionText"
    }, props.suggestion.text), props.shouldDisplayDescription && /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_2___default.a.createElement("div", {
      className: "osdSuggestionItem__description"
    }, props.suggestion.description)))
  );
}

/***/ }),

/***/ "./public/ui/typeahead/suggestions_component.tsx":
/*!*******************************************************!*\
  !*** ./public/ui/typeahead/suggestions_component.tsx ***!
  \*******************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "default", function() { return SuggestionsComponent; });
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! classnames */ "../../../node_modules/classnames/index.js");
/* harmony import */ var classnames__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(classnames__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! styled-components */ "styled-components");
/* harmony import */ var styled_components__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(styled_components__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _suggestion_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./suggestion_component */ "./public/ui/typeahead/suggestion_component.tsx");
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./constants */ "./public/ui/typeahead/constants.ts");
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








// @internal
// Needed for React.lazy
// eslint-disable-next-line import/no-default-export
var SuggestionsComponent = /*#__PURE__*/function (_Component) {
  _inherits(SuggestionsComponent, _Component);
  var _super = _createSuper(SuggestionsComponent);
  function SuggestionsComponent() {
    var _this;
    _classCallCheck(this, SuggestionsComponent);
    for (var _len = arguments.length, args = new Array(_len), _key = 0; _key < _len; _key++) {
      args[_key] = arguments[_key];
    }
    _this = _super.call.apply(_super, [this].concat(args));
    _defineProperty(_assertThisInitialized(_this), "childNodes", []);
    _defineProperty(_assertThisInitialized(_this), "parentNode", null);
    _defineProperty(_assertThisInitialized(_this), "scrollIntoView", function () {
      if (_this.props.index === null) {
        return;
      }
      var parent = _this.parentNode;
      var child = _this.childNodes[_this.props.index];
      if (_this.props.index == null || !parent || !child) {
        return;
      }
      var scrollTop = Math.max(Math.min(parent.scrollTop, child.offsetTop), child.offsetTop + child.offsetHeight - parent.offsetHeight);
      parent.scrollTop = scrollTop;
    });
    _defineProperty(_assertThisInitialized(_this), "handleScroll", function () {
      if (!_this.props.loadMore || !_this.parentNode) {
        return;
      }
      var position = _this.parentNode.scrollTop + _this.parentNode.offsetHeight;
      var height = _this.parentNode.scrollHeight;
      var remaining = height - position;
      var margin = 50;
      if (!height || !position) {
        return;
      }
      if (remaining <= margin) {
        _this.props.loadMore();
      }
    });
    return _this;
  }
  _createClass(SuggestionsComponent, [{
    key: "render",
    value: function render() {
      var _this2 = this;
      if (!this.props.queryBarRect || !this.props.show || Object(lodash__WEBPACK_IMPORTED_MODULE_0__["isEmpty"])(this.props.suggestions)) {
        return null;
      }
      var suggestions = this.props.suggestions.map(function (suggestion, index) {
        var isDescriptionFittable = _this2.props.queryBarRect.width >= _constants__WEBPACK_IMPORTED_MODULE_5__["SUGGESTIONS_LIST_REQUIRED_WIDTH"];
        return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(_suggestion_component__WEBPACK_IMPORTED_MODULE_4__["SuggestionComponent"], {
          innerRef: function innerRef(node) {
            return _this2.childNodes[index] = node;
          },
          selected: index === _this2.props.index,
          suggestion: suggestion,
          onClick: _this2.props.onClick,
          onMouseEnter: function onMouseEnter() {
            return _this2.props.onMouseEnter(index);
          },
          ariaId: 'suggestion-' + index,
          key: "".concat(suggestion.type, " - ").concat(suggestion.text),
          shouldDisplayDescription: isDescriptionFittable
        });
      });
      var documentHeight = document.documentElement.clientHeight || window.innerHeight;
      var queryBarRect = this.props.queryBarRect;

      // reflects if the suggestions list has enough space below to be opened down
      var isSuggestionsListFittable = documentHeight - (queryBarRect.top + queryBarRect.height) > _constants__WEBPACK_IMPORTED_MODULE_5__["SUGGESTIONS_LIST_REQUIRED_BOTTOM_SPACE"];
      var verticalListPosition = isSuggestionsListFittable ? "top: ".concat(window.scrollY + queryBarRect.bottom - _constants__WEBPACK_IMPORTED_MODULE_5__["SUGGESTIONS_LIST_REQUIRED_TOP_OFFSET"], "px;") : "bottom: ".concat(documentHeight - (window.scrollY + queryBarRect.top), "px;");
      return /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement(StyledSuggestionsListDiv, {
        queryBarRect: queryBarRect,
        verticalListPosition: verticalListPosition
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: classnames__WEBPACK_IMPORTED_MODULE_2___default()('osdTypeahead', {
          'osdTypeahead--small': this.props.size === 's'
        })
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        className: classnames__WEBPACK_IMPORTED_MODULE_2___default()('osdTypeahead__popover', _defineProperty(_defineProperty({}, 'osdTypeahead__popover--bottom', isSuggestionsListFittable), 'osdTypeahead__popover--top', !isSuggestionsListFittable))
      }, /*#__PURE__*/react__WEBPACK_IMPORTED_MODULE_1___default.a.createElement("div", {
        id: "osdTypeahead__items",
        role: "listbox",
        ref: function ref(node) {
          return _this2.parentNode = node;
        },
        onScroll: this.handleScroll
      }, suggestions))));
    }
  }, {
    key: "componentDidUpdate",
    value: function componentDidUpdate(prevProps) {
      if (prevProps.index !== this.props.index) {
        this.scrollIntoView();
      }
    }
  }]);
  return SuggestionsComponent;
}(react__WEBPACK_IMPORTED_MODULE_1__["Component"]);

var StyledSuggestionsListDiv = styled_components__WEBPACK_IMPORTED_MODULE_3___default.a.div.withConfig({
  displayName: "StyledSuggestionsListDiv",
  componentId: "sc-b1tlry-0"
})(["", ""], function (props) {
  return "\n      position: absolute;\n      z-index: 4001;\n      left: ".concat(props.queryBarRect.left, "px;\n      width: ").concat(props.queryBarRect.width, "px;\n      ").concat(props.verticalListPosition);
});

/***/ })

}]);
//# sourceMappingURL=data.chunk.4.js.map