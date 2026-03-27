"use strict";

var _dedent = _interopRequireDefault(require("dedent"));
var _report_failure = require("./report_failure");
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }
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

jest.mock('./github_api');
const {
  GithubApi
} = jest.requireMock('./github_api');
describe('createFailureIssue()', () => {
  it('creates new github issue with failure text, link to issue, and valid metadata', async () => {
    const api = new GithubApi();
    await (0, _report_failure.createFailureIssue)('https://build-url', {
      classname: 'some.classname',
      failure: 'this is the failure text',
      name: 'test name',
      time: '2018-01-01T01:00:00Z',
      likelyIrrelevant: false
    }, api);
    expect(api.createIssue).toMatchInlineSnapshot(`
      [MockFunction] {
        "calls": Array [
          Array [
            "Failing test: some.classname - test name",
            "A test failed on a tracked branch

      \`\`\`
      this is the failure text
      \`\`\`

      First failure: [Jenkins Build](https://build-url)

      <!-- OpenSearchDashboardsCiData = {\\"failed-test\\":{\\"test.class\\":\\"some.classname\\",\\"test.name\\":\\"test name\\",\\"test.failCount\\":1}} -->",
            Array [
              "failed-test",
            ],
          ],
        ],
        "results": Array [
          Object {
            "type": "return",
            "value": undefined,
          },
        ],
      }
    `);
  });
});
describe('updateFailureIssue()', () => {
  it('increments failure count and adds new comment to issue', async () => {
    const api = new GithubApi();
    await (0, _report_failure.updateFailureIssue)('https://build-url', {
      html_url: 'https://github.com/issues/1234',
      number: 1234,
      body: (0, _dedent.default)`
          # existing issue body

          <!-- opensearchDashboardsCiData = {"failed-test":{"test.failCount":10}} -->"
        `
    }, api);
    expect(api.editIssueBodyAndEnsureOpen).toMatchInlineSnapshot(`
      [MockFunction] {
        "calls": Array [
          Array [
            1234,
            "# existing issue body

      <!-- opensearchDashboardsCiData = {\\"failed-test\\":{\\"test.failCount\\":10}} -->\\"

      <!-- OpenSearchDashboardsCiData = {\\"failed-test\\":{\\"test.failCount\\":1}} -->",
          ],
        ],
        "results": Array [
          Object {
            "type": "return",
            "value": undefined,
          },
        ],
      }
    `);
    expect(api.addIssueComment).toMatchInlineSnapshot(`
      [MockFunction] {
        "calls": Array [
          Array [
            1234,
            "New failure: [Jenkins Build](https://build-url)",
          ],
        ],
        "results": Array [
          Object {
            "type": "return",
            "value": undefined,
          },
        ],
      }
    `);
  });
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfZGVkZW50IiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsInJlcXVpcmUiLCJfcmVwb3J0X2ZhaWx1cmUiLCJvYmoiLCJfX2VzTW9kdWxlIiwiZGVmYXVsdCIsImplc3QiLCJtb2NrIiwiR2l0aHViQXBpIiwicmVxdWlyZU1vY2siLCJkZXNjcmliZSIsIml0IiwiYXBpIiwiY3JlYXRlRmFpbHVyZUlzc3VlIiwiY2xhc3NuYW1lIiwiZmFpbHVyZSIsIm5hbWUiLCJ0aW1lIiwibGlrZWx5SXJyZWxldmFudCIsImV4cGVjdCIsImNyZWF0ZUlzc3VlIiwidG9NYXRjaElubGluZVNuYXBzaG90IiwidXBkYXRlRmFpbHVyZUlzc3VlIiwiaHRtbF91cmwiLCJudW1iZXIiLCJib2R5IiwiZGVkZW50IiwiZWRpdElzc3VlQm9keUFuZEVuc3VyZU9wZW4iLCJhZGRJc3N1ZUNvbW1lbnQiXSwic291cmNlcyI6WyIuLi8uLi9zcmMvZmFpbGVkX3Rlc3RzX3JlcG9ydGVyL3JlcG9ydF9mYWlsdXJlLnRlc3QudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5pbXBvcnQgZGVkZW50IGZyb20gJ2RlZGVudCc7XG5cbmltcG9ydCB7IGNyZWF0ZUZhaWx1cmVJc3N1ZSwgdXBkYXRlRmFpbHVyZUlzc3VlIH0gZnJvbSAnLi9yZXBvcnRfZmFpbHVyZSc7XG5cbmplc3QubW9jaygnLi9naXRodWJfYXBpJyk7XG5jb25zdCB7IEdpdGh1YkFwaSB9ID0gamVzdC5yZXF1aXJlTW9jaygnLi9naXRodWJfYXBpJyk7XG5cbmRlc2NyaWJlKCdjcmVhdGVGYWlsdXJlSXNzdWUoKScsICgpID0+IHtcbiAgaXQoJ2NyZWF0ZXMgbmV3IGdpdGh1YiBpc3N1ZSB3aXRoIGZhaWx1cmUgdGV4dCwgbGluayB0byBpc3N1ZSwgYW5kIHZhbGlkIG1ldGFkYXRhJywgYXN5bmMgKCkgPT4ge1xuICAgIGNvbnN0IGFwaSA9IG5ldyBHaXRodWJBcGkoKTtcblxuICAgIGF3YWl0IGNyZWF0ZUZhaWx1cmVJc3N1ZShcbiAgICAgICdodHRwczovL2J1aWxkLXVybCcsXG4gICAgICB7XG4gICAgICAgIGNsYXNzbmFtZTogJ3NvbWUuY2xhc3NuYW1lJyxcbiAgICAgICAgZmFpbHVyZTogJ3RoaXMgaXMgdGhlIGZhaWx1cmUgdGV4dCcsXG4gICAgICAgIG5hbWU6ICd0ZXN0IG5hbWUnLFxuICAgICAgICB0aW1lOiAnMjAxOC0wMS0wMVQwMTowMDowMFonLFxuICAgICAgICBsaWtlbHlJcnJlbGV2YW50OiBmYWxzZSxcbiAgICAgIH0sXG4gICAgICBhcGlcbiAgICApO1xuXG4gICAgZXhwZWN0KGFwaS5jcmVhdGVJc3N1ZSkudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICAgIFtNb2NrRnVuY3Rpb25dIHtcbiAgICAgICAgXCJjYWxsc1wiOiBBcnJheSBbXG4gICAgICAgICAgQXJyYXkgW1xuICAgICAgICAgICAgXCJGYWlsaW5nIHRlc3Q6IHNvbWUuY2xhc3NuYW1lIC0gdGVzdCBuYW1lXCIsXG4gICAgICAgICAgICBcIkEgdGVzdCBmYWlsZWQgb24gYSB0cmFja2VkIGJyYW5jaFxuXG4gICAgICBcXGBcXGBcXGBcbiAgICAgIHRoaXMgaXMgdGhlIGZhaWx1cmUgdGV4dFxuICAgICAgXFxgXFxgXFxgXG5cbiAgICAgIEZpcnN0IGZhaWx1cmU6IFtKZW5raW5zIEJ1aWxkXShodHRwczovL2J1aWxkLXVybClcblxuICAgICAgPCEtLSBPcGVuU2VhcmNoRGFzaGJvYXJkc0NpRGF0YSA9IHtcXFxcXCJmYWlsZWQtdGVzdFxcXFxcIjp7XFxcXFwidGVzdC5jbGFzc1xcXFxcIjpcXFxcXCJzb21lLmNsYXNzbmFtZVxcXFxcIixcXFxcXCJ0ZXN0Lm5hbWVcXFxcXCI6XFxcXFwidGVzdCBuYW1lXFxcXFwiLFxcXFxcInRlc3QuZmFpbENvdW50XFxcXFwiOjF9fSAtLT5cIixcbiAgICAgICAgICAgIEFycmF5IFtcbiAgICAgICAgICAgICAgXCJmYWlsZWQtdGVzdFwiLFxuICAgICAgICAgICAgXSxcbiAgICAgICAgICBdLFxuICAgICAgICBdLFxuICAgICAgICBcInJlc3VsdHNcIjogQXJyYXkgW1xuICAgICAgICAgIE9iamVjdCB7XG4gICAgICAgICAgICBcInR5cGVcIjogXCJyZXR1cm5cIixcbiAgICAgICAgICAgIFwidmFsdWVcIjogdW5kZWZpbmVkLFxuICAgICAgICAgIH0sXG4gICAgICAgIF0sXG4gICAgICB9XG4gICAgYCk7XG4gIH0pO1xufSk7XG5cbmRlc2NyaWJlKCd1cGRhdGVGYWlsdXJlSXNzdWUoKScsICgpID0+IHtcbiAgaXQoJ2luY3JlbWVudHMgZmFpbHVyZSBjb3VudCBhbmQgYWRkcyBuZXcgY29tbWVudCB0byBpc3N1ZScsIGFzeW5jICgpID0+IHtcbiAgICBjb25zdCBhcGkgPSBuZXcgR2l0aHViQXBpKCk7XG5cbiAgICBhd2FpdCB1cGRhdGVGYWlsdXJlSXNzdWUoXG4gICAgICAnaHR0cHM6Ly9idWlsZC11cmwnLFxuICAgICAge1xuICAgICAgICBodG1sX3VybDogJ2h0dHBzOi8vZ2l0aHViLmNvbS9pc3N1ZXMvMTIzNCcsXG4gICAgICAgIG51bWJlcjogMTIzNCxcbiAgICAgICAgYm9keTogZGVkZW50YFxuICAgICAgICAgICMgZXhpc3RpbmcgaXNzdWUgYm9keVxuXG4gICAgICAgICAgPCEtLSBvcGVuc2VhcmNoRGFzaGJvYXJkc0NpRGF0YSA9IHtcImZhaWxlZC10ZXN0XCI6e1widGVzdC5mYWlsQ291bnRcIjoxMH19IC0tPlwiXG4gICAgICAgIGAsXG4gICAgICB9LFxuICAgICAgYXBpXG4gICAgKTtcblxuICAgIGV4cGVjdChhcGkuZWRpdElzc3VlQm9keUFuZEVuc3VyZU9wZW4pLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgICBbTW9ja0Z1bmN0aW9uXSB7XG4gICAgICAgIFwiY2FsbHNcIjogQXJyYXkgW1xuICAgICAgICAgIEFycmF5IFtcbiAgICAgICAgICAgIDEyMzQsXG4gICAgICAgICAgICBcIiMgZXhpc3RpbmcgaXNzdWUgYm9keVxuXG4gICAgICA8IS0tIG9wZW5zZWFyY2hEYXNoYm9hcmRzQ2lEYXRhID0ge1xcXFxcImZhaWxlZC10ZXN0XFxcXFwiOntcXFxcXCJ0ZXN0LmZhaWxDb3VudFxcXFxcIjoxMH19IC0tPlxcXFxcIlxuXG4gICAgICA8IS0tIE9wZW5TZWFyY2hEYXNoYm9hcmRzQ2lEYXRhID0ge1xcXFxcImZhaWxlZC10ZXN0XFxcXFwiOntcXFxcXCJ0ZXN0LmZhaWxDb3VudFxcXFxcIjoxfX0gLS0+XCIsXG4gICAgICAgICAgXSxcbiAgICAgICAgXSxcbiAgICAgICAgXCJyZXN1bHRzXCI6IEFycmF5IFtcbiAgICAgICAgICBPYmplY3Qge1xuICAgICAgICAgICAgXCJ0eXBlXCI6IFwicmV0dXJuXCIsXG4gICAgICAgICAgICBcInZhbHVlXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgICB9LFxuICAgICAgICBdLFxuICAgICAgfVxuICAgIGApO1xuICAgIGV4cGVjdChhcGkuYWRkSXNzdWVDb21tZW50KS50b01hdGNoSW5saW5lU25hcHNob3QoYFxuICAgICAgW01vY2tGdW5jdGlvbl0ge1xuICAgICAgICBcImNhbGxzXCI6IEFycmF5IFtcbiAgICAgICAgICBBcnJheSBbXG4gICAgICAgICAgICAxMjM0LFxuICAgICAgICAgICAgXCJOZXcgZmFpbHVyZTogW0plbmtpbnMgQnVpbGRdKGh0dHBzOi8vYnVpbGQtdXJsKVwiLFxuICAgICAgICAgIF0sXG4gICAgICAgIF0sXG4gICAgICAgIFwicmVzdWx0c1wiOiBBcnJheSBbXG4gICAgICAgICAgT2JqZWN0IHtcbiAgICAgICAgICAgIFwidHlwZVwiOiBcInJldHVyblwiLFxuICAgICAgICAgICAgXCJ2YWx1ZVwiOiB1bmRlZmluZWQsXG4gICAgICAgICAgfSxcbiAgICAgICAgXSxcbiAgICAgIH1cbiAgICBgKTtcbiAgfSk7XG59KTtcbiJdLCJtYXBwaW5ncyI6Ijs7QUE4QkEsSUFBQUEsT0FBQSxHQUFBQyxzQkFBQSxDQUFBQyxPQUFBO0FBRUEsSUFBQUMsZUFBQSxHQUFBRCxPQUFBO0FBQTBFLFNBQUFELHVCQUFBRyxHQUFBLFdBQUFBLEdBQUEsSUFBQUEsR0FBQSxDQUFBQyxVQUFBLEdBQUFELEdBQUEsS0FBQUUsT0FBQSxFQUFBRixHQUFBO0FBaEMxRTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBTUFHLElBQUksQ0FBQ0MsSUFBSSxDQUFDLGNBQWMsQ0FBQztBQUN6QixNQUFNO0VBQUVDO0FBQVUsQ0FBQyxHQUFHRixJQUFJLENBQUNHLFdBQVcsQ0FBQyxjQUFjLENBQUM7QUFFdERDLFFBQVEsQ0FBQyxzQkFBc0IsRUFBRSxNQUFNO0VBQ3JDQyxFQUFFLENBQUMsK0VBQStFLEVBQUUsWUFBWTtJQUM5RixNQUFNQyxHQUFHLEdBQUcsSUFBSUosU0FBUyxDQUFDLENBQUM7SUFFM0IsTUFBTSxJQUFBSyxrQ0FBa0IsRUFDdEIsbUJBQW1CLEVBQ25CO01BQ0VDLFNBQVMsRUFBRSxnQkFBZ0I7TUFDM0JDLE9BQU8sRUFBRSwwQkFBMEI7TUFDbkNDLElBQUksRUFBRSxXQUFXO01BQ2pCQyxJQUFJLEVBQUUsc0JBQXNCO01BQzVCQyxnQkFBZ0IsRUFBRTtJQUNwQixDQUFDLEVBQ0ROLEdBQ0YsQ0FBQztJQUVETyxNQUFNLENBQUNQLEdBQUcsQ0FBQ1EsV0FBVyxDQUFDLENBQUNDLHFCQUFxQixDQUFFO0FBQ25EO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSyxDQUFDO0VBQ0osQ0FBQyxDQUFDO0FBQ0osQ0FBQyxDQUFDO0FBRUZYLFFBQVEsQ0FBQyxzQkFBc0IsRUFBRSxNQUFNO0VBQ3JDQyxFQUFFLENBQUMsd0RBQXdELEVBQUUsWUFBWTtJQUN2RSxNQUFNQyxHQUFHLEdBQUcsSUFBSUosU0FBUyxDQUFDLENBQUM7SUFFM0IsTUFBTSxJQUFBYyxrQ0FBa0IsRUFDdEIsbUJBQW1CLEVBQ25CO01BQ0VDLFFBQVEsRUFBRSxnQ0FBZ0M7TUFDMUNDLE1BQU0sRUFBRSxJQUFJO01BQ1pDLElBQUksRUFBRSxJQUFBQyxlQUFNLENBQUM7QUFDckI7QUFDQTtBQUNBO0FBQ0E7SUFDTSxDQUFDLEVBQ0RkLEdBQ0YsQ0FBQztJQUVETyxNQUFNLENBQUNQLEdBQUcsQ0FBQ2UsMEJBQTBCLENBQUMsQ0FBQ04scUJBQXFCLENBQUU7QUFDbEU7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0EsS0FBSyxDQUFDO0lBQ0ZGLE1BQU0sQ0FBQ1AsR0FBRyxDQUFDZ0IsZUFBZSxDQUFDLENBQUNQLHFCQUFxQixDQUFFO0FBQ3ZEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxLQUFLLENBQUM7RUFDSixDQUFDLENBQUM7QUFDSixDQUFDLENBQUMifQ==