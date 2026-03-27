"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.formats = void 0;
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
 * Default format options used for "en" locale.
 * These are used when constructing the internal Intl.NumberFormat
 * (`number` formatter) and Intl.DateTimeFormat (`date` and `time` formatters) instances.
 * The value of each parameter of `number` formatter is options object which is
 * described in `options` section of [NumberFormat constructor].
 * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat}
 * The value of each parameter of `date` and `time` formatters is options object which is
 * described in `options` section of [DateTimeFormat constructor].
 * {@link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/DateTimeFormat}
 */
const formats = exports.formats = {
  number: {
    currency: {
      style: 'currency'
    },
    percent: {
      style: 'percent'
    }
  },
  date: {
    short: {
      month: 'numeric',
      day: 'numeric',
      year: '2-digit'
    },
    medium: {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    },
    long: {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    },
    full: {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    }
  },
  time: {
    short: {
      hour: 'numeric',
      minute: 'numeric'
    },
    medium: {
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric'
    },
    long: {
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      timeZoneName: 'short'
    },
    full: {
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      timeZoneName: 'short'
    }
  },
  relative: {
    years: {
      units: 'year'
    },
    months: {
      units: 'month'
    },
    days: {
      units: 'day'
    },
    hours: {
      units: 'hour'
    },
    minutes: {
      units: 'minute'
    },
    seconds: {
      units: 'second'
    }
  }
};
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJmb3JtYXRzIiwiZXhwb3J0cyIsIm51bWJlciIsImN1cnJlbmN5Iiwic3R5bGUiLCJwZXJjZW50IiwiZGF0ZSIsInNob3J0IiwibW9udGgiLCJkYXkiLCJ5ZWFyIiwibWVkaXVtIiwibG9uZyIsImZ1bGwiLCJ3ZWVrZGF5IiwidGltZSIsImhvdXIiLCJtaW51dGUiLCJzZWNvbmQiLCJ0aW1lWm9uZU5hbWUiLCJyZWxhdGl2ZSIsInllYXJzIiwidW5pdHMiLCJtb250aHMiLCJkYXlzIiwiaG91cnMiLCJtaW51dGVzIiwic2Vjb25kcyJdLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NyYy9jb3JlL2Zvcm1hdHMudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG4vKipcbiAqIERlZmF1bHQgZm9ybWF0IG9wdGlvbnMgdXNlZCBmb3IgXCJlblwiIGxvY2FsZS5cbiAqIFRoZXNlIGFyZSB1c2VkIHdoZW4gY29uc3RydWN0aW5nIHRoZSBpbnRlcm5hbCBJbnRsLk51bWJlckZvcm1hdFxuICogKGBudW1iZXJgIGZvcm1hdHRlcikgYW5kIEludGwuRGF0ZVRpbWVGb3JtYXQgKGBkYXRlYCBhbmQgYHRpbWVgIGZvcm1hdHRlcnMpIGluc3RhbmNlcy5cbiAqIFRoZSB2YWx1ZSBvZiBlYWNoIHBhcmFtZXRlciBvZiBgbnVtYmVyYCBmb3JtYXR0ZXIgaXMgb3B0aW9ucyBvYmplY3Qgd2hpY2ggaXNcbiAqIGRlc2NyaWJlZCBpbiBgb3B0aW9uc2Agc2VjdGlvbiBvZiBbTnVtYmVyRm9ybWF0IGNvbnN0cnVjdG9yXS5cbiAqIHtAbGluayBodHRwczovL2RldmVsb3Blci5tb3ppbGxhLm9yZy9lbi1VUy9kb2NzL1dlYi9KYXZhU2NyaXB0L1JlZmVyZW5jZS9HbG9iYWxfT2JqZWN0cy9OdW1iZXJGb3JtYXR9XG4gKiBUaGUgdmFsdWUgb2YgZWFjaCBwYXJhbWV0ZXIgb2YgYGRhdGVgIGFuZCBgdGltZWAgZm9ybWF0dGVycyBpcyBvcHRpb25zIG9iamVjdCB3aGljaCBpc1xuICogZGVzY3JpYmVkIGluIGBvcHRpb25zYCBzZWN0aW9uIG9mIFtEYXRlVGltZUZvcm1hdCBjb25zdHJ1Y3Rvcl0uXG4gKiB7QGxpbmsgaHR0cHM6Ly9kZXZlbG9wZXIubW96aWxsYS5vcmcvZW4tVVMvZG9jcy9XZWIvSmF2YVNjcmlwdC9SZWZlcmVuY2UvR2xvYmFsX09iamVjdHMvRGF0ZVRpbWVGb3JtYXR9XG4gKi9cbmV4cG9ydCBjb25zdCBmb3JtYXRzOiBGb3JtYXRzID0ge1xuICBudW1iZXI6IHtcbiAgICBjdXJyZW5jeToge1xuICAgICAgc3R5bGU6ICdjdXJyZW5jeScsXG4gICAgfSxcbiAgICBwZXJjZW50OiB7XG4gICAgICBzdHlsZTogJ3BlcmNlbnQnLFxuICAgIH0sXG4gIH0sXG4gIGRhdGU6IHtcbiAgICBzaG9ydDoge1xuICAgICAgbW9udGg6ICdudW1lcmljJyxcbiAgICAgIGRheTogJ251bWVyaWMnLFxuICAgICAgeWVhcjogJzItZGlnaXQnLFxuICAgIH0sXG4gICAgbWVkaXVtOiB7XG4gICAgICBtb250aDogJ3Nob3J0JyxcbiAgICAgIGRheTogJ251bWVyaWMnLFxuICAgICAgeWVhcjogJ251bWVyaWMnLFxuICAgIH0sXG4gICAgbG9uZzoge1xuICAgICAgbW9udGg6ICdsb25nJyxcbiAgICAgIGRheTogJ251bWVyaWMnLFxuICAgICAgeWVhcjogJ251bWVyaWMnLFxuICAgIH0sXG4gICAgZnVsbDoge1xuICAgICAgd2Vla2RheTogJ2xvbmcnLFxuICAgICAgbW9udGg6ICdsb25nJyxcbiAgICAgIGRheTogJ251bWVyaWMnLFxuICAgICAgeWVhcjogJ251bWVyaWMnLFxuICAgIH0sXG4gIH0sXG4gIHRpbWU6IHtcbiAgICBzaG9ydDoge1xuICAgICAgaG91cjogJ251bWVyaWMnLFxuICAgICAgbWludXRlOiAnbnVtZXJpYycsXG4gICAgfSxcbiAgICBtZWRpdW06IHtcbiAgICAgIGhvdXI6ICdudW1lcmljJyxcbiAgICAgIG1pbnV0ZTogJ251bWVyaWMnLFxuICAgICAgc2Vjb25kOiAnbnVtZXJpYycsXG4gICAgfSxcbiAgICBsb25nOiB7XG4gICAgICBob3VyOiAnbnVtZXJpYycsXG4gICAgICBtaW51dGU6ICdudW1lcmljJyxcbiAgICAgIHNlY29uZDogJ251bWVyaWMnLFxuICAgICAgdGltZVpvbmVOYW1lOiAnc2hvcnQnLFxuICAgIH0sXG4gICAgZnVsbDoge1xuICAgICAgaG91cjogJ251bWVyaWMnLFxuICAgICAgbWludXRlOiAnbnVtZXJpYycsXG4gICAgICBzZWNvbmQ6ICdudW1lcmljJyxcbiAgICAgIHRpbWVab25lTmFtZTogJ3Nob3J0JyxcbiAgICB9LFxuICB9LFxuICByZWxhdGl2ZToge1xuICAgIHllYXJzOiB7XG4gICAgICB1bml0czogJ3llYXInLFxuICAgIH0sXG4gICAgbW9udGhzOiB7XG4gICAgICB1bml0czogJ21vbnRoJyxcbiAgICB9LFxuICAgIGRheXM6IHtcbiAgICAgIHVuaXRzOiAnZGF5JyxcbiAgICB9LFxuICAgIGhvdXJzOiB7XG4gICAgICB1bml0czogJ2hvdXInLFxuICAgIH0sXG4gICAgbWludXRlczoge1xuICAgICAgdW5pdHM6ICdtaW51dGUnLFxuICAgIH0sXG4gICAgc2Vjb25kczoge1xuICAgICAgdW5pdHM6ICdzZWNvbmQnLFxuICAgIH0sXG4gIH0sXG59O1xuXG5pbnRlcmZhY2UgTnVtYmVyRm9ybWF0T3B0aW9uczxUU3R5bGUgZXh0ZW5kcyBzdHJpbmc+IGV4dGVuZHMgSW50bC5OdW1iZXJGb3JtYXRPcHRpb25zIHtcbiAgc3R5bGU/OiBUU3R5bGU7XG4gIGxvY2FsZU1hdGNoZXI/OiAnbG9va3VwJyB8ICdiZXN0IGZpdCc7XG4gIGN1cnJlbmN5RGlzcGxheT86ICdzeW1ib2wnIHwgJ2NvZGUnIHwgJ25hbWUnO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEZvcm1hdHMge1xuICBudW1iZXI/OiBQYXJ0aWFsPHtcbiAgICBba2V5OiBzdHJpbmddOiBOdW1iZXJGb3JtYXRPcHRpb25zPCdjdXJyZW5jeScgfCAncGVyY2VudCcgfCAnZGVjaW1hbCc+O1xuICAgIGN1cnJlbmN5OiBOdW1iZXJGb3JtYXRPcHRpb25zPCdjdXJyZW5jeSc+O1xuICAgIHBlcmNlbnQ6IE51bWJlckZvcm1hdE9wdGlvbnM8J3BlcmNlbnQnPjtcbiAgfT47XG4gIGRhdGU/OiBQYXJ0aWFsPHtcbiAgICBba2V5OiBzdHJpbmddOiBEYXRlVGltZUZvcm1hdE9wdGlvbnM7XG4gICAgc2hvcnQ6IERhdGVUaW1lRm9ybWF0T3B0aW9ucztcbiAgICBtZWRpdW06IERhdGVUaW1lRm9ybWF0T3B0aW9ucztcbiAgICBsb25nOiBEYXRlVGltZUZvcm1hdE9wdGlvbnM7XG4gICAgZnVsbDogRGF0ZVRpbWVGb3JtYXRPcHRpb25zO1xuICB9PjtcbiAgdGltZT86IFBhcnRpYWw8e1xuICAgIFtrZXk6IHN0cmluZ106IERhdGVUaW1lRm9ybWF0T3B0aW9ucztcbiAgICBzaG9ydDogRGF0ZVRpbWVGb3JtYXRPcHRpb25zO1xuICAgIG1lZGl1bTogRGF0ZVRpbWVGb3JtYXRPcHRpb25zO1xuICAgIGxvbmc6IERhdGVUaW1lRm9ybWF0T3B0aW9ucztcbiAgICBmdWxsOiBEYXRlVGltZUZvcm1hdE9wdGlvbnM7XG4gIH0+O1xuICByZWxhdGl2ZT86IFBhcnRpYWw8e1xuICAgIFtrZXk6IHN0cmluZ106IHtcbiAgICAgIHN0eWxlPzogJ251bWVyaWMnIHwgJ2Jlc3QgZml0JztcbiAgICAgIHVuaXRzOiAneWVhcicgfCAnbW9udGgnIHwgJ2RheScgfCAnaG91cicgfCAnbWludXRlJyB8ICdzZWNvbmQnO1xuICAgIH07XG4gIH0+O1xufVxuXG5pbnRlcmZhY2UgRGF0ZVRpbWVGb3JtYXRPcHRpb25zIGV4dGVuZHMgSW50bC5EYXRlVGltZUZvcm1hdE9wdGlvbnMge1xuICB3ZWVrZGF5PzogJ25hcnJvdycgfCAnc2hvcnQnIHwgJ2xvbmcnO1xuICBlcmE/OiAnbmFycm93JyB8ICdzaG9ydCcgfCAnbG9uZyc7XG4gIHllYXI/OiAnbnVtZXJpYycgfCAnMi1kaWdpdCc7XG4gIG1vbnRoPzogJ251bWVyaWMnIHwgJzItZGlnaXQnIHwgJ25hcnJvdycgfCAnc2hvcnQnIHwgJ2xvbmcnO1xuICBkYXk/OiAnbnVtZXJpYycgfCAnMi1kaWdpdCc7XG4gIGhvdXI/OiAnbnVtZXJpYycgfCAnMi1kaWdpdCc7XG4gIG1pbnV0ZT86ICdudW1lcmljJyB8ICcyLWRpZ2l0JztcbiAgc2Vjb25kPzogJ251bWVyaWMnIHwgJzItZGlnaXQnO1xuICB0aW1lWm9uZU5hbWU/OiAnc2hvcnQnIHwgJ2xvbmcnO1xufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7QUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNPLE1BQU1BLE9BQWdCLEdBQUFDLE9BQUEsQ0FBQUQsT0FBQSxHQUFHO0VBQzlCRSxNQUFNLEVBQUU7SUFDTkMsUUFBUSxFQUFFO01BQ1JDLEtBQUssRUFBRTtJQUNULENBQUM7SUFDREMsT0FBTyxFQUFFO01BQ1BELEtBQUssRUFBRTtJQUNUO0VBQ0YsQ0FBQztFQUNERSxJQUFJLEVBQUU7SUFDSkMsS0FBSyxFQUFFO01BQ0xDLEtBQUssRUFBRSxTQUFTO01BQ2hCQyxHQUFHLEVBQUUsU0FBUztNQUNkQyxJQUFJLEVBQUU7SUFDUixDQUFDO0lBQ0RDLE1BQU0sRUFBRTtNQUNOSCxLQUFLLEVBQUUsT0FBTztNQUNkQyxHQUFHLEVBQUUsU0FBUztNQUNkQyxJQUFJLEVBQUU7SUFDUixDQUFDO0lBQ0RFLElBQUksRUFBRTtNQUNKSixLQUFLLEVBQUUsTUFBTTtNQUNiQyxHQUFHLEVBQUUsU0FBUztNQUNkQyxJQUFJLEVBQUU7SUFDUixDQUFDO0lBQ0RHLElBQUksRUFBRTtNQUNKQyxPQUFPLEVBQUUsTUFBTTtNQUNmTixLQUFLLEVBQUUsTUFBTTtNQUNiQyxHQUFHLEVBQUUsU0FBUztNQUNkQyxJQUFJLEVBQUU7SUFDUjtFQUNGLENBQUM7RUFDREssSUFBSSxFQUFFO0lBQ0pSLEtBQUssRUFBRTtNQUNMUyxJQUFJLEVBQUUsU0FBUztNQUNmQyxNQUFNLEVBQUU7SUFDVixDQUFDO0lBQ0ROLE1BQU0sRUFBRTtNQUNOSyxJQUFJLEVBQUUsU0FBUztNQUNmQyxNQUFNLEVBQUUsU0FBUztNQUNqQkMsTUFBTSxFQUFFO0lBQ1YsQ0FBQztJQUNETixJQUFJLEVBQUU7TUFDSkksSUFBSSxFQUFFLFNBQVM7TUFDZkMsTUFBTSxFQUFFLFNBQVM7TUFDakJDLE1BQU0sRUFBRSxTQUFTO01BQ2pCQyxZQUFZLEVBQUU7SUFDaEIsQ0FBQztJQUNETixJQUFJLEVBQUU7TUFDSkcsSUFBSSxFQUFFLFNBQVM7TUFDZkMsTUFBTSxFQUFFLFNBQVM7TUFDakJDLE1BQU0sRUFBRSxTQUFTO01BQ2pCQyxZQUFZLEVBQUU7SUFDaEI7RUFDRixDQUFDO0VBQ0RDLFFBQVEsRUFBRTtJQUNSQyxLQUFLLEVBQUU7TUFDTEMsS0FBSyxFQUFFO0lBQ1QsQ0FBQztJQUNEQyxNQUFNLEVBQUU7TUFDTkQsS0FBSyxFQUFFO0lBQ1QsQ0FBQztJQUNERSxJQUFJLEVBQUU7TUFDSkYsS0FBSyxFQUFFO0lBQ1QsQ0FBQztJQUNERyxLQUFLLEVBQUU7TUFDTEgsS0FBSyxFQUFFO0lBQ1QsQ0FBQztJQUNESSxPQUFPLEVBQUU7TUFDUEosS0FBSyxFQUFFO0lBQ1QsQ0FBQztJQUNESyxPQUFPLEVBQUU7TUFDUEwsS0FBSyxFQUFFO0lBQ1Q7RUFDRjtBQUNGLENBQUMifQ==