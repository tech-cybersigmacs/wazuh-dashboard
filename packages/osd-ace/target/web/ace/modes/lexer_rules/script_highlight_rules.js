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
var oop = ace.acequire('ace/lib/oop');
var _ace$acequire = ace.acequire('ace/mode/text_highlight_rules'),
  TextHighlightRules = _ace$acequire.TextHighlightRules;
var painlessKeywords = 'def|int|long|byte|String|float|double|char|null|if|else|while|do|for|continue|break|new|try|catch|throw|this|instanceof|return|ctx';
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJhY2UiLCJvb3AiLCJhY2VxdWlyZSIsIl9hY2UkYWNlcXVpcmUiLCJUZXh0SGlnaGxpZ2h0UnVsZXMiLCJwYWlubGVzc0tleXdvcmRzIiwiU2NyaXB0SGlnaGxpZ2h0UnVsZXMiLCJuYW1lIiwiJHJ1bGVzIiwic3RhcnQiLCJ0b2tlbiIsInJlZ2V4IiwiaW5oZXJpdHMiXSwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9zcmMvYWNlL21vZGVzL2xleGVyX3J1bGVzL3NjcmlwdF9oaWdobGlnaHRfcnVsZXMudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgYWNlIGZyb20gJ2JyYWNlJztcbmNvbnN0IG9vcCA9IGFjZS5hY2VxdWlyZSgnYWNlL2xpYi9vb3AnKTtcbmNvbnN0IHsgVGV4dEhpZ2hsaWdodFJ1bGVzIH0gPSBhY2UuYWNlcXVpcmUoJ2FjZS9tb2RlL3RleHRfaGlnaGxpZ2h0X3J1bGVzJyk7XG5jb25zdCBwYWlubGVzc0tleXdvcmRzID1cbiAgJ2RlZnxpbnR8bG9uZ3xieXRlfFN0cmluZ3xmbG9hdHxkb3VibGV8Y2hhcnxudWxsfGlmfGVsc2V8d2hpbGV8ZG98Zm9yfGNvbnRpbnVlfGJyZWFrfG5ld3x0cnl8Y2F0Y2h8dGhyb3d8dGhpc3xpbnN0YW5jZW9mfHJldHVybnxjdHgnO1xuXG5leHBvcnQgZnVuY3Rpb24gU2NyaXB0SGlnaGxpZ2h0UnVsZXModGhpczogYW55KSB7XG4gIHRoaXMubmFtZSA9ICdTY3JpcHRIaWdobGlnaHRSdWxlcyc7XG4gIHRoaXMuJHJ1bGVzID0ge1xuICAgIHN0YXJ0OiBbXG4gICAgICB7XG4gICAgICAgIHRva2VuOiAnc2NyaXB0LmNvbW1lbnQnLFxuICAgICAgICByZWdleDogJ1xcXFwvXFxcXC8uKiQnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdG9rZW46ICdzY3JpcHQuc3RyaW5nLnJlZ2V4cCcsXG4gICAgICAgIHJlZ2V4OiAnWy9dKD86KD86XFxcXFsoPzpcXFxcXFxcXF18W15cXFxcXV0pK1xcXFxdKXwoPzpcXFxcXFxcXC98W15cXFxcXS9dKSkqWy9dXFxcXHcqXFxcXHMqKD89WykuLDtdfCQpJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHRva2VuOiAnc2NyaXB0LnN0cmluZycsIC8vIHNpbmdsZSBsaW5lXG4gICAgICAgIHJlZ2V4OiBcIlsnXSg/Oig/OlxcXFxcXFxcLil8KD86W14nXFxcXFxcXFxdKSkqP1snXVwiLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdG9rZW46ICdzY3JpcHQuY29uc3RhbnQubnVtZXJpYycsIC8vIGhleFxuICAgICAgICByZWdleDogJzBbeFhdWzAtOWEtZkEtRl0rXFxcXGInLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdG9rZW46ICdzY3JpcHQuY29uc3RhbnQubnVtZXJpYycsIC8vIGZsb2F0XG4gICAgICAgIHJlZ2V4OiAnWystXT9cXFxcZCsoPzooPzpcXFxcLlxcXFxkKik/KD86W2VFXVsrLV0/XFxcXGQrKT8pP1xcXFxiJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHRva2VuOiAnc2NyaXB0LmNvbnN0YW50Lmxhbmd1YWdlLmJvb2xlYW4nLFxuICAgICAgICByZWdleDogJyg/OnRydWV8ZmFsc2UpXFxcXGInLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdG9rZW46ICdzY3JpcHQua2V5d29yZCcsXG4gICAgICAgIHJlZ2V4OiBwYWlubGVzc0tleXdvcmRzLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdG9rZW46ICdzY3JpcHQudGV4dCcsXG4gICAgICAgIHJlZ2V4OiAnW2EtekEtWl8kXVthLXpBLVowLTlfJF0qXFxcXGInLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgdG9rZW46ICdzY3JpcHQua2V5d29yZC5vcGVyYXRvcicsXG4gICAgICAgIHJlZ2V4OlxuICAgICAgICAgICdcXFxcP1xcXFwufFxcXFwqXFxcXC58PX58PT1+fCF8JXwmfFxcXFwqfFxcXFwtXFxcXC18XFxcXC18XFxcXCtcXFxcK3xcXFxcK3x+fD09PXw9PXw9fCE9fCE9PXw8PXw+PXw8PD18Pj49fD4+Pj18PD58PHw+fC0+fCF8JiZ8XFxcXHxcXFxcfHxcXFxcP1xcXFw6fFxcXFwqPXwlPXxcXFxcKz18XFxcXC09fCY9fFxcXFxePXxcXFxcYig/OmlufGluc3RhbmNlb2Z8bmV3fHR5cGVvZnx2b2lkKScsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICB0b2tlbjogJ3NjcmlwdC5scGFyZW4nLFxuICAgICAgICByZWdleDogJ1tbKHtdJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHRva2VuOiAnc2NyaXB0LnJwYXJlbicsXG4gICAgICAgIHJlZ2V4OiAnW1xcXFxdKX1dJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIHRva2VuOiAnc2NyaXB0LnRleHQnLFxuICAgICAgICByZWdleDogJ1xcXFxzKycsXG4gICAgICB9LFxuICAgIF0sXG4gIH07XG59XG5cbm9vcC5pbmhlcml0cyhTY3JpcHRIaWdobGlnaHRSdWxlcywgVGV4dEhpZ2hsaWdodFJ1bGVzKTtcbiJdLCJtYXBwaW5ncyI6IkFBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLE9BQU9BLEdBQUcsTUFBTSxPQUFPO0FBQ3ZCLElBQU1DLEdBQUcsR0FBR0QsR0FBRyxDQUFDRSxRQUFRLENBQUMsYUFBYSxDQUFDO0FBQ3ZDLElBQUFDLGFBQUEsR0FBK0JILEdBQUcsQ0FBQ0UsUUFBUSxDQUFDLCtCQUErQixDQUFDO0VBQXBFRSxrQkFBa0IsR0FBQUQsYUFBQSxDQUFsQkMsa0JBQWtCO0FBQzFCLElBQU1DLGdCQUFnQixHQUNwQixvSUFBb0k7QUFFdEksT0FBTyxTQUFTQyxvQkFBb0JBLENBQUEsRUFBWTtFQUM5QyxJQUFJLENBQUNDLElBQUksR0FBRyxzQkFBc0I7RUFDbEMsSUFBSSxDQUFDQyxNQUFNLEdBQUc7SUFDWkMsS0FBSyxFQUFFLENBQ0w7TUFDRUMsS0FBSyxFQUFFLGdCQUFnQjtNQUN2QkMsS0FBSyxFQUFFO0lBQ1QsQ0FBQyxFQUNEO01BQ0VELEtBQUssRUFBRSxzQkFBc0I7TUFDN0JDLEtBQUssRUFBRTtJQUNULENBQUMsRUFDRDtNQUNFRCxLQUFLLEVBQUUsZUFBZTtNQUFFO01BQ3hCQyxLQUFLLEVBQUU7SUFDVCxDQUFDLEVBQ0Q7TUFDRUQsS0FBSyxFQUFFLHlCQUF5QjtNQUFFO01BQ2xDQyxLQUFLLEVBQUU7SUFDVCxDQUFDLEVBQ0Q7TUFDRUQsS0FBSyxFQUFFLHlCQUF5QjtNQUFFO01BQ2xDQyxLQUFLLEVBQUU7SUFDVCxDQUFDLEVBQ0Q7TUFDRUQsS0FBSyxFQUFFLGtDQUFrQztNQUN6Q0MsS0FBSyxFQUFFO0lBQ1QsQ0FBQyxFQUNEO01BQ0VELEtBQUssRUFBRSxnQkFBZ0I7TUFDdkJDLEtBQUssRUFBRU47SUFDVCxDQUFDLEVBQ0Q7TUFDRUssS0FBSyxFQUFFLGFBQWE7TUFDcEJDLEtBQUssRUFBRTtJQUNULENBQUMsRUFDRDtNQUNFRCxLQUFLLEVBQUUseUJBQXlCO01BQ2hDQyxLQUFLLEVBQ0g7SUFDSixDQUFDLEVBQ0Q7TUFDRUQsS0FBSyxFQUFFLGVBQWU7TUFDdEJDLEtBQUssRUFBRTtJQUNULENBQUMsRUFDRDtNQUNFRCxLQUFLLEVBQUUsZUFBZTtNQUN0QkMsS0FBSyxFQUFFO0lBQ1QsQ0FBQyxFQUNEO01BQ0VELEtBQUssRUFBRSxhQUFhO01BQ3BCQyxLQUFLLEVBQUU7SUFDVCxDQUFDO0VBRUwsQ0FBQztBQUNIO0FBRUFWLEdBQUcsQ0FBQ1csUUFBUSxDQUFDTixvQkFBb0IsRUFBRUYsa0JBQWtCLENBQUMifQ==