"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _exportNames = {
  Lifecycle: true,
  LifecyclePhase: true,
  readConfigFile: true,
  Config: true,
  readProviderSpec: true,
  ProviderCollection: true,
  Provider: true,
  runTests: true,
  setupMocha: true,
  FailureMetadata: true,
  SuiteTracker: true
};
Object.defineProperty(exports, "Config", {
  enumerable: true,
  get: function () {
    return _config.Config;
  }
});
Object.defineProperty(exports, "FailureMetadata", {
  enumerable: true,
  get: function () {
    return _failure_metadata.FailureMetadata;
  }
});
Object.defineProperty(exports, "Lifecycle", {
  enumerable: true,
  get: function () {
    return _lifecycle.Lifecycle;
  }
});
Object.defineProperty(exports, "LifecyclePhase", {
  enumerable: true,
  get: function () {
    return _lifecycle_phase.LifecyclePhase;
  }
});
Object.defineProperty(exports, "Provider", {
  enumerable: true,
  get: function () {
    return _providers.Provider;
  }
});
Object.defineProperty(exports, "ProviderCollection", {
  enumerable: true,
  get: function () {
    return _providers.ProviderCollection;
  }
});
Object.defineProperty(exports, "SuiteTracker", {
  enumerable: true,
  get: function () {
    return _suite_tracker.SuiteTracker;
  }
});
Object.defineProperty(exports, "readConfigFile", {
  enumerable: true,
  get: function () {
    return _config.readConfigFile;
  }
});
Object.defineProperty(exports, "readProviderSpec", {
  enumerable: true,
  get: function () {
    return _providers.readProviderSpec;
  }
});
Object.defineProperty(exports, "runTests", {
  enumerable: true,
  get: function () {
    return _mocha.runTests;
  }
});
Object.defineProperty(exports, "setupMocha", {
  enumerable: true,
  get: function () {
    return _mocha.setupMocha;
  }
});
var _lifecycle = require("./lifecycle");
var _lifecycle_phase = require("./lifecycle_phase");
var _config = require("./config");
var _providers = require("./providers");
var _mocha = require("./mocha");
var _failure_metadata = require("./failure_metadata");
var _docker_servers = require("./docker_servers");
Object.keys(_docker_servers).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _docker_servers[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _docker_servers[key];
    }
  });
});
var _suite_tracker = require("./suite_tracker");
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfbGlmZWN5Y2xlIiwicmVxdWlyZSIsIl9saWZlY3ljbGVfcGhhc2UiLCJfY29uZmlnIiwiX3Byb3ZpZGVycyIsIl9tb2NoYSIsIl9mYWlsdXJlX21ldGFkYXRhIiwiX2RvY2tlcl9zZXJ2ZXJzIiwiT2JqZWN0Iiwia2V5cyIsImZvckVhY2giLCJrZXkiLCJwcm90b3R5cGUiLCJoYXNPd25Qcm9wZXJ0eSIsImNhbGwiLCJfZXhwb3J0TmFtZXMiLCJleHBvcnRzIiwiZGVmaW5lUHJvcGVydHkiLCJlbnVtZXJhYmxlIiwiZ2V0IiwiX3N1aXRlX3RyYWNrZXIiXSwic291cmNlcyI6WyIuLi8uLi8uLi9zcmMvZnVuY3Rpb25hbF90ZXN0X3J1bm5lci9saWIvaW5kZXgudHMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG5leHBvcnQgeyBMaWZlY3ljbGUgfSBmcm9tICcuL2xpZmVjeWNsZSc7XG5leHBvcnQgeyBMaWZlY3ljbGVQaGFzZSB9IGZyb20gJy4vbGlmZWN5Y2xlX3BoYXNlJztcbmV4cG9ydCB7IHJlYWRDb25maWdGaWxlLCBDb25maWcgfSBmcm9tICcuL2NvbmZpZyc7XG5leHBvcnQgeyByZWFkUHJvdmlkZXJTcGVjLCBQcm92aWRlckNvbGxlY3Rpb24sIFByb3ZpZGVyIH0gZnJvbSAnLi9wcm92aWRlcnMnO1xuZXhwb3J0IHsgcnVuVGVzdHMsIHNldHVwTW9jaGEgfSBmcm9tICcuL21vY2hhJztcbmV4cG9ydCB7IEZhaWx1cmVNZXRhZGF0YSB9IGZyb20gJy4vZmFpbHVyZV9tZXRhZGF0YSc7XG5leHBvcnQgKiBmcm9tICcuL2RvY2tlcl9zZXJ2ZXJzJztcbmV4cG9ydCB7IFN1aXRlVHJhY2tlciB9IGZyb20gJy4vc3VpdGVfdHJhY2tlcic7XG4iXSwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQThCQSxJQUFBQSxVQUFBLEdBQUFDLE9BQUE7QUFDQSxJQUFBQyxnQkFBQSxHQUFBRCxPQUFBO0FBQ0EsSUFBQUUsT0FBQSxHQUFBRixPQUFBO0FBQ0EsSUFBQUcsVUFBQSxHQUFBSCxPQUFBO0FBQ0EsSUFBQUksTUFBQSxHQUFBSixPQUFBO0FBQ0EsSUFBQUssaUJBQUEsR0FBQUwsT0FBQTtBQUNBLElBQUFNLGVBQUEsR0FBQU4sT0FBQTtBQUFBTyxNQUFBLENBQUFDLElBQUEsQ0FBQUYsZUFBQSxFQUFBRyxPQUFBLFdBQUFDLEdBQUE7RUFBQSxJQUFBQSxHQUFBLGtCQUFBQSxHQUFBO0VBQUEsSUFBQUgsTUFBQSxDQUFBSSxTQUFBLENBQUFDLGNBQUEsQ0FBQUMsSUFBQSxDQUFBQyxZQUFBLEVBQUFKLEdBQUE7RUFBQSxJQUFBQSxHQUFBLElBQUFLLE9BQUEsSUFBQUEsT0FBQSxDQUFBTCxHQUFBLE1BQUFKLGVBQUEsQ0FBQUksR0FBQTtFQUFBSCxNQUFBLENBQUFTLGNBQUEsQ0FBQUQsT0FBQSxFQUFBTCxHQUFBO0lBQUFPLFVBQUE7SUFBQUMsR0FBQSxXQUFBQSxDQUFBO01BQUEsT0FBQVosZUFBQSxDQUFBSSxHQUFBO0lBQUE7RUFBQTtBQUFBO0FBQ0EsSUFBQVMsY0FBQSxHQUFBbkIsT0FBQSJ9