"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Fn = Fn;
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));
var _lodash = require("lodash");
var _arg = require("./arg");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0, _defineProperty2["default"])(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; } /*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */ /*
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
function Fn(config) {
  var _this = this;
  // Required
  this.name = config.name; // Name of function

  // Return type of function.
  // This SHOULD be supplied. We use it for UI and autocomplete hinting,
  // We may also use it for optimizations in the future.
  this.type = config.type;
  this.aliases = config.aliases || [];

  // Function to run function (context, args)
  this.fn = function () {
    return Promise.resolve(config.fn.apply(config, arguments));
  };

  // Optional
  this.help = config.help || ''; // A short help text
  this.args = (0, _lodash.mapValues)(config.args || {}, function (arg, name) {
    return new _arg.Arg(_objectSpread({
      name: name
    }, arg));
  });
  this.context = config.context || {};
  this.accepts = function (type) {
    if (!_this.context.types) return true; // If you don't tell us about context, we'll assume you don't care what you get
    return (0, _lodash.includes)(_this.context.types, type); // Otherwise, check it
  };
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfbG9kYXNoIiwicmVxdWlyZSIsIl9hcmciLCJvd25LZXlzIiwiZSIsInIiLCJ0IiwiT2JqZWN0Iiwia2V5cyIsImdldE93blByb3BlcnR5U3ltYm9scyIsIm8iLCJmaWx0ZXIiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IiLCJlbnVtZXJhYmxlIiwicHVzaCIsImFwcGx5IiwiX29iamVjdFNwcmVhZCIsImFyZ3VtZW50cyIsImxlbmd0aCIsImZvckVhY2giLCJfZGVmaW5lUHJvcGVydHkyIiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9ycyIsImRlZmluZVByb3BlcnRpZXMiLCJkZWZpbmVQcm9wZXJ0eSIsIkZuIiwiY29uZmlnIiwiX3RoaXMiLCJuYW1lIiwidHlwZSIsImFsaWFzZXMiLCJmbiIsIlByb21pc2UiLCJyZXNvbHZlIiwiaGVscCIsImFyZ3MiLCJtYXBWYWx1ZXMiLCJhcmciLCJBcmciLCJjb250ZXh0IiwiYWNjZXB0cyIsInR5cGVzIiwiaW5jbHVkZXMiXSwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvY29tbW9uL2xpYi9mbi5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IG1hcFZhbHVlcywgaW5jbHVkZXMgfSBmcm9tICdsb2Rhc2gnO1xuaW1wb3J0IHsgQXJnIH0gZnJvbSAnLi9hcmcnO1xuXG5leHBvcnQgZnVuY3Rpb24gRm4oY29uZmlnKSB7XG4gIC8vIFJlcXVpcmVkXG4gIHRoaXMubmFtZSA9IGNvbmZpZy5uYW1lOyAvLyBOYW1lIG9mIGZ1bmN0aW9uXG5cbiAgLy8gUmV0dXJuIHR5cGUgb2YgZnVuY3Rpb24uXG4gIC8vIFRoaXMgU0hPVUxEIGJlIHN1cHBsaWVkLiBXZSB1c2UgaXQgZm9yIFVJIGFuZCBhdXRvY29tcGxldGUgaGludGluZyxcbiAgLy8gV2UgbWF5IGFsc28gdXNlIGl0IGZvciBvcHRpbWl6YXRpb25zIGluIHRoZSBmdXR1cmUuXG4gIHRoaXMudHlwZSA9IGNvbmZpZy50eXBlO1xuICB0aGlzLmFsaWFzZXMgPSBjb25maWcuYWxpYXNlcyB8fCBbXTtcblxuICAvLyBGdW5jdGlvbiB0byBydW4gZnVuY3Rpb24gKGNvbnRleHQsIGFyZ3MpXG4gIHRoaXMuZm4gPSAoLi4uYXJncykgPT4gUHJvbWlzZS5yZXNvbHZlKGNvbmZpZy5mbiguLi5hcmdzKSk7XG5cbiAgLy8gT3B0aW9uYWxcbiAgdGhpcy5oZWxwID0gY29uZmlnLmhlbHAgfHwgJyc7IC8vIEEgc2hvcnQgaGVscCB0ZXh0XG4gIHRoaXMuYXJncyA9IG1hcFZhbHVlcyhjb25maWcuYXJncyB8fCB7fSwgKGFyZywgbmFtZSkgPT4gbmV3IEFyZyh7IG5hbWUsIC4uLmFyZyB9KSk7XG5cbiAgdGhpcy5jb250ZXh0ID0gY29uZmlnLmNvbnRleHQgfHwge307XG5cbiAgdGhpcy5hY2NlcHRzID0gKHR5cGUpID0+IHtcbiAgICBpZiAoIXRoaXMuY29udGV4dC50eXBlcykgcmV0dXJuIHRydWU7IC8vIElmIHlvdSBkb24ndCB0ZWxsIHVzIGFib3V0IGNvbnRleHQsIHdlJ2xsIGFzc3VtZSB5b3UgZG9uJ3QgY2FyZSB3aGF0IHlvdSBnZXRcbiAgICByZXR1cm4gaW5jbHVkZXModGhpcy5jb250ZXh0LnR5cGVzLCB0eXBlKTsgLy8gT3RoZXJ3aXNlLCBjaGVjayBpdFxuICB9O1xufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7OztBQThCQSxJQUFBQSxPQUFBLEdBQUFDLE9BQUE7QUFDQSxJQUFBQyxJQUFBLEdBQUFELE9BQUE7QUFBNEIsU0FBQUUsUUFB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