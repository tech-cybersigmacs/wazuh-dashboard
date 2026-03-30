"use strict";

var _ast = require("./ast");
var _get_type = require("./get_type");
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

describe('ast fromExpression', function () {
  describe('invalid expression', function () {
    it('throws when empty', function () {
      var check = function check() {
        return (0, _ast.fromExpression)('');
      };
      expect(check).toThrowError(/Unable to parse expression/i);
    });
    it('throws with invalid expression', function () {
      var check = function check() {
        return (0, _ast.fromExpression)('wat!');
      };
      expect(check).toThrowError(/Unable to parse expression/i);
    });
  });
  describe('single item expression', function () {
    it('is a chain', function () {
      var expression = 'whatever';
      expect((0, _ast.fromExpression)(expression)).toHaveProperty('chain');
    });
    it('is a value', function () {
      var expression = '"hello"';
      expect((0, _ast.fromExpression)(expression, 'argument')).toBe('hello');
    });
    describe('function without arguments', function () {
      var expression;
      var astObject;
      var block;
      beforeEach(function () {
        expression = 'csv';
        astObject = (0, _ast.fromExpression)(expression);
        block = astObject.chain[0];
      });
      it('is a function ', function () {
        expect((0, _get_type.getType)(block)).toBe('function');
      });
      it('is csv function', function () {
        expect(block["function"]).toBe('csv');
      });
      it('has no arguments', function () {
        expect(block.arguments).toEqual({});
      });
    });
    describe('with string values', function () {
      var expression;
      var astObject;
      var block;
      beforeEach(function () {
        expression = 'elasticsearch index="logstash-*" oranges=bananas';
        astObject = (0, _ast.fromExpression)(expression);
        block = astObject.chain[0];
      });
      it('has arguemnts properties', function () {
        expect(block.arguments).not.toEqual({});
      });
      it('has index argument with string value', function () {
        expect(block.arguments).toHaveProperty('index');
        expect(block.arguments.index).toEqual(['logstash-*']);
      });
      it('has oranges argument with string value', function () {
        expect(block.arguments).toHaveProperty('oranges');
        expect(block.arguments.oranges).toEqual(['bananas']);
      });
    });
    describe('with function value', function () {
      var expression;
      var astObject;
      var block;
      beforeEach(function () {
        expression = 'it exampleFunction={someFunction q="do something"}';
        astObject = (0, _ast.fromExpression)(expression);
        block = astObject.chain[0];
      });
      it('is expression type', function () {
        expect(block.arguments).toHaveProperty('exampleFunction');
        expect(block.arguments.exampleFunction[0]).toHaveProperty('type');
      });
      it('has expected shape', function () {
        expect(block.arguments.exampleFunction).toEqual([{
          type: 'expression',
          chain: [{
            type: 'function',
            "function": 'someFunction',
            arguments: {
              q: ['do something']
            }
          }]
        }]);
      });
    });
    describe('with partial value', function () {
      var expression;
      var astObject;
      var block;
      beforeEach(function () {
        expression = 'it examplePartial=${somePartialFunction q="do something"}';
        astObject = (0, _ast.fromExpression)(expression);
        block = astObject.chain[0];
      });
      it('is expression type', function () {
        expect(block.arguments).toHaveProperty('examplePartial');
        expect(block.arguments.examplePartial[0]).toHaveProperty('type');
      });
      it('has expected shape', function () {
        expect(block.arguments.examplePartial).toEqual([{
          type: 'expression',
          chain: [{
            type: 'function',
            "function": 'somePartialFunction',
            arguments: {
              q: ['do something']
            }
          }]
        }]);
      });
    });
  });
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfYXN0IiwicmVxdWlyZSIsIl9nZXRfdHlwZSIsImRlc2NyaWJlIiwiaXQiLCJjaGVjayIsImZyb21FeHByZXNzaW9uIiwiZXhwZWN0IiwidG9UaHJvd0Vycm9yIiwiZXhwcmVzc2lvbiIsInRvSGF2ZVByb3BlcnR5IiwidG9CZSIsImFzdE9iamVjdCIsImJsb2NrIiwiYmVmb3JlRWFjaCIsImNoYWluIiwiZ2V0VHlwZSIsImFyZ3VtZW50cyIsInRvRXF1YWwiLCJub3QiLCJpbmRleCIsIm9yYW5nZXMiLCJleGFtcGxlRnVuY3Rpb24iLCJ0eXBlIiwicSIsImV4YW1wbGVQYXJ0aWFsIl0sInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL2NvbW1vbi9saWIvYXN0LmZyb21fZXhwcmVzc2lvbi50ZXN0LmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuaW1wb3J0IHsgZnJvbUV4cHJlc3Npb24gfSBmcm9tICcuL2FzdCc7XG5pbXBvcnQgeyBnZXRUeXBlIH0gZnJvbSAnLi9nZXRfdHlwZSc7XG5cbmRlc2NyaWJlKCdhc3QgZnJvbUV4cHJlc3Npb24nLCAoKSA9PiB7XG4gIGRlc2NyaWJlKCdpbnZhbGlkIGV4cHJlc3Npb24nLCAoKSA9PiB7XG4gICAgaXQoJ3Rocm93cyB3aGVuIGVtcHR5JywgKCkgPT4ge1xuICAgICAgY29uc3QgY2hlY2sgPSAoKSA9PiBmcm9tRXhwcmVzc2lvbignJyk7XG4gICAgICBleHBlY3QoY2hlY2spLnRvVGhyb3dFcnJvcigvVW5hYmxlIHRvIHBhcnNlIGV4cHJlc3Npb24vaSk7XG4gICAgfSk7XG5cbiAgICBpdCgndGhyb3dzIHdpdGggaW52YWxpZCBleHByZXNzaW9uJywgKCkgPT4ge1xuICAgICAgY29uc3QgY2hlY2sgPSAoKSA9PiBmcm9tRXhwcmVzc2lvbignd2F0IScpO1xuICAgICAgZXhwZWN0KGNoZWNrKS50b1Rocm93RXJyb3IoL1VuYWJsZSB0byBwYXJzZSBleHByZXNzaW9uL2kpO1xuICAgIH0pO1xuICB9KTtcblxuICBkZXNjcmliZSgnc2luZ2xlIGl0ZW0gZXhwcmVzc2lvbicsICgpID0+IHtcbiAgICBpdCgnaXMgYSBjaGFpbicsICgpID0+IHtcbiAgICAgIGNvbnN0IGV4cHJlc3Npb24gPSAnd2hhdGV2ZXInO1xuICAgICAgZXhwZWN0KGZyb21FeHByZXNzaW9uKGV4cHJlc3Npb24pKS50b0hhdmVQcm9wZXJ0eSgnY2hhaW4nKTtcbiAgICB9KTtcblxuICAgIGl0KCdpcyBhIHZhbHVlJywgKCkgPT4ge1xuICAgICAgY29uc3QgZXhwcmVzc2lvbiA9ICdcImhlbGxvXCInO1xuICAgICAgZXhwZWN0KGZyb21FeHByZXNzaW9uKGV4cHJlc3Npb24sICdhcmd1bWVudCcpKS50b0JlKCdoZWxsbycpO1xuICAgIH0pO1xuXG4gICAgZGVzY3JpYmUoJ2Z1bmN0aW9uIHdpdGhvdXQgYXJndW1lbnRzJywgKCkgPT4ge1xuICAgICAgbGV0IGV4cHJlc3Npb247XG4gICAgICBsZXQgYXN0T2JqZWN0O1xuICAgICAgbGV0IGJsb2NrO1xuXG4gICAgICBiZWZvcmVFYWNoKCgpID0+IHtcbiAgICAgICAgZXhwcmVzc2lvbiA9ICdjc3YnO1xuICAgICAgICBhc3RPYmplY3QgPSBmcm9tRXhwcmVzc2lvbihleHByZXNzaW9uKTtcbiAgICAgICAgYmxvY2sgPSBhc3RPYmplY3QuY2hhaW5bMF07XG4gICAgICB9KTtcblxuICAgICAgaXQoJ2lzIGEgZnVuY3Rpb24gJywgKCkgPT4ge1xuICAgICAgICBleHBlY3QoZ2V0VHlwZShibG9jaykpLnRvQmUoJ2Z1bmN0aW9uJyk7XG4gICAgICB9KTtcblxuICAgICAgaXQoJ2lzIGNzdiBmdW5jdGlvbicsICgpID0+IHtcbiAgICAgICAgZXhwZWN0KGJsb2NrLmZ1bmN0aW9uKS50b0JlKCdjc3YnKTtcbiAgICAgIH0pO1xuXG4gICAgICBpdCgnaGFzIG5vIGFyZ3VtZW50cycsICgpID0+IHtcbiAgICAgICAgZXhwZWN0KGJsb2NrLmFyZ3VtZW50cykudG9FcXVhbCh7fSk7XG4gICAgICB9KTtcbiAgICB9KTtcblxuICAgIGRlc2NyaWJlKCd3aXRoIHN0cmluZyB2YWx1ZXMnLCAoKSA9PiB7XG4gICAgICBsZXQgZXhwcmVzc2lvbjtcbiAgICAgIGxldCBhc3RPYmplY3Q7XG4gICAgICBsZXQgYmxvY2s7XG5cbiAgICAgIGJlZm9yZUVhY2goKCkgPT4ge1xuICAgICAgICBleHByZXNzaW9uID0gJ2VsYXN0aWNzZWFyY2ggaW5kZXg9XCJsb2dzdGFzaC0qXCIgb3Jhbmdlcz1iYW5hbmFzJztcbiAgICAgICAgYXN0T2JqZWN0ID0gZnJvbUV4cHJlc3Npb24oZXhwcmVzc2lvbik7XG4gICAgICAgIGJsb2NrID0gYXN0T2JqZWN0LmNoYWluWzBdO1xuICAgICAgfSk7XG5cbiAgICAgIGl0KCdoYXMgYXJndWVtbnRzIHByb3BlcnRpZXMnLCAoKSA9PiB7XG4gICAgICAgIGV4cGVjdChibG9jay5hcmd1bWVudHMpLm5vdC50b0VxdWFsKHt9KTtcbiAgICAgIH0pO1xuXG4gICAgICBpdCgnaGFzIGluZGV4IGFyZ3VtZW50IHdpdGggc3RyaW5nIHZhbHVlJywgKCkgPT4ge1xuICAgICAgICBleHBlY3QoYmxvY2suYXJndW1lbnRzKS50b0hhdmVQcm9wZXJ0eSgnaW5kZXgnKTtcbiAgICAgICAgZXhwZWN0KGJsb2NrLmFyZ3VtZW50cy5pbmRleCkudG9FcXVhbChbJ2xvZ3N0YXNoLSonXSk7XG4gICAgICB9KTtcblxuICAgICAgaXQoJ2hhcyBvcmFuZ2VzIGFyZ3VtZW50IHdpdGggc3RyaW5nIHZhbHVlJywgKCkgPT4ge1xuICAgICAgICBleHBlY3QoYmxvY2suYXJndW1lbnRzKS50b0hhdmVQcm9wZXJ0eSgnb3JhbmdlcycpO1xuICAgICAgICBleHBlY3QoYmxvY2suYXJndW1lbnRzLm9yYW5nZXMpLnRvRXF1YWwoWydiYW5hbmFzJ10pO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBkZXNjcmliZSgnd2l0aCBmdW5jdGlvbiB2YWx1ZScsICgpID0+IHtcbiAgICAgIGxldCBleHByZXNzaW9uO1xuICAgICAgbGV0IGFzdE9iamVjdDtcbiAgICAgIGxldCBibG9jaztcblxuICAgICAgYmVmb3JlRWFjaCgoKSA9PiB7XG4gICAgICAgIGV4cHJlc3Npb24gPSAnaXQgZXhhbXBsZUZ1bmN0aW9uPXtzb21lRnVuY3Rpb24gcT1cImRvIHNvbWV0aGluZ1wifSc7XG4gICAgICAgIGFzdE9iamVjdCA9IGZyb21FeHByZXNzaW9uKGV4cHJlc3Npb24pO1xuICAgICAgICBibG9jayA9IGFzdE9iamVjdC5jaGFpblswXTtcbiAgICAgIH0pO1xuXG4gICAgICBpdCgnaXMgZXhwcmVzc2lvbiB0eXBlJywgKCkgPT4ge1xuICAgICAgICBleHBlY3QoYmxvY2suYXJndW1lbnRzKS50b0hhdmVQcm9wZXJ0eSgnZXhhbXBsZUZ1bmN0aW9uJyk7XG4gICAgICAgIGV4cGVjdChibG9jay5hcmd1bWVudHMuZXhhbXBsZUZ1bmN0aW9uWzBdKS50b0hhdmVQcm9wZXJ0eSgndHlwZScpO1xuICAgICAgfSk7XG5cbiAgICAgIGl0KCdoYXMgZXhwZWN0ZWQgc2hhcGUnLCAoKSA9PiB7XG4gICAgICAgIGV4cGVjdChibG9jay5hcmd1bWVudHMuZXhhbXBsZUZ1bmN0aW9uKS50b0VxdWFsKFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgICAgICBjaGFpbjogW1xuICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgICAgICBmdW5jdGlvbjogJ3NvbWVGdW5jdGlvbicsXG4gICAgICAgICAgICAgICAgYXJndW1lbnRzOiB7XG4gICAgICAgICAgICAgICAgICBxOiBbJ2RvIHNvbWV0aGluZyddLFxuICAgICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICAgIH0sXG4gICAgICAgICAgICBdLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0pO1xuICAgICAgfSk7XG4gICAgfSk7XG5cbiAgICBkZXNjcmliZSgnd2l0aCBwYXJ0aWFsIHZhbHVlJywgKCkgPT4ge1xuICAgICAgbGV0IGV4cHJlc3Npb247XG4gICAgICBsZXQgYXN0T2JqZWN0O1xuICAgICAgbGV0IGJsb2NrO1xuXG4gICAgICBiZWZvcmVFYWNoKCgpID0+IHtcbiAgICAgICAgZXhwcmVzc2lvbiA9ICdpdCBleGFtcGxlUGFydGlhbD0ke3NvbWVQYXJ0aWFsRnVuY3Rpb24gcT1cImRvIHNvbWV0aGluZ1wifSc7XG4gICAgICAgIGFzdE9iamVjdCA9IGZyb21FeHByZXNzaW9uKGV4cHJlc3Npb24pO1xuICAgICAgICBibG9jayA9IGFzdE9iamVjdC5jaGFpblswXTtcbiAgICAgIH0pO1xuXG4gICAgICBpdCgnaXMgZXhwcmVzc2lvbiB0eXBlJywgKCkgPT4ge1xuICAgICAgICBleHBlY3QoYmxvY2suYXJndW1lbnRzKS50b0hhdmVQcm9wZXJ0eSgnZXhhbXBsZVBhcnRpYWwnKTtcbiAgICAgICAgZXhwZWN0KGJsb2NrLmFyZ3VtZW50cy5leGFtcGxlUGFydGlhbFswXSkudG9IYXZlUHJvcGVydHkoJ3R5cGUnKTtcbiAgICAgIH0pO1xuXG4gICAgICBpdCgnaGFzIGV4cGVjdGVkIHNoYXBlJywgKCkgPT4ge1xuICAgICAgICBleHBlY3QoYmxvY2suYXJndW1lbnRzLmV4YW1wbGVQYXJ0aWFsKS50b0VxdWFsKFtcbiAgICAgICAgICB7XG4gICAgICAgICAgICB0eXBlOiAnZXhwcmVzc2lvbicsXG4gICAgICAgICAgICBjaGFpbjogW1xuICAgICAgICAgICAgICB7XG4gICAgICAgICAgICAgICAgdHlwZTogJ2Z1bmN0aW9uJyxcbiAgICAgICAgICAgICAgICBmdW5jdGlvbjogJ3NvbWVQYXJ0aWFsRnVuY3Rpb24nLFxuICAgICAgICAgICAgICAgIGFyZ3VtZW50czoge1xuICAgICAgICAgICAgICAgICAgcTogWydkbyBzb21ldGhpbmcnXSxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICB9LFxuICAgICAgICBdKTtcbiAgICAgIH0pO1xuICAgIH0pO1xuICB9KTtcbn0pO1xuIl0sIm1hcHBpbmdzIjoiOztBQThCQSxJQUFBQSxJQUFBLEdBQUFDLE9BQUE7QUFDQSxJQUFBQyxTQUFBLEdBQUFELE9BQUE7QUEvQkE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUtBRSxRQUFRLENBQUMsb0JBQW9CLEVBQUUsWUFBTTtFQUNuQ0EsUUFBUSxDQUFDLG9CQUFvQixFQUFFLFlBQU07SUFDbkNDLEVBQUUsQ0FBQyxtQkFBbUIsRUFBRSxZQUFNO01BQzVCLElBQU1DLEtBQUssR0FBRyxTQUFSQSxLQUFLQSxDQUFBO1FBQUEsT0FBUyxJQUFBQyxtQkFBYyxFQUFDLEVBQUUsQ0FBQztNQUFBO01BQ3RDQyxNQUFNLENBQUNGLEtBQUssQ0FBQyxDQUFDRyxZQUFZLENBQUMsNkJBQTZCLENBQUM7SUFDM0QsQ0FBQyxDQUFDO0lBRUZKLEVBQUUsQ0FBQyxnQ0FBZ0MsRUFBRSxZQUFNO01BQ3pDLElBQU1DLEtBQUssR0FBRyxTQUFSQSxLQUFLQSxDQUFBO1FBQUEsT0FBUyxJQUFBQyxtQkFBYyxFQUFDLE1BQU0sQ0FBQztNQUFBO01BQzFDQyxNQUFNLENBQUNGLEtBQUssQ0FBQyxDQUFDRyxZQUFZLENBQUMsNkJBQTZCLENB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