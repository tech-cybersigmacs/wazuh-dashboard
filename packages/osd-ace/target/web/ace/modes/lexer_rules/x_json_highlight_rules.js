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

import { defaultsDeep } from 'lodash';
import ace from 'brace';
import 'brace/mode/json';
import { OpenSearchSqlHighlightRules } from './opensearch_sql_highlight_rules';
import { ScriptHighlightRules } from './script_highlight_rules';
const {
  JsonHighlightRules
} = ace.acequire('ace/mode/json_highlight_rules');
const oop = ace.acequire('ace/lib/oop');
const jsonRules = function (root) {
  root = root ? root : 'json';
  const rules = {};
  const xJsonRules = [{
    token: ['variable', 'whitespace', 'ace.punctuation.colon', 'whitespace', 'punctuation.start_triple_quote'],
    regex: '("(?:[^"]*_)?script"|"inline"|"source")(\\s*?)(:)(\\s*?)(""")',
    next: 'script-start',
    merge: false,
    push: true
  }, {
    token: 'variable',
    // single line
    regex: '["](?:(?:\\\\.)|(?:[^"\\\\]))*?["]\\s*(?=:)'
  }, {
    token: 'punctuation.start_triple_quote',
    regex: '"""',
    next: 'string_literal',
    merge: false,
    push: true
  }, {
    token: 'string',
    // single line
    regex: '["](?:(?:\\\\.)|(?:[^"\\\\]))*?["]'
  }, {
    token: 'constant.numeric',
    // hex
    regex: '0[xX][0-9a-fA-F]+\\b'
  }, {
    token: 'constant.numeric',
    // float
    regex: '[+-]?\\d+(?:(?:\\.\\d*)?(?:[eE][+-]?\\d+)?)?\\b'
  }, {
    token: 'constant.language.boolean',
    regex: '(?:true|false)\\b'
  }, {
    token: 'invalid.illegal',
    // single quoted strings are not allowed
    regex: "['](?:(?:\\\\.)|(?:[^'\\\\]))*?[']"
  }, {
    token: 'invalid.illegal',
    // comments are not allowed
    regex: '\\/\\/.*$'
  }, {
    token: 'paren.lparen',
    merge: false,
    regex: '{',
    next: root,
    push: true
  }, {
    token: 'paren.lparen',
    merge: false,
    regex: '[[(]'
  }, {
    token: 'paren.rparen',
    merge: false,
    regex: '[\\])]'
  }, {
    token: 'paren.rparen',
    regex: '}',
    merge: false,
    next: 'pop'
  }, {
    token: 'punctuation.comma',
    regex: ','
  }, {
    token: 'punctuation.colon',
    regex: ':'
  }, {
    token: 'whitespace',
    regex: '\\s+'
  }, {
    token: 'text',
    regex: '.+?'
  }];
  rules[root] = xJsonRules;
  rules[root + '-sql'] = [{
    token: ['variable', 'whitespace', 'ace.punctuation.colon', 'whitespace', 'punctuation.start_triple_quote'],
    regex: '("query")(\\s*?)(:)(\\s*?)(""")',
    next: 'sql-start',
    merge: false,
    push: true
  }].concat(xJsonRules);
  rules.string_literal = [{
    token: 'punctuation.end_triple_quote',
    regex: '"""',
    next: 'pop'
  }, {
    token: 'multi_string',
    regex: '.'
  }];
  return rules;
};
export function XJsonHighlightRules() {
  this.$rules = {
    ...jsonRules('start')
  };
  this.embedRules(ScriptHighlightRules, 'script-', [{
    token: 'punctuation.end_triple_quote',
    regex: '"""',
    next: 'pop'
  }]);
  this.embedRules(OpenSearchSqlHighlightRules, 'sql-', [{
    token: 'punctuation.end_triple_quote',
    regex: '"""',
    next: 'pop'
  }]);
}
oop.inherits(XJsonHighlightRules, JsonHighlightRules);
export function addToRules(otherRules, embedUnder) {
  otherRules.$rules = defaultsDeep(otherRules.$rules, jsonRules(embedUnder));
  otherRules.embedRules(ScriptHighlightRules, 'script-', [{
    token: 'punctuation.end_triple_quote',
    regex: '"""',
    next: 'pop'
  }]);
  otherRules.embedRules(OpenSearchSqlHighlightRules, 'sql-', [{
    token: 'punctuation.end_triple_quote',
    regex: '"""',
    next: 'pop'
  }]);
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJkZWZhdWx0c0RlZXAiLCJhY2UiLCJPcGVuU2VhcmNoU3FsSGlnaGxpZ2h0UnVsZXMiLCJTY3JpcHRIaWdobGlnaHRSdWxlcyIsIkpzb25IaWdobGlnaHRSdWxlcyIsImFjZXF1aXJlIiwib29wIiwianNvblJ1bGVzIiwicm9vdCIsInJ1bGVzIiwieEpzb25SdWxlcyIsInRva2VuIiwicmVnZXgiLCJuZXh0IiwibWVyZ2UiLCJwdXNoIiwiY29uY2F0Iiwic3RyaW5nX2xpdGVyYWwiLCJYSnNvbkhpZ2hsaWdodFJ1bGVzIiwiJHJ1bGVzIiwiZW1iZWRSdWxlcyIsImluaGVyaXRzIiwiYWRkVG9SdWxlcyIsIm90aGVyUnVsZXMiLCJlbWJlZFVuZGVyIl0sInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vc3JjL2FjZS9tb2Rlcy9sZXhlcl9ydWxlcy94X2pzb25faGlnaGxpZ2h0X3J1bGVzLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuaW1wb3J0IHsgZGVmYXVsdHNEZWVwIH0gZnJvbSAnbG9kYXNoJztcbmltcG9ydCBhY2UgZnJvbSAnYnJhY2UnO1xuaW1wb3J0ICdicmFjZS9tb2RlL2pzb24nO1xuXG5pbXBvcnQgeyBPcGVuU2VhcmNoU3FsSGlnaGxpZ2h0UnVsZXMgfSBmcm9tICcuL29wZW5zZWFyY2hfc3FsX2hpZ2hsaWdodF9ydWxlcyc7XG5pbXBvcnQgeyBTY3JpcHRIaWdobGlnaHRSdWxlcyB9IGZyb20gJy4vc2NyaXB0X2hpZ2hsaWdodF9ydWxlcyc7XG5cbmNvbnN0IHsgSnNvbkhpZ2hsaWdodFJ1bGVzIH0gPSBhY2UuYWNlcXVpcmUoJ2FjZS9tb2RlL2pzb25faGlnaGxpZ2h0X3J1bGVzJyk7XG5jb25zdCBvb3AgPSBhY2UuYWNlcXVpcmUoJ2FjZS9saWIvb29wJyk7XG5cbmNvbnN0IGpzb25SdWxlcyA9IGZ1bmN0aW9uIChyb290OiBhbnkpIHtcbiAgcm9vdCA9IHJvb3QgPyByb290IDogJ2pzb24nO1xuICBjb25zdCBydWxlczogYW55ID0ge307XG4gIGNvbnN0IHhKc29uUnVsZXMgPSBbXG4gICAge1xuICAgICAgdG9rZW46IFtcbiAgICAgICAgJ3ZhcmlhYmxlJyxcbiAgICAgICAgJ3doaXRlc3BhY2UnLFxuICAgICAgICAnYWNlLnB1bmN0dWF0aW9uLmNvbG9uJyxcbiAgICAgICAgJ3doaXRlc3BhY2UnLFxuICAgICAgICAncHVuY3R1YXRpb24uc3RhcnRfdHJpcGxlX3F1b3RlJyxcbiAgICAgIF0sXG4gICAgICByZWdleDogJyhcIig/OlteXCJdKl8pP3NjcmlwdFwifFwiaW5saW5lXCJ8XCJzb3VyY2VcIikoXFxcXHMqPykoOikoXFxcXHMqPykoXCJcIlwiKScsXG4gICAgICBuZXh0OiAnc2NyaXB0LXN0YXJ0JyxcbiAgICAgIG1lcmdlOiBmYWxzZSxcbiAgICAgIHB1c2g6IHRydWUsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ3ZhcmlhYmxlJywgLy8gc2luZ2xlIGxpbmVcbiAgICAgIHJlZ2V4OiAnW1wiXSg/Oig/OlxcXFxcXFxcLil8KD86W15cIlxcXFxcXFxcXSkpKj9bXCJdXFxcXHMqKD89OiknLFxuICAgIH0sXG4gICAge1xuICAgICAgdG9rZW46ICdwdW5jdHVhdGlvbi5zdGFydF90cmlwbGVfcXVvdGUnLFxuICAgICAgcmVnZXg6ICdcIlwiXCInLFxuICAgICAgbmV4dDogJ3N0cmluZ19saXRlcmFsJyxcbiAgICAgIG1lcmdlOiBmYWxzZSxcbiAgICAgIHB1c2g6IHRydWUsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ3N0cmluZycsIC8vIHNpbmdsZSBsaW5lXG4gICAgICByZWdleDogJ1tcIl0oPzooPzpcXFxcXFxcXC4pfCg/OlteXCJcXFxcXFxcXF0pKSo/W1wiXScsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ2NvbnN0YW50Lm51bWVyaWMnLCAvLyBoZXhcbiAgICAgIHJlZ2V4OiAnMFt4WF1bMC05YS1mQS1GXStcXFxcYicsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ2NvbnN0YW50Lm51bWVyaWMnLCAvLyBmbG9hdFxuICAgICAgcmVnZXg6ICdbKy1dP1xcXFxkKyg/Oig/OlxcXFwuXFxcXGQqKT8oPzpbZUVdWystXT9cXFxcZCspPyk/XFxcXGInLFxuICAgIH0sXG4gICAge1xuICAgICAgdG9rZW46ICdjb25zdGFudC5sYW5ndWFnZS5ib29sZWFuJyxcbiAgICAgIHJlZ2V4OiAnKD86dHJ1ZXxmYWxzZSlcXFxcYicsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ2ludmFsaWQuaWxsZWdhbCcsIC8vIHNpbmdsZSBxdW90ZWQgc3RyaW5ncyBhcmUgbm90IGFsbG93ZWRcbiAgICAgIHJlZ2V4OiBcIlsnXSg/Oig/OlxcXFxcXFxcLil8KD86W14nXFxcXFxcXFxdKSkqP1snXVwiLFxuICAgIH0sXG4gICAge1xuICAgICAgdG9rZW46ICdpbnZhbGlkLmlsbGVnYWwnLCAvLyBjb21tZW50cyBhcmUgbm90IGFsbG93ZWRcbiAgICAgIHJlZ2V4OiAnXFxcXC9cXFxcLy4qJCcsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ3BhcmVuLmxwYXJlbicsXG4gICAgICBtZXJnZTogZmFsc2UsXG4gICAgICByZWdleDogJ3snLFxuICAgICAgbmV4dDogcm9vdCxcbiAgICAgIHB1c2g6IHRydWUsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ3BhcmVuLmxwYXJlbicsXG4gICAgICBtZXJnZTogZmFsc2UsXG4gICAgICByZWdleDogJ1tbKF0nLFxuICAgIH0sXG4gICAge1xuICAgICAgdG9rZW46ICdwYXJlbi5ycGFyZW4nLFxuICAgICAgbWVyZ2U6IGZhbHNlLFxuICAgICAgcmVnZXg6ICdbXFxcXF0pXScsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ3BhcmVuLnJwYXJlbicsXG4gICAgICByZWdleDogJ30nLFxuICAgICAgbWVyZ2U6IGZhbHNlLFxuICAgICAgbmV4dDogJ3BvcCcsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ3B1bmN0dWF0aW9uLmNvbW1hJyxcbiAgICAgIHJlZ2V4OiAnLCcsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ3B1bmN0dWF0aW9uLmNvbG9uJyxcbiAgICAgIHJlZ2V4OiAnOicsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ3doaXRlc3BhY2UnLFxuICAgICAgcmVnZXg6ICdcXFxccysnLFxuICAgIH0sXG4gICAge1xuICAgICAgdG9rZW46ICd0ZXh0JyxcbiAgICAgIHJlZ2V4OiAnLis/JyxcbiAgICB9LFxuICBdO1xuXG4gIHJ1bGVzW3Jvb3RdID0geEpzb25SdWxlcztcbiAgcnVsZXNbcm9vdCArICctc3FsJ10gPSBbXG4gICAge1xuICAgICAgdG9rZW46IFtcbiAgICAgICAgJ3ZhcmlhYmxlJyxcbiAgICAgICAgJ3doaXRlc3BhY2UnLFxuICAgICAgICAnYWNlLnB1bmN0dWF0aW9uLmNvbG9uJyxcbiAgICAgICAgJ3doaXRlc3BhY2UnLFxuICAgICAgICAncHVuY3R1YXRpb24uc3RhcnRfdHJpcGxlX3F1b3RlJyxcbiAgICAgIF0sXG4gICAgICByZWdleDogJyhcInF1ZXJ5XCIpKFxcXFxzKj8pKDopKFxcXFxzKj8pKFwiXCJcIiknLFxuICAgICAgbmV4dDogJ3NxbC1zdGFydCcsXG4gICAgICBtZXJnZTogZmFsc2UsXG4gICAgICBwdXNoOiB0cnVlLFxuICAgIH0sXG4gIF0uY29uY2F0KHhKc29uUnVsZXMgYXMgYW55KTtcblxuICBydWxlcy5zdHJpbmdfbGl0ZXJhbCA9IFtcbiAgICB7XG4gICAgICB0b2tlbjogJ3B1bmN0dWF0aW9uLmVuZF90cmlwbGVfcXVvdGUnLFxuICAgICAgcmVnZXg6ICdcIlwiXCInLFxuICAgICAgbmV4dDogJ3BvcCcsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ211bHRpX3N0cmluZycsXG4gICAgICByZWdleDogJy4nLFxuICAgIH0sXG4gIF07XG4gIHJldHVybiBydWxlcztcbn07XG5cbmV4cG9ydCBmdW5jdGlvbiBYSnNvbkhpZ2hsaWdodFJ1bGVzKHRoaXM6IGFueSkge1xuICB0aGlzLiRydWxlcyA9IHtcbiAgICAuLi5qc29uUnVsZXMoJ3N0YXJ0JyksXG4gIH07XG5cbiAgdGhpcy5lbWJlZFJ1bGVzKFNjcmlwdEhpZ2hsaWdodFJ1bGVzLCAnc2NyaXB0LScsIFtcbiAgICB7XG4gICAgICB0b2tlbjogJ3B1bmN0dWF0aW9uLmVuZF90cmlwbGVfcXVvdGUnLFxuICAgICAgcmVnZXg6ICdcIlwiXCInLFxuICAgICAgbmV4dDogJ3BvcCcsXG4gICAgfSxcbiAgXSk7XG5cbiAgdGhpcy5lbWJlZFJ1bGVzKE9wZW5TZWFyY2hTcWxIaWdobGlnaHRSdWxlcywgJ3NxbC0nLCBbXG4gICAge1xuICAgICAgdG9rZW46ICdwdW5jdHVhdGlvbi5lbmRfdHJpcGxlX3F1b3RlJyxcbiAgICAgIHJlZ2V4OiAnXCJcIlwiJyxcbiAgICAgIG5leHQ6ICdwb3AnLFxuICAgIH0sXG4gIF0pO1xufVxuXG5vb3AuaW5oZXJpdHMoWEpzb25IaWdobGlnaHRSdWxlcywgSnNvbkhpZ2hsaWdodFJ1bGVzKTtcblxuZXhwb3J0IGZ1bmN0aW9uIGFkZFRvUnVsZXMob3RoZXJSdWxlczogYW55LCBlbWJlZFVuZGVyOiBhbnkpIHtcbiAgb3RoZXJSdWxlcy4kcnVsZXMgPSBkZWZhdWx0c0RlZXAob3RoZXJSdWxlcy4kcnVsZXMsIGpzb25SdWxlcyhlbWJlZFVuZGVyKSk7XG4gIG90aGVyUnVsZXMuZW1iZWRSdWxlcyhTY3JpcHRIaWdobGlnaHRSdWxlcywgJ3NjcmlwdC0nLCBbXG4gICAge1xuICAgICAgdG9rZW46ICdwdW5jdHVhdGlvbi5lbmRfdHJpcGxlX3F1b3RlJyxcbiAgICAgIHJlZ2V4OiAnXCJcIlwiJyxcbiAgICAgIG5leHQ6ICdwb3AnLFxuICAgIH0sXG4gIF0pO1xuICBvdGhlclJ1bGVzLmVtYmVkUnVsZXMoT3BlblNlYXJjaFNxbEhpZ2hsaWdodFJ1bGVzLCAnc3FsLScsIFtcbiAgICB7XG4gICAgICB0b2tlbjogJ3B1bmN0dWF0aW9uLmVuZF90cmlwbGVfcXVvdGUnLFxuICAgICAgcmVnZXg6ICdcIlwiXCInLFxuICAgICAgbmV4dDogJ3BvcCcsXG4gICAgfSxcbiAgXSk7XG59XG4iXSwibWFwcGluZ3MiOiJBQUFBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxTQUFTQSxZQUFZLFFBQVEsUUFBUTtBQUNyQyxPQUFPQyxHQUFHLE1BQU0sT0FBTztBQUN2QixPQUFPLGlCQUFpQjtBQUV4QixTQUFTQywyQkFBMkIsUUFBUSxrQ0FBa0M7QUFDOUUsU0FBU0Msb0JBQW9CLFFBQVEsMEJBQTBCO0FBRS9ELE1BQU07RUFBRUM7QUFBbUIsQ0FBQyxHQUFHSCxHQUFHLENBQUNJLFFBQVEsQ0FBQywrQkFBK0IsQ0FBQztBQUM1RSxNQUFNQyxHQUFHLEdBQUdMLEdBQUcsQ0FBQ0ksUUFBUSxDQUFDLGFBQWEsQ0FBQztBQUV2QyxNQUFNRSxTQUFTLEdBQUcsU0FBQUEsQ0FBVUMsSUFBUyxFQUFFO0VBQ3JDQSxJQUFJLEdBQUdBLElBQUksR0FBR0EsSUFBSSxHQUFHLE1BQU07RUFDM0IsTUFBTUMsS0FBVSxHQUFHLENBQUMsQ0FBQztFQUNyQixNQUFNQyxVQUFVLEdBQUcsQ0FDakI7SUFDRUMsS0FBSyxFQUFFLENBQ0wsVUFBVSxFQUNWLFlBQVksRUFDWix1QkFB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