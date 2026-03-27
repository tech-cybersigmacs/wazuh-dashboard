"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.Config = void 0;
var _lodash = require("lodash");
var _schema = require("./schema");
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } /*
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
const $values = Symbol('values');
class Config {
  constructor(options) {
    _defineProperty(this, $values, void 0);
    const {
      settings = {},
      primary = false,
      path = null
    } = options || {};
    if (!path) {
      throw new TypeError('path is a required option');
    }
    const {
      error,
      value
    } = _schema.schema.validate(settings, {
      abortEarly: false,
      context: {
        primary: !!primary,
        path
      }
    });
    if (error) {
      throw error;
    }
    this[$values] = value;
  }
  has(key) {
    function recursiveHasCheck(remainingPath, values, childSchema) {
      if (!childSchema._inner) {
        return false;
      }

      // normalize child and pattern checks so we can iterate the checks in a single loop
      const checks = [
      // match children first, they have priority
      ...(childSchema._inner.children || []).map(child => ({
        test: k => child.key === k,
        schema: child.schema
      })),
      // match patterns on any key that doesn't match an explicit child
      ...(childSchema._inner.patterns || []).map(pattern => ({
        test: k => pattern.regex.test(k) && (0, _lodash.has)(values, k),
        schema: pattern.rule
      }))];
      for (const check of checks) {
        if (!check.test(remainingPath[0])) {
          continue;
        }
        if (remainingPath.length > 1) {
          return recursiveHasCheck(remainingPath.slice(1), (0, _lodash.get)(values, remainingPath[0]), check.schema);
        }
        return true;
      }
      return false;
    }
    const path = (0, _lodash.toPath)(key);
    if (!path.length) {
      return true;
    }
    return recursiveHasCheck(path, this[$values], _schema.schema);
  }
  get(key, defaultValue) {
    if (!this.has(key)) {
      throw new Error(`Unknown config key "${key}"`);
    }
    return (0, _lodash.cloneDeepWith)((0, _lodash.get)(this[$values], key, defaultValue), v => {
      if (typeof v === 'function') {
        return v;
      }
    });
  }
  getAll() {
    return (0, _lodash.cloneDeepWith)(this[$values], v => {
      if (typeof v === 'function') {
        return v;
      }
    });
  }
}
exports.Config = Config;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfbG9kYXNoIiwicmVxdWlyZSIsIl9zY2hlbWEiLCJfZGVmaW5lUHJvcGVydHkiLCJvYmoiLCJrZXkiLCJ2YWx1ZSIsIl90b1Byb3BlcnR5S2V5IiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydHkiLCJlbnVtZXJhYmxlIiwiY29uZmlndXJhYmxlIiwid3JpdGFibGUiLCJhcmciLCJfdG9QcmltaXRpdmUiLCJTdHJpbmciLCJpbnB1dCIsImhpbnQiLCJwcmltIiwiU3ltYm9sIiwidG9QcmltaXRpdmUiLCJ1bmRlZmluZWQiLCJyZXMiLCJjYWxsIiwiVHlwZUVycm9yIiwiTnVtYmVyIiwiJHZhbHVlcyIsIkNvbmZpZyIsImNvbnN0cnVjdG9yIiwib3B0aW9ucyIsInNldHRpbmdzIiwicHJpbWFyeSIsInBhdGgiLCJlcnJvciIsInNjaGVtYSIsInZhbGlkYXRlIiwiYWJvcnRFYXJseSIsImNvbnRleHQiLCJoYXMiLCJyZWN1cnNpdmVIYXNDaGVjayIsInJlbWFpbmluZ1BhdGgiLCJ2YWx1ZXMiLCJjaGlsZFNjaGVtYSIsIl9pbm5lciIsImNoZWNrcyIsImNoaWxkcmVuIiwibWFwIiwiY2hpbGQiLCJ0ZXN0IiwiayIsInBhdHRlcm5zIiwicGF0dGVybiIsInJlZ2V4IiwicnVsZSIsImNoZWNrIiwibGVuZ3RoIiwic2xpY2UiLCJnZXQiLCJ0b1BhdGgiLCJkZWZhdWx0VmFsdWUiLCJFcnJvciIsImNsb25lRGVlcFdpdGgiLCJ2IiwiZ2V0QWxsIiwiZXhwb3J0cyJdLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9mdW5jdGlvbmFsX3Rlc3RfcnVubmVyL2xpYi9jb25maWcvY29uZmlnLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuaW1wb3J0IHsgU2NoZW1hIH0gZnJvbSAnam9pJztcbmltcG9ydCB7IGNsb25lRGVlcFdpdGgsIGdldCwgaGFzLCB0b1BhdGggfSBmcm9tICdsb2Rhc2gnO1xuXG5pbXBvcnQgeyBzY2hlbWEgfSBmcm9tICcuL3NjaGVtYSc7XG5cbmNvbnN0ICR2YWx1ZXMgPSBTeW1ib2woJ3ZhbHVlcycpO1xuXG5pbnRlcmZhY2UgT3B0aW9ucyB7XG4gIHNldHRpbmdzPzogUmVjb3JkPHN0cmluZywgYW55PjtcbiAgcHJpbWFyeT86IGJvb2xlYW47XG4gIHBhdGg6IHN0cmluZztcbn1cblxuZXhwb3J0IGNsYXNzIENvbmZpZyB7XG4gIHByaXZhdGUgWyR2YWx1ZXNdOiBSZWNvcmQ8c3RyaW5nLCBhbnk+O1xuXG4gIGNvbnN0cnVjdG9yKG9wdGlvbnM6IE9wdGlvbnMpIHtcbiAgICBjb25zdCB7IHNldHRpbmdzID0ge30sIHByaW1hcnkgPSBmYWxzZSwgcGF0aCA9IG51bGwgfSA9IG9wdGlvbnMgfHwge307XG5cbiAgICBpZiAoIXBhdGgpIHtcbiAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ3BhdGggaXMgYSByZXF1aXJlZCBvcHRpb24nKTtcbiAgICB9XG5cbiAgICBjb25zdCB7IGVycm9yLCB2YWx1ZSB9ID0gc2NoZW1hLnZhbGlkYXRlKHNldHRpbmdzLCB7XG4gICAgICBhYm9ydEVhcmx5OiBmYWxzZSxcbiAgICAgIGNvbnRleHQ6IHtcbiAgICAgICAgcHJpbWFyeTogISFwcmltYXJ5LFxuICAgICAgICBwYXRoLFxuICAgICAgfSxcbiAgICB9KTtcblxuICAgIGlmIChlcnJvcikge1xuICAgICAgdGhyb3cgZXJyb3I7XG4gICAgfVxuXG4gICAgdGhpc1skdmFsdWVzXSA9IHZhbHVlO1xuICB9XG5cbiAgcHVibGljIGhhcyhrZXk6IHN0cmluZyB8IHN0cmluZ1tdKSB7XG4gICAgZnVuY3Rpb24gcmVjdXJzaXZlSGFzQ2hlY2soXG4gICAgICByZW1haW5pbmdQYXRoOiBzdHJpbmdbXSxcbiAgICAgIHZhbHVlczogUmVjb3JkPHN0cmluZywgYW55PixcbiAgICAgIGNoaWxkU2NoZW1hOiBhbnlcbiAgICApOiBib29sZWFuIHtcbiAgICAgIGlmICghY2hpbGRTY2hlbWEuX2lubmVyKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgIH1cblxuICAgICAgLy8gbm9ybWFsaXplIGNoaWxkIGFuZCBwYXR0ZXJuIGNoZWNrcyBzbyB3ZSBjYW4gaXRlcmF0ZSB0aGUgY2hlY2tzIGluIGEgc2luZ2xlIGxvb3BcbiAgICAgIGNvbnN0IGNoZWNrczogQXJyYXk8eyB0ZXN0OiAoazogc3RyaW5nKSA9PiBib29sZWFuOyBzY2hlbWE6IFNjaGVtYSB9PiA9IFtcbiAgICAgICAgLy8gbWF0Y2ggY2hpbGRyZW4gZmlyc3QsIHRoZXkgaGF2ZSBwcmlvcml0eVxuICAgICAgICAuLi4oY2hpbGRTY2hlbWEuX2lubmVyLmNoaWxkcmVuIHx8IFtdKS5tYXAoKGNoaWxkOiB7IGtleTogc3RyaW5nOyBzY2hlbWE6IFNjaGVtYSB9KSA9PiAoe1xuICAgICAgICAgIHRlc3Q6IChrOiBzdHJpbmcpID0+IGNoaWxkLmtleSA9PT0gayxcbiAgICAgICAgICBzY2hlbWE6IGNoaWxkLnNjaGVtYSxcbiAgICAgICAgfSkpLFxuXG4gICAgICAgIC8vIG1hdGNoIHBhdHRlcm5zIG9uIGFueSBrZXkgdGhhdCBkb2Vzbid0IG1hdGNoIGFuIGV4cGxpY2l0IGNoaWxkXG4gICAgICAgIC4uLihjaGlsZFNjaGVtYS5faW5uZXIucGF0dGVybnMgfHwgW10pLm1hcCgocGF0dGVybjogeyByZWdleDogUmVnRXhwOyBydWxlOiBTY2hlbWEgfSkgPT4gKHtcbiAgICAgICAgICB0ZXN0OiAoazogc3RyaW5nKSA9PiBwYXR0ZXJuLnJlZ2V4LnRlc3QoaykgJiYgaGFzKHZhbHVlcywgayksXG4gICAgICAgICAgc2NoZW1hOiBwYXR0ZXJuLnJ1bGUsXG4gICAgICAgIH0pKSxcbiAgICAgIF07XG5cbiAgICAgIGZvciAoY29uc3QgY2hlY2sgb2YgY2hlY2tzKSB7XG4gICAgICAgIGlmICghY2hlY2sudGVzdChyZW1haW5pbmdQYXRoWzBdKSkge1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHJlbWFpbmluZ1BhdGgubGVuZ3RoID4gMSkge1xuICAgICAgICAgIHJldHVybiByZWN1cnNpdmVIYXNDaGVjayhcbiAgICAgICAgICAgIHJlbWFpbmluZ1BhdGguc2xpY2UoMSksXG4gICAgICAgICAgICBnZXQodmFsdWVzLCByZW1haW5pbmdQYXRoWzBdKSxcbiAgICAgICAgICAgIGNoZWNrLnNjaGVtYVxuICAgICAgICAgICk7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgIH1cblxuICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cblxuICAgIGNvbnN0IHBhdGggPSB0b1BhdGgoa2V5KTtcbiAgICBpZiAoIXBhdGgubGVuZ3RoKSB7XG4gICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9XG4gICAgcmV0dXJuIHJlY3Vyc2l2ZUhhc0NoZWNrKHBhdGgsIHRoaXNbJHZhbHVlc10sIHNjaGVtYSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0KGtleTogc3RyaW5nIHwgc3RyaW5nW10sIGRlZmF1bHRWYWx1ZT86IGFueSkge1xuICAgIGlmICghdGhpcy5oYXMoa2V5KSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKGBVbmtub3duIGNvbmZpZyBrZXkgXCIke2tleX1cImApO1xuICAgIH1cblxuICAgIHJldHVybiBjbG9uZURlZXBXaXRoKGdldCh0aGlzWyR2YWx1ZXNdLCBrZXksIGRlZmF1bHRWYWx1ZSksICh2KSA9PiB7XG4gICAgICBpZiAodHlwZW9mIHYgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIHY7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cblxuICBwdWJsaWMgZ2V0QWxsKCkge1xuICAgIHJldHVybiBjbG9uZURlZXBXaXRoKHRoaXNbJHZhbHVlc10sICh2KSA9PiB7XG4gICAgICBpZiAodHlwZW9mIHYgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgcmV0dXJuIHY7XG4gICAgICB9XG4gICAgfSk7XG4gIH1cbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBK0JBLElBQUFBLE9BQUEsR0FBQUMsT0FBQTtBQUVBLElBQUFDLE9BQUEsR0FBQUQsT0FBQTtBQUFrQyxTQUFBRSxnQkFBQUMsR0FBQSxFQUFBQyxHQUFBLEVBQUFDLEtBQUEsSUFBQUQsR0FBQSxHQUFBRSxjQUFBLENBQUFGLEdBQUEsT0FBQUEsR0FBQSxJQUFBRCxHQUFBLElBQUFJLE1BQUEsQ0FBQUMsY0FBQSxDQUFBTCxHQUFBLEVBQUFDLEdBQUEsSUFBQUMsS0FBQSxFQUFBQSxLQUFBLEVBQUFJLFVBQUEsUUFBQUMsWUFBQSxRQUFBQyxRQUFBLG9CQUFBUixHQUFBLENBQUFDLEdBQUEsSUFBQUMsS0FBQSxXQUFBRixHQUFBO0FBQUEsU0FBQUcsZUFBQU0sR0FBQSxRQUFBUixHQUFBLEdBQUFTLFlBQUEsQ0FBQUQsR0FBQSwyQkFBQVIsR0FBQSxnQkFBQUEsR0FBQSxHQUFBVSxNQUFBLENBQUFWLEdBQUE7QUFBQSxTQUFBUyxhQUFBRSxLQUFBLEVBQUFDLElBQUEsZUFBQUQsS0FBQSxpQkFBQUEsS0FBQSxrQkFBQUEsS0FBQSxNQUFBRSxJQUFBLEdBQUFGLEtBQUEsQ0FBQUcsTUFBQSxDQUFBQyxXQUFBLE9BQUFGLElBQUEsS0FBQUcsU0FBQSxRQUFBQyxHQUFBLEdBQUFKLElBQUEsQ0FBQUssSUFBQSxDQUFBUCxLQUFBLEVBQUFDLElBQUEsMkJBQUFLLEdBQUEsc0JBQUFBLEdBQUEsWUFBQUUsU0FBQSw0REFBQVAsSUFBQSxnQkFBQUYsTUFBQSxHQUFBVSxNQUFBLEVBQUFULEtBQUEsS0FqQ2xDO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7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