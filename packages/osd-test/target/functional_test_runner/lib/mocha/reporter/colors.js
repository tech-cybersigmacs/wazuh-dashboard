"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.pending = exports.pass = exports.fail = void 0;
exports.speed = speed;
exports.suite = void 0;
var _chalk = require("chalk");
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

const suite = exports.suite = _chalk.bold;
const pending = exports.pending = _chalk.cyan;
const pass = exports.pass = _chalk.green;
const fail = exports.fail = _chalk.red;
function speed(name, txt) {
  switch (name) {
    case 'fast':
      return (0, _chalk.green)(txt);
    case 'medium':
      return (0, _chalk.yellow)(txt);
    case 'slow':
      return (0, _chalk.red)(txt);
    default:
      return (0, _chalk.dim)(txt);
  }
}
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfY2hhbGsiLCJyZXF1aXJlIiwic3VpdGUiLCJleHBvcnRzIiwiYm9sZCIsInBlbmRpbmciLCJjeWFuIiwicGFzcyIsImdyZWVuIiwiZmFpbCIsInJlZCIsInNwZWVkIiwibmFtZSIsInR4dCIsInllbGxvdyIsImRpbSJdLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3NyYy9mdW5jdGlvbmFsX3Rlc3RfcnVubmVyL2xpYi9tb2NoYS9yZXBvcnRlci9jb2xvcnMuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgeyBib2xkLCBkaW0sIGdyZWVuLCB5ZWxsb3csIHJlZCwgY3lhbiB9IGZyb20gJ2NoYWxrJztcblxuZXhwb3J0IGNvbnN0IHN1aXRlID0gYm9sZDtcbmV4cG9ydCBjb25zdCBwZW5kaW5nID0gY3lhbjtcbmV4cG9ydCBjb25zdCBwYXNzID0gZ3JlZW47XG5leHBvcnQgY29uc3QgZmFpbCA9IHJlZDtcblxuZXhwb3J0IGZ1bmN0aW9uIHNwZWVkKG5hbWUsIHR4dCkge1xuICBzd2l0Y2ggKG5hbWUpIHtcbiAgICBjYXNlICdmYXN0JzpcbiAgICAgIHJldHVybiBncmVlbih0eHQpO1xuICAgIGNhc2UgJ21lZGl1bSc6XG4gICAgICByZXR1cm4geWVsbG93KHR4dCk7XG4gICAgY2FzZSAnc2xvdyc6XG4gICAgICByZXR1cm4gcmVkKHR4dCk7XG4gICAgZGVmYXVsdDpcbiAgICAgIHJldHVybiBkaW0odHh0KTtcbiAgfVxufVxuIl0sIm1hcHBpbmdzIjoiOzs7Ozs7OztBQThCQSxJQUFBQSxNQUFBLEdBQUFDLE9BQUE7QUE5QkE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUlPLE1BQU1DLEtBQUssR0FBQUMsT0FBQSxDQUFBRCxLQUFBLEdBQUdFLFdBQUk7QUFDbEIsTUFBTUMsT0FBTyxHQUFBRixPQUFBLENBQUFFLE9BQUEsR0FBR0MsV0FBSTtBQUNwQixNQUFNQyxJQUFJLEdBQUFKLE9BQUEsQ0FBQUksSUFBQSxHQUFHQyxZQUFLO0FBQ2xCLE1BQU1DLElBQUksR0FBQU4sT0FBQSxDQUFBTSxJQUFBLEdBQUdDLFVBQUc7QUFFaEIsU0FBU0MsS0FBS0EsQ0FBQ0MsSUFBSSxFQUFFQyxHQUFHLEVBQUU7RUFDL0IsUUFBUUQsSUFBSTtJQUNWLEtBQUssTUFBTTtNQUNULE9BQU8sSUFBQUosWUFBSyxFQUFDSyxHQUFHLENBQUM7SUFDbkIsS0FBSyxRQUFRO01BQ1gsT0FBTyxJQUFBQyxhQUFNLEVBQUNELEdBQUcsQ0FBQztJQUNwQixLQUFLLE1BQU07TUFDVCxPQUFPLElBQUFILFVBQUcsRUFBQ0csR0FBRyxDQUFDO0lBQ2pCO01BQ0UsT0FBTyxJQUFBRSxVQUFHLEVBQUNGLEdBQUcsQ0FBQztFQUNuQjtBQUNGIn0=