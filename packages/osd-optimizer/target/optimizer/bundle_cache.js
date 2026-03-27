"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getBundleCacheEvent$ = getBundleCacheEvent$;
var Rx = _interopRequireWildcard(require("rxjs"));
var _operators = require("rxjs/operators");
var _common = require("../common");
var _get_mtimes = require("./get_mtimes");
var _cache_keys = require("./cache_keys");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && Object.prototype.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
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

function getBundleCacheEvent$(config, optimizerCacheKey) {
  return Rx.defer(async () => {
    const events = [];
    const eligibleBundles = [];
    const bundleRefs = _common.BundleRefs.fromBundles(config.bundles);
    for (const bundle of config.bundles) {
      if (!config.cache) {
        events.push({
          type: 'bundle not cached',
          reason: 'cache disabled',
          bundle
        });
        continue;
      }
      const cachedOptimizerCacheKeys = bundle.cache.getOptimizerCacheKey();
      if (!cachedOptimizerCacheKeys) {
        events.push({
          type: 'bundle not cached',
          reason: 'missing optimizer cache key',
          bundle
        });
        continue;
      }
      const optimizerCacheKeyDiff = (0, _cache_keys.diffCacheKey)(cachedOptimizerCacheKeys, optimizerCacheKey);
      if (optimizerCacheKeyDiff !== undefined) {
        events.push({
          type: 'bundle not cached',
          reason: 'optimizer cache key mismatch',
          diff: optimizerCacheKeyDiff,
          bundle
        });
        continue;
      }
      if (!bundle.cache.getCacheKey()) {
        events.push({
          type: 'bundle not cached',
          reason: 'missing cache key',
          bundle
        });
        continue;
      }
      const bundleRefExportIds = bundle.cache.getBundleRefExportIds();
      if (!bundleRefExportIds) {
        events.push({
          type: 'bundle not cached',
          reason: 'bundle references missing',
          bundle
        });
        continue;
      }
      const refs = bundleRefs.filterByExportIds(bundleRefExportIds);
      const bundleRefsDiff = (0, _cache_keys.diffCacheKey)(refs.map(r => r.exportId).sort((a, b) => a.localeCompare(b)), bundleRefExportIds);
      if (bundleRefsDiff) {
        events.push({
          type: 'bundle not cached',
          reason: 'bundle references outdated',
          diff: bundleRefsDiff,
          bundle
        });
        continue;
      }
      eligibleBundles.push(bundle);
    }
    const mtimes = await (0, _get_mtimes.getMtimes)(new Set(eligibleBundles.reduce((acc, bundle) => [...acc, ...(bundle.cache.getReferencedFiles() || [])], [])));
    for (const bundle of eligibleBundles) {
      const diff = (0, _cache_keys.diffCacheKey)(bundle.cache.getCacheKey(), bundle.createCacheKey(bundle.cache.getReferencedFiles() || [], mtimes));
      if (diff) {
        events.push({
          type: 'bundle not cached',
          reason: 'cache key mismatch',
          diff,
          bundle
        });
        continue;
      }
      events.push({
        type: 'bundle cached',
        bundle
      });
    }
    return events;
  }).pipe((0, _operators.mergeAll)());
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJSeCIsIl9pbnRlcm9wUmVxdWlyZVdpbGRjYXJkIiwicmVxdWlyZSIsIl9vcGVyYXRvcnMiLCJfY29tbW9uIiwiX2dldF9tdGltZXMiLCJfY2FjaGVfa2V5cyIsIl9nZXRSZXF1aXJlV2lsZGNhcmRDYWNoZSIsImUiLCJXZWFrTWFwIiwiciIsInQiLCJfX2VzTW9kdWxlIiwiZGVmYXVsdCIsImhhcyIsImdldCIsIm4iLCJfX3Byb3RvX18iLCJhIiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydHkiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IiLCJ1IiwicHJvdG90eXBlIiwiaGFzT3duUHJvcGVydHkiLCJjYWxsIiwiaSIsInNldCIsImdldEJ1bmRsZUNhY2hlRXZlbnQkIiwiY29uZmlnIiwib3B0aW1pemVyQ2FjaGVLZXkiLCJkZWZlciIsImV2ZW50cyIsImVsaWdpYmxlQnVuZGxlcyIsImJ1bmRsZVJlZnMiLCJCdW5kbGVSZWZzIiwiZnJvbUJ1bmRsZXMiLCJidW5kbGVzIiwiYnVuZGxlIiwiY2FjaGUiLCJwdXNoIiwidHlwZSIsInJlYXNvbiIsImNhY2hlZE9wdGltaXplckNhY2hlS2V5cyIsImdldE9wdGltaXplckNhY2hlS2V5Iiwib3B0aW1pemVyQ2FjaGVLZXlEaWZmIiwiZGlmZkNhY2hlS2V5IiwidW5kZWZpbmVkIiwiZGlmZiIsImdldENhY2hlS2V5IiwiYnVuZGxlUmVmRXhwb3J0SWRzIiwiZ2V0QnVuZGxlUmVmRXhwb3J0SWRzIiwicmVmcyIsImZpbHRlckJ5RXhwb3J0SWRzIiwiYnVuZGxlUmVmc0RpZmYiLCJtYXAiLCJleHBvcnRJZCIsInNvcnQiLCJiIiwibG9jYWxlQ29tcGFyZSIsIm10aW1lcyIsImdldE10aW1lcyIsIlNldCIsInJlZHVjZSIsImFjYyIsImdldFJlZmVyZW5jZWRGaWxlcyIsImNyZWF0ZUNhY2hlS2V5IiwicGlwZSIsIm1lcmdlQWxsIl0sInNvdXJjZXMiOlsiLi4vLi4vc3JjL29wdGltaXplci9idW5kbGVfY2FjaGUudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgKiBhcyBSeCBmcm9tICdyeGpzJztcbmltcG9ydCB7IG1lcmdlQWxsIH0gZnJvbSAncnhqcy9vcGVyYXRvcnMnO1xuXG5pbXBvcnQgeyBCdW5kbGUsIEJ1bmRsZVJlZnMgfSBmcm9tICcuLi9jb21tb24nO1xuXG5pbXBvcnQgeyBPcHRpbWl6ZXJDb25maWcgfSBmcm9tICcuL29wdGltaXplcl9jb25maWcnO1xuaW1wb3J0IHsgZ2V0TXRpbWVzIH0gZnJvbSAnLi9nZXRfbXRpbWVzJztcbmltcG9ydCB7IGRpZmZDYWNoZUtleSB9IGZyb20gJy4vY2FjaGVfa2V5cyc7XG5cbmV4cG9ydCB0eXBlIEJ1bmRsZUNhY2hlRXZlbnQgPSBCdW5kbGVOb3RDYWNoZWRFdmVudCB8IEJ1bmRsZUNhY2hlZEV2ZW50O1xuXG5leHBvcnQgaW50ZXJmYWNlIEJ1bmRsZU5vdENhY2hlZEV2ZW50IHtcbiAgdHlwZTogJ2J1bmRsZSBub3QgY2FjaGVkJztcbiAgcmVhc29uOlxuICAgIHwgJ21pc3Npbmcgb3B0aW1pemVyIGNhY2hlIGtleSdcbiAgICB8ICdvcHRpbWl6ZXIgY2FjaGUga2V5IG1pc21hdGNoJ1xuICAgIHwgJ21pc3NpbmcgY2FjaGUga2V5J1xuICAgIHwgJ2NhY2hlIGtleSBtaXNtYXRjaCdcbiAgICB8ICdjYWNoZSBkaXNhYmxlZCdcbiAgICB8ICdidW5kbGUgcmVmZXJlbmNlcyBtaXNzaW5nJ1xuICAgIHwgJ2J1bmRsZSByZWZlcmVuY2VzIG91dGRhdGVkJztcbiAgZGlmZj86IHN0cmluZztcbiAgYnVuZGxlOiBCdW5kbGU7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgQnVuZGxlQ2FjaGVkRXZlbnQge1xuICB0eXBlOiAnYnVuZGxlIGNhY2hlZCc7XG4gIGJ1bmRsZTogQnVuZGxlO1xufVxuXG5leHBvcnQgZnVuY3Rpb24gZ2V0QnVuZGxlQ2FjaGVFdmVudCQoXG4gIGNvbmZpZzogT3B0aW1pemVyQ29uZmlnLFxuICBvcHRpbWl6ZXJDYWNoZUtleTogdW5rbm93blxuKTogUnguT2JzZXJ2YWJsZTxCdW5kbGVDYWNoZUV2ZW50PiB7XG4gIHJldHVybiBSeC5kZWZlcihhc3luYyAoKSA9PiB7XG4gICAgY29uc3QgZXZlbnRzOiBCdW5kbGVDYWNoZUV2ZW50W10gPSBbXTtcbiAgICBjb25zdCBlbGlnaWJsZUJ1bmRsZXM6IEJ1bmRsZVtdID0gW107XG4gICAgY29uc3QgYnVuZGxlUmVmcyA9IEJ1bmRsZVJlZnMuZnJvbUJ1bmRsZXMoY29uZmlnLmJ1bmRsZXMpO1xuXG4gICAgZm9yIChjb25zdCBidW5kbGUgb2YgY29uZmlnLmJ1bmRsZXMpIHtcbiAgICAgIGlmICghY29uZmlnLmNhY2hlKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKHtcbiAgICAgICAgICB0eXBlOiAnYnVuZGxlIG5vdCBjYWNoZWQnLFxuICAgICAgICAgIHJlYXNvbjogJ2NhY2hlIGRpc2FibGVkJyxcbiAgICAgICAgICBidW5kbGUsXG4gICAgICAgIH0pO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgY2FjaGVkT3B0aW1pemVyQ2FjaGVLZXlzID0gYnVuZGxlLmNhY2hlLmdldE9wdGltaXplckNhY2hlS2V5KCk7XG4gICAgICBpZiAoIWNhY2hlZE9wdGltaXplckNhY2hlS2V5cykge1xuICAgICAgICBldmVudHMucHVzaCh7XG4gICAgICAgICAgdHlwZTogJ2J1bmRsZSBub3QgY2FjaGVkJyxcbiAgICAgICAgICByZWFzb246ICdtaXNzaW5nIG9wdGltaXplciBjYWNoZSBrZXknLFxuICAgICAgICAgIGJ1bmRsZSxcbiAgICAgICAgfSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBjb25zdCBvcHRpbWl6ZXJDYWNoZUtleURpZmYgPSBkaWZmQ2FjaGVLZXkoY2FjaGVkT3B0aW1pemVyQ2FjaGVLZXlzLCBvcHRpbWl6ZXJDYWNoZUtleSk7XG4gICAgICBpZiAob3B0aW1pemVyQ2FjaGVLZXlEaWZmICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgZXZlbnRzLnB1c2goe1xuICAgICAgICAgIHR5cGU6ICdidW5kbGUgbm90IGNhY2hlZCcsXG4gICAgICAgICAgcmVhc29uOiAnb3B0aW1pemVyIGNhY2hlIGtleSBtaXNtYXRjaCcsXG4gICAgICAgICAgZGlmZjogb3B0aW1pemVyQ2FjaGVLZXlEaWZmLFxuICAgICAgICAgIGJ1bmRsZSxcbiAgICAgICAgfSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBpZiAoIWJ1bmRsZS5jYWNoZS5nZXRDYWNoZUtleSgpKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKHtcbiAgICAgICAgICB0eXBlOiAnYnVuZGxlIG5vdCBjYWNoZWQnLFxuICAgICAgICAgIHJlYXNvbjogJ21pc3NpbmcgY2FjaGUga2V5JyxcbiAgICAgICAgICBidW5kbGUsXG4gICAgICAgIH0pO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgY29uc3QgYnVuZGxlUmVmRXhwb3J0SWRzID0gYnVuZGxlLmNhY2hlLmdldEJ1bmRsZVJlZkV4cG9ydElkcygpO1xuICAgICAgaWYgKCFidW5kbGVSZWZFeHBvcnRJZHMpIHtcbiAgICAgICAgZXZlbnRzLnB1c2goe1xuICAgICAgICAgIHR5cGU6ICdidW5kbGUgbm90IGNhY2hlZCcsXG4gICAgICAgICAgcmVhc29uOiAnYnVuZGxlIHJlZmVyZW5jZXMgbWlzc2luZycsXG4gICAgICAgICAgYnVuZGxlLFxuICAgICAgICB9KTtcbiAgICAgICAgY29udGludWU7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IHJlZnMgPSBidW5kbGVSZWZzLmZpbHRlckJ5RXhwb3J0SWRzKGJ1bmRsZVJlZkV4cG9ydElkcyk7XG5cbiAgICAgIGNvbnN0IGJ1bmRsZVJlZnNEaWZmID0gZGlmZkNhY2hlS2V5KFxuICAgICAgICByZWZzLm1hcCgocikgPT4gci5leHBvcnRJZCkuc29ydCgoYSwgYikgPT4gYS5sb2NhbGVDb21wYXJlKGIpKSxcbiAgICAgICAgYnVuZGxlUmVmRXhwb3J0SWRzXG4gICAgICApO1xuICAgICAgaWYgKGJ1bmRsZVJlZnNEaWZmKSB7XG4gICAgICAgIGV2ZW50cy5wdXNoKHtcbiAgICAgICAgICB0eXBlOiAnYnVuZGxlIG5vdCBjYWNoZWQnLFxuICAgICAgICAgIHJlYXNvbjogJ2J1bmRsZSByZWZlcmVuY2VzIG91dGRhdGVkJyxcbiAgICAgICAgICBkaWZmOiBidW5kbGVSZWZzRGlmZixcbiAgICAgICAgICBidW5kbGUsXG4gICAgICAgIH0pO1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgZWxpZ2libGVCdW5kbGVzLnB1c2goYnVuZGxlKTtcbiAgICB9XG5cbiAgICBjb25zdCBtdGltZXMgPSBhd2FpdCBnZXRNdGltZXMoXG4gICAgICBuZXcgU2V0PHN0cmluZz4oXG4gICAgICAgIGVsaWdpYmxlQnVuZGxlcy5yZWR1Y2UoXG4gICAgICAgICAgKGFjYzogc3RyaW5nW10sIGJ1bmRsZSkgPT4gWy4uLmFjYywgLi4uKGJ1bmRsZS5jYWNoZS5nZXRSZWZlcmVuY2VkRmlsZXMoKSB8fCBbXSldLFxuICAgICAgICAgIFtdXG4gICAgICAgIClcbiAgICAgIClcbiAgICApO1xuXG4gICAgZm9yIChjb25zdCBidW5kbGUgb2YgZWxpZ2libGVCdW5kbGVzKSB7XG4gICAgICBjb25zdCBkaWZmID0gZGlmZkNhY2hlS2V5KFxuICAgICAgICBidW5kbGUuY2FjaGUuZ2V0Q2FjaGVLZXkoKSxcbiAgICAgICAgYnVuZGxlLmNyZWF0ZUNhY2hlS2V5KGJ1bmRsZS5jYWNoZS5nZXRSZWZlcmVuY2VkRmlsZXMoKSB8fCBbXSwgbXRpbWVzKVxuICAgICAgKTtcblxuICAgICAgaWYgKGRpZmYpIHtcbiAgICAgICAgZXZlbnRzLnB1c2goe1xuICAgICAgICAgIHR5cGU6ICdidW5kbGUgbm90IGNhY2hlZCcsXG4gICAgICAgICAgcmVhc29uOiAnY2FjaGUga2V5IG1pc21hdGNoJyxcbiAgICAgICAgICBkaWZmLFxuICAgICAgICAgIGJ1bmRsZSxcbiAgICAgICAgfSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBldmVudHMucHVzaCh7XG4gICAgICAgIHR5cGU6ICdidW5kbGUgY2FjaGVkJyxcbiAgICAgICAgYnVuZGxlLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgcmV0dXJuIGV2ZW50cztcbiAgfSkucGlwZShtZXJnZUFsbCgpKTtcbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBOEJBLElBQUFBLEVBQUEsR0FBQUMsdUJBQUEsQ0FBQUMsT0FBQTtBQUNBLElBQUFDLFVBQUEsR0FBQUQsT0FBQTtBQUVBLElBQUFFLE9BQUEsR0FBQUYsT0FBQTtBQUdBLElBQUFHLFdBQUEsR0FBQUgsT0FBQTtBQUNBLElBQUFJLFdBQUEsR0FBQUosT0FBQTtBQUE0QyxTQUFBSyx5QkFBQUMsQ0FBQSw2QkFBQUMsT0FBQSxtQkFBQUMsQ0FBQSxPQUFBRCxPQUFBLElBQUFFLENBQUEsT0FBQUYsT0FBQSxZQUFBRix3QkFBQSxZQUFBQSxDQUFBQyxDQUFBLFdBQUFBLENBQUEsR0FBQUcsQ0FBQSxHQUFBRCxDQUFBLEtBQUFGLENBQUE7QUFBQSxTQUFBUCx3QkFBQU8sQ0FBQSxFQUFBRSxDQUFBLFNBQUFBLENBQUEsSUFBQUYsQ0FBQSxJQUFBQSxDQUFBLENBQUFJLFVBQUEsU0FBQUosQ0FBQSxlQUFBQSxDQUFBLHVCQUFBQSxDQUFBLHlCQUFBQSxDQUFBLFdBQUFLLE9BQUEsRUFBQUwsQ0FBQSxRQUFBRyxDQUFBLEdBQUFKLHdCQUFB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