"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.handleOptimizerCompletion = handleOptimizerCompletion;
var _operators = require("rxjs/operators");
var _devUtils = require("@osd/dev-utils");
var _common = require("../common");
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

function handleOptimizerCompletion(config) {
  return (0, _common.pipeClosure)(update$ => {
    let prevState;
    return update$.pipe((0, _operators.tap)({
      next: update => {
        prevState = update.state;
      },
      complete: () => {
        var _prevState, _prevState2, _prevState3;
        if (config.watch) {
          throw new Error('optimizer unexpectedly completed when in watch mode');
        }
        if (((_prevState = prevState) === null || _prevState === void 0 ? void 0 : _prevState.phase) === 'success') {
          return;
        }
        if (((_prevState2 = prevState) === null || _prevState2 === void 0 ? void 0 : _prevState2.phase) === 'issue') {
          throw (0, _devUtils.createFailError)('webpack issue');
        }
        throw new Error(`optimizer unexpectedly exit in phase "${(_prevState3 = prevState) === null || _prevState3 === void 0 ? void 0 : _prevState3.phase}"`);
      }
    }));
  });
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfb3BlcmF0b3JzIiwicmVxdWlyZSIsIl9kZXZVdGlscyIsIl9jb21tb24iLCJoYW5kbGVPcHRpbWl6ZXJDb21wbGV0aW9uIiwiY29uZmlnIiwicGlwZUNsb3N1cmUiLCJ1cGRhdGUkIiwicHJldlN0YXRlIiwicGlwZSIsInRhcCIsIm5leHQiLCJ1cGRhdGUiLCJzdGF0ZSIsImNvbXBsZXRlIiwiX3ByZXZTdGF0ZSIsIl9wcmV2U3RhdGUyIiwiX3ByZXZTdGF0ZTMiLCJ3YXRjaCIsIkVycm9yIiwicGhhc2UiLCJjcmVhdGVGYWlsRXJyb3IiXSwic291cmNlcyI6WyIuLi8uLi9zcmMvb3B0aW1pemVyL2hhbmRsZV9vcHRpbWl6ZXJfY29tcGxldGlvbi50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IHRhcCB9IGZyb20gJ3J4anMvb3BlcmF0b3JzJztcbmltcG9ydCB7IGNyZWF0ZUZhaWxFcnJvciB9IGZyb20gJ0Bvc2QvZGV2LXV0aWxzJztcblxuaW1wb3J0IHsgcGlwZUNsb3N1cmUgfSBmcm9tICcuLi9jb21tb24nO1xuaW1wb3J0IHsgT3B0aW1pemVyVXBkYXRlJCB9IGZyb20gJy4uL3J1bl9vcHRpbWl6ZXInO1xuXG5pbXBvcnQgeyBPcHRpbWl6ZXJTdGF0ZSB9IGZyb20gJy4vb3B0aW1pemVyX3N0YXRlJztcbmltcG9ydCB7IE9wdGltaXplckNvbmZpZyB9IGZyb20gJy4vb3B0aW1pemVyX2NvbmZpZyc7XG5cbmV4cG9ydCBmdW5jdGlvbiBoYW5kbGVPcHRpbWl6ZXJDb21wbGV0aW9uKGNvbmZpZzogT3B0aW1pemVyQ29uZmlnKSB7XG4gIHJldHVybiBwaXBlQ2xvc3VyZSgodXBkYXRlJDogT3B0aW1pemVyVXBkYXRlJCkgPT4ge1xuICAgIGxldCBwcmV2U3RhdGU6IE9wdGltaXplclN0YXRlIHwgdW5kZWZpbmVkO1xuXG4gICAgcmV0dXJuIHVwZGF0ZSQucGlwZShcbiAgICAgIHRhcCh7XG4gICAgICAgIG5leHQ6ICh1cGRhdGUpID0+IHtcbiAgICAgICAgICBwcmV2U3RhdGUgPSB1cGRhdGUuc3RhdGU7XG4gICAgICAgIH0sXG4gICAgICAgIGNvbXBsZXRlOiAoKSA9PiB7XG4gICAgICAgICAgaWYgKGNvbmZpZy53YXRjaCkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdvcHRpbWl6ZXIgdW5leHBlY3RlZGx5IGNvbXBsZXRlZCB3aGVuIGluIHdhdGNoIG1vZGUnKTtcbiAgICAgICAgICB9XG5cbiAgICAgICAgICBpZiAocHJldlN0YXRlPy5waGFzZSA9PT0gJ3N1Y2Nlc3MnKSB7XG4gICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgfVxuXG4gICAgICAgICAgaWYgKHByZXZTdGF0ZT8ucGhhc2UgPT09ICdpc3N1ZScpIHtcbiAgICAgICAgICAgIHRocm93IGNyZWF0ZUZhaWxFcnJvcignd2VicGFjayBpc3N1ZScpO1xuICAgICAgICAgIH1cblxuICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgb3B0aW1pemVyIHVuZXhwZWN0ZWRseSBleGl0IGluIHBoYXNlIFwiJHtwcmV2U3RhdGU/LnBoYXNlfVwiYCk7XG4gICAgICAgIH0sXG4gICAgICB9KVxuICAgICk7XG4gIH0pO1xufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7QUE4QkEsSUFBQUEsVUFBQSxHQUFBQyxPQUFBO0FBQ0EsSUFBQUMsU0FBQSxHQUFBRCxPQUFBO0FBRUEsSUFBQUUsT0FBQSxHQUFBRixPQUFBO0FBakNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFXTyxTQUFTRyx5QkFBeUJBLENBQUNDLE1BQXVCLEVBQUU7RUFDakUsT0FBTyxJQUFBQyxtQkFBVyxFQUFFQyxPQUF5QixJQUFLO0lBQ2hELElBQUlDLFNBQXFDO0lBRXpDLE9BQU9ELE9BQU8sQ0FBQ0UsSUFBSSxDQUNqQixJQUFBQyxjQUFHLEVBQUM7TUFDRkMsSUFBSSxFQUFHQyxNQUFNLElBQUs7UUFDaEJKLFNBQVMsR0FBR0ksTUFBTSxDQUFDQyxLQUFLO01BQzFCLENBQUM7TUFDREMsUUFBUSxFQUFFQSxDQUFBLEtBQU07UUFBQSxJQUFBQyxVQUFBLEVBQUFDLFdBQUEsRUFBQUMsV0FBQTtRQUNkLElBQUlaLE1BQU0sQ0FBQ2EsS0FBSyxFQUFFO1VBQ2hCLE1BQU0sSUFBSUMsS0FBSyxDQUFDLHFEQUFxRCxDQUFDO1FBQ3hFO1FBRUEsSUFBSSxFQUFBSixVQUFBLEdBQUFQLFNBQVMsY0FBQU8sVUFBQSx1QkFBVEEsVUFBQSxDQUFXSyxLQUFLLE1BQUssU0FBUyxFQUFFO1VBQ2xDO1FBQ0Y7UUFFQSxJQUFJLEVBQUFKLFdBQUEsR0FBQVIsU0FBUyxjQUFBUSxXQUFBLHVCQUFUQSxXQUFBLENBQVdJLEtBQUssTUFBSyxPQUFPLEVBQUU7VUFDaEMsTUFBTSxJQUFBQyx5QkFBZSxFQUFDLGVBQWUsQ0FBQztRQUN4QztRQUVBLE1BQU0sSUFBSUYsS0FBSyxDQUFFLHlDQUFzQyxDQUFBRixXQUFBLEdBQUVULFNBQVMsY0FBQVMsV0FBQSx1QkFBVEEsV0FBQSxDQUFXRyxLQUFNLEdBQUUsQ0FBQztNQUMvRTtJQUNGLENBQUMsQ0FDSCxDQUFDO0VBQ0gsQ0FBQyxDQUFDO0FBQ0oifQ==