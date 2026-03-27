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
export class I18nProvider extends React.PureComponent {
  render() {
    return /*#__PURE__*/React.createElement(IntlProvider, {
      locale: i18n.getLocale(),
      messages: i18n.getTranslation().messages,
      defaultLocale: i18n.getDefaultLocale(),
      formats: i18n.getFormats(),
      textComponent: React.Fragment
    }, /*#__PURE__*/React.createElement(PseudoLocaleWrapper, null, this.props.children));
  }
}
_defineProperty(I18nProvider, "propTypes", {
  children: PropTypes.element.isRequired
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJQcm9wVHlwZXMiLCJSZWFjdCIsIkludGxQcm92aWRlciIsImkxOG4iLCJQc2V1ZG9Mb2NhbGVXcmFwcGVyIiwiSTE4blByb3ZpZGVyIiwiUHVyZUNvbXBvbmVudCIsInJlbmRlciIsImNyZWF0ZUVsZW1lbnQiLCJsb2NhbGUiLCJnZXRMb2NhbGUiLCJtZXNzYWdlcyIsImdldFRyYW5zbGF0aW9uIiwiZGVmYXVsdExvY2FsZSIsImdldERlZmF1bHRMb2NhbGUiLCJmb3JtYXRzIiwiZ2V0Rm9ybWF0cyIsInRleHRDb21wb25lbnQiLCJGcmFnbWVudCIsInByb3BzIiwiY2hpbGRyZW4iLCJfZGVmaW5lUHJvcGVydHkiLCJlbGVtZW50IiwiaXNSZXF1aXJlZCJdLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NyYy9yZWFjdC9wcm92aWRlci50c3giXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgKiBhcyBQcm9wVHlwZXMgZnJvbSAncHJvcC10eXBlcyc7XG5pbXBvcnQgKiBhcyBSZWFjdCBmcm9tICdyZWFjdCc7XG5pbXBvcnQgeyBJbnRsUHJvdmlkZXIgfSBmcm9tICdyZWFjdC1pbnRsJztcblxuaW1wb3J0ICogYXMgaTE4biBmcm9tICcuLi9jb3JlJztcbmltcG9ydCB7IFBzZXVkb0xvY2FsZVdyYXBwZXIgfSBmcm9tICcuL3BzZXVkb19sb2NhbGVfd3JhcHBlcic7XG5cbi8qKlxuICogVGhlIGxpYnJhcnkgdXNlcyB0aGUgcHJvdmlkZXIgcGF0dGVybiB0byBzY29wZSBhbiBpMThuIGNvbnRleHQgdG8gYSB0cmVlXG4gKiBvZiBjb21wb25lbnRzLiBUaGlzIGNvbXBvbmVudCBpcyB1c2VkIHRvIHNldHVwIHRoZSBpMThuIGNvbnRleHQgZm9yIGEgdHJlZS5cbiAqIEludGxQcm92aWRlciBzaG91bGQgd3JhcCByZWFjdCBhcHAncyByb290IGNvbXBvbmVudCAoaW5zaWRlIGVhY2ggcmVhY3QgcmVuZGVyIG1ldGhvZCkuXG4gKi9cbmV4cG9ydCBjbGFzcyBJMThuUHJvdmlkZXIgZXh0ZW5kcyBSZWFjdC5QdXJlQ29tcG9uZW50IHtcbiAgcHVibGljIHN0YXRpYyBwcm9wVHlwZXMgPSB7IGNoaWxkcmVuOiBQcm9wVHlwZXMuZWxlbWVudC5pc1JlcXVpcmVkIH07XG5cbiAgcHVibGljIHJlbmRlcigpIHtcbiAgICByZXR1cm4gKFxuICAgICAgPEludGxQcm92aWRlclxuICAgICAgICBsb2NhbGU9e2kxOG4uZ2V0TG9jYWxlKCl9XG4gICAgICAgIG1lc3NhZ2VzPXtpMThuLmdldFRyYW5zbGF0aW9uKCkubWVzc2FnZXN9XG4gICAgICAgIGRlZmF1bHRMb2NhbGU9e2kxOG4uZ2V0RGVmYXVsdExvY2FsZSgpfVxuICAgICAgICBmb3JtYXRzPXtpMThuLmdldEZvcm1hdHMoKX1cbiAgICAgICAgdGV4dENvbXBvbmVudD17UmVhY3QuRnJhZ21lbnR9XG4gICAgICA+XG4gICAgICAgIDxQc2V1ZG9Mb2NhbGVXcmFwcGVyPnt0aGlzLnByb3BzLmNoaWxkcmVufTwvUHNldWRvTG9jYWxlV3JhcHBlcj5cbiAgICAgIDwvSW50bFByb3ZpZGVyPlxuICAgICk7XG4gIH1cbn1cbiJdLCJtYXBwaW5ncyI6Ijs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLE9BQU8sS0FBS0EsU0FBUyxNQUFNLFlBQVk7QUFDdkMsT0FBTyxLQUFLQyxLQUFLLE1BQU0sT0FBTztBQUM5QixTQUFTQyxZQUFZLFFBQVEsWUFBWTtBQUV6QyxPQUFPLEtBQUtDLElBQUksTUFBTSxTQUFTO0FBQy9CLFNBQVNDLG1CQUFtQixRQUFRLHlCQUF5Qjs7QUFFN0Q7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLE9BQU8sTUFBTUMsWUFBWSxTQUFTSixLQUFLLENBQUNLLGFBQWEsQ0FBQztFQUc3Q0MsTUFBTUEsQ0FBQSxFQUFHO0lBQ2Qsb0JBQ0VOLEtBQUEsQ0FBQU8sYUFBQSxDQUFDTixZQUFZO01BQ1hPLE1BQU0sRUFBRU4sSUFBSSxDQUFDTyxTQUFTLENBQUMsQ0FBRTtNQUN6QkMsUUFBUSxFQUFFUixJQUFJLENBQUNTLGNBQWMsQ0FBQyxDQUFDLENBQUNELFFBQVM7TUFDekNFLGFBQWEsRUFBRVYsSUFBSSxDQUFDVyxnQkFBZ0IsQ0FBQyxDQUFFO01BQ3ZDQyxPQUFPLEVBQUVaLElBQUksQ0FBQ2EsVUFBVSxDQUFDLENBQUU7TUFDM0JDLGFBQWEsRUFBRWhCLEtBQUssQ0FBQ2lCO0lBQVMsZ0JBRTlCakIsS0FBQSxDQUFBTyxhQUFBLENBQUNKLG1CQUFtQixRQUFFLElBQUksQ0FBQ2UsS0FBSyxDQUFDQyxRQUE4QixDQUNuRCxDQUFDO0VBRW5CO0FBQ0Y7QUFBQ0MsZUFBQSxDQWhCWWhCLFlBQVksZUFDRztFQUFFZSxRQUFRLEVBQUVwQixTQUFTLENBQUNzQixPQUFPLENBQUNDO0FBQVcsQ0FBQyJ9