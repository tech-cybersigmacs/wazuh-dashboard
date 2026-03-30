"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Registry = void 0;
var _typeof2 = _interopRequireDefault(require("@babel/runtime/helpers/typeof"));
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime/helpers/createClass"));
var _lodash = require("lodash");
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
var Registry = exports.Registry = /*#__PURE__*/function () {
  function Registry() {
    var prop = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : 'name';
    (0, _classCallCheck2["default"])(this, Registry);
    if (typeof prop !== 'string') throw new Error('Registry property name must be a string');
    this._prop = prop;
    this._indexed = new Object();
  }
  (0, _createClass2["default"])(Registry, [{
    key: "wrapper",
    value: function wrapper(obj) {
      return obj;
    }
  }, {
    key: "register",
    value: function register(fn) {
      var obj = typeof fn === 'function' ? fn() : fn;
      if ((0, _typeof2["default"])(obj) !== 'object' || !obj[this._prop]) {
        throw new Error("Registered functions must return an object with a ".concat(this._prop, " property"));
      }
      this._indexed[obj[this._prop].toLowerCase()] = this.wrapper(obj);
    }
  }, {
    key: "toJS",
    value: function toJS() {
      var _this = this;
      return Object.keys(this._indexed).reduce(function (acc, key) {
        acc[key] = _this.get(key);
        return acc;
      }, {});
    }
  }, {
    key: "toArray",
    value: function toArray() {
      var _this2 = this;
      return Object.keys(this._indexed).map(function (key) {
        return _this2.get(key);
      });
    }
  }, {
    key: "get",
    value: function get(name) {
      if (name === undefined) return null;
      var lowerCaseName = name.toLowerCase();
      return this._indexed[lowerCaseName] ? (0, _lodash.clone)(this._indexed[lowerCaseName]) : null;
    }
  }, {
    key: "getProp",
    value: function getProp() {
      return this._prop;
    }
  }, {
    key: "reset",
    value: function reset() {
      this._indexed = new Object();
    }
  }]);
  return Registry;
}();
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfbG9kYXNoIiwicmVxdWlyZSIsIlJlZ2lzdHJ5IiwiZXhwb3J0cyIsInByb3AiLCJhcmd1bWVudHMiLCJsZW5ndGgiLCJ1bmRlZmluZWQiLCJfY2xhc3NDYWxsQ2hlY2syIiwiRXJyb3IiLCJfcHJvcCIsIl9pbmRleGVkIiwiT2JqZWN0IiwiX2NyZWF0ZUNsYXNzMiIsImtleSIsInZhbHVlIiwid3JhcHBlciIsIm9iaiIsInJlZ2lzdGVyIiwiZm4iLCJfdHlwZW9mMiIsImNvbmNhdCIsInRvTG93ZXJDYXNlIiwidG9KUyIsIl90aGlzIiwia2V5cyIsInJlZHVjZSIsImFjYyIsImdldCIsInRvQXJyYXkiLCJfdGhpczIiLCJtYXAiLCJuYW1lIiwibG93ZXJDYXNlTmFtZSIsImNsb25lIiwiZ2V0UHJvcCIsInJlc2V0Il0sInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL2NvbW1vbi9saWIvcmVnaXN0cnkuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgeyBjbG9uZSB9IGZyb20gJ2xvZGFzaCc7XG5cbmV4cG9ydCBjbGFzcyBSZWdpc3RyeSB7XG4gIGNvbnN0cnVjdG9yKHByb3AgPSAnbmFtZScpIHtcbiAgICBpZiAodHlwZW9mIHByb3AgIT09ICdzdHJpbmcnKSB0aHJvdyBuZXcgRXJyb3IoJ1JlZ2lzdHJ5IHByb3BlcnR5IG5hbWUgbXVzdCBiZSBhIHN0cmluZycpO1xuICAgIHRoaXMuX3Byb3AgPSBwcm9wO1xuICAgIHRoaXMuX2luZGV4ZWQgPSBuZXcgT2JqZWN0KCk7XG4gIH1cblxuICB3cmFwcGVyKG9iaikge1xuICAgIHJldHVybiBvYmo7XG4gIH1cblxuICByZWdpc3Rlcihmbikge1xuICAgIGNvbnN0IG9iaiA9IHR5cGVvZiBmbiA9PT0gJ2Z1bmN0aW9uJyA/IGZuKCkgOiBmbjtcblxuICAgIGlmICh0eXBlb2Ygb2JqICE9PSAnb2JqZWN0JyB8fCAhb2JqW3RoaXMuX3Byb3BdKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoYFJlZ2lzdGVyZWQgZnVuY3Rpb25zIG11c3QgcmV0dXJuIGFuIG9iamVjdCB3aXRoIGEgJHt0aGlzLl9wcm9wfSBwcm9wZXJ0eWApO1xuICAgIH1cblxuICAgIHRoaXMuX2luZGV4ZWRbb2JqW3RoaXMuX3Byb3BdLnRvTG93ZXJDYXNlKCldID0gdGhpcy53cmFwcGVyKG9iaik7XG4gIH1cblxuICB0b0pTKCkge1xuICAgIHJldHVybiBPYmplY3Qua2V5cyh0aGlzLl9pbmRleGVkKS5yZWR1Y2UoKGFjYywga2V5KSA9PiB7XG4gICAgICBhY2Nba2V5XSA9IHRoaXMuZ2V0KGtleSk7XG4gICAgICByZXR1cm4gYWNjO1xuICAgIH0sIHt9KTtcbiAgfVxuXG4gIHRvQXJyYXkoKSB7XG4gICAgcmV0dXJuIE9iamVjdC5rZXlzKHRoaXMuX2luZGV4ZWQpLm1hcCgoa2V5KSA9PiB0aGlzLmdldChrZXkpKTtcbiAgfVxuXG4gIGdldChuYW1lKSB7XG4gICAgaWYgKG5hbWUgPT09IHVuZGVmaW5lZCkgcmV0dXJuIG51bGw7XG4gICAgY29uc3QgbG93ZXJDYXNlTmFtZSA9IG5hbWUudG9Mb3dlckNhc2UoKTtcbiAgICByZXR1cm4gdGhpcy5faW5kZXhlZFtsb3dlckNhc2VOYW1lXSA/IGNsb25lKHRoaXMuX2luZGV4ZWRbbG93ZXJDYXNlTmFtZV0pIDogbnVsbDtcbiAgfVxuXG4gIGdldFByb3AoKSB7XG4gICAgcmV0dXJuIHRoaXMuX3Byb3A7XG4gIH1cblxuICByZXNldCgpIHtcbiAgICB0aGlzLl9pbmRleGVkID0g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