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

import * as PropTypes from 'prop-types';
import * as React from 'react';
import * as i18n from '../core';
import { isPseudoLocale, translateUsingPseudoLocale } from '../core/pseudo_locale';

/**
 * To translate label that includes nested `FormattedMessage` instances React Intl
 * replaces them with special placeholders (@__uid__@ELEMENT-uid-counter@__uid__@)
 * and maps them back with nested translations after `formatMessage` processes
 * original string, so we shouldn't modify these special placeholders with pseudo
 * translations otherwise React Intl won't be able to properly replace placeholders.
 * It's implementation detail of the React Intl, but since pseudo localization is dev
 * only feature we should be fine here.
 * @param message
 */
function translateFormattedMessageUsingPseudoLocale(message) {
  var formattedMessageDelimiter = message.match(/@__.{10}__@/);
  if (formattedMessageDelimiter !== null) {
    return message.split(formattedMessageDelimiter[0]).map(function (part) {
      return part.startsWith('ELEMENT-') ? part : translateUsingPseudoLocale(part);
    }).join(formattedMessageDelimiter[0]);
  }
  return translateUsingPseudoLocale(message);
}

/**
 * If the locale is our pseudo locale (e.g. en-xa), we override the
 * intl.formatMessage function to display scrambled characters. We are
 * overriding the context rather than using injectI18n, because the
 * latter creates a new React component, which causes React diffs to
 * be inefficient in some cases, and can cause React hooks to lose
 * their state.
 */
export var PseudoLocaleWrapper = /*#__PURE__*/function (_React$PureComponent) {
  _inherits(PseudoLocaleWrapper, _React$PureComponent);
  var _super = _createSuper(PseudoLocaleWrapper);
  function PseudoLocaleWrapper(props, context) {
    var _this;
    _classCallCheck(this, PseudoLocaleWrapper);
    _this = _super.call(this, props, context);
    if (isPseudoLocale(i18n.getLocale())) {
      var formatMessage = context.intl.formatMessage;
      context.intl.formatMessage = function () {
        return translateFormattedMessageUsingPseudoLocale(formatMessage.apply(void 0, arguments));
      };
    }
    return _this;
  }
  _createClass(PseudoLocaleWrapper, [{
    key: "render",
    value: function render() {
      return this.props.children;
    }
  }]);
  return PseudoLocaleWrapper;
}(React.PureComponent);
_defineProperty(PseudoLocaleWrapper, "propTypes", {
  children: PropTypes.element.isRequired
});
_defineProperty(PseudoLocaleWrapper, "contextTypes", {
  intl: PropTypes.object.isRequired
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJQcm9wVHlwZXMiLCJSZWFjdCIsImkxOG4iLCJpc1BzZXVkb0xvY2FsZSIsInRyYW5zbGF0ZVVzaW5nUHNldWRvTG9jYWxlIiwidHJhbnNsYXRlRm9ybWF0dGVkTWVzc2FnZVVzaW5nUHNldWRvTG9jYWxlIiwibWVzc2FnZSIsImZvcm1hdHRlZE1lc3NhZ2VEZWxpbWl0ZXIiLCJtYXRjaCIsInNwbGl0IiwibWFwIiwicGFydCIsInN0YXJ0c1dpdGgiLCJqb2luIiwiUHNldWRvTG9jYWxlV3JhcHBlciIsIl9SZWFjdCRQdXJlQ29tcG9uZW50IiwiX2luaGVyaXRzIiwiX3N1cGVyIiwiX2NyZWF0ZVN1cGVyIiwicHJvcHMiLCJjb250ZXh0IiwiX3RoaXMiLCJfY2xhc3NDYWxsQ2hlY2siLCJjYWxsIiwiZ2V0TG9jYWxlIiwiZm9ybWF0TWVzc2FnZSIsImludGwiLCJhcHBseSIsImFyZ3VtZW50cyIsIl9jcmVhdGVDbGFzcyIsImtleSIsInZhbHVlIiwicmVuZGVyIiwiY2hpbGRyZW4iLCJQdXJlQ29tcG9uZW50IiwiX2RlZmluZVByb3BlcnR5IiwiZWxlbWVudCIsImlzUmVxdWlyZWQiLCJvYmplY3QiXSwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvcmVhY3QvcHNldWRvX2xvY2FsZV93cmFwcGVyLnRzeCJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCAqIGFzIFByb3BUeXBlcyBmcm9tICdwcm9wLXR5cGVzJztcbmltcG9ydCAqIGFzIFJlYWN0IGZyb20gJ3JlYWN0JztcbmltcG9ydCAqIGFzIGkxOG4gZnJvbSAnLi4vY29yZSc7XG5pbXBvcnQgeyBpc1BzZXVkb0xvY2FsZSwgdHJhbnNsYXRlVXNpbmdQc2V1ZG9Mb2NhbGUgfSBmcm9tICcuLi9jb3JlL3BzZXVkb19sb2NhbGUnO1xuXG4vKipcbiAqIFRvIHRyYW5zbGF0ZSBsYWJlbCB0aGF0IGluY2x1ZGVzIG5lc3RlZCBgRm9ybWF0dGVkTWVzc2FnZWAgaW5zdGFuY2VzIFJlYWN0IEludGxcbiAqIHJlcGxhY2VzIHRoZW0gd2l0aCBzcGVjaWFsIHBsYWNlaG9sZGVycyAoQF9fdWlkX19ARUxFTUVOVC11aWQtY291bnRlckBfX3VpZF9fQClcbiAqIGFuZCBtYXBzIHRoZW0gYmFjayB3aXRoIG5lc3RlZCB0cmFuc2xhdGlvbnMgYWZ0ZXIgYGZvcm1hdE1lc3NhZ2VgIHByb2Nlc3Nlc1xuICogb3JpZ2luYWwgc3RyaW5nLCBzbyB3ZSBzaG91bGRuJ3QgbW9kaWZ5IHRoZXNlIHNwZWNpYWwgcGxhY2Vob2xkZXJzIHdpdGggcHNldWRvXG4gKiB0cmFuc2xhdGlvbnMgb3RoZXJ3aXNlIFJlYWN0IEludGwgd29uJ3QgYmUgYWJsZSB0byBwcm9wZXJseSByZXBsYWNlIHBsYWNlaG9sZGVycy5cbiAqIEl0J3MgaW1wbGVtZW50YXRpb24gZGV0YWlsIG9mIHRoZSBSZWFjdCBJbnRsLCBidXQgc2luY2UgcHNldWRvIGxvY2FsaXphdGlvbiBpcyBkZXZcbiAqIG9ubHkgZmVhdHVyZSB3ZSBzaG91bGQgYmUgZmluZSBoZXJlLlxuICogQHBhcmFtIG1lc3NhZ2VcbiAqL1xuZnVuY3Rpb24gdHJhbnNsYXRlRm9ybWF0dGVkTWVzc2FnZVVzaW5nUHNldWRvTG9jYWxlKG1lc3NhZ2U6IHN0cmluZykge1xuICBjb25zdCBmb3JtYXR0ZWRNZXNzYWdlRGVsaW1pdGVyID0gbWVzc2FnZS5tYXRjaCgvQF9fLnsxMH1fX0AvKTtcbiAgaWYgKGZvcm1hdHRlZE1lc3NhZ2VEZWxpbWl0ZXIgIT09IG51bGwpIHtcbiAgICByZXR1cm4gbWVzc2FnZVxuICAgICAgLnNwbGl0KGZvcm1hdHRlZE1lc3NhZ2VEZWxpbWl0ZXJbMF0pXG4gICAgICAubWFwKChwYXJ0KSA9PiAocGFydC5zdGFydHNXaXRoKCdFTEVNRU5ULScpID8gcGFydCA6IHRyYW5zbGF0ZVVzaW5nUHNldWRvTG9jYWxlKHBhcnQpKSlcbiAgICAgIC5qb2luKGZvcm1hdHRlZE1lc3NhZ2VEZWxpbWl0ZXJbMF0pO1xuICB9XG5cbiAgcmV0dXJuIHRyYW5zbGF0ZVVzaW5nUHNldWRvTG9jYWxlKG1lc3NhZ2UpO1xufVxuXG4vKipcbiAqIElmIHRoZSBsb2NhbGUgaXMgb3VyIHBzZXVkbyBsb2NhbGUgKGUuZy4gZW4teGEpLCB3ZSBvdmVycmlkZSB0aGVcbiAqIGludGwuZm9ybWF0TWVzc2FnZSBmdW5jdGlvbiB0byBkaXNwbGF5IHNjcmFtYmxlZCBjaGFyYWN0ZXJzLiBXZSBhcmVcbiAqIG92ZXJyaWRpbmcgdGhlIGNvbnRleHQgcmF0aGVyIHRoYW4gdXNpbmcgaW5qZWN0STE4biwgYmVjYXVzZSB0aGVcbiAqIGxhdHRlciBjcmVhdGVzIGEgbmV3IFJlYWN0IGNvbXBvbmVudCwgd2hpY2ggY2F1c2VzIFJlYWN0IGRpZmZzIHRvXG4gKiBiZSBpbmVmZmljaWVudCBpbiBzb21lIGNhc2VzLCBhbmQgY2FuIGNhdXNlIFJlYWN0IGhvb2tzIHRvIGxvc2VcbiAqIHRoZWlyIHN0YXRlLlxuICovXG5leHBvcnQgY2xhc3MgUHNldWRvTG9jYWxlV3JhcHBlciBleHRlbmRzIFJlYWN0LlB1cmVDb21wb25lbnQge1xuICBwdWJsaWMgc3RhdGljIHByb3BUeXBlcyA9IHsgY2hpbGRyZW46IFByb3BUeXBlcy5lbGVtZW50LmlzUmVxdWlyZWQgfTtcblxuICBwdWJsaWMgc3RhdGljIGNvbnRleHRUeXBlcyA9IHtcbiAgICBpbnRsOiBQcm9wVHlwZXMub2JqZWN0LmlzUmVxdWlyZWQsXG4gIH07XG5cbiAgY29uc3RydWN0b3IocHJvcHM6IHsgY2hpbGRyZW46IFJlYWN0LlJlYWN0Tm9kZSB9LCBjb250ZXh0OiBhbnkpIHtcbiAgICBzdXBlcihwcm9wcywgY29udGV4dCk7XG5cbiAgICBpZiAoaXNQc2V1ZG9Mb2NhbGUoaTE4bi5nZXRMb2NhbGUoKSkpIHtcbiAgICAgIGNvbnN0IGZvcm1hdE1lc3NhZ2UgPSBjb250ZXh0LmludGwuZm9ybWF0TWVzc2FnZTtcbiAgICAgIGNvbnRleHQuaW50bC5mb3JtYXRNZXNzYWdlID0gKC4uLmFyZ3M6IGFueVtdKSA9PlxuICAgICAgICB0cmFuc2xhdGVGb3JtYXR0ZWRNZXNzYWdlVXNpbmdQc2V1ZG9Mb2NhbGUoZm9ybWF0TWVzc2FnZSguLi5hcmdzKSk7XG4gICAgfVxuICB9XG5cbiAgcHVibGljIHJlbmRlcigpIHtcbiAgICByZXR1cm4gdGhpcy5wcm9wcy5jaGlsZHJlbjtcbiAgfVxufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7Ozs7Ozs7OztBQUFBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxPQUFPLEtBQUtBLFNBQVMsTUFBTSxZQUFZO0FBQ3ZDLE9BQU8sS0FBS0MsS0FBSyxNQUFNLE9BQU87QUFDOUIsT0FBTyxLQUFLQyxJQUFJLE1BQU0sU0FBUztBQUMvQixTQUFTQyxjQUFjLEVBQUVDLDBCQUEwQixRQUFRLHVCQUF1Qjs7QUFFbEY7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxTQUFTQywwQ0FBMENBLENBQUNDLE9BQWUsRUFBRTtFQUNuRSxJQUFNQyx5QkFBeUIsR0FBR0QsT0FBTyxDQUFDRSxLQUFLLENBQUMsYUFBYSxDQUFDO0VBQzlELElBQUlELHlCQUF5QixLQUFLLElBQUksRUFBRTtJQUN0QyxPQUFPRCxPQUFPLENBQ1hHLEtBQUssQ0FBQ0YseUJBQXlCLENBQUMsQ0FBQyxDQUFDLENBQUMsQ0FDbkNHLEdBQUcsQ0FBQyxVQUFDQyxJQUFJO01BQUEsT0FBTUEsSUFBSSxDQUFDQyxVQUFVLENBQUMsVUFBVSxDQUFDLEdBQUdELElBQUksR0FBR1AsMEJBQTBCLENBQUNPLElBQUksQ0FBQztJQUFBLENBQUMsQ0FBQyxDQUN0RkUsSUFBSSxDQUFDTix5QkFBeUIsQ0FBQyxDQUFDLENBQUMsQ0FBQztFQUN2QztFQUVBLE9BQU9ILDBCQUEwQixDQUFDRSxPQUFPLENBQUM7QUFDNUM7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLFdBQWFRLG1CQUFtQiwwQkFBQUMsb0JBQUE7RUFBQUMsU0FBQSxDQUFBRixtQkFBQSxFQUFBQyxvQkFBQTtFQUFBLElBQUFFLE1BQUEsR0FBQUMsWUFBQSxDQUFBSixtQkFBQTtFQU85QixTQUFBQSxvQkFBWUssS0FBb0MsRUFBRUMsT0FBWSxFQUFFO0lBQUEsSUFBQUMsS0FBQTtJQUFBQyxlQUFBLE9BQUFSLG1CQUFBO0lBQzlETyxLQUFBLEdBQUFKLE1BQUEsQ0FBQU0sSUFBQSxPQUFNSixLQUFLLEVBQUVDLE9BQU87SUFFcEIsSUFBSWpCLGNBQWMsQ0FBQ0QsSUFBSSxDQUFDc0IsU0FBUyxDQUFDLENBQUMsQ0FBQyxFQUFFO01BQ3BDLElBQU1DLGFBQWEsR0FBR0wsT0FBTyxDQUFDTSxJQUFJLENBQUNELGFBQWE7TUFDaERMLE9BQU8sQ0FBQ00sSUFBSSxDQUFDRCxhQUFhLEdBQUc7UUFBQSxPQUMzQnBCLDBDQUEwQyxDQUFDb0IsYUFBYSxDQUFBRSxLQUFBLFNBQUFDLFNBQVEsQ0FBQyxDQUFDO01BQUE7SUFDdEU7SUFBQyxPQUFBUCxLQUFBO0VBQ0g7RUFBQ1EsWUFBQSxDQUFBZixtQkFBQTtJQUFBZ0IsR0FBQTtJQUFBQyxLQUFBLEVBRUQsU0FBQUMsT0FBQSxFQUFnQjtNQUNkLE9BQU8sSUFBSSxDQUFDYixLQUFLLENBQUNjLFFBQVE7SUFDNUI7RUFBQztFQUFBLE9BQUFuQixtQkFBQTtBQUFBLEVBbkJzQ2IsS0FBSyxDQUFDaUMsYUFBYTtBQW9CM0RDLGVBQUEsQ0FwQllyQixtQkFBbUIsZUFDSjtFQUFFbUIsUUFBUSxFQUFFakMsU0FBUyxDQUFDb0MsT0FBTyxDQUFDQztBQUFXLENBQUM7QUFBQUYsZUFBQSxDQUR6RHJCLG1CQUFtQixrQkFHRDtFQUMzQlksSUFBSSxFQUFFMUIsU0FBUyxDQUFDc0MsTUFBTSxDQUFDRDtBQUN6QixDQUFDIn0=