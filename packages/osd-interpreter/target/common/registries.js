"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.addRegistries = addRegistries;
exports.register = _register;
exports.registryFactory = registryFactory;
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
 * Add a new set of registries to an existing set of registries.
 *
 * @param {*} registries - The existing set of registries
 * @param {*} newRegistries - The new set of registries
 */
function addRegistries(registries, newRegistries) {
  Object.keys(newRegistries).forEach(function (registryName) {
    if (registries[registryName]) {
      throw new Error("There is already a registry named \"".concat(registryName, "\"."));
    }
    registries[registryName] = newRegistries[registryName];
  });
  return registries;
}

/**
 * Register a set of interpreter specs (functions, types, renderers, etc)
 *
 * @param {*} registries - The set of registries
 * @param {*} specs - The specs to be regsitered (e.g. { types: [], browserFunctions: [] })
 */
function _register(registries, specs) {
  Object.keys(specs).forEach(function (registryName) {
    if (!registries[registryName]) {
      throw new Error("There is no registry named \"".concat(registryName, "\"."));
    }
    if (!registries[registryName].register) {
      throw new Error("Registry \"".concat(registryName, "\" must have a register function."));
    }
    specs[registryName].forEach(function (f) {
      return registries[registryName].register(f);
    });
  });
  return registries;
}

/**
 * A convenience function for exposing registries and register in a plugin-friendly way
 * as a global in the browser, and as server.plugins.interpreter.register | registries
 * on the server.
 *
 * @param {*} registries - The registries to wrap.
 */
function registryFactory(_registries) {
  return {
    // This is a getter function. We can't make it a property or a proper
    // getter, because OpenSearch Dashboards server will improperly clone it.
    registries: function registries() {
      return _registries;
    },
    register: function register(specs) {
      return _register(_registries, specs);
    }
  };
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJhZGRSZWdpc3RyaWVzIiwicmVnaXN0cmllcyIsIm5ld1JlZ2lzdHJpZXMiLCJPYmplY3QiLCJrZXlzIiwiZm9yRWFjaCIsInJlZ2lzdHJ5TmFtZSIsIkVycm9yIiwiY29uY2F0IiwicmVnaXN0ZXIiLCJzcGVjcyIsImYiLCJyZWdpc3RyeUZhY3RvcnkiXSwic291cmNlcyI6WyIuLi8uLi9zcmMvY29tbW9uL3JlZ2lzdHJpZXMuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG4vKipcbiAqIEFkZCBhIG5ldyBzZXQgb2YgcmVnaXN0cmllcyB0byBhbiBleGlzdGluZyBzZXQgb2YgcmVnaXN0cmllcy5cbiAqXG4gKiBAcGFyYW0geyp9IHJlZ2lzdHJpZXMgLSBUaGUgZXhpc3Rpbmcgc2V0IG9mIHJlZ2lzdHJpZXNcbiAqIEBwYXJhbSB7Kn0gbmV3UmVnaXN0cmllcyAtIFRoZSBuZXcgc2V0IG9mIHJlZ2lzdHJpZXNcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGFkZFJlZ2lzdHJpZXMocmVnaXN0cmllcywgbmV3UmVnaXN0cmllcykge1xuICBPYmplY3Qua2V5cyhuZXdSZWdpc3RyaWVzKS5mb3JFYWNoKChyZWdpc3RyeU5hbWUpID0+IHtcbiAgICBpZiAocmVnaXN0cmllc1tyZWdpc3RyeU5hbWVdKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoYFRoZXJlIGlzIGFscmVhZHkgYSByZWdpc3RyeSBuYW1lZCBcIiR7cmVnaXN0cnlOYW1lfVwiLmApO1xuICAgIH1cbiAgICByZWdpc3RyaWVzW3JlZ2lzdHJ5TmFtZV0gPSBuZXdSZWdpc3RyaWVzW3JlZ2lzdHJ5TmFtZV07XG4gIH0pO1xuXG4gIHJldHVybiByZWdpc3RyaWVzO1xufVxuXG4vKipcbiAqIFJlZ2lzdGVyIGEgc2V0IG9mIGludGVycHJldGVyIHNwZWNzIChmdW5jdGlvbnMsIHR5cGVzLCByZW5kZXJlcnMsIGV0YylcbiAqXG4gKiBAcGFyYW0geyp9IHJlZ2lzdHJpZXMgLSBUaGUgc2V0IG9mIHJlZ2lzdHJpZXNcbiAqIEBwYXJhbSB7Kn0gc3BlY3MgLSBUaGUgc3BlY3MgdG8gYmUgcmVnc2l0ZXJlZCAoZS5nLiB7IHR5cGVzOiBbXSwgYnJvd3NlckZ1bmN0aW9uczogW10gfSlcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIHJlZ2lzdGVyKHJlZ2lzdHJpZXMsIHNwZWNzKSB7XG4gIE9iamVjdC5rZXlzKHNwZWNzKS5mb3JFYWNoKChyZWdpc3RyeU5hbWUpID0+IHtcbiAgICBpZiAoIXJlZ2lzdHJpZXNbcmVnaXN0cnlOYW1lXSkge1xuICAgICAgdGhyb3cgbmV3IEVycm9yKGBUaGVyZSBpcyBubyByZWdpc3RyeSBuYW1lZCBcIiR7cmVnaXN0cnlOYW1lfVwiLmApO1xuICAgIH1cblxuICAgIGlmICghcmVnaXN0cmllc1tyZWdpc3RyeU5hbWVdLnJlZ2lzdGVyKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoYFJlZ2lzdHJ5IFwiJHtyZWdpc3RyeU5hbWV9XCIgbXVzdCBoYXZlIGEgcmVnaXN0ZXIgZnVuY3Rpb24uYCk7XG4gICAgfVxuICAgIHNwZWNzW3JlZ2lzdHJ5TmFtZV0uZm9yRWFjaCgoZikgPT4gcmVnaXN0cmllc1tyZWdpc3RyeU5hbWVdLnJlZ2lzdGVyKGYpKTtcbiAgfSk7XG5cbiAgcmV0dXJuIHJlZ2lzdHJpZXM7XG59XG5cbi8qKlxuICogQSBjb252ZW5pZW5jZSBmdW5jdGlvbiBmb3IgZXhwb3NpbmcgcmVnaXN0cmllcyBhbmQgcmVnaXN0ZXIgaW4gYSBwbHVnaW4tZnJpZW5kbHkgd2F5XG4gKiBhcyBhIGdsb2JhbCBpbiB0aGUgYnJvd3NlciwgYW5kIGFzIHNlcnZlci5wbHVnaW5zLmludGVycHJldGVyLnJlZ2lzdGVyIHwgcmVnaXN0cmllc1xuICogb24gdGhlIHNlcnZlci5cbiAqXG4gKiBAcGFyYW0geyp9IHJlZ2lzdHJpZXMgLSBUaGUgcmVnaXN0cmllcyB0byB3cmFwLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcmVnaXN0cnlGYWN0b3J5KHJlZ2lzdHJpZXMpIHtcbiAgcmV0dXJuIHtcbiAgICAvLyBUaGlzIGlzIGEgZ2V0dGVyIGZ1bmN0aW9uLiBXZSBjYW4ndCBtYWtlIGl0IGEgcHJvcGVydHkgb3IgYSBwcm9wZXJcbiAgICAvLyBnZXR0ZXIsIGJlY2F1c2UgT3BlblNlYXJjaCBEYXNoYm9hcmRzIHNlcnZlciB3aWxsIGltcHJvcGVybHkgY2xvbmUgaXQuXG4gICAgcmVnaXN0cmllcygpIHtcbiAgICAgIHJldHVybiByZWdpc3RyaWVzO1xuICAgIH0sXG5cbiAgICByZWdpc3RlcihzcGVjcykge1xuICAgICAgcmV0dXJuIHJlZ2lzdGVyKHJlZ2lzdHJpZXMsIHNwZWNzKTtcbiAgICB9LFxuICB9O1xufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7OztBQUFBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDTyxTQUFTQSxhQUFhQSxDQUFDQyxVQUFVLEVBQUVDLGFBQWEsRUFBRTtFQUN2REMsTUFBTSxDQUFDQyxJQUFJLENBQUNGLGFBQWEsQ0FBQyxDQUFDRyxPQUFPLENBQUMsVUFBQ0MsWUFBWSxFQUFLO0lBQ25ELElBQUlMLFVBQVUsQ0FBQ0ssWUFBWSxDQUFDLEVBQUU7TUFDNUIsTUFBTSxJQUFJQyxLQUFLLHdDQUFBQyxNQUFBLENBQXVDRixZQUFZLFFBQUksQ0FBQztJQUN6RTtJQUNBTCxVQUFVLENBQUNLLFlBQVksQ0FBQyxHQUFHSixhQUFhLENBQUNJLFlBQVksQ0FBQztFQUN4RCxDQUFDLENBQUM7RUFFRixPQUFPTCxVQUFVO0FBQ25COztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNPLFNBQVNRLFNBQVFBLENBQUNSLFVBQVUsRUFBRVMsS0FBSyxFQUFFO0VBQzFDUCxNQUFNLENBQUNDLElBQUksQ0FBQ00sS0FBSyxDQUFDLENBQUNMLE9BQU8sQ0FBQyxVQUFDQyxZQUFZLEVBQUs7SUFDM0MsSUFBSSxDQUFDTCxVQUFVLENBQUNLLFlBQVksQ0FBQyxFQUFFO01BQzdCLE1BQU0sSUFBSUMsS0FBSyxpQ0FBQUMsTUFBQSxDQUFnQ0YsWUFBWSxRQUFJLENBQUM7SUFDbEU7SUFFQSxJQUFJLENBQUNMLFVBQVUsQ0FBQ0ssWUFBWSxDQUFDLENBQUNHLFFBQVEsRUFBRTtNQUN0QyxNQUFNLElBQUlGLEtBQUssZUFBQUMsTUFBQSxDQUFjRixZQUFZLHNDQUFrQyxDQUFDO0lBQzlFO0lBQ0FJLEtBQUssQ0FBQ0osWUFBWSxDQUFDLENBQUNELE9BQU8sQ0FBQyxVQUFDTSxDQUFDO01BQUEsT0FBS1YsVUFBVSxDQUFDSyxZQUFZLENBQUMsQ0FBQ0csUUFBUSxDQUFDRSxDQUFDLENBQUM7SUFBQSxFQUFDO0VBQzFFLENBQUMsQ0FBQztFQUVGLE9BQU9WLFVBQVU7QUFDbkI7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDTyxTQUFTVyxlQUFlQSxDQUFDWCxXQUFVLEVBQUU7RUFDMUMsT0FBTztJQUNMO0lBQ0E7SUFDQUEsVUFBVSxXQUFBQSxXQUFBLEVBQUc7TUFDWCxPQUFPQSxXQUFVO0lBQ25CLENBQUM7SUFFRFEsUUFBUSxXQUFBQSxTQUFDQyxLQUFLLEVBQUU7TUFDZCxPQUFPRCxTQUFRLENBQUNSLFdBQVUsRUFBRVMsS0FBSyxDQUFDO0lBQ3BDO0VBQ0YsQ0FBQztBQUNIIn0=