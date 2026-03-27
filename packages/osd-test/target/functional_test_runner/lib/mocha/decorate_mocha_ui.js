"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.decorateMochaUi = decorateMochaUi;
var _path = require("path");
var _utils = require("@osd/utils");
var _assignment_proxy = require("./assignment_proxy");
var _wrap_function = require("./wrap_function");
var _wrap_runnable_args = require("./wrap_runnable_args");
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

function decorateMochaUi(lifecycle, context) {
  // incremented at the start of each suite, decremented after
  // so that in each non-suite call we can know if we are within
  // a suite, or that when a suite is defined it is within a suite
  let suiteLevel = 0;

  // incremented at the start of each suite, used to know when a
  // suite is not the first suite
  let suiteCount = 0;

  /**
   *  Wrap the describe() function in the mocha UI to ensure
   *  that the first call made when defining a test file is a
   *  "describe()", and that there is only one describe call at
   *  the top level of that file.
   *
   *  @param  {String} name
   *  @param  {Function} fn
   *  @return {Function}
   */
  function wrapSuiteFunction(name, fn) {
    return (0, _wrap_function.wrapFunction)(fn, {
      before(target, thisArg, argumentsList) {
        if (suiteCount > 0 && suiteLevel === 0) {
          throw new Error(`
            Test files must only define a single top-level suite. Please ensure that
            all calls to \`describe()\` are within a single \`describe()\` call in this file.
          `);
        }
        const [name, provider] = argumentsList;
        if (typeof name !== 'string' || typeof provider !== 'function') {
          throw new Error(`Unexpected arguments to ${name}(${argumentsList.join(', ')})`);
        }
        argumentsList[1] = function () {
          before(async () => {
            await lifecycle.beforeTestSuite.trigger(this);
          });
          this.tags = tags => {
            this._tags = [].concat(this._tags || [], tags);
          };
          const relativeFilePath = (0, _path.relative)(_utils.REPO_ROOT, this.file);
          this.tags(relativeFilePath);
          this.suiteTag = relativeFilePath; // The tag that uniquely targets this suite/file

          provider.call(this);
          after(async () => {
            await lifecycle.afterTestSuite.trigger(this);
          });
        };
        suiteCount += 1;
        suiteLevel += 1;
      },
      after() {
        suiteLevel -= 1;
      }
    });
  }

  /**
   *  Wrap test functions to emit "testFailure" lifecycle hooks
   *  when they fail and throw when they are called outside of
   *  a describe
   *
   *  @param  {String} name
   *  @param  {Function} fn
   *  @return {Function}
   */
  function wrapTestFunction(name, fn) {
    return wrapNonSuiteFunction(name, (0, _wrap_runnable_args.wrapRunnableArgs)(fn, lifecycle, async (err, test) => {
      await lifecycle.testFailure.trigger(err, test);
    }));
  }

  /**
   *  Wrap test hook functions to emit "testHookFailure" lifecycle
   *  hooks when they fail and throw when they are called outside
   *  of a describe
   *
   *  @param  {String} name
   *  @param  {Function} fn
   *  @return {Function}
   */
  function wrapTestHookFunction(name, fn) {
    return wrapNonSuiteFunction(name, (0, _wrap_runnable_args.wrapRunnableArgs)(fn, lifecycle, async (err, test) => {
      await lifecycle.testHookFailure.trigger(err, test);
    }));
  }

  /**
   *  Wrap all non describe() mocha ui functions to ensure
   *  that they are not called outside of a describe block
   *
   *  @param  {String} name
   *  @param  {Function} fn
   *  @return {Function}
   */
  function wrapNonSuiteFunction(name, fn) {
    return (0, _wrap_function.wrapFunction)(fn, {
      before() {
        if (suiteLevel === 0) {
          throw new Error(`
            All ${name}() calls in test files must be within a describe() call.
          `);
        }
      }
    });
  }

  /**
   *  called for every assignment while defining the mocha ui
   *  and can return an alternate value that will be used for that
   *  assignment
   *
   *  @param  {String} property
   *  @param  {Any} value
   *  @return {Any} replacement function
   */
  function assignmentInterceptor(property, value) {
    if (typeof value !== 'function') {
      return value;
    }
    value = (0, _assignment_proxy.createAssignmentProxy)(value, (subProperty, subValue) => {
      return assignmentInterceptor(`${property}.${subProperty}`, subValue);
    });
    switch (property) {
      case 'describe':
      case 'describe.only':
      case 'describe.skip':
      case 'xdescribe':
      case 'context':
      case 'context.only':
      case 'context.skip':
      case 'xcontext':
        return wrapSuiteFunction(property, value);
      case 'it':
      case 'it.only':
      case 'it.skip':
      case 'xit':
      case 'specify':
      case 'specify.only':
      case 'specify.skip':
      case 'xspecify':
        return wrapTestFunction(property, value);
      case 'before':
      case 'beforeEach':
      case 'after':
      case 'afterEach':
      case 'run':
        return wrapTestHookFunction(property, value);
      default:
        return wrapNonSuiteFunction(property, value);
    }
  }
  return (0, _assignment_proxy.createAssignmentProxy)(context, assignmentInterceptor);
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfcGF0aCIsInJlcXVpcmUiLCJfdXRpbHMiLCJfYXNzaWdubWVudF9wcm94eSIsIl93cmFwX2Z1bmN0aW9uIiwiX3dyYXBfcnVubmFibGVfYXJncyIsImRlY29yYXRlTW9jaGFVaSIsImxpZmVjeWNsZSIsImNvbnRleHQiLCJzdWl0ZUxldmVsIiwic3VpdGVDb3VudCIsIndyYXBTdWl0ZUZ1bmN0aW9uIiwibmFtZSIsImZuIiwid3JhcEZ1bmN0aW9uIiwiYmVmb3JlIiwidGFyZ2V0IiwidGhpc0FyZyIsImFyZ3VtZW50c0xpc3QiLCJFcnJvciIsInByb3ZpZGVyIiwiam9pbiIsImJlZm9yZVRlc3RTdWl0ZSIsInRyaWdnZXIiLCJ0YWdzIiwiX3RhZ3MiLCJjb25jYXQiLCJyZWxhdGl2ZUZpbGVQYXRoIiwicmVsYXRpdmUiLCJSRVBPX1JPT1QiLCJmaWxlIiwic3VpdGVUYWciLCJjYWxsIiwiYWZ0ZXIiLCJhZnRlclRlc3RTdWl0ZSIsIndyYXBUZXN0RnVuY3Rpb24iLCJ3cmFwTm9uU3VpdGVGdW5jdGlvbiIsIndyYXBSdW5uYWJsZUFyZ3MiLCJlcnIiLCJ0ZXN0IiwidGVzdEZhaWx1cmUiLCJ3cmFwVGVzdEhvb2tGdW5jdGlvbiIsInRlc3RIb29rRmFpbHVyZSIsImFzc2lnbm1lbnRJbnRlcmNlcHRvciIsInByb3BlcnR5IiwidmFsdWUiLCJjcmVhdGVBc3NpZ25tZW50UHJveHkiLCJzdWJQcm9wZXJ0eSIsInN1YlZhbHVlIl0sInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vc3JjL2Z1bmN0aW9uYWxfdGVzdF9ydW5uZXIvbGliL21vY2hhL2RlY29yYXRlX21vY2hhX3VpLmpzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuaW1wb3J0IHsgcmVsYXRpdmUgfSBmcm9tICdwYXRoJztcbmltcG9ydCB7IFJFUE9fUk9PVCB9IGZyb20gJ0Bvc2QvdXRpbHMnO1xuaW1wb3J0IHsgY3JlYXRlQXNzaWdubWVudFByb3h5IH0gZnJvbSAnLi9hc3NpZ25tZW50X3Byb3h5JztcbmltcG9ydCB7IHdyYXBGdW5jdGlvbiB9IGZyb20gJy4vd3JhcF9mdW5jdGlvbic7XG5pbXBvcnQgeyB3cmFwUnVubmFibGVBcmdzIH0gZnJvbSAnLi93cmFwX3J1bm5hYmxlX2FyZ3MnO1xuXG5leHBvcnQgZnVuY3Rpb24gZGVjb3JhdGVNb2NoYVVpKGxpZmVjeWNsZSwgY29udGV4dCkge1xuICAvLyBpbmNyZW1lbnRlZCBhdCB0aGUgc3RhcnQgb2YgZWFjaCBzdWl0ZSwgZGVjcmVtZW50ZWQgYWZ0ZXJcbiAgLy8gc28gdGhhdCBpbiBlYWNoIG5vbi1zdWl0ZSBjYWxsIHdlIGNhbiBrbm93IGlmIHdlIGFyZSB3aXRoaW5cbiAgLy8gYSBzdWl0ZSwgb3IgdGhhdCB3aGVuIGEgc3VpdGUgaXMgZGVmaW5lZCBpdCBpcyB3aXRoaW4gYSBzdWl0ZVxuICBsZXQgc3VpdGVMZXZlbCA9IDA7XG5cbiAgLy8gaW5jcmVtZW50ZWQgYXQgdGhlIHN0YXJ0IG9mIGVhY2ggc3VpdGUsIHVzZWQgdG8ga25vdyB3aGVuIGFcbiAgLy8gc3VpdGUgaXMgbm90IHRoZSBmaXJzdCBzdWl0ZVxuICBsZXQgc3VpdGVDb3VudCA9IDA7XG5cbiAgLyoqXG4gICAqICBXcmFwIHRoZSBkZXNjcmliZSgpIGZ1bmN0aW9uIGluIHRoZSBtb2NoYSBVSSB0byBlbnN1cmVcbiAgICogIHRoYXQgdGhlIGZpcnN0IGNhbGwgbWFkZSB3aGVuIGRlZmluaW5nIGEgdGVzdCBmaWxlIGlzIGFcbiAgICogIFwiZGVzY3JpYmUoKVwiLCBhbmQgdGhhdCB0aGVyZSBpcyBvbmx5IG9uZSBkZXNjcmliZSBjYWxsIGF0XG4gICAqICB0aGUgdG9wIGxldmVsIG9mIHRoYXQgZmlsZS5cbiAgICpcbiAgICogIEBwYXJhbSAge1N0cmluZ30gbmFtZVxuICAgKiAgQHBhcmFtICB7RnVuY3Rpb259IGZuXG4gICAqICBAcmV0dXJuIHtGdW5jdGlvbn1cbiAgICovXG4gIGZ1bmN0aW9uIHdyYXBTdWl0ZUZ1bmN0aW9uKG5hbWUsIGZuKSB7XG4gICAgcmV0dXJuIHdyYXBGdW5jdGlvbihmbiwge1xuICAgICAgYmVmb3JlKHRhcmdldCwgdGhpc0FyZywgYXJndW1lbnRzTGlzdCkge1xuICAgICAgICBpZiAoc3VpdGVDb3VudCA+IDAgJiYgc3VpdGVMZXZlbCA9PT0gMCkge1xuICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgXG4gICAgICAgICAgICBUZXN0IGZpbGVzIG11c3Qgb25seSBkZWZpbmUgYSBzaW5nbGUgdG9wLWxldmVsIHN1aXRlLiBQbGVhc2UgZW5zdXJlIHRoYXRcbiAgICAgICAgICAgIGFsbCBjYWxscyB0byBcXGBkZXNjcmliZSgpXFxgIGFyZSB3aXRoaW4gYSBzaW5nbGUgXFxgZGVzY3JpYmUoKVxcYCBjYWxsIGluIHRoaXMgZmlsZS5cbiAgICAgICAgICBgKTtcbiAgICAgICAgfVxuXG4gICAgICAgIGNvbnN0IFtuYW1lLCBwcm92aWRlcl0gPSBhcmd1bWVudHNMaXN0O1xuICAgICAgICBpZiAodHlwZW9mIG5hbWUgIT09ICdzdHJpbmcnIHx8IHR5cGVvZiBwcm92aWRlciAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgVW5leHBlY3RlZCBhcmd1bWVudHMgdG8gJHtuYW1lfSgke2FyZ3VtZW50c0xpc3Quam9pbignLCAnKX0pYCk7XG4gICAgICAgIH1cblxuICAgICAgICBhcmd1bWVudHNMaXN0WzFdID0gZnVuY3Rpb24gKCkge1xuICAgICAgICAgIGJlZm9yZShhc3luYyAoKSA9PiB7XG4gICAgICAgICAgICBhd2FpdCBsaWZlY3ljbGUuYmVmb3JlVGVzdFN1aXRlLnRyaWdnZXIodGhpcyk7XG4gICAgICAgICAgfSk7XG5cbiAgICAgICAgICB0aGlzLnRhZ3MgPSAodGFncykgPT4ge1xuICAgICAgICAgICAgdGhpcy5fdGFncyA9IFtdLmNvbmNhdCh0aGlzLl90YWdzIHx8IFtdLCB0YWdzKTtcbiAgICAgICAgICB9O1xuXG4gICAgICAgICAgY29uc3QgcmVsYXRpdmVGaWxlUGF0aCA9IHJlbGF0aXZlKFJFUE9fUk9PVCwgdGhpcy5maWxlKTtcbiAgICAgICAgICB0aGlzLnRhZ3MocmVsYXRpdmVGaWxlUGF0aCk7XG4gICAgICAgICAgdGhpcy5zdWl0ZVRhZyA9IHJlbGF0aXZlRmlsZVBhdGg7IC8vIFRoZSB0YWcgdGhhdCB1bmlxdWVseSB0YXJnZXRzIHRoaXMgc3VpdGUvZmlsZVxuXG4gICAgICAgICAgcHJvdmlkZXIuY2FsbCh0aGlzKTtcblxuICAgICAgICAgIGFmdGVyKGFzeW5jICgpID0+IHtcbiAgICAgICAgICAgIGF3YWl0IGxpZmVjeWNsZS5hZnRlclRlc3RTdWl0ZS50cmlnZ2VyKHRoaXMpO1xuICAgICAgICAgIH0pO1xuICAgICAgICB9O1xuXG4gICAgICAgIHN1aXRlQ291bnQgKz0gMTtcbiAgICAgICAgc3VpdGVMZXZlbCArPSAxO1xuICAgICAgfSxcbiAgICAgIGFmdGVyKCkge1xuICAgICAgICBzdWl0ZUxldmVsIC09IDE7XG4gICAgICB9LFxuICAgIH0pO1xuICB9XG5cbiAgLyoqXG4gICAqICBXcmFwIHRlc3QgZnVuY3Rpb25zIHRvIGVtaXQgXCJ0ZXN0RmFpbHVyZVwiIGxpZmVjeWNsZSBob29rc1xuICAgKiAgd2hlbiB0aGV5IGZhaWwgYW5kIHRocm93IHdoZW4gdGhleSBhcmUgY2FsbGVkIG91dHNpZGUgb2ZcbiAgICogIGEgZGVzY3JpYmVcbiAgICpcbiAgICogIEBwYXJhbSAge1N0cmluZ30gbmFtZVxuICAgKiAgQHBhcmFtICB7RnVuY3Rpb259IGZuXG4gICAqICBAcmV0dXJuIHtGdW5jdGlvbn1cbiAgICovXG4gIGZ1bmN0aW9uIHdyYXBUZXN0RnVuY3Rpb24obmFtZSwgZm4pIHtcbiAgICByZXR1cm4gd3JhcE5vblN1aXRlRnVuY3Rpb24oXG4gICAgICBuYW1lLFxuICAgICAgd3JhcFJ1bm5hYmxlQXJncyhmbiwgbGlmZWN5Y2xlLCBhc3luYyAoZXJyLCB0ZXN0KSA9PiB7XG4gICAgICAgIGF3YWl0IGxpZmVjeWNsZS50ZXN0RmFpbHVyZS50cmlnZ2VyKGVyciwgdGVzdCk7XG4gICAgICB9KVxuICAgICk7XG4gIH1cblxuICAvKipcbiAgICogIFdyYXAgdGVzdCBob29rIGZ1bmN0aW9ucyB0byBlbWl0IFwidGVzdEhvb2tGYWlsdXJlXCIgbGlmZWN5Y2xlXG4gICAqICBob29rcyB3aGVuIHRoZXkgZmFpbCBhbmQgdGhyb3cgd2hlbiB0aGV5IGFyZSBjYWxsZWQgb3V0c2lkZVxuICAgKiAgb2YgYSBkZXNjcmliZVxuICAgKlxuICAgKiAgQHBhcmFtICB7U3RyaW5nfSBuYW1lXG4gICAqICBAcGFyYW0gIHtGdW5jdGlvbn0gZm5cbiAgICogIEByZXR1cm4ge0Z1bmN0aW9ufVxuICAgKi9cbiAgZnVuY3Rpb24gd3JhcFRlc3RIb29rRnVuY3Rpb24obmFtZSwgZm4pIHtcbiAgICByZXR1cm4gd3JhcE5vblN1aXRlRnVuY3Rpb24oXG4gICAgICBuYW1lLFxuICAgICAgd3JhcFJ1bm5hYmxlQXJncyhmbiwgbGlmZWN5Y2xlLCBhc3luYyAoZXJyLCB0ZXN0KSA9PiB7XG4gICAgICAgIGF3YWl0IGxpZmVjeWNsZS50ZXN0SG9va0ZhaWx1cmUudHJpZ2dlcihlcnIsIHRlc3QpO1xuICAgICAgfSlcbiAgICApO1xuICB9XG5cbiAgLyoqXG4gICAqICBXcmFwIGFsbCBub24gZGVzY3JpYmUoKSBtb2NoYSB1aSBmdW5jdGlvbnMgdG8gZW5zdXJlXG4gICAqICB0aGF0IHRoZXkgYXJlIG5vdCBjYWxsZWQgb3V0c2lkZSBvZiBhIGRlc2NyaWJlIGJsb2NrXG4gICAqXG4gICAqICBAcGFyYW0gIHtTdHJpbmd9IG5hbWVcbiAgICogIEBwYXJhbSAge0Z1bmN0aW9ufSBmblxuICAgKiAgQHJldHVybiB7RnVuY3Rpb259XG4gICAqL1xuICBmdW5jdGlvbiB3cmFwTm9uU3VpdGVGdW5jdGlvbihuYW1lLCBmbikge1xuICAgIHJldHVybiB3cmFwRnVuY3Rpb24oZm4sIHtcbiAgICAgIGJlZm9yZSgpIHtcbiAgICAgICAgaWYgKHN1aXRlTGV2ZWwgPT09IDApIHtcbiAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFxuICAgICAgICAgICAgQWxsICR7bmFtZX0oKSBjYWxscyBpbiB0ZXN0IGZpbGVzIG11c3QgYmUgd2l0aGluIGEgZGVzY3JpYmUoKSBjYWxsLlxuICAgICAgICAgIGApO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgIH0pO1xuICB9XG5cbiAgLyoqXG4gICAqICBjYWxsZWQgZm9yIGV2ZXJ5IGFzc2lnbm1lbnQgd2hpbGUgZGVmaW5pbmcgdGhlIG1vY2hhIHVpXG4gICAqICBhbmQgY2FuIHJldHVybiBhbiBhbHRlcm5hdGUgdmFsdWUgdGhhdCB3aWxsIGJlIHVzZWQgZm9yIHRoYXRcbiAgICogIGFzc2lnbm1lbnRcbiAgICpcbiAgICogIEBwYXJhbSAge1N0cmluZ30gcHJvcGVydHlcbiAgICogIEBwYXJhbSAge0FueX0gdmFsdWVcbiAgICogIEByZXR1cm4ge0FueX0gcmVwbGFjZW1lbnQgZnVuY3Rpb25cbiAgICovXG4gIGZ1bmN0aW9uIGFzc2lnbm1lbnRJbnRlcmNlcHRvcihwcm9wZXJ0eSwgdmFsdWUpIHtcbiAgICBpZiAodHlwZW9mIHZhbHVlICE9PSAnZnVuY3Rpb24nKSB7XG4gICAgICByZXR1cm4gdmFsdWU7XG4gICAgfVxuXG4gICAgdmFsdWUgPSBjcmVhdGVBc3NpZ25tZW50UHJveHkodmFsdWUsIChzdWJQcm9wZXJ0eSwgc3ViVmFsdWUpID0+IHtcbiAgICAgIHJldHVybiBhc3NpZ25tZW50SW50ZXJjZXB0b3IoYCR7cHJvcGVydHl9LiR7c3ViUHJvcGVydHl9YCwgc3ViVmFsdWUpO1xuICAgIH0pO1xuXG4gICAgc3dpdGNoIChwcm9wZXJ0eSkge1xuICAgICAgY2FzZSAnZGVzY3JpYmUnOlxuICAgICAgY2FzZSAnZGVzY3JpYmUub25seSc6XG4gICAgICBjYXNlICdkZXNjcmliZS5za2lwJzpcbiAgICAgIGNhc2UgJ3hkZXNjcmliZSc6XG4gICAgICBjYXNlICdjb250ZXh0JzpcbiAgICAgIGNhc2UgJ2NvbnRleHQub25seSc6XG4gICAgICBjYXNlICdjb250ZXh0LnNraXAnOlxuICAgICAgY2FzZSAneGNvbnRleHQnOlxuICAgICAgICByZXR1cm4gd3JhcFN1aXRlRnVuY3Rpb24ocHJvcGVydHksIHZhbHVlKTtcblxuICAgICAgY2FzZSAnaXQnOlxuICAgICAgY2FzZSAnaXQub25seSc6XG4gICAgICBjYXNlICdpdC5za2lwJzpcbiAgICAgIGNhc2UgJ3hpdCc6XG4gICAgICBjYXNlICdzcGVjaWZ5JzpcbiAgICAgIGNhc2UgJ3NwZWNpZnkub25seSc6XG4gICAgICBjYXNlICdzcGVjaWZ5LnNraXAnOlxuICAgICAgY2FzZSAneHNwZWNpZnknOlxuICAgICAgICByZXR1cm4gd3JhcFRlc3RGdW5jdGlvbihwcm9wZXJ0eSwgdmFsdWUpO1xuXG4gICAgICBjYXNlICdiZWZvcmUnOlxuICAgICAgY2FzZSAnYmVmb3JlRWFjaCc6XG4gICAgICBjYXNlICdhZnRlcic6XG4gICAgICBjYXNlICdhZnRlckVhY2gnOlxuICAgICAgY2FzZSAncnVuJzpcbiAgICAgICAgcmV0dXJuIHdyYXBUZXN0SG9va0Z1bmN0aW9uKHByb3BlcnR5LCB2YWx1ZSk7XG5cbiAgICAgIGRlZmF1bHQ6XG4gICAgICAgIHJldHVybiB3cmFwTm9uU3VpdGVGdW5jdGlvbihwcm9wZXJ0eSwgdmFsdWUpO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBjcmVhdGVBc3NpZ25tZW50UHJveHkoY29udGV4dCwgYXNzaWdubWVudEludGVyY2VwdG9yKTtcbn1cbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7O0FBOEJBLElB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