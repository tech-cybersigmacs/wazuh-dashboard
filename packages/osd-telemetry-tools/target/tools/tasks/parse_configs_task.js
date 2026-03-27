"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.parseConfigsTask = parseConfigsTask;
var _config = require("../config");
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

function parseConfigsTask() {
  const opensearchDashboardsRoot = process.cwd();
  const configRoots = [opensearchDashboardsRoot];
  return configRoots.map(configRoot => ({
    task: async context => {
      try {
        const configs = await (0, _config.parseTelemetryRC)(configRoot);
        configs.forEach(config => {
          context.roots.push({
            config
          });
        });
      } catch (err) {
        const {
          reporter
        } = context;
        const reporterWithContext = reporter.withContext({
          name: configRoot
        });
        reporterWithContext.report(err);
        throw reporter;
      }
    },
    title: `Parsing configs in ${configRoot}`
  }));
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfY29uZmlnIiwicmVxdWlyZSIsInBhcnNlQ29uZmlnc1Rhc2siLCJvcGVuc2VhcmNoRGFzaGJvYXJkc1Jvb3QiLCJwcm9jZXNzIiwiY3dkIiwiY29uZmlnUm9vdHMiLCJtYXAiLCJjb25maWdSb290IiwidGFzayIsImNvbnRleHQiLCJjb25maWdzIiwicGFyc2VUZWxlbWV0cnlSQyIsImZvckVhY2giLCJjb25maWciLCJyb290cyIsInB1c2giLCJlcnIiLCJyZXBvcnRlciIsInJlcG9ydGVyV2l0aENvbnRleHQiLCJ3aXRoQ29udGV4dCIsIm5hbWUiLCJyZXBvcnQiLCJ0aXRsZSJdLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NyYy90b29scy90YXNrcy9wYXJzZV9jb25maWdzX3Rhc2sudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgKiBhcyBwYXRoIGZyb20gJ3BhdGgnO1xuaW1wb3J0IHsgcGFyc2VUZWxlbWV0cnlSQyB9IGZyb20gJy4uL2NvbmZpZyc7XG5pbXBvcnQgeyBUYXNrQ29udGV4dCB9IGZyb20gJy4vdGFza19jb250ZXh0JztcblxuZXhwb3J0IGZ1bmN0aW9uIHBhcnNlQ29uZmlnc1Rhc2soKSB7XG4gIGNvbnN0IG9wZW5zZWFyY2hEYXNoYm9hcmRzUm9vdCA9IHByb2Nlc3MuY3dkKCk7XG5cbiAgY29uc3QgY29uZmlnUm9vdHMgPSBbb3BlbnNlYXJjaERhc2hib2FyZHNSb290XTtcblxuICByZXR1cm4gY29uZmlnUm9vdHMubWFwKChjb25maWdSb290KSA9PiAoe1xuICAgIHRhc2s6IGFzeW5jIChjb250ZXh0OiBUYXNrQ29udGV4dCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgY29uc3QgY29uZmlncyA9IGF3YWl0IHBhcnNlVGVsZW1ldHJ5UkMoY29uZmlnUm9vdCk7XG4gICAgICAgIGNvbmZpZ3MuZm9yRWFjaCgoY29uZmlnKSA9PiB7XG4gICAgICAgICAgY29udGV4dC5yb290cy5wdXNoKHsgY29uZmlnIH0pO1xuICAgICAgICB9KTtcbiAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICBjb25zdCB7IHJlcG9ydGVyIH0gPSBjb250ZXh0O1xuICAgICAgICBjb25zdCByZXBvcnRlcldpdGhDb250ZXh0ID0gcmVwb3J0ZXIud2l0aENvbnRleHQoeyBuYW1lOiBjb25maWdSb290IH0pO1xuICAgICAgICByZXBvcnRlcldpdGhDb250ZXh0LnJlcG9ydChlcnIpO1xuICAgICAgICB0aHJvdyByZXBvcnRlcjtcbiAgICAgIH1cbiAgICB9LFxuICAgIHRpdGxlOiBgUGFyc2luZyBjb25maWdzIGluICR7Y29uZmlnUm9vdH1gLFxuICB9KSk7XG59XG4iXSwibWFwcGluZ3MiOiI7Ozs7OztBQStCQSxJQUFBQSxPQUFBLEdBQUFDLE9BQUE7QUEvQkE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQU1PLFNBQVNDLGdCQUFnQkEsQ0FBQSxFQUFHO0VBQ2pDLE1BQU1DLHdCQUF3QixHQUFHQyxPQUFPLENBQUNDLEdBQUcsQ0FBQyxDQUFDO0VBRTlDLE1BQU1DLFdBQVcsR0FBRyxDQUFDSCx3QkFBd0IsQ0FBQztFQUU5QyxPQUFPRyxXQUFXLENBQUNDLEdBQUcsQ0FBRUMsVUFBVSxLQUFNO0lBQ3RDQyxJQUFJLEVBQUUsTUFBT0MsT0FBb0IsSUFBSztNQUNwQyxJQUFJO1FBQ0YsTUFBTUMsT0FBTyxHQUFHLE1BQU0sSUFBQUMsd0JBQWdCLEVBQUNKLFVBQVUsQ0FBQztRQUNsREcsT0FBTyxDQUFDRSxPQUFPLENBQUVDLE1BQU0sSUFBSztVQUMxQkosT0FBTyxDQUFDSyxLQUFLLENBQUNDLElBQUksQ0FBQztZQUFFRjtVQUFPLENBQUMsQ0FBQztRQUNoQyxDQUFDLENBQUM7TUFDSixDQUFDLENBQUMsT0FBT0csR0FBRyxFQUFFO1FBQ1osTUFBTTtVQUFFQztRQUFTLENBQUMsR0FBR1IsT0FBTztRQUM1QixNQUFNUyxtQkFBbUIsR0FBR0QsUUFBUSxDQUFDRSxXQUFXLENBQUM7VUFBRUMsSUFBSSxFQUFFYjtRQUFXLENBQUMsQ0FBQztRQUN0RVcsbUJBQW1CLENBQUNHLE1BQU0sQ0FBQ0wsR0FBRyxDQUFDO1FBQy9CLE1BQU1DLFFBQVE7TUFDaEI7SUFDRixDQUFDO0lBQ0RLLEtBQUssRUFBRyxzQkFBcUJmLFVBQVc7RUFDMUMsQ0FBQyxDQUFDLENBQUM7QUFDTCJ9