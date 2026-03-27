"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.getChanges = getChanges;
var _path = _interopRequireDefault(require("path"));
var _execa = _interopRequireDefault(require("execa"));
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

/**
 * get the changes in all the context directories (plugin public paths)
 */
async function getChanges(dir) {
  const {
    stdout
  } = await (0, _execa.default)('git', ['ls-files', '-dmt', '--', dir], {
    cwd: dir
  });
  const changes = new Map();
  const output = stdout.trim();
  if (output) {
    for (const line of output.split('\n')) {
      const [tag, ...pathParts] = line.trim().split(' ');
      const path = _path.default.resolve(dir, pathParts.join(' '));
      switch (tag) {
        case 'M':
        case 'C':
          // for some reason ls-files returns deleted files as both deleted
          // and modified, so make sure not to overwrite changes already
          // tracked as "deleted"
          if (changes.get(path) !== 'deleted') {
            changes.set(path, 'modified');
          }
          break;
        case 'R':
          changes.set(path, 'deleted');
          break;
        default:
          throw new Error(`unexpected path status ${tag} for path ${path}`);
      }
    }
  }
  return changes;
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfcGF0aCIsIl9pbnRlcm9wUmVxdWlyZURlZmF1bHQiLCJyZXF1aXJlIiwiX2V4ZWNhIiwib2JqIiwiX19lc01vZHVsZSIsImRlZmF1bHQiLCJnZXRDaGFuZ2VzIiwiZGlyIiwic3Rkb3V0IiwiZXhlY2EiLCJjd2QiLCJjaGFuZ2VzIiwiTWFwIiwib3V0cHV0IiwidHJpbSIsImxpbmUiLCJzcGxpdCIsInRhZyIsInBhdGhQYXJ0cyIsInBhdGgiLCJQYXRoIiwicmVzb2x2ZSIsImpvaW4iLCJnZXQiLCJzZXQiLCJFcnJvciJdLCJzb3VyY2VzIjpbIi4uLy4uL3NyYy9vcHRpbWl6ZXIvZ2V0X2NoYW5nZXMudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgUGF0aCBmcm9tICdwYXRoJztcblxuaW1wb3J0IGV4ZWNhIGZyb20gJ2V4ZWNhJztcblxuZXhwb3J0IHR5cGUgQ2hhbmdlcyA9IE1hcDxzdHJpbmcsICdtb2RpZmllZCcgfCAnZGVsZXRlZCc+O1xuXG4vKipcbiAqIGdldCB0aGUgY2hhbmdlcyBpbiBhbGwgdGhlIGNvbnRleHQgZGlyZWN0b3JpZXMgKHBsdWdpbiBwdWJsaWMgcGF0aHMpXG4gKi9cbmV4cG9ydCBhc3luYyBmdW5jdGlvbiBnZXRDaGFuZ2VzKGRpcjogc3RyaW5nKSB7XG4gIGNvbnN0IHsgc3Rkb3V0IH0gPSBhd2FpdCBleGVjYSgnZ2l0JywgWydscy1maWxlcycsICctZG10JywgJy0tJywgZGlyXSwge1xuICAgIGN3ZDogZGlyLFxuICB9KTtcblxuICBjb25zdCBjaGFuZ2VzOiBDaGFuZ2VzID0gbmV3IE1hcCgpO1xuICBjb25zdCBvdXRwdXQgPSBzdGRvdXQudHJpbSgpO1xuXG4gIGlmIChvdXRwdXQpIHtcbiAgICBmb3IgKGNvbnN0IGxpbmUgb2Ygb3V0cHV0LnNwbGl0KCdcXG4nKSkge1xuICAgICAgY29uc3QgW3RhZywgLi4ucGF0aFBhcnRzXSA9IGxpbmUudHJpbSgpLnNwbGl0KCcgJyk7XG4gICAgICBjb25zdCBwYXRoID0gUGF0aC5yZXNvbHZlKGRpciwgcGF0aFBhcnRzLmpvaW4oJyAnKSk7XG4gICAgICBzd2l0Y2ggKHRhZykge1xuICAgICAgICBjYXNlICdNJzpcbiAgICAgICAgY2FzZSAnQyc6XG4gICAgICAgICAgLy8gZm9yIHNvbWUgcmVhc29uIGxzLWZpbGVzIHJldHVybnMgZGVsZXRlZCBmaWxlcyBhcyBib3RoIGRlbGV0ZWRcbiAgICAgICAgICAvLyBhbmQgbW9kaWZpZWQsIHNvIG1ha2Ugc3VyZSBub3QgdG8gb3ZlcndyaXRlIGNoYW5nZXMgYWxyZWFkeVxuICAgICAgICAgIC8vIHRyYWNrZWQgYXMgXCJkZWxldGVkXCJcbiAgICAgICAgICBpZiAoY2hhbmdlcy5nZXQocGF0aCkgIT09ICdkZWxldGVkJykge1xuICAgICAgICAgICAgY2hhbmdlcy5zZXQocGF0aCwgJ21vZGlmaWVkJyk7XG4gICAgICAgICAgfVxuICAgICAgICAgIGJyZWFrO1xuXG4gICAgICAgIGNhc2UgJ1InOlxuICAgICAgICAgIGNoYW5nZXMuc2V0KHBhdGgsICdkZWxldGVkJyk7XG4gICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYHVuZXhwZWN0ZWQgcGF0aCBzdGF0dXMgJHt0YWd9IGZvciBwYXRoICR7cGF0aH1gKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICByZXR1cm4gY2hhbmdlcztcbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBOEJBLElBQUFBLEtBQUEsR0FBQUMsc0JBQUEsQ0FBQUMsT0FBQTtBQUVBLElBQUFDLE1BQUEsR0FBQUYsc0JBQUEsQ0FBQUMsT0FBQTtBQUEwQixTQUFBRCx1QkFBQUcsR0FBQSxXQUFBQSxHQUFBLElBQUFBLEdBQUEsQ0FBQUMsVUFBQSxHQUFBRCxHQUFBLEtBQUFFLE9BQUEsRUFBQUYsR0FBQTtBQWhDMUI7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQVFBO0FBQ0E7QUFDQTtBQUNPLGVBQWVHLFVBQVVBLENBQUNDLEdBQVcsRUFBRTtFQUM1QyxNQUFNO0lBQUVDO0VBQU8sQ0FBQyxHQUFHLE1BQU0sSUFBQUMsY0FBSyxFQUFDLEtBQUssRUFBRSxDQUFDLFVBQVUsRUFBRSxNQUFNLEVBQUUsSUFBSSxFQUFFRixHQUFHLENBQUMsRUFBRTtJQUNyRUcsR0FBRyxFQUFFSDtFQUNQLENBQUMsQ0FBQztFQUVGLE1BQU1JLE9BQWdCLEdBQUcsSUFBSUMsR0FBRyxDQUFDLENBQUM7RUFDbEMsTUFBTUMsTUFBTSxHQUFHTCxNQUFNLENBQUNNLElBQUksQ0FBQyxDQUFDO0VBRTVCLElBQUlELE1BQU0sRUFBRTtJQUNWLEtBQUssTUFBTUUsSUFBSSxJQUFJRixNQUFNLENBQUNHLEtBQUssQ0FBQyxJQUFJLENBQUMsRUFBRTtNQUNyQyxNQUFNLENBQUNDLEdBQUcsRUFBRSxHQUFHQyxTQUFTLENBQUMsR0FBR0gsSUFBSSxDQUFDRCxJQUFJLENBQUMsQ0FBQyxDQUFDRSxLQUFLLENBQUMsR0FBRyxDQUFDO01BQ2xELE1BQU1HLElBQUksR0FBR0MsYUFBSSxDQUFDQyxPQUFPLENBQUNkLEdBQUcsRUFBRVcsU0FBUyxDQUFDSSxJQUFJLENBQUMsR0FBRyxDQUFDLENBQUM7TUFDbkQsUUFBUUwsR0FBRztRQUNULEtBQUssR0FBRztRQUNSLEtBQUssR0FBRztVQUNOO1VBQ0E7VUFDQTtVQUNBLElBQUlOLE9BQU8sQ0FBQ1ksR0FBRyxDQUFDSixJQUFJLENBQUMsS0FBSyxTQUFTLEVBQUU7WUFDbkNSLE9BQU8sQ0FBQ2EsR0FBRyxDQUFDTCxJQUFJLEVBQUUsVUFBVSxDQUFDO1VBQy9CO1VBQ0E7UUFFRixLQUFLLEdBQUc7VUFDTlIsT0FBTyxDQUFDYSxHQUFHLENBQUNMLElBQUksRUFBRSxTQUFTLENBQUM7VUFDNUI7UUFFRjtVQUNFLE1BQU0sSUFBSU0sS0FBSyxDQUFFLDBCQUF5QlIsR0FBSSxhQUFZRSxJQUFLLEVBQUMsQ0FBQztNQUNyRTtJQUNGO0VBQ0Y7RUFFQSxPQUFPUixPQUFPO0FBQ2hCIn0=