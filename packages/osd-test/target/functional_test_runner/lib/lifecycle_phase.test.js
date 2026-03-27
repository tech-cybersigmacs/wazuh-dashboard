"use strict";

var _operators = require("rxjs/operators");
var _lifecycle_phase = require("./lifecycle_phase");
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

describe('with randomness', () => {
  beforeEach(() => {
    const randomOrder = [0, 0.75, 0.5, 0.25, 1];
    jest.spyOn(Math, 'random').mockImplementation(() => {
      const n = randomOrder.shift();
      randomOrder.push(n);
      return n;
    });
  });
  afterEach(() => {
    jest.restoreAllMocks();
  });
  it('calls handlers in random order', async () => {
    const phase = new _lifecycle_phase.LifecyclePhase();
    const order = [];
    phase.add(jest.fn(() => {
      order.push('one');
    }));
    phase.add(jest.fn(() => {
      order.push('two');
    }));
    phase.add(jest.fn(() => {
      order.push('three');
    }));
    await phase.trigger();
    expect(order).toMatchInlineSnapshot(`
      Array [
        "three",
        "two",
        "one",
      ]
    `);
  });
});
describe('without randomness', () => {
  beforeEach(() => jest.spyOn(Math, 'random').mockImplementation(() => 0));
  afterEach(() => jest.restoreAllMocks());
  it('calls all handlers and throws first error', async () => {
    const phase = new _lifecycle_phase.LifecyclePhase();
    const fn1 = jest.fn();
    phase.add(fn1);
    const fn2 = jest.fn(() => {
      throw new Error('foo');
    });
    phase.add(fn2);
    const fn3 = jest.fn();
    phase.add(fn3);
    await expect(phase.trigger()).rejects.toThrowErrorMatchingInlineSnapshot(`"foo"`);
    expect(fn1).toHaveBeenCalled();
    expect(fn2).toHaveBeenCalled();
    expect(fn3).toHaveBeenCalled();
  });
  it('triggers before$ just before calling handler and after$ once it resolves', async () => {
    const phase = new _lifecycle_phase.LifecyclePhase();
    const order = [];
    const beforeSub = jest.fn(() => order.push('before'));
    phase.before$.subscribe(beforeSub);
    const afterSub = jest.fn(() => order.push('after'));
    phase.after$.subscribe(afterSub);
    const handler = jest.fn(async () => {
      order.push('handler start');
      await new Promise(resolve => setTimeout(resolve, 100));
      order.push('handler done');
    });
    phase.add(handler);
    await phase.trigger();
    expect(order).toMatchInlineSnapshot(`
      Array [
        "before",
        "handler start",
        "handler done",
        "after",
      ]
    `);
  });
  it('completes before$ and after$ if phase is singular', async () => {
    const phase = new _lifecycle_phase.LifecyclePhase({
      singular: true
    });
    const beforeNotifs = [];
    phase.before$.pipe((0, _operators.materialize)()).subscribe(n => beforeNotifs.push(n));
    const afterNotifs = [];
    phase.after$.pipe((0, _operators.materialize)()).subscribe(n => afterNotifs.push(n));
    await phase.trigger();
    expect(beforeNotifs).toMatchInlineSnapshot(`
      Array [
        Notification {
          "error": undefined,
          "hasValue": true,
          "kind": "N",
          "value": undefined,
        },
        Notification {
          "error": undefined,
          "hasValue": false,
          "kind": "C",
          "value": undefined,
        },
      ]
    `);
    expect(afterNotifs).toMatchInlineSnapshot(`
      Array [
        Notification {
          "error": undefined,
          "hasValue": true,
          "kind": "N",
          "value": undefined,
        },
        Notification {
          "error": undefined,
          "hasValue": false,
          "kind": "C",
          "value": undefined,
        },
      ]
    `);
  });
  it('completes before$ subscribers after trigger of singular phase', async () => {
    const phase = new _lifecycle_phase.LifecyclePhase({
      singular: true
    });
    await phase.trigger();
    await expect(phase.before$.pipe((0, _operators.materialize)(), (0, _operators.toArray)()).toPromise()).resolves.toMatchInlineSnapshot(`
            Array [
              Notification {
                "error": undefined,
                "hasValue": false,
                "kind": "C",
                "value": undefined,
              },
            ]
          `);
  });
  it('replays after$ event subscribers after trigger of singular phase', async () => {
    const phase = new _lifecycle_phase.LifecyclePhase({
      singular: true
    });
    await phase.trigger();
    await expect(phase.after$.pipe((0, _operators.materialize)(), (0, _operators.toArray)()).toPromise()).resolves.toMatchInlineSnapshot(`
            Array [
              Notification {
                "error": undefined,
                "hasValue": true,
                "kind": "N",
                "value": undefined,
              },
              Notification {
                "error": undefined,
                "hasValue": false,
                "kind": "C",
                "value": undefined,
              },
            ]
          `);
  });
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfb3BlcmF0b3JzIiwicmVxdWlyZSIsIl9saWZlY3ljbGVfcGhhc2UiLCJkZXNjcmliZSIsImJlZm9yZUVhY2giLCJyYW5kb21PcmRlciIsImplc3QiLCJzcHlPbiIsIk1hdGgiLCJtb2NrSW1wbGVtZW50YXRpb24iLCJuIiwic2hpZnQiLCJwdXNoIiwiYWZ0ZXJFYWNoIiwicmVzdG9yZUFsbE1vY2tzIiwiaXQiLCJwaGFzZSIsIkxpZmVjeWNsZVBoYXNlIiwib3JkZXIiLCJhZGQiLCJmbiIsInRyaWdnZXIiLCJleHBlY3QiLCJ0b01hdGNoSW5saW5lU25hcHNob3QiLCJmbjEiLCJmbjIiLCJFcnJvciIsImZuMyIsInJlamVjdHMiLCJ0b1Rocm93RXJyb3JNYXRjaGluZ0lubGluZVNuYXBzaG90IiwidG9IYXZlQmVlbkNhbGxlZCIsImJlZm9yZVN1YiIsImJlZm9yZSQiLCJzdWJzY3JpYmUiLCJhZnRlclN1YiIsImFmdGVyJCIsImhhbmRsZXIiLCJQcm9taXNlIiwicmVzb2x2ZSIsInNldFRpbWVvdXQiLCJzaW5ndWxhciIsImJlZm9yZU5vdGlmcyIsInBpcGUiLCJtYXRlcmlhbGl6ZSIsImFmdGVyTm90aWZzIiwidG9BcnJheSIsInRvUHJvbWlzZSIsInJlc29sdmVzIl0sInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL2Z1bmN0aW9uYWxfdGVzdF9ydW5uZXIvbGliL2xpZmVjeWNsZV9waGFzZS50ZXN0LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuaW1wb3J0ICogYXMgUnggZnJvbSAncnhqcyc7XG5pbXBvcnQgeyBtYXRlcmlhbGl6ZSwgdG9BcnJheSB9IGZyb20gJ3J4anMvb3BlcmF0b3JzJztcblxuaW1wb3J0IHsgTGlmZWN5Y2xlUGhhc2UgfSBmcm9tICcuL2xpZmVjeWNsZV9waGFzZSc7XG5cbmRlc2NyaWJlKCd3aXRoIHJhbmRvbW5lc3MnLCAoKSA9PiB7XG4gIGJlZm9yZUVhY2goKCkgPT4ge1xuICAgIGNvbnN0IHJhbmRvbU9yZGVyID0gWzAsIDAuNzUsIDAuNSwgMC4yNSwgMV07XG4gICAgamVzdC5zcHlPbihNYXRoLCAncmFuZG9tJykubW9ja0ltcGxlbWVudGF0aW9uKCgpID0+IHtcbiAgICAgIGNvbnN0IG4gPSByYW5kb21PcmRlci5zaGlmdCgpITtcbiAgICAgIHJhbmRvbU9yZGVyLnB1c2gobik7XG4gICAgICByZXR1cm4gbjtcbiAgICB9KTtcbiAgfSk7XG5cbiAgYWZ0ZXJFYWNoKCgpID0+IHtcbiAgICBqZXN0LnJlc3RvcmVBbGxNb2NrcygpO1xuICB9KTtcblxuICBpdCgnY2FsbHMgaGFuZGxlcnMgaW4gcmFuZG9tIG9yZGVyJywgYXN5bmMgKCkgPT4ge1xuICAgIGNvbnN0IHBoYXNlID0gbmV3IExpZmVjeWNsZVBoYXNlKCk7XG4gICAgY29uc3Qgb3JkZXI6IHN0cmluZ1tdID0gW107XG5cbiAgICBwaGFzZS5hZGQoXG4gICAgICBqZXN0LmZuKCgpID0+IHtcbiAgICAgICAgb3JkZXIucHVzaCgnb25lJyk7XG4gICAgICB9KVxuICAgICk7XG5cbiAgICBwaGFzZS5hZGQoXG4gICAgICBqZXN0LmZuKCgpID0+IHtcbiAgICAgICAgb3JkZXIucHVzaCgndHdvJyk7XG4gICAgICB9KVxuICAgICk7XG5cbiAgICBwaGFzZS5hZGQoXG4gICAgICBqZXN0LmZuKCgpID0+IHtcbiAgICAgICAgb3JkZXIucHVzaCgndGhyZWUnKTtcbiAgICAgIH0pXG4gICAgKTtcblxuICAgIGF3YWl0IHBoYXNlLnRyaWdnZXIoKTtcbiAgICBleHBlY3Qob3JkZXIpLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgICBBcnJheSBbXG4gICAgICAgIFwidGhyZWVcIixcbiAgICAgICAgXCJ0d29cIixcbiAgICAgICAgXCJvbmVcIixcbiAgICAgIF1cbiAgICBgKTtcbiAgfSk7XG59KTtcblxuZGVzY3JpYmUoJ3dpdGhvdXQgcmFuZG9tbmVzcycsICgpID0+IHtcbiAgYmVmb3JlRWFjaCgoKSA9PiBqZXN0LnNweU9uKE1hdGgsICdyYW5kb20nKS5tb2NrSW1wbGVtZW50YXRpb24oKCkgPT4gMCkpO1xuICBhZnRlckVhY2goKCkgPT4gamVzdC5yZXN0b3JlQWxsTW9ja3MoKSk7XG5cbiAgaXQoJ2NhbGxzIGFsbCBoYW5kbGVycyBhbmQgdGhyb3dzIGZpcnN0IGVycm9yJywgYXN5bmMgKCkgPT4ge1xuICAgIGNvbnN0IHBoYXNlID0gbmV3IExpZmVjeWNsZVBoYXNlKCk7XG4gICAgY29uc3QgZm4xID0gamVzdC5mbigpO1xuICAgIHBoYXNlLmFkZChmbjEpO1xuXG4gICAgY29uc3QgZm4yID0gamVzdC5mbigoKSA9PiB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoJ2ZvbycpO1xuICAgIH0pO1xuICAgIHBoYXNlLmFkZChmbjIpO1xuXG4gICAgY29uc3QgZm4zID0gamVzdC5mbigpO1xuICAgIHBoYXNlLmFkZChmbjMpO1xuXG4gICAgYXdhaXQgZXhwZWN0KHBoYXNlLnRyaWdnZXIoKSkucmVqZWN0cy50b1Rocm93RXJyb3JNYXRjaGluZ0lubGluZVNuYXBzaG90KGBcImZvb1wiYCk7XG4gICAgZXhwZWN0KGZuMSkudG9IYXZlQmVlbkNhbGxlZCgpO1xuICAgIGV4cGVjdChmbjIpLnRvSGF2ZUJlZW5DYWxsZWQoKTtcbiAgICBleHBlY3QoZm4zKS50b0hhdmVCZWVuQ2FsbGVkKCk7XG4gIH0pO1xuXG4gIGl0KCd0cmlnZ2VycyBiZWZvcmUkIGp1c3QgYmVmb3JlIGNhbGxpbmcgaGFuZGxlciBhbmQgYWZ0ZXIkIG9uY2UgaXQgcmVzb2x2ZXMnLCBhc3luYyAoKSA9PiB7XG4gICAgY29uc3QgcGhhc2UgPSBuZXcgTGlmZWN5Y2xlUGhhc2UoKTtcbiAgICBjb25zdCBvcmRlcjogc3RyaW5nW10gPSBbXTtcblxuICAgIGNvbnN0IGJlZm9yZVN1YiA9IGplc3QuZm4oKCkgPT4gb3JkZXIucHVzaCgnYmVmb3JlJykpO1xuICAgIHBoYXNlLmJlZm9yZSQuc3Vic2NyaWJlKGJlZm9yZVN1Yik7XG5cbiAgICBjb25zdCBhZnRlclN1YiA9IGplc3QuZm4oKCkgPT4gb3JkZXIucHVzaCgnYWZ0ZXInKSk7XG4gICAgcGhhc2UuYWZ0ZXIkLnN1YnNjcmliZShhZnRlclN1Yik7XG5cbiAgICBjb25zdCBoYW5kbGVyID0gamVzdC5mbihhc3luYyAoKSA9PiB7XG4gICAgICBvcmRlci5wdXNoKCdoYW5kbGVyIHN0YXJ0Jyk7XG4gICAgICBhd2FpdCBuZXcgUHJvbWlzZSgocmVzb2x2ZSkgPT4gc2V0VGltZW91dChyZXNvbHZlLCAxMDApKTtcbiAgICAgIG9yZGVyLnB1c2goJ2hhbmRsZXIgZG9uZScpO1xuICAgIH0pO1xuICAgIHBoYXNlLmFkZChoYW5kbGVyKTtcblxuICAgIGF3YWl0IHBoYXNlLnRyaWdnZXIoKTtcbiAgICBleHBlY3Qob3JkZXIpLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgICBBcnJheSBbXG4gICAgICAgIFwiYmVmb3JlXCIsXG4gICAgICAgIFwiaGFuZGxlciBzdGFydFwiLFxuICAgICAgICBcImhhbmRsZXIgZG9uZVwiLFxuICAgICAgICBcImFmdGVyXCIsXG4gICAgICBdXG4gICAgYCk7XG4gIH0pO1xuXG4gIGl0KCdjb21wbGV0ZXMgYmVmb3JlJCBhbmQgYWZ0ZXIkIGlmIHBoYXNlIGlzIHNpbmd1bGFyJywgYXN5bmMgKCkgPT4ge1xuICAgIGNvbnN0IHBoYXNlID0gbmV3IExpZmVjeWNsZVBoYXNlKHsgc2luZ3VsYXI6IHRydWUgfSk7XG5cbiAgICBjb25zdCBiZWZvcmVOb3RpZnM6IEFycmF5PFJ4Lk5vdGlmaWNhdGlvbjx1bmtub3duPj4gPSBbXTtcbiAgICBwaGFzZS5iZWZvcmUkLnBpcGUobWF0ZXJpYWxpemUoKSkuc3Vic2NyaWJlKChuKSA9PiBiZWZvcmVOb3RpZnMucHVzaChuKSk7XG5cbiAgICBjb25zdCBhZnRlck5vdGlmczogQXJyYXk8UnguTm90aWZpY2F0aW9uPHVua25vd24+PiA9IFtdO1xuICAgIHBoYXNlLmFmdGVyJC5waXBlKG1hdGVyaWFsaXplKCkpLnN1YnNjcmliZSgobikgPT4gYWZ0ZXJOb3RpZnMucHVzaChuKSk7XG5cbiAgICBhd2FpdCBwaGFzZS50cmlnZ2VyKCk7XG4gICAgZXhwZWN0KGJlZm9yZU5vdGlmcykudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICAgIEFycmF5IFtcbiAgICAgICAgTm90aWZpY2F0aW9uIHtcbiAgICAgICAgICBcImVycm9yXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgICBcImhhc1ZhbHVlXCI6IHRydWUsXG4gICAgICAgICAgXCJraW5kXCI6IFwiTlwiLFxuICAgICAgICAgIFwidmFsdWVcIjogdW5kZWZpbmVkLFxuICAgICAgICB9LFxuICAgICAgICBOb3RpZmljYXRpb24ge1xuICAgICAgICAgIFwiZXJyb3JcIjogdW5kZWZpbmVkLFxuICAgICAgICAgIFwiaGFzVmFsdWVcIjogZmFsc2UsXG4gICAgICAgICAgXCJraW5kXCI6IFwiQ1wiLFxuICAgICAgICAgIFwidmFsdWVcIjogdW5kZWZpbmVkLFxuICAgICAgICB9LFxuICAgICAgXVxuICAgIGApO1xuICAgIGV4cGVjdChhZnRlck5vdGlmcykudG9NYXRjaElubGluZVNuYXBzaG90KGBcbiAgICAgIEFycmF5IFtcbiAgICAgICAgTm90aWZpY2F0aW9uIHtcbiAgICAgICAgICBcImVycm9yXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgICBcImhhc1ZhbHVlXCI6IHRydWUsXG4gICAgICAgICAgXCJraW5kXCI6IFwiTlwiLFxuICAgICAgICAgIFwidmFsdWVcIjogdW5kZWZpbmVkLFxuICAgICAgICB9LFxuICAgICAgICBOb3RpZmljYXRpb24ge1xuICAgICAgICAgIFwiZXJyb3JcIjogdW5kZWZpbmVkLFxuICAgICAgICAgIFwiaGFzVmFsdWVcIjogZmFsc2UsXG4gICAgICAgICAgXCJraW5kXCI6IFwiQ1wiLFxuICAgICAgICAgIFwidmFsdWVcIjogdW5kZWZpbmVkLFxuICAgICAgICB9LFxuICAgICAgXVxuICAgIGApO1xuICB9KTtcblxuICBpdCgnY29tcGxldGVzIGJlZm9yZSQgc3Vic2NyaWJlcnMgYWZ0ZXIgdHJpZ2dlciBvZiBzaW5ndWxhciBwaGFzZScsIGFzeW5jICgpID0+IHtcbiAgICBjb25zdCBwaGFzZSA9IG5ldyBMaWZlY3ljbGVQaGFzZSh7IHNpbmd1bGFyOiB0cnVlIH0pO1xuICAgIGF3YWl0IHBoYXNlLnRyaWdnZXIoKTtcblxuICAgIGF3YWl0IGV4cGVjdChwaGFzZS5iZWZvcmUkLnBpcGUobWF0ZXJpYWxpemUoKSwgdG9BcnJheSgpKS50b1Byb21pc2UoKSkucmVzb2x2ZXNcbiAgICAgIC50b01hdGNoSW5saW5lU25hcHNob3QoYFxuICAgICAgICAgICAgQXJyYXkgW1xuICAgICAgICAgICAgICBOb3RpZmljYXRpb24ge1xuICAgICAgICAgICAgICAgIFwiZXJyb3JcIjogdW5kZWZpbmVkLFxuICAgICAgICAgICAgICAgIFwiaGFzVmFsdWVcIjogZmFsc2UsXG4gICAgICAgICAgICAgICAgXCJraW5kXCI6IFwiQ1wiLFxuICAgICAgICAgICAgICAgIFwidmFsdWVcIjogdW5kZWZpbmVkLFxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgXVxuICAgICAgICAgIGApO1xuICB9KTtcblxuICBpdCgncmVwbGF5cyBhZnRlciQgZXZlbnQgc3Vic2NyaWJlcnMgYWZ0ZXIgdHJpZ2dlciBvZiBzaW5ndWxhciBwaGFzZScsIGFzeW5jICgpID0+IHtcbiAgICBjb25zdCBwaGFzZSA9IG5ldyBMaWZlY3ljbGVQaGFzZSh7IHNpbmd1bGFyOiB0cnVlIH0pO1xuICAgIGF3YWl0IHBoYXNlLnRyaWdnZXIoKTtcblxuICAgIGF3YWl0IGV4cGVjdChwaGFzZS5hZnRlciQucGlwZShtYXRlcmlhbGl6ZSgpLCB0b0FycmF5KCkpLnRvUHJvbWlzZSgpKS5yZXNvbHZlc1xuICAgICAgLnRvTWF0Y2hJbmxpbmVTbmFwc2hvdChgXG4gICAgICAgICAgICBBcnJheSBbXG4gICAgICAgICAgICAgIE5vdGlmaWNhdGlvbiB7XG4gICAgICAgICAgICAgICAgXCJlcnJvclwiOiB1bmRlZmluZWQsXG4gICAgICAgICAgICAgICAgXCJoYXNWYWx1ZVwiOiB0cnVlLFxuICAgICAgICAgICAgICAgIFwia2luZFwiOiBcIk5cIixcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgICAgTm90aWZpY2F0aW9uIHtcbiAgICAgICAgICAgICAgICBcImVycm9yXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgICBcImhhc1ZhbHVlXCI6IGZhbHNlLFxuICAgICAgICAgICAgICAgIFwia2luZFwiOiBcIkNcIixcbiAgICAgICAgICAgICAgICBcInZhbHVlXCI6IHVuZGVmaW5lZCxcbiAgICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIF1cbiAgICAgICAgICBgKTtcbiAgfSk7XG59KTtcbiJdLCJtYXBwaW5ncyI6Ijs7QUErQkEsSUFBQUEsVUFBQSxHQUFBQyxPQUFBO0FBRUEsSUFBQUMsZ0JBQUEsR0FBQUQsT0FBQTtBQWpDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBT0FFLFFBQVEsQ0FBQyxpQkFBaUIsRUFBRSxNQUFNO0VBQ2hDQyxVQUFVLENBQUMsTUFBTTtJQUNmLE1BQU1DLFdBQVcsR0FBRyxDQUFDLENBQUMsRUFBRSxJQUFJLEVBQUUsR0FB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