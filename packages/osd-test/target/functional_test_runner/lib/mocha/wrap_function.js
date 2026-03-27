"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.wrapAsyncFunction = wrapAsyncFunction;
exports.wrapFunction = wrapFunction;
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
 *  Get handler that will intercept calls to `toString`
 *  on the function, since Function.prototype.toString()
 *  does not like being called on Proxy objects
 *
 *  @param  {[type]} target   [description]
 *  @param  {[type]} property [description]
 *  @param  {[type]} receiver [description]
 *  @return {[type]}          [description]
 */
function commonGetHandler(target, property, receiver) {
  if (property === 'toString') {
    return (...args) => target.toString(...args);
  }
  return Reflect.get(target, property, receiver);
}

/**
 *  Wrap the execution of a function with a series of Hooks
 *
 *  @param  {Function} fn
 *  @param  {Object} [hooks={}]
 *  @property {Function} hooks.before
 *  @property {Function} hooks.after
 *  @return {Any}
 */
function wrapFunction(fn, hooks = {}) {
  return new Proxy(fn, {
    get: commonGetHandler,
    apply(target, thisArg, argumentsList) {
      try {
        if (hooks.before) {
          hooks.before(target, thisArg, argumentsList);
        }
        return Reflect.apply(target, thisArg, argumentsList);
      } finally {
        if (hooks.after) {
          hooks.after(target, thisArg, argumentsList);
        }
      }
    }
  });
}

/**
 *  Wrap the execution of an async function with a series of Hooks
 *
 *  @param  {AsyncFunction} fn
 *  @param  {Object} [hooks={}]
 *  @property {AsyncFunction} hooks.before
 *  @property {AsyncFunction} hooks.handleError
 *  @property {AsyncFunction} hooks.after
 *  @return {Any}
 */
function wrapAsyncFunction(fn, hooks = {}) {
  return new Proxy(fn, {
    get: commonGetHandler,
    async apply(target, thisArg, argumentsList) {
      try {
        if (hooks.before) {
          await hooks.before(target, thisArg, argumentsList);
        }
        return await Reflect.apply(target, thisArg, argumentsList);
      } catch (err) {
        if (hooks.handleError) {
          return await hooks.handleError(target, thisArg, argumentsList, err);
        }
        throw err;
      } finally {
        if (hooks.after) {
          await hooks.after(target, thisArg, argumentsList);
        }
      }
    }
  });
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJjb21tb25HZXRIYW5kbGVyIiwidGFyZ2V0IiwicHJvcGVydHkiLCJyZWNlaXZlciIsImFyZ3MiLCJ0b1N0cmluZyIsIlJlZmxlY3QiLCJnZXQiLCJ3cmFwRnVuY3Rpb24iLCJmbiIsImhvb2tzIiwiUHJveHkiLCJhcHBseSIsInRoaXNBcmciLCJhcmd1bWVudHNMaXN0IiwiYmVmb3JlIiwiYWZ0ZXIiLCJ3cmFwQXN5bmNGdW5jdGlvbiIsImVyciIsImhhbmRsZUVycm9yIl0sInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL2Z1bmN0aW9uYWxfdGVzdF9ydW5uZXIvbGliL21vY2hhL3dyYXBfZnVuY3Rpb24uanMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG4vKipcbiAqICBHZXQgaGFuZGxlciB0aGF0IHdpbGwgaW50ZXJjZXB0IGNhbGxzIHRvIGB0b1N0cmluZ2BcbiAqICBvbiB0aGUgZnVuY3Rpb24sIHNpbmNlIEZ1bmN0aW9uLnByb3RvdHlwZS50b1N0cmluZygpXG4gKiAgZG9lcyBub3QgbGlrZSBiZWluZyBjYWxsZWQgb24gUHJveHkgb2JqZWN0c1xuICpcbiAqICBAcGFyYW0gIHtbdHlwZV19IHRhcmdldCAgIFtkZXNjcmlwdGlvbl1cbiAqICBAcGFyYW0gIHtbdHlwZV19IHByb3BlcnR5IFtkZXNjcmlwdGlvbl1cbiAqICBAcGFyYW0gIHtbdHlwZV19IHJlY2VpdmVyIFtkZXNjcmlwdGlvbl1cbiAqICBAcmV0dXJuIHtbdHlwZV19ICAgICAgICAgIFtkZXNjcmlwdGlvbl1cbiAqL1xuZnVuY3Rpb24gY29tbW9uR2V0SGFuZGxlcih0YXJnZXQsIHByb3BlcnR5LCByZWNlaXZlcikge1xuICBpZiAocHJvcGVydHkgPT09ICd0b1N0cmluZycpIHtcbiAgICByZXR1cm4gKC4uLmFyZ3MpID0+IHRhcmdldC50b1N0cmluZyguLi5hcmdzKTtcbiAgfVxuXG4gIHJldHVybiBSZWZsZWN0LmdldCh0YXJnZXQsIHByb3BlcnR5LCByZWNlaXZlcik7XG59XG5cbi8qKlxuICogIFdyYXAgdGhlIGV4ZWN1dGlvbiBvZiBhIGZ1bmN0aW9uIHdpdGggYSBzZXJpZXMgb2YgSG9va3NcbiAqXG4gKiAgQHBhcmFtICB7RnVuY3Rpb259IGZuXG4gKiAgQHBhcmFtICB7T2JqZWN0fSBbaG9va3M9e31dXG4gKiAgQHByb3BlcnR5IHtGdW5jdGlvbn0gaG9va3MuYmVmb3JlXG4gKiAgQHByb3BlcnR5IHtGdW5jdGlvbn0gaG9va3MuYWZ0ZXJcbiAqICBAcmV0dXJuIHtBbnl9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB3cmFwRnVuY3Rpb24oZm4sIGhvb2tzID0ge30pIHtcbiAgcmV0dXJuIG5ldyBQcm94eShmbiwge1xuICAgIGdldDogY29tbW9uR2V0SGFuZGxlcixcbiAgICBhcHBseSh0YXJnZXQsIHRoaXNBcmcsIGFyZ3VtZW50c0xpc3QpIHtcbiAgICAgIHRyeSB7XG4gICAgICAgIGlmIChob29rcy5iZWZvcmUpIHtcbiAgICAgICAgICBob29rcy5iZWZvcmUodGFyZ2V0LCB0aGlzQXJnLCBhcmd1bWVudHNMaXN0KTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gUmVmbGVjdC5hcHBseSh0YXJnZXQsIHRoaXNBcmcsIGFyZ3VtZW50c0xpc3QpO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgaWYgKGhvb2tzLmFmdGVyKSB7XG4gICAgICAgICAgaG9va3MuYWZ0ZXIodGFyZ2V0LCB0aGlzQXJnLCBhcmd1bWVudHNMaXN0KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0sXG4gIH0pO1xufVxuXG4vKipcbiAqICBXcmFwIHRoZSBleGVjdXRpb24gb2YgYW4gYXN5bmMgZnVuY3Rpb24gd2l0aCBhIHNlcmllcyBvZiBIb29rc1xuICpcbiAqICBAcGFyYW0gIHtBc3luY0Z1bmN0aW9ufSBmblxuICogIEBwYXJhbSAge09iamVjdH0gW2hvb2tzPXt9XVxuICogIEBwcm9wZXJ0eSB7QXN5bmNGdW5jdGlvbn0gaG9va3MuYmVmb3JlXG4gKiAgQHByb3BlcnR5IHtBc3luY0Z1bmN0aW9ufSBob29rcy5oYW5kbGVFcnJvclxuICogIEBwcm9wZXJ0eSB7QXN5bmNGdW5jdGlvbn0gaG9va3MuYWZ0ZXJcbiAqICBAcmV0dXJuIHtBbnl9XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiB3cmFwQXN5bmNGdW5jdGlvbihmbiwgaG9va3MgPSB7fSkge1xuICByZXR1cm4gbmV3IFByb3h5KGZuLCB7XG4gICAgZ2V0OiBjb21tb25HZXRIYW5kbGVyLFxuICAgIGFzeW5jIGFwcGx5KHRhcmdldCwgdGhpc0FyZywgYXJndW1lbnRzTGlzdCkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgaWYgKGhvb2tzLmJlZm9yZSkge1xuICAgICAgICAgIGF3YWl0IGhvb2tzLmJlZm9yZSh0YXJnZXQsIHRoaXNBcmcsIGFyZ3VtZW50c0xpc3QpO1xuICAgICAgICB9XG5cbiAgICAgICAgcmV0dXJuIGF3YWl0IFJlZmxlY3QuYXBwbHkodGFyZ2V0LCB0aGlzQXJnLCBhcmd1bWVudHNMaXN0KTtcbiAgICAgIH0gY2F0Y2ggKGVycikge1xuICAgICAgICBpZiAoaG9va3MuaGFuZGxlRXJyb3IpIHtcbiAgICAgICAgICByZXR1cm4gYXdhaXQgaG9va3MuaGFuZGxlRXJyb3IodGFyZ2V0LCB0aGlzQXJnLCBhcmd1bWVudHNMaXN0LCBlcnIpO1xuICAgICAgICB9XG5cbiAgICAgICAgdGhyb3cgZXJyO1xuICAgICAgfSBmaW5hbGx5IHtcbiAgICAgICAgaWYgKGhvb2tzLmFmdGVyKSB7XG4gICAgICAgICAgYXdhaXQgaG9va3MuYWZ0ZXIodGFyZ2V0LCB0aGlzQXJnLCBhcmd1bWVudHNMaXN0KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH0sXG4gIH0pO1xufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7O0FBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsU0FBU0EsZ0JBQWdCQSxDQUFDQyxNQUFNLEVBQUVDLFFBQVEsRUFBRUMsUUFBUSxFQUFFO0VBQ3BELElBQUlELFFBQVEsS0FBSyxVQUFVLEVBQUU7SUFDM0IsT0FBTyxDQUFDLEdBQUdFLElBQUksS0FBS0gsTUFBTSxDQUFDSSxRQUFRLENBQUMsR0FBR0QsSUFBSSxDQUFDO0VBQzlDO0VBRUEsT0FBT0UsT0FBTyxDQUFDQyxHQUFHLENBQUNOLE1BQU0sRUFBRUMsUUFBUSxFQUFFQyxRQUFRLENBQUM7QUFDaEQ7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ08sU0FBU0ssWUFBWUEsQ0FBQ0MsRUFBRSxFQUFFQyxLQUFLLEdBQUcsQ0FBQyxDQUFDLEVBQUU7RUFDM0MsT0FBTyxJQUFJQyxLQUFLLENBQUNGLEVBQUUsRUFBRTtJQUNuQkYsR0FBRyxFQUFFUCxnQkFBZ0I7SUFDckJZLEtBQUtBLENBQUNYLE1BQU0sRUFBRVksT0FBTyxFQUFFQyxhQUFhLEVBQUU7TUFDcEMsSUFBSTtRQUNGLElBQUlKLEtBQUssQ0FBQ0ssTUFBTSxFQUFFO1VBQ2hCTCxLQUFLLENBQUNLLE1BQU0sQ0FBQ2QsTUFBTSxFQUFFWSxPQUFPLEVBQUVDLGFBQWEsQ0FBQztRQUM5QztRQUNBLE9BQU9SLE9BQU8sQ0FBQ00sS0FBSyxDQUFDWCxNQUFNLEVBQUVZLE9BQU8sRUFBRUMsYUFBYSxDQUFDO01BQ3RELENBQUMsU0FBUztRQUNSLElBQUlKLEtBQUssQ0FBQ00sS0FBSyxFQUFFO1VBQ2ZOLEtBQUssQ0FBQ00sS0FBSyxDQUFDZixNQUFNLEVBQUVZLE9BQU8sRUFBRUMsYUFBYSxDQUFDO1FBQzdDO01BQ0Y7SUFDRjtFQUNGLENBQUMsQ0FBQztBQUNKOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ08sU0FBU0csaUJBQWlCQSxDQUFDUixFQUFFLEVBQUVDLEtBQUssR0FBRyxDQUFDLENBQUMsRUFBRTtFQUNoRCxPQUFPLElBQUlDLEtBQUssQ0FBQ0YsRUFBRSxFQUFFO0lBQ25CRixHQUFHLEVBQUVQLGdCQUFnQjtJQUNyQixNQUFNWSxLQUFLQSxDQUFDWCxNQUFNLEVBQUVZLE9BQU8sRUFBRUMsYUFBYSxFQUFFO01BQzFDLElBQUk7UUFDRixJQUFJSixLQUFLLENBQUNLLE1BQU0sRUFBRTtVQUNoQixNQUFNTCxLQUFLLENBQUNLLE1BQU0sQ0FBQ2QsTUFBTSxFQUFFWSxPQUFPLEVBQUVDLGFBQWEsQ0FBQztRQUNwRDtRQUVBLE9BQU8sTUFBTVIsT0FBTyxDQUFDTSxLQUFLLENBQUNYLE1BQU0sRUFBRVksT0FBTyxFQUFFQyxhQUFhLENBQUM7TUFDNUQsQ0FBQyxDQUFDLE9BQU9JLEdBQUcsRUFBRTtRQUNaLElBQUlSLEtBQUssQ0FBQ1MsV0FBVyxFQUFFO1VBQ3JCLE9BQU8sTUFBTVQsS0FBSyxDQUFDUyxXQUFXLENBQUNsQixNQUFNLEVBQUVZLE9BQU8sRUFBRUMsYUFBYSxFQUFFSSxHQUFHLENBQUM7UUFDckU7UUFFQSxNQUFNQSxHQUFHO01BQ1gsQ0FBQyxTQUFTO1FBQ1IsSUFBSVIsS0FBSyxDQUFDTSxLQUFLLEVBQUU7VUFDZixNQUFNTixLQUFLLENBQUNNLEtBQUssQ0FBQ2YsTUFBTSxFQUFFWSxPQUFPLEVBQUVDLGFBQWEsQ0FBQztRQUNuRDtNQUNGO0lBQ0Y7RUFDRixDQUFDLENBQUM7QUFDSiJ9