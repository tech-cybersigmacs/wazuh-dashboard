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
import { IntlProvider } from 'react-intl';
import * as i18n from '../core';
import { PseudoLocaleWrapper } from './pseudo_locale_wrapper';

/**
 * The library uses the provider pattern to scope an i18n context to a tree
 * of components. This component is used to setup the i18n context for a tree.
 * IntlProvider should wrap react app's root component (inside each react render method).
 */
export var I18nProvider = /*#__PURE__*/function (_React$PureComponent) {
  _inherits(I18nProvider, _React$PureComponent);
  var _super = _createSuper(I18nProvider);
  function I18nProvider() {
    _classCallCheck(this, I18nProvider);
    return _super.apply(this, arguments);
  }
  _createClass(I18nProvider, [{
    key: "render",
    value: function render() {
      return /*#__PURE__*/React.createElement(IntlProvider, {
        locale: i18n.getLocale(),
        messages: i18n.getTranslation().messages,
        defaultLocale: i18n.getDefaultLocale(),
        formats: i18n.getFormats(),
        textComponent: React.Fragment
      }, /*#__PURE__*/React.createElement(PseudoLocaleWrapper, null, this.props.children));
    }
  }]);
  return I18nProvider;
}(React.PureComponent);
_defineProperty(I18nProvider, "propTypes", {
  children: PropTypes.element.isRequired
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJQcm9wVHlwZXMiLCJSZWFjdCIsIkludGxQcm92aWRlciIsImkxOG4iLCJQc2V1ZG9Mb2NhbGVXcmFwcGVyIiwiSTE4blByb3ZpZGVyIiwiX1JlYWN0JFB1cmVDb21wb25lbnQiLCJfaW5oZXJpdHMiLCJfc3VwZXIiLCJfY3JlYXRlU3VwZXIiLCJfY2xhc3NDYWxsQ2hlY2siLCJhcHBseSIsImFyZ3VtZW50cyIsIl9jcmVhdGVDbGFzcyIsImtleSIsInZhbHVlIiwicmVuZGVyIiwiY3JlYXRlRWxlbWVudCIsImxvY2FsZSIsImdldExvY2FsZSIsIm1lc3NhZ2VzIiwiZ2V0VHJhbnNsYXRpb24iLCJkZWZhdWx0TG9jYWxlIiwiZ2V0RGVmYXVsdExvY2FsZSIsImZvcm1hdHMiLCJnZXRGb3JtYXRzIiwidGV4dENvbXBvbmVudCIsIkZyYWdtZW50IiwicHJvcHMiLCJjaGlsZHJlbiIsIlB1cmVDb21wb25lbnQiLCJfZGVmaW5lUHJvcGVydHkiLCJlbGVtZW50IiwiaXNSZXF1aXJlZCJdLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NyYy9yZWFjdC9wcm92aWRlci50c3giXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgKiBhcyBQcm9wVHlwZXMgZnJvbSAncHJvcC10eXBlcyc7XG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyBJbnRsUHJvdmlkZXIgfSBmcm9tICdyZWFjdC1pbnRsJztcblxuaW1wb3J0ICogYXMgaTE4biBmcm9tICcuLi9jb3JlJztcbmltcG9ydCB7IFBzZXVkb0xvY2FsZVdyYXBwZXIgfSBmcm9tICcuL3BzZXVkb19sb2NhbGVfd3JhcHBlcic7XG5cbi8qKlxuICogVGhlIGxpYnJhcnkgdXNlcyB0aGUgcHJvdmlkZXIgcGF0dGVybiB0byBzY29wZSBhbiBpMThuIGNvbnRleHQgdG8gYSB0cmVlXG4gKiBvZiBjb21wb25lbnRzLiBUaGlzIGNvbXBvbmVudCBpcyB1c2VkIHRvIHNldHVwIHRoZSBpMThuIGNvbnRleHQgZm9yIGEgdHJlZS5cbiAqIEludGxQcm92aWRlciBzaG91bGQgd3JhcCByZWFjdCBhcHAncyByb290IGNvbXBvbmVudCAoaW5zaWRlIGVhY2ggcmVhY3QgcmVuZGVyIG1ldGhvZCkuXG4gKi9cbmV4cG9ydCBjbGFzcyBJMThuUHJvdmlkZXIgZXh0ZW5kcyBSZWFjdC5QdXJlQ29tcG9uZW50IHtcbiAgcHVibGljIHN0YXRpYyBwcm9wVHlwZXMgPSB7IGNoaWxkcmVuOiBQcm9wVHlwZXMuZWxlbWVudC5pc1JlcXVpcmVkIH07XG5cbiAgcHVibGljIHJlbmRlcigpIHtcbiAgICByZXR1cm4gKFxuICAgICAgPEludGxQcm92aWRlclxuICAgICAgICBsb2NhbGU9e2kxOG4uZ2V0TG9jYWxlKCl9XG4gICAgICAgIG1lc3NhZ2VzPXtpMThuLmdldFRyYW5zbGF0aW9uKCkubWVzc2FnZXN9XG4gICAgICAgIGRlZmF1bHRMb2NhbGU9e2kxOG4uZ2V0RGVmYXVsdExvY2FsZSgpfVxuICAgICAgICBmb3JtYXRzPXtpMThuLmdldEZvcm1hdHMoKX1cbiAgICAgICAgdGV4dENvbXBvbmVudD17UmVhY3QuRnJhZ21lbnR9XG4gICAgICA+XG4gICAgICAgIDxQc2V1ZG9Mb2NhbGVXcmFwcGVyPnt0aGlzLnByb3BzLmNoaWxkcmVufTwvUHNldWRvTG9jYWxlV3JhcHBlcj5cbiAgICAgIDwvSW50bFByb3ZpZGVyPlxuICAgICk7XG4gIH1cbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7QUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUEsT0FBTyxLQUFLQSxTQUFTLE1BQU0sWUFBWTtBQUN2QyxPQUFPLEtBQUtDLEtBQUssTUFBTSxPQUFPO0FBQzlCLFNBQVNDLFlBQVksUUFBUSxZQUFZO0FBRXpDLE9BQU8sS0FBS0MsSUFBSSxNQUFNLFNBQVM7QUFDL0IsU0FBU0MsbUJBQW1CLFFBQVEseUJBQXlCOztBQUU3RDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsV0FBYUMsWUFBWSwwQkFBQUMsb0JBQUE7RUFBQUMsU0FBQSxDQUFBRixZQUFBLEVBQUFDLG9CQUFBO0VBQUEsSUFBQUUsTUFBQSxHQUFBQyxZQUFBLENBQUFKLFlBQUE7RUFBQSxTQUFBQSxhQUFBO0lBQUFLLGVBQUEsT0FBQUwsWUFBQTtJQUFBLE9BQUFHLE1BQUEsQ0FBQUcsS0FBQSxPQUFBQyxTQUFBO0VBQUE7RUFBQUMsWUFBQSxDQUFBUixZQUFBO0lBQUFTLEdBQUE7SUFBQUMsS0FBQSxFQUd2QixTQUFBQyxPQUFBLEVBQWdCO01BQ2Qsb0JBQ0VmLEtBQUEsQ0FBQWdCLGFBQUEsQ0FBQ2YsWUFBWTtRQUNYZ0IsTUFBTSxFQUFFZixJQUFJLENBQUNnQixTQUFTLENBQUMsQ0FBRTtRQUN6QkMsUUFBUSxFQUFFakIsSUFBSSxDQUFDa0IsY0FBYyxDQUFDLENBQUMsQ0FBQ0QsUUFBUztRQUN6Q0UsYUFBYSxFQUFFbkIsSUFBSSxDQUFDb0IsZ0JBQWdCLENBQUMsQ0FBRTtRQUN2Q0MsT0FBTyxFQUFFckIsSUFBSSxDQUFDc0IsVUFBVSxDQUFDLENBQUU7UUFDM0JDLGFBQWEsRUFBRXpCLEtBQUssQ0FBQzBCO01BQVMsZ0JBRTlCMUIsS0FBQSxDQUFBZ0IsYUFBQSxDQUFDYixtQkFBbUIsUUFBRSxJQUFJLENBQUN3QixLQUFLLENBQUNDLFFBQThCLENBQ25ELENBQUM7SUFFbkI7RUFBQztFQUFBLE9BQUF4QixZQUFBO0FBQUEsRUFmK0JKLEtBQUssQ0FBQzZCLGFBQWE7QUFnQnBEQyxlQUFBLENBaEJZMUIsWUFBWSxlQUNHO0VBQUV3QixRQUFRLEVBQUU3QixTQUFTLENBQUNnQyxPQUFPLENBQUNDO0FBQVcsQ0FBQyJ9