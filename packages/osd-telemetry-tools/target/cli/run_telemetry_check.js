"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.runTelemetryCheck = runTelemetryCheck;
var _listr = _interopRequireDefault(require("listr"));
var _chalk = _interopRequireDefault(require("chalk"));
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

function runTelemetryCheck() {
  (0, _devUtils.run)(async ({
    flags: {
      fix = false,
      'ignore-stored-json': ignoreStoredJson,
      path
    },
    log
  }) => {
    if (typeof fix !== 'boolean') {
      throw (0, _devUtils.createFailError)(`${_chalk.default.white.bgRed(' TELEMETRY ERROR ')} --fix can't have a value`);
    }
    if (typeof path === 'boolean') {
      throw (0, _devUtils.createFailError)(`${_chalk.default.white.bgRed(' TELEMETRY ERROR ')} --path require a value`);
    }
    if (fix && typeof path !== 'undefined') {
      throw (0, _devUtils.createFailError)(`${_chalk.default.white.bgRed(' TELEMETRY ERROR ')} --fix is incompatible with --path flag.`);
    }
    if (fix && typeof ignoreStoredJson !== 'undefined') {
      throw (0, _devUtils.createFailError)(`${_chalk.default.white.bgRed(' TELEMETRY ERROR ')} --fix is incompatible with --ignore-stored-json flag.`);
    }
    const list = new _listr.default([{
      title: 'Checking .telemetryrc.json files',
      task: () => new _listr.default((0, _tasks.parseConfigsTask)(), {
        exitOnError: true
      })
    }, {
      title: 'Extracting Collectors',
      task: context => new _listr.default((0, _tasks.extractCollectorsTask)(context, path), {
        exitOnError: true
      })
    }, {
      enabled: () => typeof path !== 'undefined',
      title: 'Checking collectors in --path are not excluded',
      task: ({
        roots
      }) => {
        const totalCollections = roots.reduce((acc, root) => {
          var _root$parsedCollectio;
          return acc + (((_root$parsedCollectio = root.parsedCollections) === null || _root$parsedCollectio === void 0 ? void 0 : _root$parsedCollectio.length) || 0);
        }, 0);
        const collectorsInPath = Array.isArray(path) ? path.length : 1;
        if (totalCollections !== collectorsInPath) {
          throw new Error('Collector specified in `path` is excluded; Check the telemetryrc.json files.');
        }
      }
    }, {
      title: 'Checking Compatible collector.schema with collector.fetch type',
      task: context => new _listr.default((0, _tasks.checkCompatibleTypesTask)(context), {
        exitOnError: true
      })
    }, {
      enabled: _ => !!ignoreStoredJson,
      title: 'Checking Matching collector.schema against stored json files',
      task: context => new _listr.default((0, _tasks.checkMatchingSchemasTask)(context, !fix), {
        exitOnError: true
      })
    }, {
      enabled: _ => fix,
      skip: ({
        roots
      }) => {
        return roots.every(({
          opensearchMappingDiffs
        }) => !opensearchMappingDiffs || !opensearchMappingDiffs.length);
      },
      title: 'Generating new telemetry mappings',
      task: context => new _listr.default((0, _tasks.generateSchemasTask)(context), {
        exitOnError: true
      })
    }, {
      enabled: _ => fix,
      skip: ({
        roots
      }) => {
        return roots.every(({
          opensearchMappingDiffs
        }) => !opensearchMappingDiffs || !opensearchMappingDiffs.length);
      },
      title: 'Updating telemetry mapping files',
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
        log.error('Unhandled exception!');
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfbGlzdHIiLCJfaW50ZXJvcFJlcXVpcmVEZWZhdWx0IiwicmVxdWlyZSIsIl9jaGFsayIsIl9kZXZVdGlscyIsIl90YXNrcyIsIm9iaiIsIl9fZXNNb2R1bGUiLCJkZWZhdWx0IiwicnVuVGVsZW1ldHJ5Q2hlY2siLCJydW4iLCJmbGFncyIsImZpeCIsImlnbm9yZVN0b3JlZEpzb24iLCJwYXRoIiwibG9nIiwiY3JlYXRlRmFpbEVycm9yIiwiY2hhbGsiLCJ3aGl0ZSIsImJnUmVkIiwibGlzdCIsIkxpc3RyIiwidGl0bGUiLCJ0YXNrIiwicGFyc2VDb25maWdzVGFzayIsImV4aXRPbkVycm9yIiwiY29udGV4dCIsImV4dHJhY3RDb2xsZWN0b3JzVGFzayIsImVuYWJsZWQiLCJyb290cyIsInRvdGFsQ29sbGVjdGlvbnMiLCJyZWR1Y2UiLCJhY2MiLCJyb290IiwiX3Jvb3QkcGFyc2VkQ29sbGVjdGlvIiwicGFyc2VkQ29sbGVjdGlvbnMiLCJsZW5ndGgiLCJjb2xsZWN0b3JzSW5QYXRoIiwiQXJyYXkiLCJpc0FycmF5IiwiRXJyb3IiLCJjaGVja0NvbXBhdGlibGVUeXBlc1Rhc2siLCJfIiwiY2hlY2tNYXRjaGluZ1NjaGVtYXNUYXNrIiwic2tpcCIsImV2ZXJ5Iiwib3BlbnNlYXJjaE1hcHBpbmdEaWZmcyIsImdlbmVyYXRlU2NoZW1hc1Rhc2siLCJ3cml0ZVRvRmlsZVRhc2siLCJjcmVhdGVUYXNrQ29udGV4dCIsImVycm9yIiwicHJvY2VzcyIsImV4aXRDb2RlIiwiRXJyb3JSZXBvcnRlciIsImVycm9ycyIsImZvckVhY2giLCJlIiwiZXhpdCIsImFsbG93VW5leHBlY3RlZCIsImd1ZXNzVHlwZXNGb3JVbmV4cGVjdGVkRmxhZ3MiXSwic291cmNlcyI6WyIuLi8uLi9zcmMvY2xpL3J1bl90ZWxlbWV0cnlfY2hlY2sudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgTGlzdHIgZnJvbSAnbGlzdHInO1xuaW1wb3J0IGNoYWxrIGZyb20gJ2NoYWxrJztcbmltcG9ydCB7IGNyZWF0ZUZhaWxFcnJvciwgcnVuIH0gZnJvbSAnQG9zZC9kZXYtdXRpbHMnO1xuXG5pbXBvcnQge1xuICBjcmVhdGVUYXNrQ29udGV4dCxcbiAgRXJyb3JSZXBvcnRlcixcbiAgcGFyc2VDb25maWdzVGFzayxcbiAgZXh0cmFjdENvbGxlY3RvcnNUYXNrLFxuICBjaGVja01hdGNoaW5nU2NoZW1hc1Rhc2ssXG4gIGdlbmVyYXRlU2NoZW1hc1Rhc2ssXG4gIGNoZWNrQ29tcGF0aWJsZVR5cGVzVGFzayxcbiAgd3JpdGVUb0ZpbGVUYXNrLFxuICBUYXNrQ29udGV4dCxcbn0gZnJvbSAnLi4vdG9vbHMvdGFza3MnO1xuXG5leHBvcnQgZnVuY3Rpb24gcnVuVGVsZW1ldHJ5Q2hlY2soKSB7XG4gIHJ1bihcbiAgICBhc3luYyAoeyBmbGFnczogeyBmaXggPSBmYWxzZSwgJ2lnbm9yZS1zdG9yZWQtanNvbic6IGlnbm9yZVN0b3JlZEpzb24sIHBhdGggfSwgbG9nIH0pID0+IHtcbiAgICAgIGlmICh0eXBlb2YgZml4ICE9PSAnYm9vbGVhbicpIHtcbiAgICAgICAgdGhyb3cgY3JlYXRlRmFpbEVycm9yKGAke2NoYWxrLndoaXRlLmJnUmVkKCcgVEVMRU1FVFJZIEVSUk9SICcpfSAtLWZpeCBjYW4ndCBoYXZlIGEgdmFsdWVgKTtcbiAgICAgIH1cblxuICAgICAgaWYgKHR5cGVvZiBwYXRoID09PSAnYm9vbGVhbicpIHtcbiAgICAgICAgdGhyb3cgY3JlYXRlRmFpbEVycm9yKGAke2NoYWxrLndoaXRlLmJnUmVkKCcgVEVMRU1FVFJZIEVSUk9SICcpfSAtLXBhdGggcmVxdWlyZSBhIHZhbHVlYCk7XG4gICAgICB9XG5cbiAgICAgIGlmIChmaXggJiYgdHlwZW9mIHBhdGggIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHRocm93IGNyZWF0ZUZhaWxFcnJvcihcbiAgICAgICAgICBgJHtjaGFsay53aGl0ZS5iZ1JlZCgnIFRFTEVNRVRSWSBFUlJPUiAnKX0gLS1maXggaXMgaW5jb21wYXRpYmxlIHdpdGggLS1wYXRoIGZsYWcuYFxuICAgICAgICApO1xuICAgICAgfVxuXG4gICAgICBpZiAoZml4ICYmIHR5cGVvZiBpZ25vcmVTdG9yZWRKc29uICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICB0aHJvdyBjcmVhdGVGYWlsRXJyb3IoXG4gICAgICAgICAgYCR7Y2hhbGsud2hpdGUuYmdSZWQoXG4gICAgICAgICAgICAnIFRFTEVNRVRSWSBFUlJPUiAnXG4gICAgICAgICAgKX0gLS1maXggaXMgaW5jb21wYXRpYmxlIHdpdGggLS1pZ25vcmUtc3RvcmVkLWpzb24gZmxhZy5gXG4gICAgICAgICk7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGxpc3QgPSBuZXcgTGlzdHIoW1xuICAgICAgICB7XG4gICAgICAgICAgdGl0bGU6ICdDaGVja2luZyAudGVsZW1ldHJ5cmMuanNvbiBmaWxlcycsXG4gICAgICAgICAgdGFzazogKCkgPT4gbmV3IExpc3RyKHBhcnNlQ29uZmlnc1Rhc2soKSwgeyBleGl0T25FcnJvcjogdHJ1ZSB9KSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIHRpdGxlOiAnRXh0cmFjdGluZyBDb2xsZWN0b3JzJyxcbiAgICAgICAgICB0YXNrOiAoY29udGV4dCkgPT4gbmV3IExpc3RyKGV4dHJhY3RDb2xsZWN0b3JzVGFzayhjb250ZXh0LCBwYXRoKSwgeyBleGl0T25FcnJvcjogdHJ1ZSB9KSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGVuYWJsZWQ6ICgpID0+IHR5cGVvZiBwYXRoICE9PSAndW5kZWZpbmVkJyxcbiAgICAgICAgICB0aXRsZTogJ0NoZWNraW5nIGNvbGxlY3RvcnMgaW4gLS1wYXRoIGFyZSBub3QgZXhjbHVkZWQnLFxuICAgICAgICAgIHRhc2s6ICh7IHJvb3RzIH06IFRhc2tDb250ZXh0KSA9PiB7XG4gICAgICAgICAgICBjb25zdCB0b3RhbENvbGxlY3Rpb25zID0gcm9vdHMucmVkdWNlKChhY2MsIHJvb3QpID0+IHtcbiAgICAgICAgICAgICAgcmV0dXJuIGFjYyArIChyb290LnBhcnNlZENvbGxlY3Rpb25zPy5sZW5ndGggfHwgMCk7XG4gICAgICAgICAgICB9LCAwKTtcbiAgICAgICAgICAgIGNvbnN0IGNvbGxlY3RvcnNJblBhdGggPSBBcnJheS5pc0FycmF5KHBhdGgpID8gcGF0aC5sZW5ndGggOiAxO1xuXG4gICAgICAgICAgICBpZiAodG90YWxDb2xsZWN0aW9ucyAhPT0gY29sbGVjdG9yc0luUGF0aCkge1xuICAgICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoXG4gICAgICAgICAgICAgICAgJ0NvbGxlY3RvciBzcGVjaWZpZWQgaW4gYHBhdGhgIGlzIGV4Y2x1ZGVkOyBDaGVjayB0aGUgdGVsZW1ldHJ5cmMuanNvbiBmaWxlcy4nXG4gICAgICAgICAgICAgICk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIHRpdGxlOiAnQ2hlY2tpbmcgQ29tcGF0aWJsZSBjb2xsZWN0b3Iuc2NoZW1hIHdpdGggY29sbGVjdG9yLmZldGNoIHR5cGUnLFxuICAgICAgICAgIHRhc2s6IChjb250ZXh0KSA9PiBuZXcgTGlzdHIoY2hlY2tDb21wYXRpYmxlVHlwZXNUYXNrKGNvbnRleHQpLCB7IGV4aXRPbkVycm9yOiB0cnVlIH0pLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgZW5hYmxlZDogKF8pID0+ICEhaWdub3JlU3RvcmVkSnNvbixcbiAgICAgICAgICB0aXRsZTogJ0NoZWNraW5nIE1hdGNoaW5nIGNvbGxlY3Rvci5zY2hlbWEgYWdhaW5zdCBzdG9yZWQganNvbiBmaWxlcycsXG4gICAgICAgICAgdGFzazogKGNvbnRleHQpID0+XG4gICAgICAgICAgICBuZXcgTGlzdHIoY2hlY2tNYXRjaGluZ1NjaGVtYXNUYXNrKGNvbnRleHQsICFmaXgpLCB7IGV4aXRPbkVycm9yOiB0cnVlIH0pLFxuICAgICAgICB9LFxuICAgICAgICB7XG4gICAgICAgICAgZW5hYmxlZDogKF8pID0+IGZpeCxcbiAgICAgICAgICBza2lwOiAoeyByb290cyB9OiBUYXNrQ29udGV4dCkgPT4ge1xuICAgICAgICAgICAgcmV0dXJuIHJvb3RzLmV2ZXJ5KFxuICAgICAgICAgICAgICAoeyBvcGVuc2VhcmNoTWFwcGluZ0RpZmZzIH0pID0+XG4gICAgICAgICAgICAgICAgIW9wZW5zZWFyY2hNYXBwaW5nRGlmZnMgfHwgIW9wZW5zZWFyY2hNYXBwaW5nRGlmZnMubGVuZ3RoXG4gICAgICAgICAgICApO1xuICAgICAgICAgIH0sXG4gICAgICAgICAgdGl0bGU6ICdHZW5lcmF0aW5nIG5ldyB0ZWxlbWV0cnkgbWFwcGluZ3MnLFxuICAgICAgICAgIHRhc2s6IChjb250ZXh0KSA9PiBuZXcgTGlzdHIoZ2VuZXJhdGVTY2hlbWFzVGFzayhjb250ZXh0KSwgeyBleGl0T25FcnJvcjogdHJ1ZSB9KSxcbiAgICAgICAgfSxcbiAgICAgICAge1xuICAgICAgICAgIGVuYWJsZWQ6IChfKSA9PiBmaXgsXG4gICAgICAgICAgc2tpcDogKHsgcm9vdHMgfTogVGFza0NvbnRleHQpID0+IHtcbiAgICAgICAgICAgIHJldHVybiByb290cy5ldmVyeShcbiAgICAgICAgICAgICAgKHsgb3BlbnNlYXJjaE1hcHBpbmdEaWZmcyB9KSA9PlxuICAgICAgICAgICAgICAgICFvcGVuc2VhcmNoTWFwcGluZ0RpZmZzIHx8ICFvcGVuc2VhcmNoTWFwcGluZ0RpZmZzLmxlbmd0aFxuICAgICAgICAgICAgKTtcbiAgICAgICAgICB9LFxuICAgICAgICAgIHRpdGxlOiAnVXBkYXRpbmcgdGVsZW1ldHJ5IG1hcHBpbmcgZmlsZXMnLFxuICAgICAgICAgIHRhc2s6IChjb250ZXh0KSA9PiBuZXcgTGlzdHIod3JpdGVUb0ZpbGVUYXNrKGNvbnRleHQpLCB7IGV4aXRPbkVycm9yOiB0cnVlIH0pLFxuICAgICAgICB9LFxuICAgICAgXSk7XG5cbiAgICAgIHRyeSB7XG4gICAgICAgIGNvbnN0IGNvbnRleHQgPSBjcmVhdGVUYXNrQ29udGV4dCgpO1xuICAgICAgICBhd2FpdCBsaXN0LnJ1bihjb250ZXh0KTtcbiAgICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICAgIHByb2Nlc3MuZXhpdENvZGUgPSAxO1xuICAgICAgICBpZiAoZXJyb3IgaW5zdGFuY2VvZiBFcnJvclJlcG9ydGVyKSB7XG4gICAgICAgICAgZXJyb3IuZXJyb3JzLmZvckVhY2goKGU6IHN0cmluZyB8IEVycm9yKSA9PiBsb2cuZXJyb3IoZSkpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIGxvZy5lcnJvcignVW5oYW5kbGVkIGV4Y2VwdGlvbiEnKTtcbiAgICAgICAgICBsb2cuZXJyb3IoZXJyb3IpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBwcm9jZXNzLmV4aXQoKTtcbiAgICB9LFxuICAgIHtcbiAgICAgIGZsYWdzOiB7XG4gICAgICAgIGFsbG93VW5leHBlY3RlZDogdHJ1ZSxcbiAgICAgICAgZ3Vlc3NUeXBlc0ZvclVuZXhwZWN0ZWRGbGFnczogdHJ1ZSxcbiAgICAgIH0sXG4gICAgfVxuICApO1xufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7QUE4QkEsSUFBQUEsTUFBQSxHQUFBQyxzQkFBQSxDQUFBQyxPQUFBO0FBQ0EsSUFBQUMsTUFBQSxHQUFBRixzQkFBQSxDQUFBQyxPQUFBO0FBQ0EsSUFBQUUsU0FBQSxHQUFBRixPQUFBO0FBRUEsSUFBQUcsTUFBQSxHQUFBSCxPQUFBO0FBVXdCLFNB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