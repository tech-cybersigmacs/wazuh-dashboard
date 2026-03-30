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

import moment from 'moment-timezone';
import { METRIC_TYPE } from './';
export var ApplicationUsage = /*#__PURE__*/function () {
  function ApplicationUsage() {
    _classCallCheck(this, ApplicationUsage);
    _defineProperty(this, "currentUsage", void 0);
  }
  _createClass(ApplicationUsage, [{
    key: "start",
    value: function start() {
      var _this = this;
      // Count any clicks and assign it to the current app
      if (window) window.addEventListener('click', function () {
        return _this.currentUsage && _this.currentUsage.numberOfClicks++;
      });
    }
  }, {
    key: "appChanged",
    value: function appChanged(appId) {
      var currentUsage = this.currentUsage;
      if (appId) {
        this.currentUsage = {
          type: METRIC_TYPE.APPLICATION_USAGE,
          appId: appId,
          startTime: moment(),
          numberOfClicks: 0
        };
      } else {
        this.currentUsage = void 0;
      }
      return currentUsage;
    }
  }]);
  return ApplicationUsage;
}();
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJtb21lbnQiLCJNRVRSSUNfVFlQRSIsIkFwcGxpY2F0aW9uVXNhZ2UiLCJfY2xhc3NDYWxsQ2hlY2siLCJfZGVmaW5lUHJvcGVydHkiLCJfY3JlYXRlQ2xhc3MiLCJrZXkiLCJ2YWx1ZSIsInN0YXJ0IiwiX3RoaXMiLCJ3aW5kb3ciLCJhZGRFdmVudExpc3RlbmVyIiwiY3VycmVudFVzYWdlIiwibnVtYmVyT2ZDbGlja3MiLCJhcHBDaGFuZ2VkIiwiYXBwSWQiLCJ0eXBlIiwiQVBQTElDQVRJT05fVVNBR0UiLCJzdGFydFRpbWUiXSwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvbWV0cmljcy9hcHBsaWNhdGlvbl91c2FnZS50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCBtb21lbnQsIHsgTW9tZW50IH0gZnJvbSAnbW9tZW50LXRpbWV6b25lJztcbmltcG9ydCB7IE1FVFJJQ19UWVBFIH0gZnJvbSAnLi8nO1xuXG5leHBvcnQgaW50ZXJmYWNlIEFwcGxpY2F0aW9uVXNhZ2VDdXJyZW50IHtcbiAgdHlwZTogTUVUUklDX1RZUEUuQVBQTElDQVRJT05fVVNBR0U7XG4gIGFwcElkOiBzdHJpbmc7XG4gIHN0YXJ0VGltZTogTW9tZW50O1xuICBudW1iZXJPZkNsaWNrczogbnVtYmVyO1xufVxuXG5leHBvcnQgY2xhc3MgQXBwbGljYXRpb25Vc2FnZSB7XG4gIHByaXZhdGUgY3VycmVudFVzYWdlPzogQXBwbGljYXRpb25Vc2FnZUN1cnJlbnQ7XG5cbiAgcHVibGljIHN0YXJ0KCkge1xuICAgIC8vIENvdW50IGFueSBjbGlja3MgYW5kIGFzc2lnbiBpdCB0byB0aGUgY3VycmVudCBhcHBcbiAgICBpZiAod2luZG93KVxuICAgICAgd2luZG93LmFkZEV2ZW50TGlzdGVuZXIoXG4gICAgICAgICdjbGljaycsXG4gICAgICAgICgpID0+IHRoaXMuY3VycmVudFVzYWdlICYmIHRoaXMuY3VycmVudFVzYWdlLm51bWJlck9mQ2xpY2tzKytcbiAgICAgICk7XG4gIH1cblxuICBwdWJsaWMgYXBwQ2hhbmdlZChhcHBJZD86IHN0cmluZykge1xuICAgIGNvbnN0IGN1cnJlbnRVc2FnZSA9IHRoaXMuY3VycmVudFVzYWdlO1xuXG4gICAgaWYgKGFwcElkKSB7XG4gICAgICB0aGlzLmN1cnJlbnRVc2FnZSA9IHtcbiAgICAgICAgdHlwZTogTUVUUklDX1RZUEUuQVBQTElDQVRJT05fVVNBR0UsXG4gICAgICAgIGFwcElkLFxuICAgICAgICBzdGFydFRpbWU6IG1vbWVudCgpLFxuICAgICAgICBudW1iZXJPZkNsaWNrczogMCxcbiAgICAgIH07XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuY3VycmVudFVzYWdlID0gdm9pZCAwO1xuICAgIH1cbiAgICByZXR1cm4gY3VycmVudFVzYWdlO1xuICB9XG59XG4iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7QUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUEsT0FBT0EsTUFBTSxNQUFrQixpQkFBaUI7QUFDaEQsU0FBU0MsV0FBVyxRQUFRLElBQUk7QUFTaEMsV0FBYUMsZ0JBQWdCO0VBQUEsU0FBQUEsaUJBQUE7SUFBQUMsZUFBQSxPQUFBRCxnQkFBQTtJQUFBRSxlQUFBO0VBQUE7RUFBQUMsWUFBQSxDQUFBSCxnQkFBQTtJQUFBSSxHQUFBO0lBQUFDLEtBQUEsRUFHM0IsU0FBQUMsTUFBQSxFQUFlO01BQUEsSUFBQUMsS0FBQTtNQUNiO01BQ0EsSUFBSUMsTUFBTSxFQUNSQSxNQUFNLENBQUNDLGdCQUFnQixDQUNyQixPQUFPLEVBQ1A7UUFBQSxPQUFNRixLQUFJLENBQUNHLFlBQVksSUFBSUgsS0FBSSxDQUFDRyxZQUFZLENBQUNDLGNBQWMsRUFBRTtNQUFBLENBQy9ELENBQUM7SUFDTDtFQUFDO0lBQUFQLEdBQUE7SUFBQUMsS0FBQSxFQUVELFNBQUFPLFdBQWtCQyxLQUFjLEVBQUU7TUFDaEMsSUFBTUgsWUFBWSxHQUFHLElBQUksQ0FBQ0EsWUFBWTtNQUV0QyxJQUFJRyxLQUFLLEVBQUU7UUFDVCxJQUFJLENBQUNILFlBQVksR0FBRztVQUNsQkksSUFBSSxFQUFFZixXQUFXLENBQUNnQixpQkFBaUI7VUFDbkNGLEtBQUssRUFBTEEsS0FBSztVQUNMRyxTQUFTLEVBQUVsQixNQUFNLENBQUMsQ0FBQztVQUNuQmEsY0FBYyxFQUFFO1FBQ2xCLENBQUM7TUFDSCxDQUFDLE1BQU07UUFDTCxJQUFJLENBQUNELFlBQVksR0FBRyxLQUFLLENBQUM7TUFDNUI7TUFDQSxPQUFPQSxZQUFZO0lBQ3JCO0VBQUM7RUFBQSxPQUFBVixnQkFBQTtBQUFBIn0=