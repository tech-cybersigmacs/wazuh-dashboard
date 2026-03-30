function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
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
var _ace$acequire = ace.acequire('ace/mode/json_highlight_rules'),
  JsonHighlightRules = _ace$acequire.JsonHighlightRules;
var oop = ace.acequire('ace/lib/oop');
var jsonRules = function jsonRules(root) {
  root = root ? root : 'json';
  var rules = {};
  var xJsonRules = [{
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
  this.$rules = _objectSpread({}, jsonRules('start'));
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
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJkZWZhdWx0c0RlZXAiLCJhY2UiLCJPcGVuU2VhcmNoU3FsSGlnaGxpZ2h0UnVsZXMiLCJTY3JpcHRIaWdobGlnaHRSdWxlcyIsIl9hY2UkYWNlcXVpcmUiLCJhY2VxdWlyZSIsIkpzb25IaWdobGlnaHRSdWxlcyIsIm9vcCIsImpzb25SdWxlcyIsInJvb3QiLCJydWxlcyIsInhKc29uUnVsZXMiLCJ0b2tlbiIsInJlZ2V4IiwibmV4dCIsIm1lcmdlIiwicHVzaCIsImNvbmNhdCIsInN0cmluZ19saXRlcmFsIiwiWEpzb25IaWdobGlnaHRSdWxlcyIsIiRydWxlcyIsIl9vYmplY3RTcHJlYWQiLCJlbWJlZFJ1bGVzIiwiaW5oZXJpdHMiLCJhZGRUb1J1bGVzIiwib3RoZXJSdWxlcyIsImVtYmVkVW5kZXIiXSwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi9zcmMvYWNlL21vZGVzL2xleGVyX3J1bGVzL3hfanNvbl9oaWdobGlnaHRfcnVsZXMudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgeyBkZWZhdWx0c0RlZXAgfSBmcm9tICdsb2Rhc2gnO1xuaW1wb3J0IGFjZSBmcm9tICdicmFjZSc7XG5pbXBvcnQgJ2JyYWNlL21vZGUvanNvbic7XG5cbmltcG9ydCB7IE9wZW5TZWFyY2hTcWxIaWdobGlnaHRSdWxlcyB9IGZyb20gJy4vb3BlbnNlYXJjaF9zcWxfaGlnaGxpZ2h0X3J1bGVzJztcbmltcG9ydCB7IFNjcmlwdEhpZ2hsaWdodFJ1bGVzIH0gZnJvbSAnLi9zY3JpcHRfaGlnaGxpZ2h0X3J1bGVzJztcblxuY29uc3QgeyBKc29uSGlnaGxpZ2h0UnVsZXMgfSA9IGFjZS5hY2VxdWlyZSgnYWNlL21vZGUvanNvbl9oaWdobGlnaHRfcnVsZXMnKTtcbmNvbnN0IG9vcCA9IGFjZS5hY2VxdWlyZSgnYWNlL2xpYi9vb3AnKTtcblxuY29uc3QganNvblJ1bGVzID0gZnVuY3Rpb24gKHJvb3Q6IGFueSkge1xuICByb290ID0gcm9vdCA/IHJvb3QgOiAnanNvbic7XG4gIGNvbnN0IHJ1bGVzOiBhbnkgPSB7fTtcbiAgY29uc3QgeEpzb25SdWxlcyA9IFtcbiAgICB7XG4gICAgICB0b2tlbjogW1xuICAgICAgICAndmFyaWFibGUnLFxuICAgICAgICAnd2hpdGVzcGFjZScsXG4gICAgICAgICdhY2UucHVuY3R1YXRpb24uY29sb24nLFxuICAgICAgICAnd2hpdGVzcGFjZScsXG4gICAgICAgICdwdW5jdHVhdGlvbi5zdGFydF90cmlwbGVfcXVvdGUnLFxuICAgICAgXSxcbiAgICAgIHJlZ2V4OiAnKFwiKD86W15cIl0qXyk/c2NyaXB0XCJ8XCJpbmxpbmVcInxcInNvdXJjZVwiKShcXFxccyo/KSg6KShcXFxccyo/KShcIlwiXCIpJyxcbiAgICAgIG5leHQ6ICdzY3JpcHQtc3RhcnQnLFxuICAgICAgbWVyZ2U6IGZhbHNlLFxuICAgICAgcHVzaDogdHJ1ZSxcbiAgICB9LFxuICAgIHtcbiAgICAgIHRva2VuOiAndmFyaWFibGUnLCAvLyBzaW5nbGUgbGluZVxuICAgICAgcmVnZXg6ICdbXCJdKD86KD86XFxcXFxcXFwuKXwoPzpbXlwiXFxcXFxcXFxdKSkqP1tcIl1cXFxccyooPz06KScsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ3B1bmN0dWF0aW9uLnN0YXJ0X3RyaXBsZV9xdW90ZScsXG4gICAgICByZWdleDogJ1wiXCJcIicsXG4gICAgICBuZXh0OiAnc3RyaW5nX2xpdGVyYWwnLFxuICAgICAgbWVyZ2U6IGZhbHNlLFxuICAgICAgcHVzaDogdHJ1ZSxcbiAgICB9LFxuICAgIHtcbiAgICAgIHRva2VuOiAnc3RyaW5nJywgLy8gc2luZ2xlIGxpbmVcbiAgICAgIHJlZ2V4OiAnW1wiXSg/Oig/OlxcXFxcXFxcLil8KD86W15cIlxcXFxcXFxcXSkpKj9bXCJdJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIHRva2VuOiAnY29uc3RhbnQubnVtZXJpYycsIC8vIGhleFxuICAgICAgcmVnZXg6ICcwW3hYXVswLTlhLWZBLUZdK1xcXFxiJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIHRva2VuOiAnY29uc3RhbnQubnVtZXJpYycsIC8vIGZsb2F0XG4gICAgICByZWdleDogJ1srLV0/XFxcXGQrKD86KD86XFxcXC5cXFxcZCopPyg/OltlRV1bKy1dP1xcXFxkKyk/KT9cXFxcYicsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ2NvbnN0YW50Lmxhbmd1YWdlLmJvb2xlYW4nLFxuICAgICAgcmVnZXg6ICcoPzp0cnVlfGZhbHNlKVxcXFxiJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIHRva2VuOiAnaW52YWxpZC5pbGxlZ2FsJywgLy8gc2luZ2xlIHF1b3RlZCBzdHJpbmdzIGFyZSBub3QgYWxsb3dlZFxuICAgICAgcmVnZXg6IFwiWyddKD86KD86XFxcXFxcXFwuKXwoPzpbXidcXFxcXFxcXF0pKSo/WyddXCIsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ2ludmFsaWQuaWxsZWdhbCcsIC8vIGNvbW1lbnRzIGFyZSBub3QgYWxsb3dlZFxuICAgICAgcmVnZXg6ICdcXFxcL1xcXFwvLiokJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIHRva2VuOiAncGFyZW4ubHBhcmVuJyxcbiAgICAgIG1lcmdlOiBmYWxzZSxcbiAgICAgIHJlZ2V4OiAneycsXG4gICAgICBuZXh0OiByb290LFxuICAgICAgcHVzaDogdHJ1ZSxcbiAgICB9LFxuICAgIHtcbiAgICAgIHRva2VuOiAncGFyZW4ubHBhcmVuJyxcbiAgICAgIG1lcmdlOiBmYWxzZSxcbiAgICAgIHJlZ2V4OiAnW1soXScsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ3BhcmVuLnJwYXJlbicsXG4gICAgICBtZXJnZTogZmFsc2UsXG4gICAgICByZWdleDogJ1tcXFxcXSldJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIHRva2VuOiAncGFyZW4ucnBhcmVuJyxcbiAgICAgIHJlZ2V4OiAnfScsXG4gICAgICBtZXJnZTogZmFsc2UsXG4gICAgICBuZXh0OiAncG9wJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIHRva2VuOiAncHVuY3R1YXRpb24uY29tbWEnLFxuICAgICAgcmVnZXg6ICcsJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIHRva2VuOiAncHVuY3R1YXRpb24uY29sb24nLFxuICAgICAgcmVnZXg6ICc6JyxcbiAgICB9LFxuICAgIHtcbiAgICAgIHRva2VuOiAnd2hpdGVzcGFjZScsXG4gICAgICByZWdleDogJ1xcXFxzKycsXG4gICAgfSxcbiAgICB7XG4gICAgICB0b2tlbjogJ3RleHQnLFxuICAgICAgcmVnZXg6ICcuKz8nLFxuICAgIH0sXG4gIF07XG5cbiAgcnVsZXNbcm9vdF0gPSB4SnNvblJ1bGVzO1xuICBydWxlc1tyb290ICsgJy1zcWwnXSA9IFtcbiAgICB7XG4gICAgICB0b2tlbjogW1xuICAgICAgICAndmFyaWFibGUnLFxuICAgICAgICAnd2hpdGVzcGFjZScsXG4gICAgICAgICdhY2UucHVuY3R1YXRpb24uY29sb24nLFxuICAgICAgICAnd2hpdGVzcGFjZScsXG4gICAgICAgICdwdW5jdHVhdGlvbi5zdGFydF90cmlwbGVfcXVvdGUnLFxuICAgICAgXSxcbiAgICAgIHJlZ2V4OiAnKFwicXVlcnlcIikoXFxcXHMqPykoOikoXFxcXHMqPykoXCJcIlwiKScsXG4gICAgICBuZXh0OiAnc3FsLXN0YXJ0JyxcbiAgICAgIG1lcmdlOiBmYWxzZSxcbiAgICAgIHB1c2g6IHRydWUsXG4gICAgfSxcbiAgXS5jb25jYXQoeEpzb25SdWxlcyBhcyBhbnkpO1xuXG4gIHJ1bGVzLnN0cmluZ19saXRlcmFsID0gW1xuICAgIHtcbiAgICAgIHRva2VuOiAncHVuY3R1YXRpb24uZW5kX3RyaXBsZV9xdW90ZScsXG4gICAgICByZWdleDogJ1wiXCJcIicsXG4gICAgICBuZXh0OiAncG9wJyxcbiAgICB9LFxuICAgIHtcbiAgICAgIHRva2VuOiAnbXVsdGlfc3RyaW5nJyxcbiAgICAgIHJlZ2V4OiAnLicsXG4gICAgfSxcbiAgXTtcbiAgcmV0dXJuIHJ1bGVzO1xufTtcblxuZXhwb3J0IGZ1bmN0aW9uIFhKc29uSGlnaGxpZ2h0UnVsZXModGhpczogYW55KSB7XG4gIHRoaXMuJHJ1bGVzID0ge1xuICAgIC4uLmpzb25SdWxlcygnc3RhcnQnKSxcbiAgfTtcblxuICB0aGlzLmVtYmVkUnVsZXMoU2NyaXB0SGlnaGxpZ2h0UnVsZXMsICdzY3JpcHQtJywgW1xuICAgIHtcbiAgICAgIHRva2VuOiAncHVuY3R1YXRpb24uZW5kX3RyaXBsZV9xdW90ZScsXG4gICAgICByZWdleDogJ1wiXCJcIicsXG4gICAgICBuZXh0OiAncG9wJyxcbiAgICB9LFxuICBdKTtcblxuICB0aGlzLmVtYmVkUnVsZXMoT3BlblNlYXJjaFNxbEhpZ2hsaWdodFJ1bGVzLCAnc3FsLScsIFtcbiAgICB7XG4gICAgICB0b2tlbjogJ3B1bmN0dWF0aW9uLmVuZF90cmlwbGVfcXVvdGUnLFxuICAgICAgcmVnZXg6ICdcIlwiXCInLFxuICAgICAgbmV4dDogJ3BvcCcsXG4gICAgfSxcbiAgXSk7XG59XG5cbm9vcC5pbmhlcml0cyhYSnNvbkhpZ2hsaWdodFJ1bGVzLCBKc29uSGlnaGxpZ2h0UnVsZXMpO1xuXG5leHBvcnQgZnVuY3Rpb24gYWRkVG9SdWxlcyhvdGhlclJ1bGVzOiBhbnksIGVtYmVkVW5kZXI6IGFueSkge1xuICBvdGhlclJ1bGVzLiRydWxlcyA9IGRlZmF1bHRzRGVlcChvdGhlclJ1bGVzLiRydWxlcywganNvblJ1bGVzKGVtYmVkVW5kZXIpKTtcbiAgb3RoZXJSdWxlcy5lbWJlZFJ1bGVzKFNjcmlwdEhpZ2hsaWdodFJ1bGVzLCAnc2NyaXB0LScsIFtcbiAgICB7XG4gICAgICB0b2tlbjogJ3B1bmN0dWF0aW9uLmVuZF90cmlwbGVfcXVvdGUnLFxuICAgICAgcmVnZXg6ICdcIlwiXCInLFxuICAgICAgbmV4dDogJ3BvcCcsXG4gICAgfSxcbiAgXSk7XG4gIG90aGVyUnVsZXMuZW1iZWRSdWxlcyhPcGVuU2VhcmNoU3FsSGlnaGxpZ2h0UnVsZXMsICdzcWwtJywgW1xuICAgIHtcbiAgICAgIHRva2VuOiAncHVuY3R1YXRpb24uZW5kX3RyaXBsZV9xdW90ZScsXG4gICAgICByZWdleDogJ1wiXCJcIicsXG4gICAgICBuZXh0OiAncG9wJyxcbiAgICB9LFxuICBdKTtcbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLFNBQVNBLFlBQVksUUFBUSxRQUFRO0FBQ3JDLE9BQU9DLEdBQUcsTUFBTSxPQUFPO0FBQ3ZCLE9BQU8saUJBQWlCO0FBRXhCLFNBQVNDLDJCQUEyQixRQUFRLGtDQUFrQztBQUM5RSxTQUFTQyxvQkFBb0IsUUFBUSwwQkFBMEI7QUFFL0QsSUFBQUMsYUFBQSxHQUErQkgsR0FBRyxDQUFDSSxRQUFRLENBQUMsK0JBQStCLENBQUM7RUFBcEVDLGtCQUFrQixHQUFBRixhQUFBLENBQWxCRSxrQkFBa0I7QUFDMUIsSUFBTUMsR0FBRyxHQUFHTixHQUFHLENBQUNJLFFBQVEsQ0FBQyxhQUFhLENBQUM7QUFFdkMsSUFBTUcsU0FBUyxHQUFHLFNBQVpBLFNBQVNBLENBQWFDLElBQVMsRUFBRTtFQUNyQ0EsSUFBSSxHQUFHQSxJQUFJLEdBQUdBLElBQUksR0FBRyxNQUFNO0VBQzNCLElBQU1DLEtBQVUsR0FBRyxDQUFDLENBQUM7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