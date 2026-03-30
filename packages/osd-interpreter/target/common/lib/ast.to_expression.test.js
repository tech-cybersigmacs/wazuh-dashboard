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

describe('ast toExpression', function () {
  describe('single expression', function () {
    it('throws if no type included', function () {
      var errMsg = 'Objects must have a type property';
      var astObject = {
        hello: 'world'
      };
      expect(function () {
        return (0, _ast.toExpression)(astObject);
      }).toThrowError(errMsg);
    });
    it('throws if not correct type', function () {
      var errMsg = 'Expression must be an expression or argument function';
      var astObject = {
        type: 'hi',
        hello: 'world'
      };
      expect(function () {
        return (0, _ast.toExpression)(astObject);
      }).toThrowError(errMsg);
    });
    it('throws if expression without chain', function () {
      var errMsg = 'Expressions must contain a chain';
      var astObject = {
        type: 'expression',
        hello: 'world'
      };
      expect(function () {
        return (0, _ast.toExpression)(astObject);
      }).toThrowError(errMsg);
    });
    it('throws if arguments type is invalid', function () {
      var errMsg = 'Arguments can only be an object';
      var invalidTypes = [null, []];
      function validate(obj) {
        expect(function () {
          return (0, _ast.toExpression)(obj);
        }).toThrowError(errMsg);
      }
      for (var i = 0; i < invalidTypes.length; i++) {
        var astObject = {
          type: 'expression',
          chain: [{
            type: 'function',
            "function": 'test',
            arguments: invalidTypes[i]
          }]
        };

        // eslint-disable-next-line no-loop-func
        validate(astObject);
      }
    });
    it('throws if function arguments type is invalid', function () {
      var errMsg = 'Arguments can only be an object';
      var astObject = {
        type: 'function',
        "function": 'pointseries',
        arguments: null
      };
      expect(function () {
        return (0, _ast.toExpression)(astObject);
      }).toThrowError(errMsg);
    });
    it('throws on invalid argument type', function () {
      var argType = '__invalid__wat__';
      var errMsg = "Invalid argument type in AST: ".concat(argType);
      var astObject = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'test',
          arguments: {
            test: [{
              type: argType,
              value: 'invalid type'
            }]
          }
        }]
      };
      expect(function () {
        return (0, _ast.toExpression)(astObject);
      }).toThrowError(errMsg);
    });
    it('throws on expressions without chains', function () {
      var errMsg = 'Expressions must contain a chain';
      var astObject = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'test',
          arguments: {
            test: [{
              type: 'expression',
              invalid: 'no chain here'
            }]
          }
        }]
      };
      expect(function () {
        return (0, _ast.toExpression)(astObject);
      }).toThrowError(errMsg);
    });
    it('throws on nameless functions and partials', function () {
      var errMsg = 'Functions must have a function name';
      var astObject = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": ''
        }]
      };
      expect(function () {
        return (0, _ast.toExpression)(astObject);
      }).toThrowError(errMsg);
    });
    it('single expression', function () {
      var astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'csv',
          arguments: {}
        }]
      };
      var expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv');
    });
    it('single expression with string argument', function () {
      var astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'csv',
          arguments: {
            input: ['stuff\nthings']
          }
        }]
      };
      var expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv input="stuff\nthings"');
    });
    it('single expression string value with a backslash', function () {
      var astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'csv',
          arguments: {
            input: ['slash \\\\ slash']
          }
        }]
      };
      var expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv input="slash \\\\\\\\ slash"');
    });
    it('single expression string value with a double quote', function () {
      var astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'csv',
          arguments: {
            input: ['stuff\nthings\n"such"']
          }
        }]
      };
      var expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv input="stuff\nthings\n\\"such\\""');
    });
    it('single expression with number argument', function () {
      var astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'series',
          arguments: {
            input: [1234]
          }
        }]
      };
      var expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('series input=1234');
    });
    it('single expression with boolean argument', function () {
      var astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'series',
          arguments: {
            input: [true]
          }
        }]
      };
      var expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('series input=true');
    });
    it('single expression with null argument', function () {
      var astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'series',
          arguments: {
            input: [null]
          }
        }]
      };
      var expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('series input=null');
    });
    it('single expression with multiple arguments', function () {
      var astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'csv',
          arguments: {
            input: ['stuff\nthings'],
            separator: ['\\n']
          }
        }]
      };
      var expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv input="stuff\nthings" separator="\\\\n"');
    });
    it('single expression with multiple and repeated arguments', function () {
      var astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'csv',
          arguments: {
            input: ['stuff\nthings', 'more,things\nmore,stuff'],
            separator: ['\\n']
          }
        }]
      };
      var expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv input="stuff\nthings" input="more,things\nmore,stuff" separator="\\\\n"');
    });
    it('single expression with `getcalc` expression argument', function () {
      var astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'csv',
          arguments: {
            calc: [{
              type: 'expression',
              chain: [{
                type: 'function',
                "function": 'getcalc',
                arguments: {}
              }]
            }],
            input: ['stuff\nthings']
          }
        }]
      };
      var expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv calc={getcalc} input="stuff\nthings"');
    });
    it('single expression with `partcalc` expression argument', function () {
      var astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'csv',
          arguments: {
            calc: [{
              type: 'expression',
              chain: [{
                type: 'function',
                "function": 'partcalc',
                arguments: {}
              }]
            }],
            input: ['stuff\nthings']
          }
        }]
      };
      var expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv calc={partcalc} input="stuff\nthings"');
    });
    it('single expression with expression arguments, with arguments', function () {
      var astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'csv',
          arguments: {
            sep: [{
              type: 'expression',
              chain: [{
                type: 'function',
                "function": 'partcalc',
                arguments: {
                  type: ['comma']
                }
              }]
            }],
            input: ['stuff\nthings'],
            "break": [{
              type: 'expression',
              chain: [{
                type: 'function',
                "function": 'setBreak',
                arguments: {
                  type: ['newline']
                }
              }]
            }]
          }
        }]
      };
      var expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('csv sep={partcalc type="comma"} input="stuff\nthings" break={setBreak type="newline"}');
    });
  });
  describe('multiple expressions', function () {
    it('two chained expressions', function () {
      var astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'csv',
          arguments: {
            input: ['year,make,model,price\n2016,honda,cr-v,23845\n2016,honda,fit,15890,\n2016,honda,civic,18640']
          }
        }, {
          type: 'function',
          "function": 'line',
          arguments: {
            x: [{
              type: 'expression',
              chain: [{
                type: 'function',
                "function": 'distinct',
                arguments: {
                  f: ['year']
                }
              }]
            }],
            y: [{
              type: 'expression',
              chain: [{
                type: 'function',
                "function": 'sum',
                arguments: {
                  f: ['price']
                }
              }]
            }],
            colors: [{
              type: 'expression',
              chain: [{
                type: 'function',
                "function": 'distinct',
                arguments: {
                  f: ['model']
                }
              }]
            }]
          }
        }]
      };
      var expression = (0, _ast.toExpression)(astObj);
      var expected = ['csv \n  input="year,make,model,price', '2016,honda,cr-v,23845', '2016,honda,fit,15890,', '2016,honda,civic,18640"\n| line x={distinct f="year"} y={sum f="price"} colors={distinct f="model"}'];
      expect(expression).toBe(expected.join('\n'));
    });
    it('three chained expressions', function () {
      var astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'csv',
          arguments: {
            input: ['year,make,model,price\n2016,honda,cr-v,23845\n2016,honda,fit,15890,\n2016,honda,civic,18640']
          }
        }, {
          type: 'function',
          "function": 'pointseries',
          arguments: {
            x: [{
              type: 'expression',
              chain: [{
                type: 'function',
                "function": 'distinct',
                arguments: {
                  f: ['year']
                }
              }]
            }],
            y: [{
              type: 'expression',
              chain: [{
                type: 'function',
                "function": 'sum',
                arguments: {
                  f: ['price']
                }
              }]
            }],
            colors: [{
              type: 'expression',
              chain: [{
                type: 'function',
                "function": 'distinct',
                arguments: {
                  f: ['model']
                }
              }]
            }]
          }
        }, {
          type: 'function',
          "function": 'line',
          arguments: {
            pallette: [{
              type: 'expression',
              chain: [{
                type: 'function',
                "function": 'getColorPallette',
                arguments: {
                  name: ['elastic']
                }
              }]
            }]
          }
        }]
      };
      var expression = (0, _ast.toExpression)(astObj);
      var expected = ['csv \n  input="year,make,model,price', '2016,honda,cr-v,23845', '2016,honda,fit,15890,', '2016,honda,civic,18640"\n| pointseries x={distinct f="year"} y={sum f="price"} ' + 'colors={distinct f="model"}\n| line pallette={getColorPallette name="elastic"}'];
      expect(expression).toBe(expected.join('\n'));
    });
  });
  describe('unnamed arguments', function () {
    it('only unnamed', function () {
      var astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'list',
          arguments: {
            _: ['one', 'two', 'three']
          }
        }]
      };
      var expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('list "one" "two" "three"');
    });
    it('named and unnamed', function () {
      var astObj = {
        type: 'expression',
        chain: [{
          type: 'function',
          "function": 'both',
          arguments: {
            named: ['example'],
            another: ['item'],
            _: ['one', 'two', 'three']
          }
        }]
      };
      var expression = (0, _ast.toExpression)(astObj);
      expect(expression).toBe('both named="example" another="item" "one" "two" "three"');
    });
  });
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfYXN0IiwicmVxdWlyZSIsImRlc2NyaWJlIiwiaXQiLCJlcnJNc2ciLCJhc3RPYmplY3QiLCJoZWxsbyIsImV4cGVjdCIsInRvRXhwcmVzc2lvbiIsInRvVGhyb3dFcnJvciIsInR5cGUiLCJpbnZhbGlkVHlwZXMiLCJ2YWxpZGF0ZSIsIm9iaiIsImkiLCJsZW5ndGgiLCJjaGFpbiIsImFyZ3VtZW50cyIsImFyZ1R5cGUiLCJjb25jYXQiLCJ0ZXN0IiwidmFsdWUiLCJpbnZhbGlkIiwiYXN0T2JqIiwiZXhwcmVzc2lvbiIsInRvQmUiLCJpbnB1dCIsInNlcGFyYXRvciIsImNhbGMiLCJzZXAiLCJ4IiwiZiIsInkiLCJjb2xvcnMiLCJleHBlY3RlZCIsImpvaW4iLCJwYWxsZXR0ZSIsIm5hbWUiLCJfIiwibmFtZWQiLCJhbm90aGVyIl0sInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL2NvbW1vbi9saWIvYXN0LnRvX2V4cHJlc3Npb24udGVzdC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IHRvRXhwcmVzc2lvbiB9IGZyb20gJy4vYXN0JztcblxuZGVzY3JpYmUoJ2FzdCB0b0V4cHJlc3Npb24nLCAoKSA9PiB7XG4gIGRlc2NyaWJlKCdzaW5nbGUgZXhwcmVzc2lvbicsICgpID0+IHtcbiAgICBpdCgndGhyb3dzIGlmIG5vIHR5cGUgaW5jbHVkZWQnLCAoKSA9PiB7XG4gICAgICBjb25zdCBlcnJNc2cgPSAnT2JqZWN0cyBtdXN0IGhhdmUgYSB0eXBlIHByb3BlcnR5JztcbiAgICAgIGNvbnN0IGFzdE9iamVjdCA9IHsgaGVsbG86ICd3b3JsZCcgfTtcbiAgICAgIGV4cGVjdCgoKSA9PiB0b0V4cHJlc3Npb24oYXN0T2JqZWN0KSkudG9UaHJvd0Vycm9yKGVyck1zZyk7XG4gICAgfSk7XG5cbiAgICBpdCgndGhyb3dzIGlmIG5vdCBjb3JyZWN0IHR5cGUnLCAoKSA9PiB7XG4gICAgICBjb25zdCBlcnJNc2cgPSAnRXhwcmVzc2lvbiBtdXN0IGJlIGFuIGV4cHJlc3Npb24gb3IgYXJndW1lbnQgZnVuY3Rpb24nO1xuICAgICAgY29uc3QgYXN0T2JqZWN0ID0ge1xuICAgICAgICB0eXBlOiAnaGknLFxuICAgICAgICBoZWxsbzogJ3dvcmxkJyxcbiAgICAgIH07XG4gICAgICBleHBlY3QoKCkgPT4gdG9FeHByZXNzaW9uKGFzdE9iamVjdCkpLnRvVGhyb3dFcnJvcihlcnJNc2cpO1xuICAgIH0pO1xuXG4gICAgaXQoJ3Rocm93cyBpZiBleHByZXNzaW9uIHdpdGhvdXQgY2hhaW4nLCAoKSA9PiB7XG4gICAgICBjb25zdCBlcnJNc2cgPSAnRXhwcmVzc2lvbnMgbXVzdCBjb250YWluIGEgY2hhaW4nO1xuICAgICAgY29uc3QgYXN0T2JqZWN0ID0ge1xuICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgIGhlbGxvOiAnd29ybGQnLFxuICAgICAgfTtcbiAgICAgIGV4cGVjdCgoKSA9PiB0b0V4cHJlc3Npb24oYXN0T2JqZWN0KSkudG9UaHJvd0Vycm9yKGVyck1zZyk7XG4gICAgfSk7XG5cbiAgICBpdCgndGhyb3dzIGlmIGFyZ3VtZW50cyB0eXBlIGlzIGludmFsaWQnLCAoKSA9PiB7XG4gICAgICBjb25zdCBlcnJNc2cgPSAnQXJndW1lbnRzIGNhbiBvbmx5IGJlIGFuIG9iamVjdCc7XG4gICAgICBjb25zdCBpbnZhbGlkVHlwZXMgPSBbbnVsbCwgW11dO1xuXG4gICAgICBmdW5jdGlvbiB2YWxpZGF0ZShvYmopIHtcbiAgICAgICAgZXhwZWN0KCgpID0+IHRvRXhwcmVzc2lvbihvYmopKS50b1Rocm93RXJyb3IoZXJyTXNnKTtcbiAgICAgIH1cblxuICAgICAgZm9yIChsZXQgaSA9IDA7IGkgPCBpbnZhbGlkVHlwZXMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgY29uc3QgYXN0T2JqZWN0ID0ge1xuICAgICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgICBjaGFpbjogW1xuICAgICAgICAgICAge1xuICAgICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgICBmdW5jdGlvbjogJ3Rlc3QnLFxuICAgICAgICAgICAgICBhcmd1bWVudHM6IGludmFsaWRUeXBlc1tpXSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgXSxcbiAgICAgICAgfTtcblxuICAgICAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tbG9vcC1mdW5jXG4gICAgICAgIHZhbGlkYXRlKGFzdE9iamVjdCk7XG4gICAgICB9XG4gICAgfSk7XG5cbiAgICBpdCgndGhyb3dzIGlmIGZ1bmN0aW9uIGFyZ3VtZW50cyB0eXBlIGlzIGludmFsaWQnLCAoKSA9PiB7XG4gICAgICBjb25zdCBlcnJNc2cgPSAnQXJndW1lbnRzIGNhbiBvbmx5IGJlIGFuIG9iamVjdCc7XG4gICAgICBjb25zdCBhc3RPYmplY3QgPSB7XG4gICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgIGZ1bmN0aW9uOiAncG9pbnRzZXJpZXMnLFxuICAgICAgICBhcmd1bWVudHM6IG51bGwsXG4gICAgICB9O1xuICAgICAgZXhwZWN0KCgpID0+IHRvRXhwcmVzc2lvbihhc3RPYmplY3QpKS50b1Rocm93RXJyb3IoZXJyTXNnKTtcbiAgICB9KTtcblxuICAgIGl0KCd0aHJvd3Mgb24gaW52YWxpZCBhcmd1bWVudCB0eXBlJywgKCkgPT4ge1xuICAgICAgY29uc3QgYXJnVHlwZSA9ICdfX2ludmFsaWRfX3dhdF9fJztcbiAgICAgIGNvbnN0IGVyck1zZyA9IGBJbnZhbGlkIGFyZ3VtZW50IHR5cGUgaW4gQVNUOiAke2FyZ1R5cGV9YDtcbiAgICAgIGNvbnN0IGFzdE9iamVjdCA9IHtcbiAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICBjaGFpbjogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICBmdW5jdGlvbjogJ3Rlc3QnLFxuICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgIHRlc3Q6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICB0eXBlOiBhcmdUeXBlLFxuICAgICAgICAgICAgICAgICAgdmFsdWU6ICdpbnZhbGlkIHR5cGUnLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9O1xuXG4gICAgICBleHBlY3QoKCkgPT4gdG9FeHByZXNzaW9uKGFzdE9iamVjdCkpLnRvVGhyb3dFcnJvcihlcnJNc2cpO1xuICAgIH0pO1xuXG4gICAgaXQoJ3Rocm93cyBvbiBleHByZXNzaW9ucyB3aXRob3V0IGNoYWlucycsICgpID0+IHtcbiAgICAgIGNvbnN0IGVyck1zZyA9ICdFeHByZXNzaW9ucyBtdXN0IGNvbnRhaW4gYSBjaGFpbic7XG5cbiAgICAgIGNvbnN0IGFzdE9iamVjdCA9IHtcbiAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICBjaGFpbjogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICBmdW5jdGlvbjogJ3Rlc3QnLFxuICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgIHRlc3Q6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgICAgICAgICAgICBpbnZhbGlkOiAnbm8gY2hhaW4gaGVyZScsXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG5cbiAgICAgIGV4cGVjdCgoKSA9PiB0b0V4cHJlc3Npb24oYXN0T2JqZWN0KSkudG9UaHJvd0Vycm9yKGVyck1zZyk7XG4gICAgfSk7XG5cbiAgICBpdCgndGhyb3dzIG9uIG5hbWVsZXNzIGZ1bmN0aW9ucyBhbmQgcGFydGlhbHMnLCAoKSA9PiB7XG4gICAgICBjb25zdCBlcnJNc2cgPSAnRnVuY3Rpb25zIG11c3QgaGF2ZSBhIGZ1bmN0aW9uIG5hbWUnO1xuXG4gICAgICBjb25zdCBhc3RPYmplY3QgPSB7XG4gICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgZnVuY3Rpb246ICcnLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9O1xuXG4gICAgICBleHBlY3QoKCkgPT4gdG9FeHByZXNzaW9uKGFzdE9iamVjdCkpLnRvVGhyb3dFcnJvcihlcnJNc2cpO1xuICAgIH0pO1xuXG4gICAgaXQoJ3NpbmdsZSBleHByZXNzaW9uJywgKCkgPT4ge1xuICAgICAgY29uc3QgYXN0T2JqID0ge1xuICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgIGNoYWluOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgIGZ1bmN0aW9uOiAnY3N2JyxcbiAgICAgICAgICAgIGFyZ3VtZW50czoge30sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IGV4cHJlc3Npb24gPSB0b0V4cHJlc3Npb24oYXN0T2JqKTtcbiAgICAgIGV4cGVjdChleHByZXNzaW9uKS50b0JlKCdjc3YnKTtcbiAgICB9KTtcblxuICAgIGl0KCdzaW5nbGUgZXhwcmVzc2lvbiB3aXRoIHN0cmluZyBhcmd1bWVudCcsICgpID0+IHtcbiAgICAgIGNvbnN0IGFzdE9iaiA9IHtcbiAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICBjaGFpbjogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICBmdW5jdGlvbjogJ2NzdicsXG4gICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgaW5wdXQ6IFsnc3R1ZmZcXG50aGluZ3MnXSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IGV4cHJlc3Npb24gPSB0b0V4cHJlc3Npb24oYXN0T2JqKTtcbiAgICAgIGV4cGVjdChleHByZXNzaW9uKS50b0JlKCdjc3YgaW5wdXQ9XCJzdHVmZlxcbnRoaW5nc1wiJyk7XG4gICAgfSk7XG5cbiAgICBpdCgnc2luZ2xlIGV4cHJlc3Npb24gc3RyaW5nIHZhbHVlIHdpdGggYSBiYWNrc2xhc2gnLCAoKSA9PiB7XG4gICAgICBjb25zdCBhc3RPYmogPSB7XG4gICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgZnVuY3Rpb246ICdjc3YnLFxuICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgIGlucHV0OiBbJ3NsYXNoIFxcXFxcXFxcIHNsYXNoJ10sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9O1xuXG4gICAgICBjb25zdCBleHByZXNzaW9uID0gdG9FeHByZXNzaW9uKGFzdE9iaik7XG4gICAgICBleHBlY3QoZXhwcmVzc2lvbikudG9CZSgnY3N2IGlucHV0PVwic2xhc2ggXFxcXFxcXFxcXFxcXFxcXCBzbGFzaFwiJyk7XG4gICAgfSk7XG5cbiAgICBpdCgnc2luZ2xlIGV4cHJlc3Npb24gc3RyaW5nIHZhbHVlIHdpdGggYSBkb3VibGUgcXVvdGUnLCAoKSA9PiB7XG4gICAgICBjb25zdCBhc3RPYmogPSB7XG4gICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgZnVuY3Rpb246ICdjc3YnLFxuICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgIGlucHV0OiBbJ3N0dWZmXFxudGhpbmdzXFxuXCJzdWNoXCInXSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IGV4cHJlc3Npb24gPSB0b0V4cHJlc3Npb24oYXN0T2JqKTtcbiAgICAgIGV4cGVjdChleHByZXNzaW9uKS50b0JlKCdjc3YgaW5wdXQ9XCJzdHVmZlxcbnRoaW5nc1xcblxcXFxcInN1Y2hcXFxcXCJcIicpO1xuICAgIH0pO1xuXG4gICAgaXQoJ3NpbmdsZSBleHByZXNzaW9uIHdpdGggbnVtYmVyIGFyZ3VtZW50JywgKCkgPT4ge1xuICAgICAgY29uc3QgYXN0T2JqID0ge1xuICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgIGNoYWluOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgIGZ1bmN0aW9uOiAnc2VyaWVzJyxcbiAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICBpbnB1dDogWzEyMzRdLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfTtcblxuICAgICAgY29uc3QgZXhwcmVzc2lvbiA9IHRvRXhwcmVzc2lvbihhc3RPYmopO1xuICAgICAgZXhwZWN0KGV4cHJlc3Npb24pLnRvQmUoJ3NlcmllcyBpbnB1dD0xMjM0Jyk7XG4gICAgfSk7XG5cbiAgICBpdCgnc2luZ2xlIGV4cHJlc3Npb24gd2l0aCBib29sZWFuIGFyZ3VtZW50JywgKCkgPT4ge1xuICAgICAgY29uc3QgYXN0T2JqID0ge1xuICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgIGNoYWluOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgIGZ1bmN0aW9uOiAnc2VyaWVzJyxcbiAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICBpbnB1dDogW3RydWVdLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfTtcblxuICAgICAgY29uc3QgZXhwcmVzc2lvbiA9IHRvRXhwcmVzc2lvbihhc3RPYmopO1xuICAgICAgZXhwZWN0KGV4cHJlc3Npb24pLnRvQmUoJ3NlcmllcyBpbnB1dD10cnVlJyk7XG4gICAgfSk7XG5cbiAgICBpdCgnc2luZ2xlIGV4cHJlc3Npb24gd2l0aCBudWxsIGFyZ3VtZW50JywgKCkgPT4ge1xuICAgICAgY29uc3QgYXN0T2JqID0ge1xuICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgIGNoYWluOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgIGZ1bmN0aW9uOiAnc2VyaWVzJyxcbiAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICBpbnB1dDogW251bGxdLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfTtcblxuICAgICAgY29uc3QgZXhwcmVzc2lvbiA9IHRvRXhwcmVzc2lvbihhc3RPYmopO1xuICAgICAgZXhwZWN0KGV4cHJlc3Npb24pLnRvQmUoJ3NlcmllcyBpbnB1dD1udWxsJyk7XG4gICAgfSk7XG5cbiAgICBpdCgnc2luZ2xlIGV4cHJlc3Npb24gd2l0aCBtdWx0aXBsZSBhcmd1bWVudHMnLCAoKSA9PiB7XG4gICAgICBjb25zdCBhc3RPYmogPSB7XG4gICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgZnVuY3Rpb246ICdjc3YnLFxuICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgIGlucHV0OiBbJ3N0dWZmXFxudGhpbmdzJ10sXG4gICAgICAgICAgICAgIHNlcGFyYXRvcjogWydcXFxcbiddLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfTtcblxuICAgICAgY29uc3QgZXhwcmVzc2lvbiA9IHRvRXhwcmVzc2lvbihhc3RPYmopO1xuICAgICAgZXhwZWN0KGV4cHJlc3Npb24pLnRvQmUoJ2NzdiBpbnB1dD1cInN0dWZmXFxudGhpbmdzXCIgc2VwYXJhdG9yPVwiXFxcXFxcXFxuXCInKTtcbiAgICB9KTtcblxuICAgIGl0KCdzaW5nbGUgZXhwcmVzc2lvbiB3aXRoIG11bHRpcGxlIGFuZCByZXBlYXRlZCBhcmd1bWVudHMnLCAoKSA9PiB7XG4gICAgICBjb25zdCBhc3RPYmogPSB7XG4gICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgZnVuY3Rpb246ICdjc3YnLFxuICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgIGlucHV0OiBbJ3N0dWZmXFxudGhpbmdzJywgJ21vcmUsdGhpbmdzXFxubW9yZSxzdHVmZiddLFxuICAgICAgICAgICAgICBzZXBhcmF0b3I6IFsnXFxcXG4nXSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IGV4cHJlc3Npb24gPSB0b0V4cHJlc3Npb24oYXN0T2JqKTtcbiAgICAgIGV4cGVjdChleHByZXNzaW9uKS50b0JlKFxuICAgICAgICAnY3N2IGlucHV0PVwic3R1ZmZcXG50aGluZ3NcIiBpbnB1dD1cIm1vcmUsdGhpbmdzXFxubW9yZSxzdHVmZlwiIHNlcGFyYXRvcj1cIlxcXFxcXFxcblwiJ1xuICAgICAgKTtcbiAgICB9KTtcblxuICAgIGl0KCdzaW5nbGUgZXhwcmVzc2lvbiB3aXRoIGBnZXRjYWxjYCBleHByZXNzaW9uIGFyZ3VtZW50JywgKCkgPT4ge1xuICAgICAgY29uc3QgYXN0T2JqID0ge1xuICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgIGNoYWluOiBbXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgIGZ1bmN0aW9uOiAnY3N2JyxcbiAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICBjYWxjOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICAgICAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICAgICAgICAgICAgZnVuY3Rpb246ICdnZXRjYWxjJyxcbiAgICAgICAgICAgICAgICAgICAgICBhcmd1bWVudHM6IHt9LFxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBpbnB1dDogWydzdHVmZlxcbnRoaW5ncyddLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfTtcblxuICAgICAgY29uc3QgZXhwcmVzc2lvbiA9IHRvRXhwcmVzc2lvbihhc3RPYmopO1xuICAgICAgZXhwZWN0KGV4cHJlc3Npb24pLnRvQmUoJ2NzdiBjYWxjPXtnZXRjYWxjfSBpbnB1dD1cInN0dWZmXFxudGhpbmdzXCInKTtcbiAgICB9KTtcblxuICAgIGl0KCdzaW5nbGUgZXhwcmVzc2lvbiB3aXRoIGBwYXJ0Y2FsY2AgZXhwcmVzc2lvbiBhcmd1bWVudCcsICgpID0+IHtcbiAgICAgIGNvbnN0IGFzdE9iaiA9IHtcbiAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICBjaGFpbjogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICBmdW5jdGlvbjogJ2NzdicsXG4gICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgY2FsYzogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgICAgICAgICAgIGNoYWluOiBbXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgICAgICAgICAgIGZ1bmN0aW9uOiAncGFydGNhbGMnLFxuICAgICAgICAgICAgICAgICAgICAgIGFyZ3VtZW50czoge30sXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIGlucHV0OiBbJ3N0dWZmXFxudGhpbmdzJ10sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9O1xuXG4gICAgICBjb25zdCBleHByZXNzaW9uID0gdG9FeHByZXNzaW9uKGFzdE9iaik7XG4gICAgICBleHBlY3QoZXhwcmVzc2lvbikudG9CZSgnY3N2IGNhbGM9e3BhcnRjYWxjfSBpbnB1dD1cInN0dWZmXFxudGhpbmdzXCInKTtcbiAgICB9KTtcblxuICAgIGl0KCdzaW5nbGUgZXhwcmVzc2lvbiB3aXRoIGV4cHJlc3Npb24gYXJndW1lbnRzLCB3aXRoIGFyZ3VtZW50cycsICgpID0+IHtcbiAgICAgIGNvbnN0IGFzdE9iaiA9IHtcbiAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICBjaGFpbjogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICBmdW5jdGlvbjogJ2NzdicsXG4gICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgc2VwOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICAgICAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICAgICAgICAgICAgZnVuY3Rpb246ICdwYXJ0Y2FsYycsXG4gICAgICAgICAgICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICB0eXBlOiBbJ2NvbW1hJ10sXG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgaW5wdXQ6IFsnc3R1ZmZcXG50aGluZ3MnXSxcbiAgICAgICAgICAgICAgYnJlYWs6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgICAgICAgICAgICBjaGFpbjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgICAgICAgICAgICBmdW5jdGlvbjogJ3NldEJyZWFrJyxcbiAgICAgICAgICAgICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIHR5cGU6IFsnbmV3bGluZSddLFxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9O1xuXG4gICAgICBjb25zdCBleHByZXNzaW9uID0gdG9FeHByZXNzaW9uKGFzdE9iaik7XG4gICAgICBleHBlY3QoZXhwcmVzc2lvbikudG9CZShcbiAgICAgICAgJ2NzdiBzZXA9e3BhcnRjYWxjIHR5cGU9XCJjb21tYVwifSBpbnB1dD1cInN0dWZmXFxudGhpbmdzXCIgYnJlYWs9e3NldEJyZWFrIHR5cGU9XCJuZXdsaW5lXCJ9J1xuICAgICAgKTtcbiAgICB9KTtcbiAgfSk7XG5cbiAgZGVzY3JpYmUoJ211bHRpcGxlIGV4cHJlc3Npb25zJywgKCkgPT4ge1xuICAgIGl0KCd0d28gY2hhaW5lZCBleHByZXNzaW9ucycsICgpID0+IHtcbiAgICAgIGNvbnN0IGFzdE9iaiA9IHtcbiAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICBjaGFpbjogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICBmdW5jdGlvbjogJ2NzdicsXG4gICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgaW5wdXQ6IFtcbiAgICAgICAgICAgICAgICAneWVhcixtYWtlLG1vZGVsLHByaWNlXFxuMjAxNixob25kYSxjci12LDIzODQ1XFxuMjAxNixob25kYSxmaXQsMTU4OTAsXFxuMjAxNixob25kYSxjaXZpYywxODY0MCcsXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgIGZ1bmN0aW9uOiAnbGluZScsXG4gICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgeDogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgICAgICAgICAgIGNoYWluOiBbXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgICAgICAgICAgIGZ1bmN0aW9uOiAnZGlzdGluY3QnLFxuICAgICAgICAgICAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICAgICAgICAgICAgZjogWyd5ZWFyJ10sXG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgeTogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgICAgICAgICAgIGNoYWluOiBbXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgICAgICAgICAgIGZ1bmN0aW9uOiAnc3VtJyxcbiAgICAgICAgICAgICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGY6IFsncHJpY2UnXSxcbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICBjb2xvcnM6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgICAgICAgICAgICBjaGFpbjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgICAgICAgICAgICBmdW5jdGlvbjogJ2Rpc3RpbmN0JyxcbiAgICAgICAgICAgICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGY6IFsnbW9kZWwnXSxcbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfTtcblxuICAgICAgY29uc3QgZXhwcmVzc2lvbiA9IHRvRXhwcmVzc2lvbihhc3RPYmopO1xuICAgICAgY29uc3QgZXhwZWN0ZWQgPSBbXG4gICAgICAgICdjc3YgXFxuICBpbnB1dD1cInllYXIsbWFrZSxtb2RlbCxwcmljZScsXG4gICAgICAgICcyMDE2LGhvbmRhLGNyLXYsMjM4NDUnLFxuICAgICAgICAnMjAxNixob25kYSxmaXQsMTU4OTAsJyxcbiAgICAgICAgJzIwMTYsaG9uZGEsY2l2aWMsMTg2NDBcIlxcbnwgbGluZSB4PXtkaXN0aW5jdCBmPVwieWVhclwifSB5PXtzdW0gZj1cInByaWNlXCJ9IGNvbG9ycz17ZGlzdGluY3QgZj1cIm1vZGVsXCJ9JyxcbiAgICAgIF07XG4gICAgICBleHBlY3QoZXhwcmVzc2lvbikudG9CZShleHBlY3RlZC5qb2luKCdcXG4nKSk7XG4gICAgfSk7XG5cbiAgICBpdCgndGhyZWUgY2hhaW5lZCBleHByZXNzaW9ucycsICgpID0+IHtcbiAgICAgIGNvbnN0IGFzdE9iaiA9IHtcbiAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICBjaGFpbjogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICBmdW5jdGlvbjogJ2NzdicsXG4gICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgaW5wdXQ6IFtcbiAgICAgICAgICAgICAgICAneWVhcixtYWtlLG1vZGVsLHByaWNlXFxuMjAxNixob25kYSxjci12LDIzODQ1XFxuMjAxNixob25kYSxmaXQsMTU4OTAsXFxuMjAxNixob25kYSxjaXZpYywxODY0MCcsXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICB9LFxuICAgICAgICAgIH0sXG4gICAgICAgICAge1xuICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgIGZ1bmN0aW9uOiAncG9pbnRzZXJpZXMnLFxuICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgIHg6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgICAgICAgICAgICBjaGFpbjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgICAgICAgICAgICBmdW5jdGlvbjogJ2Rpc3RpbmN0JyxcbiAgICAgICAgICAgICAgICAgICAgICBhcmd1bWVudHM6IHtcbiAgICAgICAgICAgICAgICAgICAgICAgIGY6IFsneWVhciddLFxuICAgICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgIHk6IFtcbiAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgICAgICAgICAgICBjaGFpbjogW1xuICAgICAgICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgICAgICAgICAgICBmdW5jdGlvbjogJ3N1bScsXG4gICAgICAgICAgICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBmOiBbJ3ByaWNlJ10sXG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgY29sb3JzOiBbXG4gICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICAgICAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICAgICAgICAgICAge1xuICAgICAgICAgICAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICAgICAgICAgICAgZnVuY3Rpb246ICdkaXN0aW5jdCcsXG4gICAgICAgICAgICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBmOiBbJ21vZGVsJ10sXG4gICAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgICAgIF0sXG4gICAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgZnVuY3Rpb246ICdsaW5lJyxcbiAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICBwYWxsZXR0ZTogW1xuICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgICAgICAgICAgIGNoYWluOiBbXG4gICAgICAgICAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgICAgICAgICAgIGZ1bmN0aW9uOiAnZ2V0Q29sb3JQYWxsZXR0ZScsXG4gICAgICAgICAgICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgICAgICAgICAgICBuYW1lOiBbJ2VsYXN0aWMnXSxcbiAgICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICAgICAgXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICBdLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfTtcblxuICAgICAgY29uc3QgZXhwcmVzc2lvbiA9IHRvRXhwcmVzc2lvbihhc3RPYmopO1xuICAgICAgY29uc3QgZXhwZWN0ZWQgPSBbXG4gICAgICAgICdjc3YgXFxuICBpbnB1dD1cInllYXIsbWFrZSxtb2RlbCxwcmljZScsXG4gICAgICAgICcyMDE2LGhvbmRhLGNyLXYsMjM4NDUnLFxuICAgICAgICAnMjAxNixob25kYSxmaXQsMTU4OTAsJyxcbiAgICAgICAgJzIwMTYsaG9uZGEsY2l2aWMsMTg2NDBcIlxcbnwgcG9pbnRzZXJpZXMgeD17ZGlzdGluY3QgZj1cInllYXJcIn0geT17c3VtIGY9XCJwcmljZVwifSAnICtcbiAgICAgICAgICAnY29sb3JzPXtkaXN0aW5jdCBmPVwibW9kZWxcIn1cXG58IGxpbmUgcGFsbGV0dGU9e2dldENvbG9yUGFsbGV0dGUgbmFtZT1cImVsYXN0aWNcIn0nLFxuICAgICAgXTtcbiAgICAgIGV4cGVjdChleHByZXNzaW9uKS50b0JlKGV4cGVjdGVkLmpvaW4oJ1xcbicpKTtcbiAgICB9KTtcbiAgfSk7XG5cbiAgZGVzY3JpYmUoJ3VubmFtZWQgYXJndW1lbnRzJywgKCkgPT4ge1xuICAgIGl0KCdvbmx5IHVubmFtZWQnLCAoKSA9PiB7XG4gICAgICBjb25zdCBhc3RPYmogPSB7XG4gICAgICAgIHR5cGU6ICdleHByZXNzaW9uJyxcbiAgICAgICAgY2hhaW46IFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZnVuY3Rpb24nLFxuICAgICAgICAgICAgZnVuY3Rpb246ICdsaXN0JyxcbiAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICBfOiBbJ29uZScsICd0d28nLCAndGhyZWUnXSxcbiAgICAgICAgICAgIH0sXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH07XG5cbiAgICAgIGNvbnN0IGV4cHJlc3Npb24gPSB0b0V4cHJlc3Npb24oYXN0T2JqKTtcbiAgICAgIGV4cGVjdChleHByZXNzaW9uKS50b0JlKCdsaXN0IFwib25lXCIgXCJ0d29cIiBcInRocmVlXCInKTtcbiAgICB9KTtcblxuICAgIGl0KCduYW1lZCBhbmQgdW5uYW1lZCcsICgpID0+IHtcbiAgICAgIGNvbnN0IGFzdE9iaiA9IHtcbiAgICAgICAgdHlwZTogJ2V4cHJlc3Npb24nLFxuICAgICAgICBjaGFpbjogW1xuICAgICAgICAgIHtcbiAgICAgICAgICAgIHR5cGU6ICdmdW5jdGlvbicsXG4gICAgICAgICAgICBmdW5jdGlvbjogJ2JvdGgnLFxuICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgIG5hbWVkOiBbJ2V4YW1wbGUnXSxcbiAgICAgICAgICAgICAgYW5vdGhlcjogWydpdGVtJ10sXG4gICAgICAgICAgICAgIF86IFsnb25lJywgJ3R3bycsICd0aHJlZSddLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfTtcblxuICAgICAgY29uc3QgZXhwcmVzc2lvbiA9IHRvRXhwcmVzc2lvbihhc3RPYmopO1xuICAgICAgZXhwZWN0KGV4cHJlc3Npb24pLnRvQmUoJ2JvdGggbmFtZWQ9XCJleGFtcGxlXCIgYW5vdGhlcj1cIml0ZW1cIiBcIm9uZVwiIFwidHdvXCIgXCJ0aHJlZVwiJyk7XG4gICAgfSk7XG4gIH0pO1xufSk7XG4iXSwibWFwcGluZ3MiOiI7O0FBOEJBLElBQUFBLElBQUEsR0FBQUMsT0FBQTtBQTlCQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBSUFDLFFBQVEsQ0FBQyxrQkFBa0IsRUFBRSxZQUFNO0VBQ2pDQSxRQUFRLENBQUMsbUJBQW1CLEVBQUUsWUFBTTtJQUNsQ0MsRUFBRSxDQUFDLDRCQUE0QixFQUFFLFlBQU07TUFDckMsSUFBTUMsTUFBTSxHQUFHLG1DQUFtQztNQUNsRCxJQUFNQyxTQUFTLEdBQUc7UUFBRUMsS0FBSyxFQUFFO01BQVEsQ0FBQztNQUNwQ0MsTUFBTSxDQUFDO1FBQUEsT0FBTSxJQUFBQyxpQkFBWSxFQUFDSCxTQUFTLENBQUM7TUFBQSxFQUFDLENBQUNJLFlBQVksQ0FBQ0wsTUFBTSxDQUFDO0lBQzVELENBQUMsQ0FBQztJQUVGRCxFQUFFLENBQUMsNEJBQTRCLEVBQUUsWUFBTTtNQUNyQyxJQUFNQyxNQUFNLEdBQUcsdURBQXVEO01BQ3RFLElBQU1DLFNBQVMsR0FBRztRQUNoQkssSUFBSSxFQUFFLElBQUk7UUFDVkosS0FBSyxFQUFFO01BQ1QsQ0FBQztNQUNEQyxNQUFNLENBQUM7UUFBQSxPQUFNLElBQUFDLGlCQUFZLEVBQUNILFNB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