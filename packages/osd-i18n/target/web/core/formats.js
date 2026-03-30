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
export var formats = {
  number: {
    currency: {
      style: 'currency'
    },
    percent: {
      style: 'percent'
    }
  },
  date: {
    "short": {
      month: 'numeric',
      day: 'numeric',
      year: '2-digit'
    },
    medium: {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    },
    "long": {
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
    "short": {
      hour: 'numeric',
      minute: 'numeric'
    },
    medium: {
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric'
    },
    "long": {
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJmb3JtYXRzIiwibnVtYmVyIiwiY3VycmVuY3kiLCJzdHlsZSIsInBlcmNlbnQiLCJkYXRlIiwibW9udGgiLCJkYXkiLCJ5ZWFyIiwibWVkaXVtIiwiZnVsbCIsIndlZWtkYXkiLCJ0aW1lIiwiaG91ciIsIm1pbnV0ZSIsInNlY29uZCIsInRpbWVab25lTmFtZSIsInJlbGF0aXZlIiwieWVhcnMiLCJ1bml0cyIsIm1vbnRocyIsImRheXMiLCJob3VycyIsIm1pbnV0ZXMiLCJzZWNvbmRzIl0sInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL2NvcmUvZm9ybWF0cy50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbi8qKlxuICogRGVmYXVsdCBmb3JtYXQgb3B0aW9ucyB1c2VkIGZvciBcImVuXCIgbG9jYWxlLlxuICogVGhlc2UgYXJlIHVzZWQgd2hlbiBjb25zdHJ1Y3RpbmcgdGhlIGludGVybmFsIEludGwuTnVtYmVyRm9ybWF0XG4gKiAoYG51bWJlcmAgZm9ybWF0dGVyKSBhbmQgSW50bC5EYXRlVGltZUZvcm1hdCAoYGRhdGVgIGFuZCBgdGltZWAgZm9ybWF0dGVycykgaW5zdGFuY2VzLlxuICogVGhlIHZhbHVlIG9mIGVhY2ggcGFyYW1ldGVyIG9mIGBudW1iZXJgIGZvcm1hdHRlciBpcyBvcHRpb25zIG9iamVjdCB3aGljaCBpc1xuICogZGVzY3JpYmVkIGluIGBvcHRpb25zYCBzZWN0aW9uIG9mIFtOdW1iZXJGb3JtYXQgY29uc3RydWN0b3JdLlxuICoge0BsaW5rIGh0dHBzOi8vZGV2ZWxvcGVyLm1vemlsbGEub3JnL2VuLVVTL2RvY3MvV2ViL0phdmFTY3JpcHQvUmVmZXJlbmNlL0dsb2JhbF9PYmplY3RzL051bWJlckZvcm1hdH1cbiAqIFRoZSB2YWx1ZSBvZiBlYWNoIHBhcmFtZXRlciBvZiBgZGF0ZWAgYW5kIGB0aW1lYCBmb3JtYXR0ZXJzIGlzIG9wdGlvbnMgb2JqZWN0IHdoaWNoIGlzXG4gKiBkZXNjcmliZWQgaW4gYG9wdGlvbnNgIHNlY3Rpb24gb2YgW0RhdGVUaW1lRm9ybWF0IGNvbnN0cnVjdG9yXS5cbiAqIHtAbGluayBodHRwczovL2RldmVsb3Blci5tb3ppbGxhLm9yZy9lbi1VUy9kb2NzL1dlYi9KYXZhU2NyaXB0L1JlZmVyZW5jZS9HbG9iYWxfT2JqZWN0cy9EYXRlVGltZUZvcm1hdH1cbiAqL1xuZXhwb3J0IGNvbnN0IGZvcm1hdHM6IEZvcm1hdHMgPSB7XG4gIG51bWJlcjoge1xuICAgIGN1cnJlbmN5OiB7XG4gICAgICBzdHlsZTogJ2N1cnJlbmN5JyxcbiAgICB9LFxuICAgIHBlcmNlbnQ6IHtcbiAgICAgIHN0eWxlOiAncGVyY2VudCcsXG4gICAgfSxcbiAgfSxcbiAgZGF0ZToge1xuICAgIHNob3J0OiB7XG4gICAgICBtb250aDogJ251bWVyaWMnLFxuICAgICAgZGF5OiAnbnVtZXJpYycsXG4gICAgICB5ZWFyOiAnMi1kaWdpdCcsXG4gICAgfSxcbiAgICBtZWRpdW06IHtcbiAgICAgIG1vbnRoOiAnc2hvcnQnLFxuICAgICAgZGF5OiAnbnVtZXJpYycsXG4gICAgICB5ZWFyOiAnbnVtZXJpYycsXG4gICAgfSxcbiAgICBsb25nOiB7XG4gICAgICBtb250aDogJ2xvbmcnLFxuICAgICAgZGF5OiAnbnVtZXJpYycsXG4gICAgICB5ZWFyOiAnbnVtZXJpYycsXG4gICAgfSxcbiAgICBmdWxsOiB7XG4gICAgICB3ZWVrZGF5OiAnbG9uZycsXG4gICAgICBtb250aDogJ2xvbmcnLFxuICAgICAgZGF5OiAnbnVtZXJpYycsXG4gICAgICB5ZWFyOiAnbnVtZXJpYycsXG4gICAgfSxcbiAgfSxcbiAgdGltZToge1xuICAgIHNob3J0OiB7XG4gICAgICBob3VyOiAnbnVtZXJpYycsXG4gICAgICBtaW51dGU6ICdudW1lcmljJyxcbiAgICB9LFxuICAgIG1lZGl1bToge1xuICAgICAgaG91cjogJ251bWVyaWMnLFxuICAgICAgbWludXRlOiAnbnVtZXJpYycsXG4gICAgICBzZWNvbmQ6ICdudW1lcmljJyxcbiAgICB9LFxuICAgIGxvbmc6IHtcbiAgICAgIGhvdXI6ICdudW1lcmljJyxcbiAgICAgIG1pbnV0ZTogJ251bWVyaWMnLFxuICAgICAgc2Vjb25kOiAnbnVtZXJpYycsXG4gICAgICB0aW1lWm9uZU5hbWU6ICdzaG9ydCcsXG4gICAgfSxcbiAgICBmdWxsOiB7XG4gICAgICBob3VyOiAnbnVtZXJpYycsXG4gICAgICBtaW51dGU6ICdudW1lcmljJyxcbiAgICAgIHNlY29uZDogJ251bWVyaWMnLFxuICAgICAgdGltZVpvbmVOYW1lOiAnc2hvcnQnLFxuICAgIH0sXG4gIH0sXG4gIHJlbGF0aXZlOiB7XG4gICAgeWVhcnM6IHtcbiAgICAgIHVuaXRzOiAneWVhcicsXG4gICAgfSxcbiAgICBtb250aHM6IHtcbiAgICAgIHVuaXRzOiAnbW9udGgnLFxuICAgIH0sXG4gICAgZGF5czoge1xuICAgICAgdW5pdHM6ICdkYXknLFxuICAgIH0sXG4gICAgaG91cnM6IHtcbiAgICAgIHVuaXRzOiAnaG91cicsXG4gICAgfSxcbiAgICBtaW51dGVzOiB7XG4gICAgICB1bml0czogJ21pbnV0ZScsXG4gICAgfSxcbiAgICBzZWNvbmRzOiB7XG4gICAgICB1bml0czogJ3NlY29uZCcsXG4gICAgfSxcbiAgfSxcbn07XG5cbmludGVyZmFjZSBOdW1iZXJGb3JtYXRPcHRpb25zPFRTdHlsZSBleHRlbmRzIHN0cmluZz4gZXh0ZW5kcyBJbnRsLk51bWJlckZvcm1hdE9wdGlvbnMge1xuICBzdHlsZT86IFRTdHlsZTtcbiAgbG9jYWxlTWF0Y2hlcj86ICdsb29rdXAnIHwgJ2Jlc3QgZml0JztcbiAgY3VycmVuY3lEaXNwbGF5PzogJ3N5bWJvbCcgfCAnY29kZScgfCAnbmFtZSc7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgRm9ybWF0cyB7XG4gIG51bWJlcj86IFBhcnRpYWw8e1xuICAgIFtrZXk6IHN0cmluZ106IE51bWJlckZvcm1hdE9wdGlvbnM8J2N1cnJlbmN5JyB8ICdwZXJjZW50JyB8ICdkZWNpbWFsJz47XG4gICAgY3VycmVuY3k6IE51bWJlckZvcm1hdE9wdGlvbnM8J2N1cnJlbmN5Jz47XG4gICAgcGVyY2VudDogTnVtYmVyRm9ybWF0T3B0aW9uczwncGVyY2VudCc+O1xuICB9PjtcbiAgZGF0ZT86IFBhcnRpYWw8e1xuICAgIFtrZXk6IHN0cmluZ106IERhdGVUaW1lRm9ybWF0T3B0aW9ucztcbiAgICBzaG9ydDogRGF0ZVRpbWVGb3JtYXRPcHRpb25zO1xuICAgIG1lZGl1bTogRGF0ZVRpbWVGb3JtYXRPcHRpb25zO1xuICAgIGxvbmc6IERhdGVUaW1lRm9ybWF0T3B0aW9ucztcbiAgICBmdWxsOiBEYXRlVGltZUZvcm1hdE9wdGlvbnM7XG4gIH0+O1xuICB0aW1lPzogUGFydGlhbDx7XG4gICAgW2tleTogc3RyaW5nXTogRGF0ZVRpbWVGb3JtYXRPcHRpb25zO1xuICAgIHNob3J0OiBEYXRlVGltZUZvcm1hdE9wdGlvbnM7XG4gICAgbWVkaXVtOiBEYXRlVGltZUZvcm1hdE9wdGlvbnM7XG4gICAgbG9uZzogRGF0ZVRpbWVGb3JtYXRPcHRpb25zO1xuICAgIGZ1bGw6IERhdGVUaW1lRm9ybWF0T3B0aW9ucztcbiAgfT47XG4gIHJlbGF0aXZlPzogUGFydGlhbDx7XG4gICAgW2tleTogc3RyaW5nXToge1xuICAgICAgc3R5bGU/OiAnbnVtZXJpYycgfCAnYmVzdCBmaXQnO1xuICAgICAgdW5pdHM6ICd5ZWFyJyB8ICdtb250aCcgfCAnZGF5JyB8ICdob3VyJyB8ICdtaW51dGUnIHwgJ3NlY29uZCc7XG4gICAgfTtcbiAgfT47XG59XG5cbmludGVyZmFjZSBEYXRlVGltZUZvcm1hdE9wdGlvbnMgZXh0ZW5kcyBJbnRsLkRhdGVUaW1lRm9ybWF0T3B0aW9ucyB7XG4gIHdlZWtkYXk/OiAnbmFycm93JyB8ICdzaG9ydCcgfCAnbG9uZyc7XG4gIGVyYT86ICduYXJyb3cnIHwgJ3Nob3J0JyB8ICdsb25nJztcbiAgeWVhcj86ICdudW1lcmljJyB8ICcyLWRpZ2l0JztcbiAgbW9udGg/OiAnbnVtZXJpYycgfCAnMi1kaWdpdCcgfCAnbmFycm93JyB8ICdzaG9ydCcgfCAnbG9uZyc7XG4gIGRheT86ICdudW1lcmljJyB8ICcyLWRpZ2l0JztcbiAgaG91cj86ICdudW1lcmljJyB8ICcyLWRpZ2l0JztcbiAgbWludXRlPzogJ251bWVyaWMnIHwgJzItZGlnaXQnO1xuICBzZWNvbmQ/OiAnbnVtZXJpYycgfCAnMi1kaWdpdCc7XG4gIHRpbWVab25lTmFtZT86ICdzaG9ydCcgfCAnbG9uZyc7XG59XG4iXSwibWFwcGluZ3MiOiJBQUFBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsT0FBTyxJQUFNQSxPQUFnQixHQUFHO0VBQzlCQyxNQUFNLEVBQUU7SUFDTkMsUUFBUSxFQUFFO01BQ1JDLEtBQUssRUFBRTtJQUNULENBQUM7SUFDREMsT0FBTyxFQUFFO01BQ1BELEtBQUssRUFBRTtJQUNUO0VBQ0YsQ0FBQztFQUNERSxJQUFJLEVBQUU7SUFDSixTQUFPO01BQ0xDLEtBQUssRUFBRSxTQUFTO01BQ2hCQyxHQUFHLEVBQUUsU0FBUztNQUNkQyxJQUFJLEVBQUU7SUFDUixDQUFDO0lBQ0RDLE1BQU0sRUFBRTtNQUNOSCxLQUFLLEVBQUUsT0FBTztNQUNkQyxHQUFHLEVBQUUsU0FBUztNQUNkQyxJQUFJLEVBQUU7SUFDUixDQUFDO0lBQ0QsUUFBTTtNQUNKRixLQUFLLEVBQUUsTUFBTTtNQUNiQyxHQUFHLEVBQUUsU0FBUztNQUNkQyxJQUFJLEVBQUU7SUFDUixDQUFDO0lBQ0RFLElBQUksRUFBRTtNQUNKQyxPQUFPLEVBQUUsTUFBTTtNQUNmTCxLQUFLLEVBQUUsTUFBTTtNQUNiQyxHQUFHLEVBQUUsU0FBUztNQUNkQyxJQUFJLEVBQUU7SUFDUjtFQUNGLENBQUM7RUFDREksSUFBSSxFQUFFO0lBQ0osU0FBTztNQUNMQyxJQUFJLEVBQUUsU0FBUztNQUNmQyxNQUFNLEVBQUU7SUFDVixDQUFDO0lBQ0RMLE1BQU0sRUFBRTtNQUNOSSxJQUFJLEVBQUUsU0FBUztNQUNmQyxNQUFNLEVBQUUsU0FBUztNQUNqQkMsTUFBTSxFQUFFO0lBQ1YsQ0FBQztJQUNELFFBQU07TUFDSkYsSUFBSSxFQUFFLFNBQVM7TUFDZkMsTUFBTSxFQUFFLFNBQVM7TUFDakJDLE1BQU0sRUFBRSxTQUFTO01BQ2pCQyxZQUFZLEVBQUU7SUFDaEIsQ0FBQztJQUNETixJQUFJLEVBQUU7TUFDSkcsSUFBSSxFQUFFLFNBQVM7TUFDZkMsTUFBTSxFQUFFLFNBQVM7TUFDakJDLE1BQU0sRUFBRSxTQUFTO01BQ2pCQyxZQUFZLEVBQUU7SUFDaEI7RUFDRixDQUFDO0VBQ0RDLFFBQVEsRUFBRTtJQUNSQyxLQUFLLEVBQUU7TUFDTEMsS0FBSyxFQUFFO0lBQ1QsQ0FBQztJQUNEQyxNQUFNLEVBQUU7TUFDTkQsS0FBSyxFQUFFO0lBQ1QsQ0FBQztJQUNERSxJQUFJLEVBQUU7TUFDSkYsS0FBSyxFQUFFO0lBQ1QsQ0FBQztJQUNERyxLQUFLLEVBQUU7TUFDTEgsS0FBSyxFQUFFO0lBQ1QsQ0FBQztJQUNESSxPQUFPLEVBQUU7TUFDUEosS0FBSyxFQUFFO0lBQ1QsQ0FBQztJQUNESyxPQUFPLEVBQUU7TUFDUEwsS0FBSyxFQUFFO0lBQ1Q7RUFDRjtBQUNGLENBQUMifQ==