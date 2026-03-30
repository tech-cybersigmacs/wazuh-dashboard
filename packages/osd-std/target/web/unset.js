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

import { get } from './get';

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
export function unset(obj, atPath) {
  var paths = atPath.split('.').map(function (s) {
    return s.trim();
  }).filter(function (v) {
    return v !== '';
  });
  if (paths.length === 0) {
    return;
  }
  if (paths.length === 1) {
    delete obj[paths[0]];
    return;
  }
  var property = paths.pop();
  var parent = get(obj, paths);
  if (parent !== undefined) {
    delete parent[property];
  }
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJnZXQiLCJ1bnNldCIsIm9iaiIsImF0UGF0aCIsInBhdGhzIiwic3BsaXQiLCJtYXAiLCJzIiwidHJpbSIsImZpbHRlciIsInYiLCJsZW5ndGgiLCJwcm9wZXJ0eSIsInBvcCIsInBhcmVudCIsInVuZGVmaW5lZCJdLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy91bnNldC50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IGdldCB9IGZyb20gJy4vZ2V0JztcblxuLyoqXG4gKiBVbnNldCBhIChwb3RlbnRpYWxseSBuZXN0ZWQpIGtleSBmcm9tIGdpdmVuIG9iamVjdC5cbiAqIFRoaXMgbXV0YXRlcyB0aGUgb3JpZ2luYWwgb2JqZWN0LlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIHVuc2V0KG15T2JqLCAnc29tZVJvb3RQcm9wZXJ0eScpO1xuICogdW5zZXQobXlPYmosICdzb21lLm5lc3RlZC5wYXRoJyk7XG4gKiBgYGBcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHVuc2V0PE9CSiBleHRlbmRzIHsgW2s6IHN0cmluZ106IGFueSB9PihvYmo6IE9CSiwgYXRQYXRoOiBzdHJpbmcpIHtcbiAgY29uc3QgcGF0aHMgPSBhdFBhdGhcbiAgICAuc3BsaXQoJy4nKVxuICAgIC5tYXAoKHMpID0+IHMudHJpbSgpKVxuICAgIC5maWx0ZXIoKHYpID0+IHYgIT09ICcnKTtcbiAgaWYgKHBhdGhzLmxlbmd0aCA9PT0gMCkge1xuICAgIHJldHVybjtcbiAgfVxuICBpZiAocGF0aHMubGVuZ3RoID09PSAxKSB7XG4gICAgZGVsZXRlIG9ialtwYXRoc1swXV07XG4gICAgcmV0dXJuO1xuICB9XG4gIGNvbnN0IHByb3BlcnR5ID0gcGF0aHMucG9wKCkgYXMgc3RyaW5nO1xuICBjb25zdCBwYXJlbnQgPSBnZXQob2JqLCBwYXRocyBhcyBhbnkpIGFzIGFueTtcbiAgaWYgKHBhcmVudCAhPT0gdW5kZWZpbmVkKSB7XG4gICAgZGVsZXRlIHBhcmVudFtwcm9wZXJ0eV07XG4gIH1cbn1cbiJdLCJtYXBwaW5ncyI6IkFBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLFNBQVNBLEdBQUcsUUFBUSxPQUFPOztBQUUzQjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBLE9BQU8sU0FBU0MsS0FBS0EsQ0FBbUNDLEdBQVEsRUFBRUMsTUFBYyxFQUFFO0VBQ2hGLElBQU1DLEtBQUssR0FBR0QsTUFBTSxDQUNqQkUsS0FBSyxDQUFDLEdBQUcsQ0FBQyxDQUNWQyxHQUFHLENBQUMsVUFBQ0MsQ0FBQztJQUFBLE9BQUtBLENBQUMsQ0FBQ0MsSUFBSSxDQUFDLENBQUM7RUFBQSxFQUFDLENBQ3BCQyxNQUFNLENBQUMsVUFBQ0MsQ0FBQztJQUFBLE9BQUtBLENBQUMsS0FBSyxFQUFFO0VBQUEsRUFBQztFQUMxQixJQUFJTixLQUFLLENBQUNPLE1BQU0sS0FBSyxDQUFDLEVBQUU7SUFDdEI7RUFDRjtFQUNBLElBQUlQLEtBQUssQ0FBQ08sTUFBTSxLQUFLLENBQUMsRUFBRTtJQUN0QixPQUFPVCxHQUFHLENBQUNFLEtBQUssQ0FBQyxDQUFDLENBQUMsQ0FBQztJQUNwQjtFQUNGO0VBQ0EsSUFBTVEsUUFBUSxHQUFHUixLQUFLLENBQUNTLEdBQUcsQ0FBQyxDQUFXO0VBQ3RDLElBQU1DLE1BQU0sR0FBR2QsR0FBRyxDQUFDRSxHQUFHLEVBQUVFLEtBQVksQ0FBUTtFQUM1QyxJQUFJVSxNQUFNLEtBQUtDLFNBQVMsRUFBRTtJQUN4QixPQUFPRCxNQUFNLENBQUNGLFFBQVEsQ0FBQztFQUN6QjtBQUNGIn0=