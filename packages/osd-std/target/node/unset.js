"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.unset = unset;
var _get = require("./get");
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
 * Unset a (potentially nested) key from given object.
 * This mutates the original object.
 *
 * @example
 * ```
 * unset(myObj, 'someRootProperty');
 * unset(myObj, 'some.nested.path');
 * ```
 */
function unset(obj, atPath) {
  const paths = atPath.split('.').map(s => s.trim()).filter(v => v !== '');
  if (paths.length === 0) {
    return;
  }
  if (paths.length === 1) {
    delete obj[paths[0]];
    return;
  }
  const property = paths.pop();
  const parent = (0, _get.get)(obj, paths);
  if (parent !== undefined) {
    delete parent[property];
  }
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfZ2V0IiwicmVxdWlyZSIsInVuc2V0Iiwib2JqIiwiYXRQYXRoIiwicGF0aHMiLCJzcGxpdCIsIm1hcCIsInMiLCJ0cmltIiwiZmlsdGVyIiwidiIsImxlbmd0aCIsInByb3BlcnR5IiwicG9wIiwicGFyZW50IiwiZ2V0IiwidW5kZWZpbmVkIl0sInNvdXJjZXMiOlsiLi4vLi4vc3JjL3Vuc2V0LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuaW1wb3J0IHsgZ2V0IH0gZnJvbSAnLi9nZXQnO1xuXG4vKipcbiAqIFVuc2V0IGEgKHBvdGVudGlhbGx5IG5lc3RlZCkga2V5IGZyb20gZ2l2ZW4gb2JqZWN0LlxuICogVGhpcyBtdXRhdGVzIHRoZSBvcmlnaW5hbCBvYmplY3QuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogdW5zZXQobXlPYmosICdzb21lUm9vdFByb3BlcnR5Jyk7XG4gKiB1bnNldChteU9iaiwgJ3NvbWUubmVzdGVkLnBhdGgnKTtcbiAqIGBgYFxuICovXG5leHBvcnQgZnVuY3Rpb24gdW5zZXQ8T0JKIGV4dGVuZHMgeyBbazogc3RyaW5nXTogYW55IH0+KG9iajogT0JKLCBhdFBhdGg6IHN0cmluZykge1xuICBjb25zdCBwYXRocyA9IGF0UGF0aFxuICAgIC5zcGxpdCgnLicpXG4gICAgLm1hcCgocykgPT4gcy50cmltKCkpXG4gICAgLmZpbHRlcigodikgPT4gdiAhPT0gJycpO1xuICBpZiAocGF0aHMubGVuZ3RoID09PSAwKSB7XG4gICAgcmV0dXJuO1xuICB9XG4gIGlmIChwYXRocy5sZW5ndGggPT09IDEpIHtcbiAgICBkZWxldGUgb2JqW3BhdGhzWzBdXTtcbiAgICByZXR1cm47XG4gIH1cbiAgY29uc3QgcHJvcGVydHkgPSBwYXRocy5wb3AoKSBhcyBzdHJpbmc7XG4gIGNvbnN0IHBhcmVudCA9IGdldChvYmosIHBhdGhzIGFzIGFueSkgYXMgYW55O1xuICBpZiAocGFyZW50ICE9PSB1bmRlZmluZWQpIHtcbiAgICBkZWxldGUgcGFyZW50W3Byb3BlcnR5XTtcbiAgfVxufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7QUE4QkEsSUFBQUEsSUFBQSxHQUFBQyxPQUFBO0FBOUJBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFJQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNPLFNBQVNDLEtBQUtBLENBQW1DQyxHQUFRLEVBQUVDLE1BQWMsRUFBRTtFQUNoRixNQUFNQyxLQUFLLEdBQUdELE1BQU0sQ0FDakJFLEtBQUssQ0FBQyxHQUFHLENBQUMsQ0FDVkMsR0FBRyxDQUFFQyxDQUFDLElBQUtBLENBQUMsQ0FBQ0MsSUFBSSxDQUFDLENBQUMsQ0FBQyxDQUNwQkMsTUFBTSxDQUFFQyxDQUFDLElBQUtBLENBQUMsS0FBSyxFQUFFLENBQUM7RUFDMUIsSUFBSU4sS0FBSyxDQUFDTyxNQUFNLEtBQUssQ0FBQyxFQUFFO0lBQ3RCO0VBQ0Y7RUFDQSxJQUFJUCxLQUFLLENBQUNPLE1BQU0sS0FBSyxDQUFDLEVBQUU7SUFDdEIsT0FBT1QsR0FBRyxDQUFDRSxLQUFLLENBQUMsQ0FBQyxDQUFDLENBQUM7SUFDcEI7RUFDRjtFQUNBLE1BQU1RLFFBQVEsR0FBR1IsS0FBSyxDQUFDUyxHQUFHLENBQUMsQ0FBVztFQUN0QyxNQUFNQyxNQUFNLEdBQUcsSUFBQUMsUUFBRyxFQUFDYixHQUFHLEVBQUVFLEtBQVksQ0FBUTtFQUM1QyxJQUFJVSxNQUFNLEtBQUtFLFNBQVMsRUFBRTtJQUN4QixPQUFPRixNQUFNLENBQUNGLFFBQVEsQ0FBQztFQUN6QjtBQUNGIn0=