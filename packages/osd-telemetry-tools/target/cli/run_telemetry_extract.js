"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.runTelemetryExtract = runTelemetryExtract;
var _listr = _interopRequireDefault(require("listr"));
var _devUtils = require("@osd/dev-utils");
var _tasks = require("../tools/tasks");
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }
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

function runTelemetryExtract() {
  (0, _devUtils.run)(async ({
    flags: {},
    log
  }) => {
    const list = new _listr.default([{
      title: 'Parsing .telemetryrc.json files',
      task: () => new _listr.default((0, _tasks.parseConfigsTask)(), {
        exitOnError: true
      })
    }, {
      title: 'Extracting Telemetry Collectors',
      task: context => new _listr.default((0, _tasks.extractCollectorsTask)(context), {
        exitOnError: true
      })
    }, {
      title: 'Generating Schema files',
      task: context => new _listr.default((0, _tasks.generateSchemasTask)(context), {
        exitOnError: true
      })
    }, {
      title: 'Writing to file',
      task: context => new _listr.default((0, _tasks.writeToFileTask)(context), {
        exitOnError: true
      })
    }]);
    try {
      const context = (0, _tasks.createTaskContext)();
      await list.run(context);
    } catch (error) {
      process.exitCode = 1;
      if (error instanceof _tasks.ErrorReporter) {
        error.errors.forEach(e => log.error(e));
      } else {
        log.error('Unhandled exception');
        log.error(error);
      }
    }
    process.exit();
  }, {
    flags: {
      allowUnexpected: true,
      guessTypesForUnexpectedFlags: true
    }
  });
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfbGlzdHIiLCJfaW50ZXJvcFJlcXVpcmVEZWZhdWx0IiwicmVxdWlyZSIsIl9kZXZVdGlscyIsIl90YXNrcyIsIm9iaiIsIl9fZXNNb2R1bGUiLCJkZWZhdWx0IiwicnVuVGVsZW1ldHJ5RXh0cmFjdCIsInJ1biIsImZsYWdzIiwibG9nIiwibGlzdCIsIkxpc3RyIiwidGl0bGUiLCJ0YXNrIiwicGFyc2VDb25maWdzVGFzayIsImV4aXRPbkVycm9yIiwiY29udGV4dCIsImV4dHJhY3RDb2xsZWN0b3JzVGFzayIsImdlbmVyYXRlU2NoZW1hc1Rhc2siLCJ3cml0ZVRvRmlsZVRhc2siLCJjcmVhdGVUYXNrQ29udGV4dCIsImVycm9yIiwicHJvY2VzcyIsImV4aXRDb2RlIiwiRXJyb3JSZXBvcnRlciIsImVycm9ycyIsImZvckVhY2giLCJlIiwiZXhpdCIsImFsbG93VW5leHBlY3RlZCIsImd1ZXNzVHlwZXNGb3JVbmV4cGVjdGVkRmxhZ3MiXSwic291cmNlcyI6WyIuLi8uLi9zcmMvY2xpL3J1bl90ZWxlbWV0cnlfZXh0cmFjdC50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCBMaXN0ciBmcm9tICdsaXN0cic7XG5pbXBvcnQgeyBydW4gfSBmcm9tICdAb3NkL2Rldi11dGlscyc7XG5cbmltcG9ydCB7XG4gIGNyZWF0ZVRhc2tDb250ZXh0LFxuICBFcnJvclJlcG9ydGVyLFxuICBwYXJzZUNvbmZpZ3NUYXNrLFxuICBleHRyYWN0Q29sbGVjdG9yc1Rhc2ssXG4gIGdlbmVyYXRlU2NoZW1hc1Rhc2ssXG4gIHdyaXRlVG9GaWxlVGFzayxcbn0gZnJvbSAnLi4vdG9vbHMvdGFza3MnO1xuXG5leHBvcnQgZnVuY3Rpb24gcnVuVGVsZW1ldHJ5RXh0cmFjdCgpIHtcbiAgcnVuKFxuICAgIGFzeW5jICh7IGZsYWdzOiB7fSwgbG9nIH0pID0+IHtcbiAgICAgIGNvbnN0IGxpc3QgPSBuZXcgTGlzdHIoW1xuICAgICAgICB7XG4gICAgICAgICAgdGl0bGU6ICdQYXJzaW5nIC50ZWxlbWV0cnlyYy5qc29uIGZpbGVzJyxcbiAgICAgICAgICB0YXNrOiAoKSA9PiBuZXcgTGlzdHIocGFyc2VDb25maWdzVGFzaygpLCB7IGV4aXRPbkVycm9yOiB0cnVlIH0pLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgdGl0bGU6ICdFeHRyYWN0aW5nIFRlbGVtZXRyeSBDb2xsZWN0b3JzJyxcbiAgICAgICAgICB0YXNrOiAoY29udGV4dCkgPT4gbmV3IExpc3RyKGV4dHJhY3RDb2xsZWN0b3JzVGFzayhjb250ZXh0KSwgeyBleGl0T25FcnJvcjogdHJ1ZSB9KSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIHRpdGxlOiAnR2VuZXJhdGluZyBTY2hlbWEgZmlsZXMnLFxuICAgICAgICAgIHRhc2s6IChjb250ZXh0KSA9PiBuZXcgTGlzdHIoZ2VuZXJhdGVTY2hlbWFzVGFzayhjb250ZXh0KSwgeyBleGl0T25FcnJvcjogdHJ1ZSB9KSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIHRpdGxlOiAnV3JpdGluZyB0byBmaWxlJyxcbiAgICAgICAgICB0YXNrOiAoY29udGV4dCkgPT4gbmV3IExpc3RyKHdyaXRlVG9GaWxlVGFzayhjb250ZXh0KSwgeyBleGl0T25FcnJvcjogdHJ1ZSB9KSxcbiAgICAgICAgfSxcbiAgICAgIF0pO1xuXG4gICAgICB0cnkge1xuICAgICAgICBjb25zdCBjb250ZXh0ID0gY3JlYXRlVGFza0NvbnRleHQoKTtcbiAgICAgICAgYXdhaXQgbGlzdC5ydW4oY29udGV4dCk7XG4gICAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICBwcm9jZXNzLmV4aXRDb2RlID0gMTtcbiAgICAgICAgaWYgKGVycm9yIGluc3RhbmNlb2YgRXJyb3JSZXBvcnRlcikge1xuICAgICAgICAgIGVycm9yLmVycm9ycy5mb3JFYWNoKChlOiBzdHJpbmcgfCBFcnJvcikgPT4gbG9nLmVycm9yKGUpKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBsb2cuZXJyb3IoJ1VuaGFuZGxlZCBleGNlcHRpb24nKTtcbiAgICAgICAgICBsb2cuZXJyb3IoZXJyb3IpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBwcm9jZXNzLmV4aXQoKTtcbiAgICB9LFxuICAgIHtcbiAgICAgIGZsYWdzOiB7XG4gICAgICAgIGFsbG93VW5leHBlY3RlZDogdHJ1ZSxcbiAgICAgICAgZ3Vlc3NUeXBlc0ZvclVuZXhwZWN0ZWRGbGFnczogdHJ1ZSxcbiAgICAgIH0sXG4gICAgfVxuICApO1xufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7QUE4QkEsSUFBQUEsTUFBQSxHQUFBQyxzQkFBQSxDQUFBQyxPQUFBO0FBQ0EsSUFBQUMsU0FBQSxHQUFBRCxPQUFBO0FBRUEsSUFBQUUsTUFBQSxHQUFBRixPQUFBO0FBT3dCLFNBQUFELHVCQUFBSSxHQUFBLFdBQUFBLEdBQUEsSUFBQUEsR0FBQSxDQUFBQyxVQUFBLEdBQUFELEdBQUEsS0FBQUUsT0FBQSxFQUFBRixHQUFBO0FBeEN4QjtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBY08sU0FBU0csbUJBQW1CQSxDQUFBLEVBQUc7RUFDcEMsSUFBQUMsYUFBRyxFQUNELE9BQU87SUFBRUMsS0FBSyxFQUFFLENBQUMsQ0FBQztJQUFFQztFQUFJLENBQUMsS0FBSztJQUM1QixNQUFNQyxJQUFJLEdBQUcsSUFBSUMsY0FBSyxDQUFDLENBQ3JCO01BQ0VDLEtBQUssRUFBRSxpQ0FBaUM7TUFDeENDLElBQUksRUFBRUEsQ0FBQSxLQUFNLElBQUlGLGNBQUssQ0FBQyxJQUFBRyx1QkFBZ0IsRUFBQyxDQUFDLEVBQUU7UUFBRUMsV0FBVyxFQUFFO01BQUssQ0FBQztJQUNqRSxDQUFDLEVBQ0Q7TUFDRUgsS0FBSyxFQUFFLGlDQUFpQztNQUN4Q0MsSUFBSSxFQUFHRyxPQUFPLElBQUssSUFBSUwsY0FBSyxDQUFDLElBQUFNLDRCQUFxQixFQUFDRCxPQUFPLENBQUMsRUFBRTtRQUFFRCxXQUFXLEVBQUU7TUFBSyxDQUFDO0lBQ3BGLENBQUMsRUFDRDtNQUNFSCxLQUFLLEVBQUUseUJBQXlCO01BQ2hDQyxJQUFJLEVBQUdHLE9BQU8sSUFBSyxJQUFJTCxjQUFLLENBQUMsSUFBQU8sMEJBQW1CLEVBQUNGLE9BQU8sQ0FBQyxFQUFFO1FBQUVELFdBQVcsRUFBRTtNQUFLLENBQUM7SUFDbEYsQ0FBQyxFQUNEO01BQ0VILEtBQUssRUFBRSxpQkFBaUI7TUFDeEJDLElBQUksRUFBR0csT0FBTyxJQUFLLElBQUlMLGNBQUssQ0FBQyxJQUFBUSxzQkFBZSxFQUFDSCxPQUFPLENBQUMsRUFBRTtRQUFFRCxXQUFXLEVBQUU7TUFBSyxDQUFDO0lBQzlFLENBQUMsQ0FDRixDQUFDO0lBRUYsSUFBSTtNQUNGLE1BQU1DLE9BQU8sR0FBRyxJQUFBSSx3QkFBaUIsRUFBQyxDQUFDO01BQ25DLE1BQU1WLElBQUksQ0FBQ0gsR0FBRyxDQUFDUyxPQUFPLENBQUM7SUFDekIsQ0FBQyxDQUFDLE9BQU9LLEtBQUssRUFBRTtNQUNkQyxPQUFPLENBQUNDLFFBQVEsR0FBRyxDQUFDO01BQ3BCLElBQUlGLEtBQUssWUFBWUcsb0JBQWEsRUFBRTtRQUNsQ0gsS0FBSyxDQUFDSSxNQUFNLENBQUNDLE9BQU8sQ0FBRUMsQ0FBaUIsSUFBS2xCLEdBQUcsQ0FBQ1ksS0FBSyxDQUFDTSxDQUFDLENBQUMsQ0FBQztNQUMzRCxDQUFDLE1BQU07UUFDTGxCLEdBQUcsQ0FBQ1ksS0FBSyxDQUFDLHFCQUFxQixDQUFDO1FBQ2hDWixHQUFHLENBQUNZLEtBQUssQ0FBQ0EsS0FBSyxDQUFDO01BQ2xCO0lBQ0Y7SUFDQUMsT0FBTyxDQUFDTSxJQUFJLENBQUMsQ0FBQztFQUNoQixDQUFDLEVBQ0Q7SUFDRXBCLEtBQUssRUFBRTtNQUNMcUIsZUFBZSxFQUFFLElBQUk7TUFDckJDLDRCQUE0QixFQUFFO0lBQ2hDO0VBQ0YsQ0FDRixDQUFDO0FBQ0gifQ==