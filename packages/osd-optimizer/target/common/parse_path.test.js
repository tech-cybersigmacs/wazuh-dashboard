"use strict";

var _parse_path = require("./parse_path");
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

const DIRS = ['/', '/foo/bar/baz/', 'c:\\', 'c:\\foo\\bar\\baz\\'];
const AMBIGUOUS = ['/foo', '/foo/bar/baz', 'c:\\foo', 'c:\\foo\\bar\\baz'];
const FILES = ['/foo/bar/baz.json', 'c:/foo/bar/baz.json', 'c:\\foo\\bar\\baz.json', '/foo/bar/baz.json?light', '/foo/bar/baz.json?light=true&dark=false', 'c:\\foo\\bar\\baz.json?dark', 'c:\\foo\\bar\\baz.json?dark=true&light=false'];
describe('parseFilePath()', () => {
  it.each([...FILES, ...AMBIGUOUS])('parses %s', path => {
    expect((0, _parse_path.parseFilePath)(path)).toMatchSnapshot();
  });
});
describe('parseDirPath()', () => {
  it.each([...DIRS, ...AMBIGUOUS])('parses %s', path => {
    expect((0, _parse_path.parseDirPath)(path)).toMatchSnapshot();
  });
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfcGFyc2VfcGF0aCIsInJlcXVpcmUiLCJESVJTIiwiQU1CSUdVT1VTIiwiRklMRVMiLCJkZXNjcmliZSIsIml0IiwiZWFjaCIsInBhdGgiLCJleHBlY3QiLCJwYXJzZUZpbGVQYXRoIiwidG9NYXRjaFNuYXBzaG90IiwicGFyc2VEaXJQYXRoIl0sInNvdXJjZXMiOlsiLi4vLi4vc3JjL2NvbW1vbi9wYXJzZV9wYXRoLnRlc3QudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgeyBwYXJzZUZpbGVQYXRoLCBwYXJzZURpclBhdGggfSBmcm9tICcuL3BhcnNlX3BhdGgnO1xuXG5jb25zdCBESVJTID0gWycvJywgJy9mb28vYmFyL2Jhei8nLCAnYzpcXFxcJywgJ2M6XFxcXGZvb1xcXFxiYXJcXFxcYmF6XFxcXCddO1xuY29uc3QgQU1CSUdVT1VTID0gWycvZm9vJywgJy9mb28vYmFyL2JheicsICdjOlxcXFxmb28nLCAnYzpcXFxcZm9vXFxcXGJhclxcXFxiYXonXTtcbmNvbnN0IEZJTEVTID0gW1xuICAnL2Zvby9iYXIvYmF6Lmpzb24nLFxuICAnYzovZm9vL2Jhci9iYXouanNvbicsXG4gICdjOlxcXFxmb29cXFxcYmFyXFxcXGJhei5qc29uJyxcbiAgJy9mb28vYmFyL2Jhei5qc29uP2xpZ2h0JyxcbiAgJy9mb28vYmFyL2Jhei5qc29uP2xpZ2h0PXRydWUmZGFyaz1mYWxzZScsXG4gICdjOlxcXFxmb29cXFxcYmFyXFxcXGJhei5qc29uP2RhcmsnLFxuICAnYzpcXFxcZm9vXFxcXGJhclxcXFxiYXouanNvbj9kYXJrPXRydWUmbGlnaHQ9ZmFsc2UnLFxuXTtcblxuZGVzY3JpYmUoJ3BhcnNlRmlsZVBhdGgoKScsICgpID0+IHtcbiAgaXQuZWFjaChbLi4uRklMRVMsIC4uLkFNQklHVU9VU10pKCdwYXJzZXMgJXMnLCAocGF0aCkgPT4ge1xuICAgIGV4cGVjdChwYXJzZUZpbGVQYXRoKHBhdGgpKS50b01hdGNoU25hcHNob3QoKTtcbiAgfSk7XG59KTtcblxuZGVzY3JpYmUoJ3BhcnNlRGlyUGF0aCgpJywgKCkgPT4ge1xuICBpdC5lYWNoKFsuLi5ESVJTLCAuLi5BTUJJR1VPVVNdKSgncGFyc2VzICVzJywgKHBhdGgpID0+IHtcbiAgICBleHBlY3QocGFyc2VEaXJQYXRoKHBhdGgpKS50b01hdGNoU25hcHNob3QoKTtcbiAgfSk7XG59KTtcbiJdLCJtYXBwaW5ncyI6Ijs7QUE4QkEsSUFBQUEsV0FBQSxHQUFBQyxPQUFBO0FBOUJBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFJQSxNQUFNQyxJQUFJLEdBQUcsQ0FBQyxHQUFHLEVBQUUsZUFBZSxFQUFFLE1BQU0sRUFBRSxxQkFBcUIsQ0FBQztBQUNsRSxNQUFNQyxTQUFTLEdBQUcsQ0FBQyxNQUFNLEVBQUUsY0FBYyxFQUFFLFNBQVMsRUFBRSxtQkFBbUIsQ0FBQztBQUMxRSxNQUFNQyxLQUFLLEdBQUcsQ0FDWixtQkFBbUIsRUFDbkIscUJBQXFCLEVBQ3JCLHdCQUF3QixFQUN4Qix5QkFBeUIsRUFDekIseUNBQXlDLEVBQ3pDLDZCQUE2QixFQUM3Qiw4Q0FBOEMsQ0FDL0M7QUFFREMsUUFBUSxDQUFDLGlCQUFpQixFQUFFLE1BQU07RUFDaENDLEVBQUUsQ0FBQ0MsSUFBSSxDQUFDLENBQUMsR0FBR0gsS0FBSyxFQUFFLEdBQUdELFNBQVMsQ0FBQyxDQUFDLENBQUMsV0FBVyxFQUFHSyxJQUFJLElBQUs7SUFDdkRDLE1BQU0sQ0FBQyxJQUFBQyx5QkFBYSxFQUFDRixJQUFJLENBQUMsQ0FBQyxDQUFDRyxlQUFlLENBQUMsQ0FBQztFQUMvQyxDQUFDLENBQUM7QUFDSixDQUFDLENBQUM7QUFFRk4sUUFBUSxDQUFDLGdCQUFnQixFQUFFLE1BQU07RUFDL0JDLEVBQUUsQ0FBQ0MsSUFBSSxDQUFDLENBQUMsR0FBR0wsSUFBSSxFQUFFLEdBQUdDLFNBQVMsQ0FBQyxDQUFDLENBQUMsV0FBVyxFQUFHSyxJQUFJLElBQUs7SUFDdERDLE1BQU0sQ0FBQyxJQUFBRyx3QkFBWSxFQUFDSixJQUFJLENBQUMsQ0FBQyxDQUFDRyxlQUFlLENBQUMsQ0FBQztFQUM5QyxDQUFDLENBQUM7QUFDSixDQUFDLENBQUMifQ==