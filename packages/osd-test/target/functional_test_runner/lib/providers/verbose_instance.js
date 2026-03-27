"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.createVerboseInstance = createVerboseInstance;
var _util = require("util");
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

function printArgs(args) {
  return args.map(arg => {
    if (typeof arg === 'string' || typeof arg === 'number' || arg instanceof Date) {
      return (0, _util.inspect)(arg);
    }
    if (Array.isArray(arg)) {
      return `[${printArgs(arg)}]`;
    }
    return Object.prototype.toString.call(arg);
  }).join(', ');
}
function createVerboseInstance(log, name, instance) {
  if (!log.getWriters().some(l => l.level.flags.verbose)) {
    return instance;
  }
  return new Proxy(instance, {
    get(_, prop) {
      const value = instance[prop];
      if (typeof value !== 'function' || prop === 'init' || typeof prop === 'symbol') {
        return value;
      }
      return function (...args) {
        log.verbose(`${name}.${prop}(${printArgs(args)})`);
        log.indent(2);
        let result;
        try {
          result = {
            returned: value.apply(this, args)
          };
        } catch (error) {
          result = {
            returned: undefined,
            thrown: error
          };
        }
        if (result.hasOwnProperty('thrown')) {
          log.indent(-2);
          throw result.thrown;
        }
        const {
          returned
        } = result;
        if (returned && typeof returned.then === 'function') {
          return returned.finally(() => {
            log.indent(-2);
          });
        }
        log.indent(-2);
        return returned;
      };
    }
  });
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfdXRpbCIsInJlcXVpcmUiLCJwcmludEFyZ3MiLCJhcmdzIiwibWFwIiwiYXJnIiwiRGF0ZSIsImluc3BlY3QiLCJBcnJheSIsImlzQXJyYXkiLCJPYmplY3QiLCJwcm90b3R5cGUiLCJ0b1N0cmluZyIsImNhbGwiLCJqb2luIiwiY3JlYXRlVmVyYm9zZUluc3RhbmNlIiwibG9nIiwibmFtZSIsImluc3RhbmNlIiwiZ2V0V3JpdGVycyIsInNvbWUiLCJsIiwibGV2ZWwiLCJmbGFncyIsInZlcmJvc2UiLCJQcm94eSIsImdldCIsIl8iLCJwcm9wIiwidmFsdWUiLCJpbmRlbnQiLCJyZXN1bHQiLCJyZXR1cm5lZCIsImFwcGx5IiwiZXJyb3IiLCJ1bmRlZmluZWQiLCJ0aHJvd24iLCJoYXNPd25Qcm9wZXJ0eSIsInRoZW4iLCJmaW5hbGx5Il0sInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL2Z1bmN0aW9uYWxfdGVzdF9ydW5uZXIvbGliL3Byb3ZpZGVycy92ZXJib3NlX2luc3RhbmNlLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuaW1wb3J0IHsgaW5zcGVjdCB9IGZyb20gJ3V0aWwnO1xuXG5pbXBvcnQgeyBUb29saW5nTG9nIH0gZnJvbSAnQG9zZC9kZXYtdXRpbHMnO1xuXG5mdW5jdGlvbiBwcmludEFyZ3MoYXJnczogYW55W10pOiBzdHJpbmcge1xuICByZXR1cm4gYXJnc1xuICAgIC5tYXAoKGFyZykgPT4ge1xuICAgICAgaWYgKHR5cGVvZiBhcmcgPT09ICdzdHJpbmcnIHx8IHR5cGVvZiBhcmcgPT09ICdudW1iZXInIHx8IGFyZyBpbnN0YW5jZW9mIERhdGUpIHtcbiAgICAgICAgcmV0dXJuIGluc3BlY3QoYXJnKTtcbiAgICAgIH1cblxuICAgICAgaWYgKEFycmF5LmlzQXJyYXkoYXJnKSkge1xuICAgICAgICByZXR1cm4gYFske3ByaW50QXJncyhhcmcpfV1gO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS50b1N0cmluZy5jYWxsKGFyZyk7XG4gICAgfSlcbiAgICAuam9pbignLCAnKTtcbn1cblxuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVZlcmJvc2VJbnN0YW5jZShcbiAgbG9nOiBUb29saW5nTG9nLFxuICBuYW1lOiBzdHJpbmcsXG4gIGluc3RhbmNlOiB7IFtrOiBzdHJpbmddOiBhbnk7IFtpOiBudW1iZXJdOiBhbnkgfVxuKSB7XG4gIGlmICghbG9nLmdldFdyaXRlcnMoKS5zb21lKChsKSA9PiAobCBhcyBhbnkpLmxldmVsLmZsYWdzLnZlcmJvc2UpKSB7XG4gICAgcmV0dXJuIGluc3RhbmNlO1xuICB9XG5cbiAgcmV0dXJuIG5ldyBQcm94eShpbnN0YW5jZSwge1xuICAgIGdldChfLCBwcm9wKSB7XG4gICAgICBjb25zdCB2YWx1ZSA9IChpbnN0YW5jZSBhcyBhbnkpW3Byb3BdO1xuXG4gICAgICBpZiAodHlwZW9mIHZhbHVlICE9PSAnZnVuY3Rpb24nIHx8IHByb3AgPT09ICdpbml0JyB8fCB0eXBlb2YgcHJvcCA9PT0gJ3N5bWJvbCcpIHtcbiAgICAgICAgcmV0dXJuIHZhbHVlO1xuICAgICAgfVxuXG4gICAgICByZXR1cm4gZnVuY3Rpb24gKHRoaXM6IGFueSwgLi4uYXJnczogYW55W10pIHtcbiAgICAgICAgbG9nLnZlcmJvc2UoYCR7bmFtZX0uJHtwcm9wfSgke3ByaW50QXJncyhhcmdzKX0pYCk7XG4gICAgICAgIGxvZy5pbmRlbnQoMik7XG5cbiAgICAgICAgbGV0IHJlc3VsdDtcbiAgICAgICAgdHJ5IHtcbiAgICAgICAgICByZXN1bHQgPSB7XG4gICAgICAgICAgICByZXR1cm5lZDogdmFsdWUuYXBwbHkodGhpcywgYXJncyksXG4gICAgICAgICAgfTtcbiAgICAgICAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICAgICAgICByZXN1bHQgPSB7XG4gICAgICAgICAgICByZXR1cm5lZDogdW5kZWZpbmVkLFxuICAgICAgICAgICAgdGhyb3duOiBlcnJvcixcbiAgICAgICAgICB9O1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHJlc3VsdC5oYXNPd25Qcm9wZXJ0eSgndGhyb3duJykpIHtcbiAgICAgICAgICBsb2cuaW5kZW50KC0yKTtcbiAgICAgICAgICB0aHJvdyByZXN1bHQudGhyb3duO1xuICAgICAgICB9XG5cbiAgICAgICAgY29uc3QgeyByZXR1cm5lZCB9ID0gcmVzdWx0O1xuICAgICAgICBpZiAocmV0dXJuZWQgJiYgdHlwZW9mIHJldHVybmVkLnRoZW4gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICByZXR1cm4gcmV0dXJuZWQuZmluYWxseSgoKSA9PiB7XG4gICAgICAgICAgICBsb2cuaW5kZW50KC0yKTtcbiAgICAgICAgICB9KTtcbiAgICAgICAgfVxuXG4gICAgICAgIGxvZy5pbmRlbnQoLTIpO1xuICAgICAgICByZXR1cm4gcmV0dXJuZWQ7XG4gICAgICB9O1xuICAgIH0sXG4gIH0pO1xufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7QUE4QkEsSUFBQUEsS0FBQSxHQUFBQyxPQUFBO0FBOUJBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFNQSxTQUFTQyxTQUFTQSxDQUFDQyxJQUFXLEVBQVU7RUFDdEMsT0FBT0EsSUFBSSxDQUNSQyxHQUFHLENBQUVDLEdBQUcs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