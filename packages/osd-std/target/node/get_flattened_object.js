"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getFlattenedObject = getFlattenedObject;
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

function shouldReadKeys(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 *  Flattens a deeply nested object to a map of dot-separated
 *  paths pointing to all primitive values **and arrays**
 *  from `rootValue`.
 *
 *  example:
 *    getFlattenedObject({ a: { b: 1, c: [2,3] } })
 *    // => { 'a.b': 1, 'a.c': [2,3] }
 *
 *  @public
 */
function getFlattenedObject(rootValue) {
  if (!shouldReadKeys(rootValue)) {
    throw new TypeError(`Root value is not flatten-able, received ${rootValue}`);
  }
  const result = {};
  (function flatten(prefix, object) {
    for (const [key, value] of Object.entries(object)) {
      const path = prefix ? `${prefix}.${key}` : key;
      if (shouldReadKeys(value)) {
        flatten(path, value);
      } else {
        result[path] = value;
      }
    }
  })('', rootValue);
  return result;
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJzaG91bGRSZWFkS2V5cyIsInZhbHVlIiwiQXJyYXkiLCJpc0FycmF5IiwiZ2V0RmxhdHRlbmVkT2JqZWN0Iiwicm9vdFZhbHVlIiwiVHlwZUVycm9yIiwicmVzdWx0IiwiZmxhdHRlbiIsInByZWZpeCIsIm9iamVjdCIsImtleSIsIk9iamVjdCIsImVudHJpZXMiLCJwYXRoIl0sInNvdXJjZXMiOlsiLi4vLi4vc3JjL2dldF9mbGF0dGVuZWRfb2JqZWN0LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuZnVuY3Rpb24gc2hvdWxkUmVhZEtleXModmFsdWU6IHVua25vd24pOiB2YWx1ZSBpcyBSZWNvcmQ8c3RyaW5nLCBhbnk+IHtcbiAgcmV0dXJuIHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgdmFsdWUgIT09IG51bGwgJiYgIUFycmF5LmlzQXJyYXkodmFsdWUpO1xufVxuXG4vKipcbiAqICBGbGF0dGVucyBhIGRlZXBseSBuZXN0ZWQgb2JqZWN0IHRvIGEgbWFwIG9mIGRvdC1zZXBhcmF0ZWRcbiAqICBwYXRocyBwb2ludGluZyB0byBhbGwgcHJpbWl0aXZlIHZhbHVlcyAqKmFuZCBhcnJheXMqKlxuICogIGZyb20gYHJvb3RWYWx1ZWAuXG4gKlxuICogIGV4YW1wbGU6XG4gKiAgICBnZXRGbGF0dGVuZWRPYmplY3QoeyBhOiB7IGI6IDEsIGM6IFsyLDNdIH0gfSlcbiAqICAgIC8vID0+IHsgJ2EuYic6IDEsICdhLmMnOiBbMiwzXSB9XG4gKlxuICogIEBwdWJsaWNcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGdldEZsYXR0ZW5lZE9iamVjdChyb290VmFsdWU6IFJlY29yZDxzdHJpbmcsIGFueT4pIHtcbiAgaWYgKCFzaG91bGRSZWFkS2V5cyhyb290VmFsdWUpKSB7XG4gICAgdGhyb3cgbmV3IFR5cGVFcnJvcihgUm9vdCB2YWx1ZSBpcyBub3QgZmxhdHRlbi1hYmxlLCByZWNlaXZlZCAke3Jvb3RWYWx1ZX1gKTtcbiAgfVxuXG4gIGNvbnN0IHJlc3VsdDogeyBba2V5OiBzdHJpbmddOiBhbnkgfSA9IHt9O1xuICAoZnVuY3Rpb24gZmxhdHRlbihwcmVmaXgsIG9iamVjdCkge1xuICAgIGZvciAoY29uc3QgW2tleSwgdmFsdWVdIG9mIE9iamVjdC5lbnRyaWVzKG9iamVjdCkpIHtcbiAgICAgIGNvbnN0IHBhdGggPSBwcmVmaXggPyBgJHtwcmVmaXh9LiR7a2V5fWAgOiBrZXk7XG4gICAgICBpZiAoc2hvdWxkUmVhZEtleXModmFsdWUpKSB7XG4gICAgICAgIGZsYXR0ZW4ocGF0aCwgdmFsdWUpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgcmVzdWx0W3BhdGhdID0gdmFsdWU7XG4gICAgICB9XG4gICAgfVxuICB9KSgnJywgcm9vdFZhbHVlKTtcbiAgcmV0dXJuIHJlc3VsdDtcbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLFNBQVNBLGNBQWNBLENBQUNDLEtBQWMsRUFBZ0M7RUFDcEUsT0FBTyxPQUFPQSxLQUFLLEtBQUssUUFBUSxJQUFJQSxLQUFLLEtBQUssSUFBSSxJQUFJLENBQUNDLEtBQUssQ0FBQ0MsT0FBTyxDQUFDRixLQUFLLENBQUM7QUFDN0U7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNPLFNBQVNHLGtCQUFrQkEsQ0FBQ0MsU0FBOEIsRUFBRTtFQUNqRSxJQUFJLENBQUNMLGNBQWMsQ0FBQ0ssU0FBUyxDQUFDLEVBQUU7SUFDOUIsTUFBTSxJQUFJQyxTQUFTLENBQUUsNENBQTJDRCxTQUFVLEVBQUMsQ0FBQztFQUM5RTtFQUVBLE1BQU1FLE1BQThCLEdBQUcsQ0FBQyxDQUFDO0VBQ3pDLENBQUMsU0FBU0MsT0FBT0EsQ0FBQ0MsTUFBTSxFQUFFQyxNQUFNLEVBQUU7SUFDaEMsS0FBSyxNQUFNLENBQUNDLEdBQUcsRUFBRVYsS0FBSyxDQUFDLElBQUlXLE1BQU0sQ0FBQ0MsT0FBTyxDQUFDSCxNQUFNLENBQUMsRUFBRTtNQUNqRCxNQUFNSSxJQUFJLEdBQUdMLE1BQU0sR0FBSSxHQUFFQSxNQUFPLElBQUdFLEdBQUksRUFBQyxHQUFHQSxHQUFHO01BQzlDLElBQUlYLGNBQWMsQ0FBQ0MsS0FBSyxDQUFDLEVBQUU7UUFDekJPLE9BQU8sQ0FBQ00sSUFBSSxFQUFFYixLQUFLLENBQUM7TUFDdEIsQ0FBQyxNQUFNO1FBQ0xNLE1BQU0sQ0FBQ08sSUFBSSxDQUFDLEdBQUdiLEtBQUs7TUFDdEI7SUFDRjtFQUNGLENBQUMsRUFBRSxFQUFFLEVBQUVJLFNBQVMsQ0FBQztFQUNqQixPQUFPRSxNQUFNO0FBQ2YifQ==