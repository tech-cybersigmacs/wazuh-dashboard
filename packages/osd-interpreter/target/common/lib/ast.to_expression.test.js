"use strict";

var _ast = require("./ast");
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

describe('ast toExpression', () => {
  describe('single expression', () => {
    it('throws if no type included', () => {
      const errMsg = 'Objects must have a type property';
      const astObject = {
        hello: 'world'
      };
      expect(() => (0, _ast.toExpression)(astObject)).toThrowError(errMsg);
    });
    it('throws if not correct type', () => {
      const errMsg = 'Expression must be an expression or argument function';
      const astObject = {
        type: 'hi',
        hello: 'world'
      };
      expect(() => (0, _ast.toExpression)(astObject)).toThrowError(errMsg);
    });
    it('throws if expression without chain', () => {
      const errMsg = 'Expressions must contain a chain';
      const astObject = {
        type: 'expression',
        hello: 'world'
      };
      expect(() => (0, _ast.toExpression)(astObject)).toThrowError(errMsg);
    });
    it('throws if arguments type is invalid', () => {
      const errMsg = 'Arguments can only be an object';
      const invalidTypes = [null, []];
      function validate(obj) {
        expect(() => (0, _ast.toExpression)(obj)).toThrowError(errMsg);
      }
      for (let i = 0; i < invalidTypes.length; i++) {
        const astObject = {
          type: 'expression',
          chain: [{
            type: 'function',
            function: 'test',
            arguments: invalidTypes[i]
          }]
        };

        // eslint-disable-next-line no-loop-func
        validate(astObject);
      }
    });
    it('throws if function arguments type is invalid', () => {
      const errMsg = 'Arguments can only be an object';
      const astObject = {
        type: 'function',
        function: 'pointseries',
        arguments: null
      };
      expect(() => (0, _ast.toExpression)(astObject)).toThrowError(errMsg);
    });
    it('throws on invalid argument type', () => {
      const argType = '__invalid__wat__';
      const errMsg = "Invalid argument type in AST: ".concat(argType);
      const astObject = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'test',
          arguments: {
            test: [{
              type: argType,
              value: 'invalid type'
            }]
          }
        }]
      };
      expect(() => (0, _ast.toExpression)(astObject)).toThrowError(errMsg);
    });
    it('throws on expressions without chains', () => {
      const errMsg = 'Expressions must contain a chain';
      const astObject = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'test',
          arguments: {
            test: [{
              type: 'expression',
              invalid: 'no chain here'
            }]
          }
        }]
      };
      expect(() => (0, _ast.toExpression)(astObject)).toThrowError(errMsg);
    });
    it('throws on nameless functions and partials', () => {
      const errMsg = 'Functions must have a function name';
      const astObject = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: ''
        }]
      };
      expect(() => (0, _ast.toExpression)(astObject)).toThrowError(errMsg);
    });
    it('single expression', () => {
      const astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'csv',
          arguments: {}
        }]
      };
      const expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv');
    });
    it('single expression with string argument', () => {
      const astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'csv',
          arguments: {
            input: ['stuff\nthings']
          }
        }]
      };
      const expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv input="stuff\nthings"');
    });
    it('single expression string value with a backslash', () => {
      const astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'csv',
          arguments: {
            input: ['slash \\\\ slash']
          }
        }]
      };
      const expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv input="slash \\\\\\\\ slash"');
    });
    it('single expression string value with a double quote', () => {
      const astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'csv',
          arguments: {
            input: ['stuff\nthings\n"such"']
          }
        }]
      };
      const expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv input="stuff\nthings\n\\"such\\""');
    });
    it('single expression with number argument', () => {
      const astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'series',
          arguments: {
            input: [1234]
          }
        }]
      };
      const expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('series input=1234');
    });
    it('single expression with boolean argument', () => {
      const astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'series',
          arguments: {
            input: [true]
          }
        }]
      };
      const expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('series input=true');
    });
    it('single expression with null argument', () => {
      const astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'series',
          arguments: {
            input: [null]
          }
        }]
      };
      const expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('series input=null');
    });
    it('single expression with multiple arguments', () => {
      const astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'csv',
          arguments: {
            input: ['stuff\nthings'],
            separator: ['\\n']
          }
        }]
      };
      const expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv input="stuff\nthings" separator="\\\\n"');
    });
    it('single expression with multiple and repeated arguments', () => {
      const astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'csv',
          arguments: {
            input: ['stuff\nthings', 'more,things\nmore,stuff'],
            separator: ['\\n']
          }
        }]
      };
      const expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv input="stuff\nthings" input="more,things\nmore,stuff" separator="\\\\n"');
    });
    it('single expression with `getcalc` expression argument', () => {
      const astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'csv',
          arguments: {
            calc: [{
              type: 'expression',
              chain: [{
                type: 'function',
                function: 'getcalc',
                arguments: {}
              }]
            }],
            input: ['stuff\nthings']
          }
        }]
      };
      const expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv calc={getcalc} input="stuff\nthings"');
    });
    it('single expression with `partcalc` expression argument', () => {
      const astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'csv',
          arguments: {
            calc: [{
              type: 'expression',
              chain: [{
                type: 'function',
                function: 'partcalc',
                arguments: {}
              }]
            }],
            input: ['stuff\nthings']
          }
        }]
      };
      const expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv calc={partcalc} input="stuff\nthings"');
    });
    it('single expression with expression arguments, with arguments', () => {
      const astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'csv',
          arguments: {
            sep: [{
              type: 'expression',
              chain: [{
                type: 'function',
                function: 'partcalc',
                arguments: {
                  type: ['comma']
                }
              }]
            }],
            input: ['stuff\nthings'],
            break: [{
              type: 'expression',
              chain: [{
                type: 'function',
                function: 'setBreak',
                arguments: {
                  type: ['newline']
                }
              }]
            }]
          }
        }]
      };
      const expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv sep={partcalc type="comma"} input="stuff\nthings" break={setBreak type="newline"}');
    });
  });
  describe('multiple expressions', () => {
    it('two chained expressions', () => {
      const astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'csv',
          arguments: {
            input: ['year,make,model,price\n2016,honda,cr-v,23845\n2016,honda,fit,15890,\n2016,honda,civic,18640']
          }
        }, {
          type: 'function',
          function: 'line',
          arguments: {
            x: [{
              type: 'expression',
              chain: [{
                type: 'function',
                function: 'distinct',
                arguments: {
                  f: ['year']
                }
              }]
            }],
            y: [{
              type: 'expression',
              chain: [{
                type: 'function',
                function: 'sum',
                arguments: {
                  f: ['price']
                }
              }]
            }],
            colors: [{
              type: 'expression',
              chain: [{
                type: 'function',
                function: 'distinct',
                arguments: {
                  f: ['model']
                }
              }]
            }]
          }
        }]
      };
      const expression = (0, _ast.toExpression)(astObj);
      const expected = ['csv \n  input="year,make,model,price', '2016,honda,cr-v,23845', '2016,honda,fit,15890,', '2016,honda,civic,18640"\n| line x={distinct f="year"} y={sum f="price"} colors={distinct f="model"}'];
      expect(expression).toBe(expected.join('\n'));
    });
    it('three chained expressions', () => {
      const astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'csv',
          arguments: {
            input: ['year,make,model,price\n2016,honda,cr-v,23845\n2016,honda,fit,15890,\n2016,honda,civic,18640']
          }
        }, {
          type: 'function',
          function: 'pointseries',
          arguments: {
            x: [{
              type: 'expression',
              chain: [{
                type: 'function',
                function: 'distinct',
                arguments: {
                  f: ['year']
                }
              }]
            }],
            y: [{
              type: 'expression',
              chain: [{
                type: 'function',
                function: 'sum',
                arguments: {
                  f: ['price']
                }
              }]
            }],
            colors: [{
              type: 'expression',
              chain: [{
                type: 'function',
                function: 'distinct',
                arguments: {
                  f: ['model']
                }
              }]
            }]
          }
        }, {
          type: 'function',
          function: 'line',
          arguments: {
            pallette: [{
              type: 'expression',
              chain: [{
                type: 'function',
                function: 'getColorPallette',
                arguments: {
                  name: ['elastic']
                }
              }]
            }]
          }
        }]
      };
      const expression = (0, _ast.toExpression)(astObj);
      const expected = ['csv \n  input="year,make,model,price', '2016,honda,cr-v,23845', '2016,honda,fit,15890,', '2016,honda,civic,18640"\n| pointseries x={distinct f="year"} y={sum f="price"} ' + 'colors={distinct f="model"}\n| line pallette={getColorPallette name="elastic"}'];
      expect(expression).toBe(expected.join('\n'));
    });
  });
  describe('unnamed arguments', () => {
    it('only unnamed', () => {
      const astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'list',
          arguments: {
            _: ['one', 'two', 'three']
          }
        }]
      };
      const expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('list "one" "two" "three"');
    });
    it('named and unnamed', () => {
      const astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          function: 'both',
          arguments: {
            named: ['example'],
            another: ['item'],
            _: ['one', 'two', 'three']
          }
        }]
      };
      const expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('both named="example" another="item" "one" "two" "three"');
    });
  });
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfYXN0IiwicmVxdWlyZSIsImRlc2NyaWJlIiwiaXQiLCJlcnJNc2ciLCJhc3RPYmplY3QiLCJoZWxsbyIsImV4cGVjdCIsInRvRXhwcmVzc2lvbiIsInRvVGhyb3dFcnJvciIsInR5cGUiLCJpbnZhbGlkVHlwZXMiLCJ2YWxpZGF0ZSIsIm9iaiIsImkiLCJsZW5ndGgiLCJjaGFpbiIsImZ1bmN0aW9uIiwiYXJndW1lbnRzIiwiYXJnVHlwZSIsImNvbmNhdCIsInRlc3QiLCJ2YWx1ZSIsImludmFsaWQiLCJhc3RPYmoiLCJleHByZXNzaW9uIiwidG9CZSIsImlucHV0Iiwic2VwYXJhdG9yIiwiY2FsYyIsInNlcCIsImJyZWFrIiwieCIsImYiLCJ5IiwiY29sb3JzIiwiZXhwZWN0ZWQiLCJqb2luIiwicGFsbGV0dGUiLCJuYW1lIiwiXyIsIm5hbWVkIiwiYW5vdGhlciJdLCJzb3VyY2VzIjpbIi4uLy4uLy4uL3NyYy9jb21tb24vbGliL2FzdC50b19leHByZXNzaW9uLnRlc3QuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgeyB0b0V4cHJlc3Npb24gfSBmcm9tICcuL2FzdCc7XG5cbmRlc2NyaWJlKCdhc3QgdG9FeHByZXNzaW9uJywgKCkgPT4ge1xuICBkZXNjcmliZSgnc2luZ2xlIGV4cHJlc3Npb24nLCAoKSA9PiB7XG4gICAgaXQoJ3Rocm93cyBpZiBubyB0eXBlIGluY2x1ZGVkJywgKCkgPT4ge1xuICAgICAgY29uc3QgZXJyTXNnID0gJ09iamVjdHMgbXVzdCBoYXZlIGEgdHlwZSBwcm9wZXJ0eSc7XG4gICAgICBjb25zdCBhc3RPYmplY3QgPSB7IGhlbGxvOiAnd29ybGQnIH07XG4gICAgICBleHBlY3QoKCkgPT4gdG9FeHByZXNzaW9uKGFzdE9iamVjdCkpLnRvVGhyb3dFcnJvcihlcnJNc2cpO1xuICAgIH0pO1xuXG4gICAgaXQoJ3Rocm93cyBpZiBub3QgY29ycmVjdCB0eXBlJywgKCkgPT4ge1xuICAgICAgY29uc3QgZXJyTXNnID0gJ0V4cHJlc3Npb24gbXVzdCBiZSBhbiBleHByZXNzaW9uIG9yIGFyZ3VtZW50IGZ1bmN0aW9uJztcbiAgICAgIGNvbnN0IGFzdE9iamVjdCA9IHtcbiAgICAgICAgdHlwZTogJ2hpJyxcbiAgICAgICAgaGVsbG86ICd3b3JsZCcsXG4gICAgICB9O1xuICAgICAgZXhwZWN0KCgpID0+IHRvRXhwcmVzc2lvbihhc3RPYmplY3QpKS50b1Rocm93RXJyb3IoZXJyTXNnKTtcbiAgICB9KTtcblxuICAgIGl0KCd0aHJvd3MgaWYgZXhwcmVzc2lvbiB3aXRob3V0IGNoYWluJywgKCkgPT4ge1xuICAgICAgY29uc3QgZXJyTXNnID0gJ0V4cHJlc3Npb25zIG11c3QgY29udGFpbiBhIGNoYWluJztcbiAgICAgIGNvbnN0IGFzdE9iamVjdCA9IHtcbiAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICBoZWxsbzogJ3dvcmxkJyxcbiAgICAgIH07XG4gICAgICBleHBlY3QoKCkgPT4gdG9FeHByZXNzaW9uKGFzdE9iamVjdCkpLnRvVGhyb3dFcnJvcihlcnJNc2cpO1xuICAgIH0pO1xuXG4gICAgaXQoJ3Rocm93cyBpZiBhcmd1bWVudHMgdHlwZSBpcyBpbnZhbGlkJywgKCkgPT4ge1xuICAgICAgY29uc3QgZXJyTXNnID0gJ0FyZ3VtZW50cyBjYW4gb25seSBiZSBhbiBvYmplY3QnO1xuICAgICAgY29uc3QgaW52YWxpZFR5cGVzID0gW251bGwsIFtdXTtcblxuICAgICAgZnVuY3Rpb24gdmFsaWRhdGUob2JqKSB7XG4gICAgICAgIGV4cGVjdCgoKSA9PiB0b0V4cHJlc3Npb24ob2JqKSkudG9UaHJvd0Vycm9yKGVyck1zZyk7XG4gICAgICB9XG5cbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgaW52YWxpZFR5cGVzLmxlbmd0aDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGFzdE9iamVjdCA9IHtcbiAgICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgICAgZnVuY3Rpb246ICd0ZXN0JyxcbiAgICAgICAgICAgICAgYXJndW1lbnRzOiBpbnZhbGlkVHlwZXNbaV0sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIF0sXG4gICAgICAgIH07XG5cbiAgICAgICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWxvb3AtZnVuY1xuICAgICAgICB2YWxpZGF0ZShhc3RPYmplY3QpO1xuICAgICAgfVxuICAgIH0pO1xuXG4gICAgaXQoJ3Rocm93cyBpZiBmdW5jdGlvbiBhcmd1bWVudHMgdHlwZSBpcyBpbnZhbGlkJywgKCkgPT4ge1xuICAgICAgY29uc3QgZXJyTXNnID0gJ0FyZ3VtZW50cyBjYW4gb25seSBiZSBhbiBvYmplY3QnO1xuICAgICAgY29uc3QgYXN0T2JqZWN0ID0ge1xuICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICBmdW5jdGlvbjogJ3BvaW50c2VyaWVzJyxcbiAgICAgICAgYXJndW1lbnRzOiBudWxsLFxuICAgICAgfTtcbiAgICAgIGV4cGVjdCgoKSA9PiB0b0V4cHJlc3Npb24oYXN0T2JqZWN0KSkudG9UaHJvd0Vycm9yKGVyck1zZyk7XG4gICAgfSk7XG5cbiAgICBpdCgndGhyb3dzIG9uIGludmFsaWQgYXJndW1lbnQgdHlwZScsICgpID0+IHtcbiAgICAgIGNvbnN0IGFyZ1R5cGUgPSAnX19pbnZhbGlkX193YXRfXyc7XG4gICAgICBjb25zdCBlcnJNc2cgPSBgSW52YWxpZCBhcmd1bWVudCB0eXBlIGluIEFTVDogJHthcmdUeXBlfWA7XG4gICAgICBjb25zdCBhc3RPYmplY3QgPSB7XG4gICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgZnVuY3Rpb246ICd0ZXN0JyxcbiAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICB0ZXN0OiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgdHlwZTogYXJnVHlwZSxcbiAgICAgICAgICAgICAgICAgIHZhbHVlOiAnaW52YWxpZCB0eXBlJyxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfTtcblxuICAgICAgZXhwZWN0KCgpID0+IHRvRXhwcmVzc2lvbihhc3RPYmplY3QpKS50b1Rocm93RXJyb3IoZXJyTXNnKTtcbiAgICB9KTtcblxuICAgIGl0KCd0aHJvd3Mgb24gZXhwcmVzc2lvbnMgd2l0aG91dCBjaGFpbnMnLCAoKSA9PiB7XG4gICAgICBjb25zdCBlcnJNc2cgPSAnRXhwcmVzc2lvbnMgbXVzdCBjb250YWluIGEgY2hhaW4nO1xuXG4gICAgICBjb25zdCBhc3RPYmplY3QgPSB7XG4gICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgZnVuY3Rpb246ICd0ZXN0JyxcbiAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICB0ZXN0OiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICAgICAgICAgICAgaW52YWxpZDogJ25vIGNoYWluIGhlcmUnLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9O1xuXG4gICAgICBleHBlY3QoKCkgPT4gdG9FeHByZXNzaW9uKGFzdE9iamVjdCkpLnRvVGhyb3dFcnJvcihlcnJNc2cpO1xuICAgIH0pO1xuXG4gICAgaXQoJ3Rocm93cyBvbiBuYW1lbGVzcyBmdW5jdGlvbnMgYW5kIHBhcnRpYWxzJywgKCkgPT4ge1xuICAgICAgY29uc3QgZXJyTXNnID0gJ0Z1bmN0aW9ucyBtdXN0IGhhdmUgYSBmdW5jdGlvbiBuYW1lJztcblxuICAgICAgY29uc3QgYXN0T2JqZWN0ID0ge1xuICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgIGNoYWluOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgIGZ1bmN0aW9uOiAnJyxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfTtcblxuICAgICAgZXhwZWN0KCgpID0+IHRvRXhwcmVzc2lvbihhc3RPYmplY3QpKS50b1Rocm93RXJyb3IoZXJyTXNnKTtcbiAgICB9KTtcblxuICAgIGl0KCdzaW5nbGUgZXhwcmVzc2lvbicsICgpID0+IHtcbiAgICAgIGNvbnN0IGFzdE9iaiA9IHtcbiAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICBjaGFpbjogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICBmdW5jdGlvbjogJ2NzdicsXG4gICAgICAgICAgICBhcmd1bWVudHM6IHt9LFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9O1xuXG4gICAgICBjb25zdCBleHByZXNzaW9uID0gdG9FeHByZXNzaW9uKGFzdE9iaik7XG4gICAgICBleHBlY3QoZXhwcmVzc2lvbikudG9CZSgnY3N2Jyk7XG4gICAgfSk7XG5cbiAgICBpdCgnc2luZ2xlIGV4cHJlc3Npb24gd2l0aCBzdHJpbmcgYXJndW1lbnQnLCAoKSA9PiB7XG4gICAgICBjb25zdCBhc3RPYmogPSB7XG4gICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgZnVuY3Rpb246ICdjc3YnLFxuICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgIGlucHV0OiBbJ3N0dWZmXFxudGhpbmdzJ10sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9O1xuXG4gICAgICBjb25zdCBleHByZXNzaW9uID0gdG9FeHByZXNzaW9uKGFzdE9iaik7XG4gICAgICBleHBlY3QoZXhwcmVzc2lvbikudG9CZSgnY3N2IGlucHV0PVwic3R1ZmZcXG50aGluZ3NcIicpO1xuICAgIH0pO1xuXG4gICAgaXQoJ3NpbmdsZSBleHByZXNzaW9uIHN0cmluZyB2YWx1ZSB3aXRoIGEgYmFja3NsYXNoJywgKCkgPT4ge1xuICAgICAgY29uc3QgYXN0T2JqID0ge1xuICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgIGNoYWluOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgIGZ1bmN0aW9uOiAnY3N2JyxcbiAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICBpbnB1dDogWydzbGFzaCBcXFxcXFxcXCBzbGFzaCddLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfTtcblxuICAgICAgY29uc3QgZXhwcmVzc2lvbiA9IHRvRXhwcmVzc2lvbihhc3RPYmopO1xuICAgICAgZXhwZWN0KGV4cHJlc3Npb24pLnRvQmUoJ2NzdiBpbnB1dD1cInNsYXNoIFxcXFxcXFxcXFxcXFxcXFwgc2xhc2hcIicpO1xuICAgIH0pO1xuXG4gICAgaXQoJ3NpbmdsZSBleHByZXNzaW9uIHN0cmluZyB2YWx1ZSB3aXRoIGEgZG91YmxlIHF1b3RlJywgKCkgPT4ge1xuICAgICAgY29uc3QgYXN0T2JqID0ge1xuICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgIGNoYWluOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgIGZ1bmN0aW9uOiAnY3N2JyxcbiAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICBpbnB1dDogWydzdHVmZlxcbnRoaW5nc1xcblwic3VjaFwiJ10sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9O1xuXG4gICAgICBjb25zdCBleHByZXNzaW9uID0gdG9FeHByZXNzaW9uKGFzdE9iaik7XG4gICAgICBleHBlY3QoZXhwcmVzc2lvbikudG9CZSgnY3N2IGlucHV0PVwic3R1ZmZcXG50aGluZ3NcXG5cXFxcXCJzdWNoXFxcXFwiXCInKTtcbiAgICB9KTtcblxuICAgIGl0KCdzaW5nbGUgZXhwcmVzc2lvbiB3aXRoIG51bWJlciBhcmd1bWVudCcsICgpID0+IHtcbiAgICAgIGNvbnN0IGFzdE9iaiA9IHtcbiAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICBjaGFpbjogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICBmdW5jdGlvbjogJ3NlcmllcycsXG4gICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgaW5wdXQ6IFsxMjM0XSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IGV4cHJlc3Npb24gPSB0b0V4cHJlc3Npb24oYXN0T2JqKTtcbiAgICAgIGV4cGVjdChleHByZXNzaW9uKS50b0JlKCdzZXJpZXMgaW5wdXQ9MTIzNCcpO1xuICAgIH0pO1xuXG4gICAgaXQoJ3NpbmdsZSBleHByZXNzaW9uIHdpdGggYm9vbGVhbiBhcmd1bWVudCcsICgpID0+IHtcbiAgICAgIGNvbnN0IGFzdE9iaiA9IHtcbiAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICBjaGFpbjogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICBmdW5jdGlvbjogJ3NlcmllcycsXG4gICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgaW5wdXQ6IFt0cnVlXSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IGV4cHJlc3Npb24gPSB0b0V4cHJlc3Npb24oYXN0T2JqKTtcbiAgICAgIGV4cGVjdChleHByZXNzaW9uKS50b0JlKCdzZXJpZXMgaW5wdXQ9dHJ1ZScpO1xuICAgIH0pO1xuXG4gICAgaXQoJ3NpbmdsZSBleHByZXNzaW9uIHdpdGggbnVsbCBhcmd1bWVudCcsICgpID0+IHtcbiAgICAgIGNvbnN0IGFzdE9iaiA9IHtcbiAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICBjaGFpbjogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICBmdW5jdGlvbjogJ3NlcmllcycsXG4gICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgaW5wdXQ6IFtudWxsXSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IGV4cHJlc3Npb24gPSB0b0V4cHJlc3Npb24oYXN0T2JqKTtcbiAgICAgIGV4cGVjdChleHByZXNzaW9uKS50b0JlKCdzZXJpZXMgaW5wdXQ9bnVsbCcpO1xuICAgIH0pO1xuXG4gICAgaXQoJ3NpbmdsZSBleHByZXNzaW9uIHdpdGggbXVsdGlwbGUgYXJndW1lbnRzJywgKCkgPT4ge1xuICAgICAgY29uc3QgYXN0T2JqID0ge1xuICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgIGNoYWluOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgIGZ1bmN0aW9uOiAnY3N2JyxcbiAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICBpbnB1dDogWydzdHVmZlxcbnRoaW5ncyddLFxuICAgICAgICAgICAgICBzZXBhcmF0b3I6IFsnXFxcXG4nXSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IGV4cHJlc3Npb24gPSB0b0V4cHJlc3Npb24oYXN0T2JqKTtcbiAgICAgIGV4cGVjdChleHByZXNzaW9uKS50b0JlKCdjc3YgaW5wdXQ9XCJzdHVmZlxcbnRoaW5nc1wiIHNlcGFyYXRvcj1cIlxcXFxcXFxcblwiJyk7XG4gICAgfSk7XG5cbiAgICBpdCgnc2luZ2xlIGV4cHJlc3Npb24gd2l0aCBtdWx0aXBsZSBhbmQgcmVwZWF0ZWQgYXJndW1lbnRzJywgKCkgPT4ge1xuICAgICAgY29uc3QgYXN0T2JqID0ge1xuICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgIGNoYWluOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgIGZ1bmN0aW9uOiAnY3N2JyxcbiAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICBpbnB1dDogWydzdHVmZlxcbnRoaW5ncycsICdtb3JlLHRoaW5nc1xcbm1vcmUsc3R1ZmYnXSxcbiAgICAgICAgICAgICAgc2VwYXJhdG9yOiBbJ1xcXFxuJ10sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9O1xuXG4gICAgICBjb25zdCBleHByZXNzaW9uID0gdG9FeHByZXNzaW9uKGFzdE9iaik7XG4gICAgICBleHBlY3QoZXhwcmVzc2lvbikudG9CZShcbiAgICAgICAgJ2NzdiBpbnB1dD1cInN0dWZmXFxudGhpbmdzXCIgaW5wdXQ9XCJtb3JlLHRoaW5nc1xcbm1vcmUsc3R1ZmZcIiBzZXBhcmF0b3I9XCJcXFxcXFxcXG5cIidcbiAgICAgICk7XG4gICAgfSk7XG5cbiAgICBpdCgnc2luZ2xlIGV4cHJlc3Npb24gd2l0aCBgZ2V0Y2FsY2AgZXhwcmVzc2lvbiBhcmd1bWVudCcsICgpID0+IHtcbiAgICAgIGNvbnN0IGFzdE9iaiA9IHtcbiAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICBjaGFpbjogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICBmdW5jdGlvbjogJ2NzdicsXG4gICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgY2FsYzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgICAgICAgICAgIGNoYWluOiBbXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgICAgICAgICAgIGZ1bmN0aW9uOiAnZ2V0Y2FsYycsXG4gICAgICAgICAgICAgICAgICAgICAgYXJndW1lbnRzOiB7fSxcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgaW5wdXQ6IFsnc3R1ZmZcXG50aGluZ3MnXSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IGV4cHJlc3Npb24gPSB0b0V4cHJlc3Npb24oYXN0T2JqKTtcbiAgICAgIGV4cGVjdChleHByZXNzaW9uKS50b0JlKCdjc3YgY2FsYz17Z2V0Y2FsY30gaW5wdXQ9XCJzdHVmZlxcbnRoaW5nc1wiJyk7XG4gICAgfSk7XG5cbiAgICBpdCgnc2luZ2xlIGV4cHJlc3Npb24gd2l0aCBgcGFydGNhbGNgIGV4cHJlc3Npb24gYXJndW1lbnQnLCAoKSA9PiB7XG4gICAgICBjb25zdCBhc3RPYmogPSB7XG4gICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgZnVuY3Rpb246ICdjc3YnLFxuICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgIGNhbGM6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgICAgICAgICAgICBjaGFpbjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgICAgICAgICAgICBmdW5jdGlvbjogJ3BhcnRjYWxjJyxcbiAgICAgICAgICAgICAgICAgICAgICBhcmd1bWVudHM6IHt9LFxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBpbnB1dDogWydzdHVmZlxcbnRoaW5ncyddLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfTtcblxuICAgICAgY29uc3QgZXhwcmVzc2lvbiA9IHRvRXhwcmVzc2lvbihhc3RPYmopO1xuICAgICAgZXhwZWN0KGV4cHJlc3Npb24pLnRvQmUoJ2NzdiBjYWxjPXtwYXJ0Y2FsY30gaW5wdXQ9XCJzdHVmZlxcbnRoaW5nc1wiJyk7XG4gICAgfSk7XG5cbiAgICBpdCgnc2luZ2xlIGV4cHJlc3Npb24gd2l0aCBleHByZXNzaW9uIGFyZ3VtZW50cywgd2l0aCBhcmd1bWVudHMnLCAoKSA9PiB7XG4gICAgICBjb25zdCBhc3RPYmogPSB7XG4gICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgZnVuY3Rpb246ICdjc3YnLFxuICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgIHNlcDogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgICAgICAgICAgIGNoYWluOiBbXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgICAgICAgICAgIGZ1bmN0aW9uOiAncGFydGNhbGMnLFxuICAgICAgICAgICAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICAgICAgICAgICAgdHlwZTogWydjb21tYSddLFxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIGlucHV0OiBbJ3N0dWZmXFxudGhpbmdzJ10sXG4gICAgICAgICAgICAgIGJyZWFrOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICAgICAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICAgICAgICAgICAgZnVuY3Rpb246ICdzZXRCcmVhaycsXG4gICAgICAgICAgICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0eXBlOiBbJ25ld2xpbmUnXSxcbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfTtcblxuICAgICAgY29uc3QgZXhwcmVzc2lvbiA9IHRvRXhwcmVzc2lvbihhc3RPYmopO1xuICAgICAgZXhwZWN0KGV4cHJlc3Npb24pLnRvQmUoXG4gICAgICAgICdjc3Ygc2VwPXtwYXJ0Y2FsYyB0eXBlPVwiY29tbWFcIn0gaW5wdXQ9XCJzdHVmZlxcbnRoaW5nc1wiIGJyZWFrPXtzZXRCcmVhayB0eXBlPVwibmV3bGluZVwifSdcbiAgICAgICk7XG4gICAgfSk7XG4gIH0pO1xuXG4gIGRlc2NyaWJlKCdtdWx0aXBsZSBleHByZXNzaW9ucycsICgpID0+IHtcbiAgICBpdCgndHdvIGNoYWluZWQgZXhwcmVzc2lvbnMnLCAoKSA9PiB7XG4gICAgICBjb25zdCBhc3RPYmogPSB7XG4gICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgZnVuY3Rpb246ICdjc3YnLFxuICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgIGlucHV0OiBbXG4gICAgICAgICAgICAgICAgJ3llYXIsbWFrZSxtb2RlbCxwcmljZVxcbjIwMTYsaG9uZGEsY3ItdiwyMzg0NVxcbjIwMTYsaG9uZGEsZml0LDE1ODkwLFxcbjIwMTYsaG9uZGEsY2l2aWMsMTg2NDAnLFxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICBmdW5jdGlvbjogJ2xpbmUnLFxuICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgIHg6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgICAgICAgICAgICBjaGFpbjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgICAgICAgICAgICBmdW5jdGlvbjogJ2Rpc3RpbmN0JyxcbiAgICAgICAgICAgICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGY6IFsneWVhciddLFxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIHk6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgICAgICAgICAgICBjaGFpbjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgICAgICAgICAgICBmdW5jdGlvbjogJ3N1bScsXG4gICAgICAgICAgICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBmOiBbJ3ByaWNlJ10sXG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgY29sb3JzOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICAgICAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICAgICAgICAgICAgZnVuY3Rpb246ICdkaXN0aW5jdCcsXG4gICAgICAgICAgICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBmOiBbJ21vZGVsJ10sXG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IGV4cHJlc3Npb24gPSB0b0V4cHJlc3Npb24oYXN0T2JqKTtcbiAgICAgIGNvbnN0IGV4cGVjdGVkID0gW1xuICAgICAgICAnY3N2IFxcbiAgaW5wdXQ9XCJ5ZWFyLG1ha2UsbW9kZWwscHJpY2UnLFxuICAgICAgICAnMjAxNixob25kYSxjci12LDIzODQ1JyxcbiAgICAgICAgJzIwMTYsaG9uZGEsZml0LDE1ODkwLCcsXG4gICAgICAgICcyMDE2LGhvbmRhLGNpdmljLDE4NjQwXCJcXG58IGxpbmUgeD17ZGlzdGluY3QgZj1cInllYXJcIn0geT17c3VtIGY9XCJwcmljZVwifSBjb2xvcnM9e2Rpc3RpbmN0IGY9XCJtb2RlbFwifScsXG4gICAgICBdO1xuICAgICAgZXhwZWN0KGV4cHJlc3Npb24pLnRvQmUoZXhwZWN0ZWQuam9pbignXFxuJykpO1xuICAgIH0pO1xuXG4gICAgaXQoJ3RocmVlIGNoYWluZWQgZXhwcmVzc2lvbnMnLCAoKSA9PiB7XG4gICAgICBjb25zdCBhc3RPYmogPSB7XG4gICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgZnVuY3Rpb246ICdjc3YnLFxuICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgIGlucHV0OiBbXG4gICAgICAgICAgICAgICAgJ3llYXIsbWFrZSxtb2RlbCxwcmljZVxcbjIwMTYsaG9uZGEsY3ItdiwyMzg0NVxcbjIwMTYsaG9uZGEsZml0LDE1ODkwLFxcbjIwMTYsaG9uZGEsY2l2aWMsMTg2NDAnLFxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICAgIHtcbiAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICBmdW5jdGlvbjogJ3BvaW50c2VyaWVzJyxcbiAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICB4OiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICAgICAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICAgICAgICAgICAgZnVuY3Rpb246ICdkaXN0aW5jdCcsXG4gICAgICAgICAgICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBmOiBbJ3llYXInXSxcbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICB5OiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICAgICAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICAgICAgICAgICAgZnVuY3Rpb246ICdzdW0nLFxuICAgICAgICAgICAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICAgICAgICAgICAgZjogWydwcmljZSddLFxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIGNvbG9yczogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgICAgICAgICAgIGNoYWluOiBbXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgICAgICAgICAgIGZ1bmN0aW9uOiAnZGlzdGluY3QnLFxuICAgICAgICAgICAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICAgICAgICAgICAgZjogWydtb2RlbCddLFxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgIGZ1bmN0aW9uOiAnbGluZScsXG4gICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgcGFsbGV0dGU6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgICAgICAgICAgICBjaGFpbjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgICAgICAgICAgICBmdW5jdGlvbjogJ2dldENvbG9yUGFsbGV0dGUnLFxuICAgICAgICAgICAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICAgICAgICAgICAgbmFtZTogWydlbGFzdGljJ10sXG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IGV4cHJlc3Npb24gPSB0b0V4cHJlc3Npb24oYXN0T2JqKTtcbiAgICAgIGNvbnN0IGV4cGVjdGVkID0gW1xuICAgICAgICAnY3N2IFxcbiAgaW5wdXQ9XCJ5ZWFyLG1ha2UsbW9kZWwscHJpY2UnLFxuICAgICAgICAnMjAxNixob25kYSxjci12LDIzODQ1JyxcbiAgICAgICAgJzIwMTYsaG9uZGEsZml0LDE1ODkwLCcsXG4gICAgICAgICcyMDE2LGhvbmRhLGNpdmljLDE4NjQwXCJcXG58IHBvaW50c2VyaWVzIHg9e2Rpc3RpbmN0IGY9XCJ5ZWFyXCJ9IHk9e3N1bSBmPVwicHJpY2VcIn0gJyArXG4gICAgICAgICAgJ2NvbG9ycz17ZGlzdGluY3QgZj1cIm1vZGVsXCJ9XFxufCBsaW5lIHBhbGxldHRlPXtnZXRDb2xvclBhbGxldHRlIG5hbWU9XCJlbGFzdGljXCJ9JyxcbiAgICAgIF07XG4gICAgICBleHBlY3QoZXhwcmVzc2lvbikudG9CZShleHBlY3RlZC5qb2luKCdcXG4nKSk7XG4gICAgfSk7XG4gIH0pO1xuXG4gIGRlc2NyaWJlKCd1bm5hbWVkIGFyZ3VtZW50cycsICgpID0+IHtcbiAgICBpdCgnb25seSB1bm5hbWVkJywgKCkgPT4ge1xuICAgICAgY29uc3QgYXN0T2JqID0ge1xuICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgIGNoYWluOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgIGZ1bmN0aW9uOiAnbGlzdCcsXG4gICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgXzogWydvbmUnLCAndHdvJywgJ3RocmVlJ10sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9O1xuXG4gICAgICBjb25zdCBleHByZXNzaW9uID0gdG9FeHByZXNzaW9uKGFzdE9iaik7XG4gICAgICBleHBlY3QoZXhwcmVzc2lvbikudG9CZSgnbGlzdCBcIm9uZVwiIFwidHdvXCIgXCJ0aHJlZVwiJyk7XG4gICAgfSk7XG5cbiAgICBpdCgnbmFtZWQgYW5kIHVubmFtZWQnLCAoKSA9PiB7XG4gICAgICBjb25zdCBhc3RPYmogPSB7XG4gICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgZnVuY3Rpb246ICdib3RoJyxcbiAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICBuYW1lZDogWydleGFtcGxlJ10sXG4gICAgICAgICAgICAgIGFub3RoZXI6IFsnaXRlbSddLFxuICAgICAgICAgICAgICBfOiBbJ29uZScsICd0d28nLCAndGhyZWUnXSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IGV4cHJlc3Npb24gPSB0b0V4cHJlc3Npb24oYXN0T2JqKTtcbiAgICAgIGV4cGVjdChleHByZXNzaW9uKS50b0JlKCdib3RoIG5hbWVkPVwiZXhhbXBsZVwiIGFub3RoZXI9XCJpdGVtXCIgXCJvbmVcIiBcInR3b1wiIFwidGhyZWVcIicpO1xuICAgIH0pO1xuICB9KTtcbn0pO1xuIl0sIm1hcHBpbmdzIjoiOztBQThCQSxJQUFBQSxJQUFBLEdBQUFDLE9BQUE7QUE5QkE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUlBQyxRQUFRLENBQUMsa0JBQWtCLEVBQUUsTUFBTTtFQUNqQ0EsUUFBUSxDQUFDLG1CQUFtQixFQUFFLE1BQU07SUFDbENDLEVBQUUsQ0FBQyw0QkFBNEIsRUFBRSxNQUFNO01BQ3JDLE1BQU1DLE1BQU0sR0FBRyxtQ0FBbUM7TUFDbEQsTUFBTUMsU0FBUyxHQUFHO1FBQUVDLEtBQUssRUFBRTtNQUFRLENBQUM7TUFDcENDLE1BQU0sQ0FBQyxNQUFNLElBQUFDLGlCQUFZLEVBQUNILFNBQVMsQ0FBQyxDQUFDLENBQUNJLFlBQVksQ0FBQ0wsTUFBTSxDQUFDO0lBQzVELENBQUMsQ0FBQztJQUVGRCxFQUFFLENBQUMsNEJBQTRCLEVBQUUsTUFBTTtNQUNyQyxNQUFNQyxNQUFNLEdBQUcsdURBQXVEO01BQ3RFLE1BQU1DLFNBQVMsR0FBRztRQUNoQkssSUFBSSxFQUFFLElBQUk7UUFDVkosS0FBSyxFQUFFO01BQ1QsQ0FBQztNQUNEQyxNQUFNLENBQUMsTUFBTSxJQUFBQyxpQkFBWSxFQUFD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