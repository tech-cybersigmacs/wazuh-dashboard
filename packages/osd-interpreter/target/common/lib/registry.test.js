"use strict";

var _interopRequireDefault = require("@babel/runtime/helpers/interopRequireDefault");
var _typeof2 = _interopRequireDefault(require("@babel/runtime/helpers/typeof"));
var _defineProperty2 = _interopRequireDefault(require("@babel/runtime/helpers/defineProperty"));
var _classCallCheck2 = _interopRequireDefault(require("@babel/runtime/helpers/classCallCheck"));
var _createClass2 = _interopRequireDefault(require("@babel/runtime/helpers/createClass"));
var _inherits2 = _interopRequireDefault(require("@babel/runtime/helpers/inherits"));
var _possibleConstructorReturn2 = _interopRequireDefault(require("@babel/runtime/helpers/possibleConstructorReturn"));
var _getPrototypeOf2 = _interopRequireDefault(require("@babel/runtime/helpers/getPrototypeOf"));
var _registry = require("./registry");
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { (0, _defineProperty2["default"])(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = (0, _getPrototypeOf2["default"])(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = (0, _getPrototypeOf2["default"])(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return (0, _possibleConstructorReturn2["default"])(this, result); }; }
function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } } /*
 * SPDX-License-Identifier: Apache-2.0
 *
 * The OpenSearch Contributors require contributions made to
 * this file be licensed under the Apache-2.0 license or a
 * compatible open source license.
 *
 * Any modifications Copyright OpenSearch Contributors. See
 * GitHub history for details.
 */ /*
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
function validateRegistry(registry, elements) {
  it('gets items by lookup property', function () {
    expect(registry.get('__test2')).toEqual(elements[1]());
  });
  it('ignores case when getting items', function () {
    expect(registry.get('__TeSt2')).toEqual(elements[1]());
    expect(registry.get('__tESt2')).toEqual(elements[1]());
  });
  it('gets a shallow clone', function () {
    expect(registry.get('__test2')).not.toBe(elements[1]());
  });
  it('is null with no match', function () {
    expect(registry.get('@@nope_nope')).toBe(null);
  });
  it('returns shallow clone of the whole registry via toJS', function () {
    var regAsJs = registry.toJS();
    expect(regAsJs).toEqual({
      __test1: elements[0](),
      __test2: elements[1]()
    });
    expect(regAsJs.__test1).toEqual(elements[0]());
    expect(regAsJs.__test1).not.toBe(elements[0]());
  });
  it('returns shallow clone array via toArray', function () {
    var regAsArray = registry.toArray();
    expect(regAsArray).toBeInstanceOf(Array);
    expect(regAsArray[0]).toEqual(elements[0]());
    expect(regAsArray[0]).not.toBe(elements[0]());
  });
  it('resets the registry', function () {
    expect(registry.get('__test2')).toEqual(elements[1]());
    registry.reset();
    expect(registry.get('__test2')).toBe(null);
  });
}
describe('Registry', function () {
  describe('name registry', function () {
    var elements = [function () {
      return {
        name: '__test1',
        prop1: 'some value'
      };
    }, function () {
      return {
        name: '__test2',
        prop2: 'some other value',
        type: 'unused'
      };
    }];
    var registry = new _registry.Registry();
    registry.register(elements[0]);
    registry.register(elements[1]);
    validateRegistry(registry, elements);
    it('has a prop of name', function () {
      expect(registry.getProp()).toBe('name');
    });
    it('throws when object is missing the lookup prop', function () {
      var check = function check() {
        return registry.register(function () {
          return {
            hello: 'world'
          };
        });
      };
      expect(check).toThrowError(/object with a name property/);
    });
  });
  describe('type registry', function () {
    var elements = [function () {
      return {
        type: '__test1',
        prop1: 'some value'
      };
    }, function () {
      return {
        type: '__test2',
        prop2: 'some other value',
        name: 'unused'
      };
    }];
    var registry = new _registry.Registry('type');
    registry.register(elements[0]);
    registry.register(elements[1]);
    validateRegistry(registry, elements);
    it('has a prop of type', function () {
      expect(registry.getProp()).toBe('type');
    });
    it('throws when object is missing the lookup prop', function () {
      var check = function check() {
        return registry.register(function () {
          return {
            hello: 'world'
          };
        });
      };
      expect(check).toThrowError(/object with a type property/);
    });
  });
  describe('wrapped registry', function () {
    var idx = 0;
    var elements = [function () {
      return {
        name: '__test1',
        prop1: 'some value'
      };
    }, function () {
      return {
        name: '__test2',
        prop2: 'some other value',
        type: 'unused'
      };
    }];
    var CustomRegistry = /*#__PURE__*/function (_Registry) {
      (0, _inherits2["default"])(CustomRegistry, _Registry);
      var _super = _createSuper(CustomRegistry);
      function CustomRegistry() {
        (0, _classCallCheck2["default"])(this, CustomRegistry);
        return _super.apply(this, arguments);
      }
      (0, _createClass2["default"])(CustomRegistry, [{
        key: "wrapper",
        value: function wrapper(obj) {
          // append custom prop to shallow cloned object, with index as a value
          return _objectSpread(_objectSpread({}, obj), {}, {
            __CUSTOM_PROP__: idx += 1
          });
        }
      }]);
      return CustomRegistry;
    }(_registry.Registry);
    var registry = new CustomRegistry();
    registry.register(elements[0]);
    registry.register(elements[1]);
    it('contains wrapped elements', function () {
      expect(registry.get(elements[0]().name)).toHaveProperty('__CUSTOM_PROP__');
      expect(registry.get(elements[1]().name)).toHaveProperty('__CUSTOM_PROP__');
    });
  });
  describe('shallow clone full prototype', function () {
    var name = 'test_thing';
    var registry;
    var thing;
    beforeEach(function () {
      registry = new _registry.Registry();
      var Base = /*#__PURE__*/function () {
        function Base(name) {
          (0, _classCallCheck2["default"])(this, Base);
          this.name = name;
        }
        (0, _createClass2["default"])(Base, [{
          key: "baseFunc",
          value: function baseFunc() {
            return 'base';
          }
        }]);
        return Base;
      }();
      var Thing = /*#__PURE__*/function (_Base) {
        (0, _inherits2["default"])(Thing, _Base);
        var _super2 = _createSuper(Thing);
        function Thing() {
          (0, _classCallCheck2["default"])(this, Thing);
          return _super2.apply(this, arguments);
        }
        (0, _createClass2["default"])(Thing, [{
          key: "doThing",
          value: function doThing() {
            return 'done';
          }
        }]);
        return Thing;
      }(Base);
      thing = function thing() {
        return new Thing(name);
      };
      registry.register(thing);
    });
    it('get contains the full prototype', function () {
      expect((0, _typeof2["default"])(thing().baseFunc)).toBe('function');
      expect((0, _typeof2["default"])(registry.get(name).baseFunc)).toBe('function');
    });
    it('toJS contains the full prototype', function () {
      var val = registry.toJS();
      expect((0, _typeof2["default"])(val[name].baseFunc)).toBe('function');
    });
  });
  describe('throws when lookup prop is not a string', function () {
    var check = function check() {
      return new _registry.Registry(2);
    };
    expect(check).toThrowError(/must be a string/);
  });
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfcmVnaXN0cnkiLCJyZXF1aXJlIiwib3duS2V5cyIsImUiLCJyIiwidCIsIk9iamVjdCIsImtleXMiLCJnZXRPd25Qcm9wZXJ0eVN5bWJvbHMiLCJvIiwiZmlsdGVyIiwiZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yIiwiZW51bWVyYWJsZSIsInB1c2giLCJhcHBseSIsIl9vYmplY3RTcHJlYWQiLCJhcmd1bWVudHMiLCJsZW5ndGgiLCJmb3JFYWNoIiwiX2RlZmluZVByb3BlcnR5MiIsImdldE93blByb3BlcnR5RGVzY3JpcHRvcnMiLCJkZWZpbmVQcm9wZXJ0aWVzIiwiZGVmaW5lUHJvcGVydHkiLCJfY3JlYXRlU3VwZXIiLCJEZXJpdmVkIiwiaGFzTmF0aXZlUmVmbGVjdENvbnN0cnVjdCIsIl9pc05hdGl2ZVJlZmxlY3RDb25zdHJ1Y3QiLCJfY3JlYXRlU3VwZXJJbnRlcm5hbCIsIlN1cGVyIiwiX2dldFByb3RvdHlwZU9mMiIsInJlc3VsdCIsIk5ld1RhcmdldCIsImNvbnN0cnVjdG9yIiwiUmVmbGVjdCIsImNvbnN0cnVjdCIsIl9wb3NzaWJsZUNvbnN0cnVjdG9yUmV0dXJuMiIsInNoYW0iLCJQcm94eSIsIkJvb2xlYW4iLCJwcm90b3R5cGUiLCJ2YWx1ZU9mIiwiY2FsbCIsInZhbGlkYXRlUmVnaXN0cnkiLCJyZWdpc3RyeSIsImVsZW1lbnRzIiwiaXQiLCJleHBlY3QiLCJnZXQiLCJ0b0VxdWFsIiwibm90IiwidG9CZSIsInJlZ0FzSnMiLCJ0b0pTIiwiX190ZXN0MSIsIl9fdGVzdDIiLCJyZWdBc0FycmF5IiwidG9BcnJheSIsInRvQmVJbnN0YW5jZU9mIiwiQXJyYXkiLCJyZXNldCIsImRlc2NyaWJlIiwibmFtZSIsInByb3AxIiwicHJvcDIiLCJ0eXBlIiwiUmVnaXN0cnkiLCJyZWdpc3RlciIsImdldFByb3AiLCJjaGVjayIsImhlbGxvIiwidG9UaHJvd0Vycm9yIiwiaWR4IiwiQ3VzdG9tUmVnaXN0cnkiLCJfUmVnaXN0cnkiLCJfaW5oZXJpdHMyIiwiX3N1cGVyIiwiX2NsYXNzQ2FsbENoZWNrMiIsIl9jcmVhdGVDbGFzczIiLCJrZXkiLCJ2YWx1ZSIsIndyYXBwZXIiLCJvYmoiLCJfX0NVU1RPTV9QUk9QX18iLCJ0b0hhdmVQcm9wZXJ0eSIsInRoaW5nIiwiYmVmb3JlRWFjaCIsIkJhc2UiLCJiYXNlRnVuYyIsIlRoaW5nIiwiX0Jhc2UiLCJfc3VwZXIyIiwiZG9UaGluZyIsIl90eXBlb2YyIiwidmFsIl0sInNvdXJjZXMiOlsiLi4vLi4vLi4vc3JjL2NvbW1vbi9saWIvcmVnaXN0cnkudGVzdC5qcyJdLCJzb3VyY2VzQ29udGVudCI6WyIvKlxuICogU1BEWC1MaWNlbnNlLUlkZW50aWZpZXI6IEFwYWNoZS0yLjBcbiAqXG4gKiBUaGUgT3BlblNlYXJjaCBDb250cmlidXRvcnMgcmVxdWlyZSBjb250cmlidXRpb25zIG1hZGUgdG9cbiAqIHRoaXMgZmlsZSBiZSBsaWNlbnNlZCB1bmRlciB0aGUgQXBhY2hlLTIuMCBsaWNlbnNlIG9yIGFcbiAqIGNvbXBhdGlibGUgb3BlbiBzb3VyY2UgbGljZW5zZS5cbiAqXG4gKiBBbnkgbW9kaWZpY2F0aW9ucyBDb3B5cmlnaHQgT3BlblNlYXJjaCBDb250cmlidXRvcnMuIFNlZVxuICogR2l0SHViIGhpc3RvcnkgZm9yIGRldGFpbHMuXG4gKi9cblxuLypcbiAqIExpY2Vuc2VkIHRvIEVsYXN0aWNzZWFyY2ggQi5WLiB1bmRlciBvbmUgb3IgbW9yZSBjb250cmlidXRvclxuICogbGljZW5zZSBhZ3JlZW1lbnRzLiBTZWUgdGhlIE5PVElDRSBmaWxlIGRpc3RyaWJ1dGVkIHdpdGhcbiAqIHRoaXMgd29yayBmb3IgYWRkaXRpb25hbCBpbmZvcm1hdGlvbiByZWdhcmRpbmcgY29weXJpZ2h0XG4gKiBvd25lcnNoaXAuIEVsYXN0aWNzZWFyY2ggQi5WLiBsaWNlbnNlcyB0aGlzIGZpbGUgdG8geW91IHVuZGVyXG4gKiB0aGUgQXBhY2hlIExpY2Vuc2UsIFZlcnNpb24gMi4wICh0aGUgXCJMaWNlbnNlXCIpOyB5b3UgbWF5XG4gKiBub3QgdXNlIHRoaXMgZmlsZSBleGNlcHQgaW4gY29tcGxpYW5jZSB3aXRoIHRoZSBMaWNlbnNlLlxuICogWW91IG1heSBvYnRhaW4gYSBjb3B5IG9mIHRoZSBMaWNlbnNlIGF0XG4gKlxuICogICAgaHR0cDovL3d3dy5hcGFjaGUub3JnL2xpY2Vuc2VzL0xJQ0VOU0UtMi4wXG4gKlxuICogVW5sZXNzIHJlcXVpcmVkIGJ5IGFwcGxpY2FibGUgbGF3IG9yIGFncmVlZCB0byBpbiB3cml0aW5nLFxuICogc29mdHdhcmUgZGlzdHJpYnV0ZWQgdW5kZXIgdGhlIExpY2Vuc2UgaXMgZGlzdHJpYnV0ZWQgb24gYW5cbiAqIFwiQVMgSVNcIiBCQVNJUywgV0lUSE9VVCBXQVJSQU5USUVTIE9SIENPTkRJVElPTlMgT0YgQU5ZXG4gKiBLSU5ELCBlaXRoZXIgZXhwcmVzcyBvciBpbXBsaWVkLiAgU2VlIHRoZSBMaWNlbnNlIGZvciB0aGVcbiAqIHNwZWNpZmljIGxhbmd1YWdlIGdvdmVybmluZyBwZXJtaXNzaW9ucyBhbmQgbGltaXRhdGlvbnNcbiAqIHVuZGVyIHRoZSBMaWNlbnNlLlxuICovXG5cbmltcG9ydCB7IFJlZ2lzdHJ5IH0gZnJvbSAnLi9yZWdpc3RyeSc7XG5cbmZ1bmN0aW9uIHZhbGlkYXRlUmVnaXN0cnkocmVnaXN0cnksIGVsZW1lbnRzKSB7XG4gIGl0KCdnZXRzIGl0ZW1zIGJ5IGxvb2t1cCBwcm9wZXJ0eScsICgpID0+IHtcbiAgICBleHBlY3QocmVnaXN0cnkuZ2V0KCdfX3Rlc3QyJykpLnRvRXF1YWwoZWxlbWVudHNbMV0oKSk7XG4gIH0pO1xuXG4gIGl0KCdpZ25vcmVzIGNhc2Ugd2hlbiBnZXR0aW5nIGl0ZW1zJywgKCkgPT4ge1xuICAgIGV4cGVjdChyZWdpc3RyeS5nZXQoJ19fVGVTdDInKSkudG9FcXVhbChlbGVtZW50c1sxXSgpKTtcbiAgICBleHBlY3QocmVnaXN0cnkuZ2V0KCdfX3RFU3QyJykpLnRvRXF1YWwoZWxlbWVudHNbMV0oKSk7XG4gIH0pO1xuXG4gIGl0KCdnZXRzIGEgc2hhbGxvdyBjbG9uZScsICgpID0+IHtcbiAgICBleHBlY3QocmVnaXN0cnkuZ2V0KCdfX3Rlc3QyJykpLm5vdC50b0JlKGVsZW1lbnRzWzFdKCkpO1xuICB9KTtcblxuICBpdCgnaXMgbnVsbCB3aXRoIG5vIG1hdGNoJywgKCkgPT4ge1xuICAgIGV4cGVjdChyZWdpc3RyeS5nZXQoJ0BAbm9wZV9ub3BlJykpLnRvQmUobnVsbCk7XG4gIH0pO1xuXG4gIGl0KCdyZXR1cm5zIHNoYWxsb3cgY2xvbmUgb2YgdGhlIHdob2xlIHJlZ2lzdHJ5IHZpYSB0b0pTJywgKCkgPT4ge1xuICAgIGNvbnN0IHJlZ0FzSnMgPSByZWdpc3RyeS50b0pTKCk7XG4gICAgZXhwZWN0KHJlZ0FzSnMpLnRvRXF1YWwoe1xuICAgICAgX190ZXN0MTogZWxlbWVudHNbMF0oKSxcbiAgICAgIF9fdGVzdDI6IGVsZW1lbnRzWzFdKCksXG4gICAgfSk7XG4gICAgZXhwZWN0KHJlZ0FzSnMuX190ZXN0MSkudG9FcXVhbChlbGVtZW50c1swXSgpKTtcbiAgICBleHBlY3QocmVnQXNKcy5fX3Rlc3QxKS5ub3QudG9CZShlbGVtZW50c1swXSgpKTtcbiAgfSk7XG5cbiAgaXQoJ3JldHVybnMgc2hhbGxvdyBjbG9uZSBhcnJheSB2aWEgdG9BcnJheScsICgpID0+IHtcbiAgICBjb25zdCByZWdBc0FycmF5ID0gcmVnaXN0cnkudG9BcnJheSgpO1xuICAgIGV4cGVjdChyZWdBc0FycmF5KS50b0JlSW5zdGFuY2VPZihBcnJheSk7XG4gICAgZXhwZWN0KHJlZ0FzQXJyYXlbMF0pLnRvRXF1YWwoZWxlbWVudHNbMF0oKSk7XG4gICAgZXhwZWN0KHJlZ0FzQXJyYXlbMF0pLm5vdC50b0JlKGVsZW1lbnRzWzBdKCkpO1xuICB9KTtcblxuICBpdCgncmVzZXRzIHRoZSByZWdpc3RyeScsICgpID0+IHtcbiAgICBleHBlY3QocmVnaXN0cnkuZ2V0KCdfX3Rlc3QyJykpLnRvRXF1YWwoZWxlbWVudHNbMV0oKSk7XG4gICAgcmVnaXN0cnkucmVzZXQoKTtcbiAgICBleHBlY3QocmVnaXN0cnkuZ2V0KCdfX3Rlc3QyJykpLnRvQmUobnVsbCk7XG4gIH0pO1xufVxuXG5kZXNjcmliZSgnUmVnaXN0cnknLCAoKSA9PiB7XG4gIGRlc2NyaWJlKCduYW1lIHJlZ2lzdHJ5JywgKCkgPT4ge1xuICAgIGNvbnN0IGVsZW1lbnRzID0gW1xuICAgICAgKCkgPT4gKHtcbiAgICAgICAgbmFtZTogJ19fdGVzdDEnLFxuICAgICAgICBwcm9wMTogJ3NvbWUgdmFsdWUnLFxuICAgICAgfSksXG4gICAgICAoKSA9PiAoe1xuICAgICAgICBuYW1lOiAnX190ZXN0MicsXG4gICAgICAgIHByb3AyOiAnc29tZSBvdGhlciB2YWx1ZScsXG4gICAgICAgIHR5cGU6ICd1bnVzZWQnLFxuICAgICAgfSksXG4gICAgXTtcblxuICAgIGNvbnN0IHJlZ2lzdHJ5ID0gbmV3IFJlZ2lzdHJ5KCk7XG4gICAgcmVnaXN0cnkucmVnaXN0ZXIoZWxlbWVudHNbMF0pO1xuICAgIHJlZ2lzdHJ5LnJlZ2lzdGVyKGVsZW1lbnRzWzFdKTtcblxuICAgIHZhbGlkYXRlUmVnaXN0cnkocmVnaXN0cnksIGVsZW1lbnRzKTtcblxuICAgIGl0KCdoYXMgYSBwcm9wIG9mIG5hbWUnLCAoKSA9PiB7XG4gICAgICBleHBlY3QocmVnaXN0cnkuZ2V0UHJvcCgpKS50b0JlKCduYW1lJyk7XG4gICAgfSk7XG5cbiAgICBpdCgndGhyb3dzIHdoZW4gb2JqZWN0IGlzIG1pc3NpbmcgdGhlIGxvb2t1cCBwcm9wJywgKCkgPT4ge1xuICAgICAgY29uc3QgY2hlY2sgPSAoKSA9PiByZWdpc3RyeS5yZWdpc3RlcigoKSA9PiAoeyBoZWxsbzogJ3dvcmxkJyB9KSk7XG4gICAgICBleHBlY3QoY2hlY2spLnRvVGhyb3dFcnJvcigvb2JqZWN0IHdpdGggYSBuYW1lIHByb3BlcnR5Lyk7XG4gICAgfSk7XG4gIH0pO1xuXG4gIGRlc2NyaWJlKCd0eXBlIHJlZ2lzdHJ5JywgKCkgPT4ge1xuICAgIGNvbnN0IGVsZW1lbnRzID0gW1xuICAgICAgKCkgPT4gKHtcbiAgICAgICAgdHlwZTogJ19fdGVzdDEnLFxuICAgICAgICBwcm9wMTogJ3NvbWUgdmFsdWUnLFxuICAgICAgfSksXG4gICAgICAoKSA9PiAoe1xuICAgICAgICB0eXBlOiAnX190ZXN0MicsXG4gICAgICAgIHByb3AyOiAnc29tZSBvdGhlciB2YWx1ZScsXG4gICAgICAgIG5hbWU6ICd1bnVzZWQnLFxuICAgICAgfSksXG4gICAgXTtcblxuICAgIGNvbnN0IHJlZ2lzdHJ5ID0gbmV3IFJlZ2lzdHJ5KCd0eXBlJyk7XG4gICAgcmVnaXN0cnkucmVnaXN0ZXIoZWxlbWVudHNbMF0pO1xuICAgIHJlZ2lzdHJ5LnJlZ2lzdGVyKGVsZW1lbnRzWzFdKTtcblxuICAgIHZhbGlkYXRlUmVnaXN0cnkocmVnaXN0cnksIGVsZW1lbnRzKTtcblxuICAgIGl0KCdoYXMgYSBwcm9wIG9mIHR5cGUnLCAoKSA9PiB7XG4gICAgICBleHBlY3QocmVnaXN0cnkuZ2V0UHJvcCgpKS50b0JlKCd0eXBlJyk7XG4gICAgfSk7XG5cbiAgICBpdCgndGhyb3dzIHdoZW4gb2JqZWN0IGlzIG1pc3NpbmcgdGhlIGxvb2t1cCBwcm9wJywgKCkgPT4ge1xuICAgICAgY29uc3QgY2hlY2sgPSAoKSA9PiByZWdpc3RyeS5yZWdpc3RlcigoKSA9PiAoeyBoZWxsbzogJ3dvcmxkJyB9KSk7XG4gICAgICBleHBlY3QoY2hlY2spLnRvVGhyb3dFcnJvcigvb2JqZWN0IHdpdGggYSB0eXBlIHByb3BlcnR5Lyk7XG4gICAgfSk7XG4gIH0pO1xuXG4gIGRlc2NyaWJlKCd3cmFwcGVkIHJlZ2lzdHJ5JywgKCkgPT4ge1xuICAgIGxldCBpZHggPSAwO1xuICAgIGNvbnN0IGVsZW1lbnRzID0gW1xuICAgICAgKCkgPT4gKHtcbiAgICAgICAgbmFtZTogJ19fdGVzdDEnLFxuICAgICAgICBwcm9wMTogJ3NvbWUgdmFsdWUnLFxuICAgICAgfSksXG4gICAgICAoKSA9PiAoe1xuICAgICAgICBuYW1lOiAnX190ZXN0MicsXG4gICAgICAgIHByb3AyOiAnc29tZSBvdGhlciB2YWx1ZScsXG4gICAgICAgIHR5cGU6ICd1bnVzZWQnLFxuICAgICAgfSksXG4gICAgXTtcblxuICAgIGNsYXNzIEN1c3RvbVJlZ2lzdHJ5IGV4dGVuZHMgUmVnaXN0cnkge1xuICAgICAgd3JhcHBlcihvYmopIHtcbiAgICAgICAgLy8gYXBwZW5kIGN1c3RvbSBwcm9wIHRvIHNoYWxsb3cgY2xvbmVkIG9iamVjdCwgd2l0aCBpbmRleCBhcyBhIHZhbHVlXG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgLi4ub2JqLFxuICAgICAgICAgIF9fQ1VTVE9NX1BST1BfXzogKGlkeCArPSAxKSxcbiAgICAgICAgfTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICBjb25zdCByZWdpc3RyeSA9IG5ldyBDdXN0b21SZWdpc3RyeSgpO1xuICAgIHJlZ2lzdHJ5LnJlZ2lzdGVyKGVsZW1lbnRzWzBdKTtcbiAgICByZWdpc3RyeS5yZWdpc3RlcihlbGVtZW50c1sxXSk7XG5cbiAgICBpdCgnY29udGFpbnMgd3JhcHBlZCBlbGVtZW50cycsICgpID0+IHtcbiAgICAgIGV4cGVjdChyZWdpc3RyeS5nZXQoZWxlbWVudHNbMF0oKS5uYW1lKSkudG9IYXZlUHJvcGVydHkoJ19fQ1VTVE9NX1BST1BfXycpO1xuICAgICAgZXhwZWN0KHJlZ2lzdHJ5LmdldChlbGVtZW50c1sxXSgpLm5hbWUpKS50b0hhdmVQcm9wZXJ0eSgnX19DVVNUT01fUFJPUF9fJyk7XG4gICAgfSk7XG4gIH0pO1xuXG4gIGRlc2NyaWJlKCdzaGFsbG93IGNsb25lIGZ1bGwgcHJvdG90eXBlJywgKCkgPT4ge1xuICAgIGNvbnN0IG5hbWUgPSAndGVzdF90aGluZyc7XG4gICAgbGV0IHJlZ2lzdHJ5O1xuICAgIGxldCB0aGluZztcblxuICAgIGJlZm9yZUVhY2goKCkgPT4ge1xuICAgICAgcmVnaXN0cnkgPSBuZXcgUmVnaXN0cnkoKTtcbiAgICAgIGNsYXNzIEJhc2Uge1xuICAgICAgICBjb25zdHJ1Y3RvcihuYW1lKSB7XG4gICAgICAgICAgdGhpcy5uYW1lID0gbmFtZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGJhc2VGdW5jKCkge1xuICAgICAgICAgIHJldHVybiAnYmFzZSc7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgY2xhc3MgVGhpbmcgZXh0ZW5kcyBCYXNlIHtcbiAgICAgICAgZG9UaGluZygpIHtcbiAgICAgICAgICByZXR1cm4gJ2RvbmUnO1xuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHRoaW5nID0gKCkgPT4gbmV3IFRoaW5nKG5hbWUpO1xuICAgICAgcmVnaXN0cnkucmVnaXN0ZXIodGhpbmcpO1xuICAgIH0pO1xuXG4gICAgaXQoJ2dldCBjb250YWlucyB0aGUgZnVsbCBwcm90b3R5cGUnLCAoKSA9PiB7XG4gICAgICBleHBlY3QodHlwZW9mIHRoaW5nKCkuYmFzZUZ1bmMpLnRvQmUoJ2Z1bmN0aW9uJyk7XG4gICAgICBleHBlY3QodHlwZW9mIHJlZ2lzdHJ5LmdldChuYW1lKS5iYXNlRnVuYykudG9CZSgnZnVuY3Rpb24nKTtcbiAgICB9KTtcblxuICAgIGl0KCd0b0pTIGNvbnRhaW5zIHRoZSBmdWxsIHByb3RvdHlwZScsICgpID0+IHtcbiAgICAgIGNvbnN0IHZhbCA9IHJlZ2lzdHJ5LnRvSlMoKTtcbiAgICAgIGV4cGVjdCh0eXBlb2YgdmFsW25hbWVdLmJhc2VGdW5jKS50b0JlKCdmdW5jdGlvbicpO1xuICAgIH0pO1xuICB9KTtcblxuICBkZXNjcmliZSgndGhyb3dzIHdoZW4gbG9va3VwIHByb3AgaXMgbm90IGEgc3RyaW5nJywgKCkgPT4ge1xuICAgIGNvbnN0IGNoZWNrID0gKCkgPT4gbmV3IFJlZ2lzdHJ5KDIpO1xuICAgIGV4cGVjdChjaGVjaykudG9UaHJvd0Vycm9yKC9tdXN0IGJlIGEgc3RyaW5nLyk7XG4gIH0pO1xufSk7XG4iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7QUE4QkEsSUFBQUEsU0FBQSxHQUFBQyxPQUFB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