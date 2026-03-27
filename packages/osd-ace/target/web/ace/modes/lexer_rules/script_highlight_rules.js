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

import ace from 'brace';
const oop = ace.acequire('ace/lib/oop');
const {
  TextHighlightRules
} = ace.acequire('ace/mode/text_highlight_rules');
const painlessKeywords = 'def|int|long|byte|String|float|double|char|null|if|else|while|do|for|continue|break|new|try|catch|throw|this|instanceof|return|ctx';
export function ScriptHighlightRules() {
  this.name = 'ScriptHighlightRules';
  this.$rules = {
    start: [{
      token: 'script.comment',
      regex: '\\/\\/.*$'
    }, {
      token: 'script.string.regexp',
      regex: '[/](?:(?:\\[(?:\\\\]|[^\\]])+\\])|(?:\\\\/|[^\\]/]))*[/]\\w*\\s*(?=[).,;]|$)'
    }, {
      token: 'script.string',
      // single line
      regex: "['](?:(?:\\\\.)|(?:[^'\\\\]))*?[']"
    }, {
      token: 'script.constant.numeric',
      // hex
      regex: '0[xX][0-9a-fA-F]+\\b'
    }, {
      token: 'script.constant.numeric',
      // float
      regex: '[+-]?\\d+(?:(?:\\.\\d*)?(?:[eE][+-]?\\d+)?)?\\b'
    }, {
      token: 'script.constant.language.boolean',
      regex: '(?:true|false)\\b'
    }, {
      token: 'script.keyword',
      regex: painlessKeywords
    }, {
      token: 'script.text',
      regex: '[a-zA-Z_$][a-zA-Z0-9_$]*\\b'
    }, {
      token: 'script.keyword.operator',
      regex: '\\?\\.|\\*\\.|=~|==~|!|%|&|\\*|\\-\\-|\\-|\\+\\+|\\+|~|===|==|=|!=|!==|<=|>=|<<=|>>=|>>>=|<>|<|>|->|!|&&|\\|\\||\\?\\:|\\*=|%=|\\+=|\\-=|&=|\\^=|\\b(?:in|instanceof|new|typeof|void)'
    }, {
      token: 'script.lparen',
      regex: '[[({]'
    }, {
      token: 'script.rparen',
      regex: '[\\])}]'
    }, {
      token: 'script.text',
      regex: '\\s+'
    }]
  };
}
oop.inherits(ScriptHighlightRules, TextHighlightRules);
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJhY2UiLCJvb3AiLCJhY2VxdWlyZSIsIlRleHRIaWdobGlnaHRSdWxlcyIsInBhaW5sZXNzS2V5d29yZHMiLCJTY3JpcHRIaWdobGlnaHRSdWxlcyIsIm5hbWUiLCIkcnVsZXMiLCJzdGFydCIsInRva2VuIiwicmVnZXgiLCJpbmhlcml0cyJdLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3NyYy9hY2UvbW9kZXMvbGV4ZXJfcnVsZXMvc2NyaXB0X2hpZ2hsaWdodF9ydWxlcy50cyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCBhY2UgZnJvbSAnYnJhY2UnO1xuY29uc3Qgb29wID0gYWNlLmFjZXF1aXJlKCdhY2UvbGliL29vcCcpO1xuY29uc3QgeyBUZXh0SGlnaGxpZ2h0UnVsZXMgfSA9IGFjZS5hY2VxdWlyZSgnYWNlL21vZGUvdGV4dF9oaWdobGlnaHRfcnVsZXMnKTtcbmNvbnN0IHBhaW5sZXNzS2V5d29yZHMgPVxuICAnZGVmfGludHxsb25nfGJ5dGV8U3RyaW5nfGZsb2F0fGRvdWJsZXxjaGFyfG51bGx8aWZ8ZWxzZXx3aGlsZXxkb3xmb3J8Y29udGludWV8YnJlYWt8bmV3fHRyeXxjYXRjaHx0aHJvd3x0aGlzfGluc3RhbmNlb2Z8cmV0dXJufGN0eCc7XG5cbmV4cG9ydCBmdW5jdGlvbiBTY3JpcHRIaWdobGlnaHRSdWxlcyh0aGlzOiBhbnkpIHtcbiAgdGhpcy5uYW1lID0gJ1NjcmlwdEhpZ2hsaWdodFJ1bGVzJztcbiAgdGhpcy4kcnVsZXMgPSB7XG4gICAgc3RhcnQ6IFtcbiAgICAgIHtcbiAgICAgICAgdG9rZW46ICdzY3JpcHQuY29tbWVudCcsXG4gICAgICAgIHJlZ2V4OiAnXFxcXC9cXFxcLy4qJCcsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICB0b2tlbjogJ3NjcmlwdC5zdHJpbmcucmVnZXhwJyxcbiAgICAgICAgcmVnZXg6ICdbL10oPzooPzpcXFxcWyg/OlxcXFxcXFxcXXxbXlxcXFxdXSkrXFxcXF0pfCg/OlxcXFxcXFxcL3xbXlxcXFxdL10pKSpbL11cXFxcdypcXFxccyooPz1bKS4sO118JCknLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdG9rZW46ICdzY3JpcHQuc3RyaW5nJywgLy8gc2luZ2xlIGxpbmVcbiAgICAgICAgcmVnZXg6IFwiWyddKD86KD86XFxcXFxcXFwuKXwoPzpbXidcXFxcXFxcXF0pKSo/WyddXCIsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICB0b2tlbjogJ3NjcmlwdC5jb25zdGFudC5udW1lcmljJywgLy8gaGV4XG4gICAgICAgIHJlZ2V4OiAnMFt4WF1bMC05YS1mQS1GXStcXFxcYicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICB0b2tlbjogJ3NjcmlwdC5jb25zdGFudC5udW1lcmljJywgLy8gZmxvYXRcbiAgICAgICAgcmVnZXg6ICdbKy1dP1xcXFxkKyg/Oig/OlxcXFwuXFxcXGQqKT8oPzpbZUVdWystXT9cXFxcZCspPyk/XFxcXGInLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdG9rZW46ICdzY3JpcHQuY29uc3RhbnQubGFuZ3VhZ2UuYm9vbGVhbicsXG4gICAgICAgIHJlZ2V4OiAnKD86dHJ1ZXxmYWxzZSlcXFxcYicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICB0b2tlbjogJ3NjcmlwdC5rZXl3b3JkJyxcbiAgICAgICAgcmVnZXg6IHBhaW5sZXNzS2V5d29yZHMsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICB0b2tlbjogJ3NjcmlwdC50ZXh0JyxcbiAgICAgICAgcmVnZXg6ICdbYS16QS1aXyRdW2EtekEtWjAtOV8kXSpcXFxcYicsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICB0b2tlbjogJ3NjcmlwdC5rZXl3b3JkLm9wZXJhdG9yJyxcbiAgICAgICAgcmVnZXg6XG4gICAgICAgICAgJ1xcXFw/XFxcXC58XFxcXCpcXFxcLnw9fnw9PX58IXwlfCZ8XFxcXCp8XFxcXC1cXFxcLXxcXFxcLXxcXFxcK1xcXFwrfFxcXFwrfH58PT09fD09fD18IT18IT09fDw9fD49fDw8PXw+Pj18Pj4+PXw8Pnw8fD58LT58IXwmJnxcXFxcfFxcXFx8fFxcXFw/XFxcXDp8XFxcXCo9fCU9fFxcXFwrPXxcXFxcLT18Jj18XFxcXF49fFxcXFxiKD86aW58aW5zdGFuY2VvZnxuZXd8dHlwZW9mfHZvaWQpJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHRva2VuOiAnc2NyaXB0LmxwYXJlbicsXG4gICAgICAgIHJlZ2V4OiAnW1soe10nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdG9rZW46ICdzY3JpcHQucnBhcmVuJyxcbiAgICAgICAgcmVnZXg6ICdbXFxcXF0pfV0nLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdG9rZW46ICdzY3JpcHQudGV4dCcsXG4gICAgICAgIHJlZ2V4OiAnXFxcXHMrJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfTtcbn1cblxub29wLmluaGVyaXRzKFNjcmlwdEhpZ2hsaWdodFJ1bGVzLCBUZXh0SGlnaGxpZ2h0UnVsZXMpO1xuIl0sIm1hcHBpbmdzIjoiQUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUEsT0FBT0EsR0FBRyxNQUFNLE9BQU87QUFDdkIsTUFBTUMsR0FBRyxHQUFHRCxHQUFHLENBQUNFLFFBQVEsQ0FBQyxhQUFhLENBQUM7QUFDdkMsTUFBTTtFQUFFQztBQUFtQixDQUFDLEdBQUdILEdBQUcsQ0FBQ0UsUUFBUSxDQUFDLCtCQUErQixDQUFDO0FBQzVFLE1BQU1FLGdCQUFnQixHQUNwQixvSUFBb0k7QUFFdEksT0FBTyxTQUFTQyxvQkFBb0JBLENBQUEsRUFBWTtFQUM5QyxJQUFJLENBQUNDLElBQUksR0FBRyxzQkFBc0I7RUFDbEMsSUFBSSxDQUFDQyxNQUFNLEdBQUc7SUFDWkMsS0FBSyxFQUFFLENBQ0w7TUFDRUMsS0FBSyxFQUFFLGdCQUFnQjtNQUN2QkMsS0FBSyxFQUFFO0lBQ1QsQ0FBQyxFQUNEO01BQ0VELEtBQUssRUFBRSxzQkFBc0I7TUFDN0JDLEtBQUssRUFBRTtJQUNULENBQUMsRUFDRDtNQUNFRCxLQUFLLEVBQUUsZUFBZTtNQUFFO01BQ3hCQyxLQUFLLEVBQUU7SUFDVCxDQUFDLEVBQ0Q7TUFDRUQsS0FBSyxFQUFFLHlCQUF5QjtNQUFFO01BQ2xDQyxLQUFLLEVBQUU7SUFDVCxDQUFDLEVBQ0Q7TUFDRUQsS0FBSyxFQUFFLHlCQUF5QjtNQUFFO01BQ2xDQyxLQUFLLEVBQUU7SUFDVCxDQUFDLEVBQ0Q7TUFDRUQsS0FBSyxFQUFFLGtDQUFrQztNQUN6Q0MsS0FBSyxFQUFFO0lBQ1QsQ0FBQyxFQUNEO01BQ0VELEtBQUssRUFBRSxnQkFBZ0I7TUFDdkJDLEtBQUssRUFBRU47SUFDVCxDQUFDLEVBQ0Q7TUFDRUssS0FBSyxFQUFFLGFBQWE7TUFDcEJDLEtBQUssRUFBRTtJQUNULENBQUMsRUFDRDtNQUNFRCxLQUFLLEVBQUUseUJBQXlCO01BQ2hDQyxLQUFLLEVBQ0g7SUFDSixDQUFDLEVBQ0Q7TUFDRUQsS0FBSyxFQUFFLGVBQWU7TUFDdEJDLEtBQUssRUFBRTtJQUNULENBQUMsRUFDRDtNQUNFRCxLQUFLLEVBQUUsZUFBZTtNQUN0QkMsS0FBSyxFQUFFO0lBQ1QsQ0FBQyxFQUNEO01BQ0VELEtBQUssRUFBRSxhQUFhO01BQ3BCQyxLQUFLLEVBQUU7SUFDVCxDQUFDO0VBRUwsQ0FBQztBQUNIO0FBRUFULEdBQUcsQ0FBQ1UsUUFBUSxDQUFDTixvQkFBb0IsRUFBRUYsa0JBQWtCLENBQUMifQ==