"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
var _exportNames = {
  runTestsCli: true,
  processRunTestsCliOptions: true,
  startServersCli: true,
  processStartServersCliOptions: true,
  runTests: true,
  startServers: true,
  OPENSEARCH_DASHBOARDS_ROOT: true,
  opensearchTestConfig: true,
  createLegacyOpenSearchTestCluster: true,
  osdTestConfig: true,
  opensearchDashboardsServerTestUser: true,
  opensearchDashboardsTestUser: true,
  adminTestUser: true,
  readConfigFile: true,
  runFtrCli: true,
  runFailedTestsReporterCli: true,
  getUniqueJunitReportPath: true,
  CI_PARALLEL_PROCESS_PREFIX: true
};
Object.defineProperty(exports, "CI_PARALLEL_PROCESS_PREFIX", {
  enumerable: true,
  get: function () {
    return _ci_parallel_process_prefix.CI_PARALLEL_PROCESS_PREFIX;
  }
});
Object.defineProperty(exports, "OPENSEARCH_DASHBOARDS_ROOT", {
  enumerable: true,
  get: function () {
    return _paths.OPENSEARCH_DASHBOARDS_ROOT;
  }
});
Object.defineProperty(exports, "adminTestUser", {
  enumerable: true,
  get: function () {
    return _osd.adminTestUser;
  }
});
Object.defineProperty(exports, "createLegacyOpenSearchTestCluster", {
  enumerable: true,
  get: function () {
    return _legacy_opensearch.createLegacyOpenSearchTestCluster;
  }
});
Object.defineProperty(exports, "getUniqueJunitReportPath", {
  enumerable: true,
  get: function () {
    return _junit_report_path.getUniqueJunitReportPath;
  }
});
Object.defineProperty(exports, "opensearchDashboardsServerTestUser", {
  enumerable: true,
  get: function () {
    return _osd.opensearchDashboardsServerTestUser;
  }
});
Object.defineProperty(exports, "opensearchDashboardsTestUser", {
  enumerable: true,
  get: function () {
    return _osd.opensearchDashboardsTestUser;
  }
});
Object.defineProperty(exports, "opensearchTestConfig", {
  enumerable: true,
  get: function () {
    return _legacy_opensearch.opensearchTestConfig;
  }
});
Object.defineProperty(exports, "osdTestConfig", {
  enumerable: true,
  get: function () {
    return _osd.osdTestConfig;
  }
});
Object.defineProperty(exports, "processRunTestsCliOptions", {
  enumerable: true,
  get: function () {
    return _cli.processRunTestsCliOptions;
  }
});
Object.defineProperty(exports, "processStartServersCliOptions", {
  enumerable: true,
  get: function () {
    return _cli.processStartServersCliOptions;
  }
});
Object.defineProperty(exports, "readConfigFile", {
  enumerable: true,
  get: function () {
    return _read_config_file.readConfigFile;
  }
});
Object.defineProperty(exports, "runFailedTestsReporterCli", {
  enumerable: true,
  get: function () {
    return _failed_tests_reporter.runFailedTestsReporterCli;
  }
});
Object.defineProperty(exports, "runFtrCli", {
  enumerable: true,
  get: function () {
    return _cli2.runFtrCli;
  }
});
Object.defineProperty(exports, "runTests", {
  enumerable: true,
  get: function () {
    return _tasks.runTests;
  }
});
Object.defineProperty(exports, "runTestsCli", {
  enumerable: true,
  get: function () {
    return _cli.runTestsCli;
  }
});
Object.defineProperty(exports, "startServers", {
  enumerable: true,
  get: function () {
    return _tasks.startServers;
  }
});
Object.defineProperty(exports, "startServersCli", {
  enumerable: true,
  get: function () {
    return _cli.startServersCli;
  }
});
var _cli = require("./functional_tests/cli");
var _tasks = require("./functional_tests/tasks");
var _paths = require("./functional_tests/lib/paths");
var _legacy_opensearch = require("./legacy_opensearch");
var _osd = require("./osd");
var _read_config_file = require("./functional_test_runner/lib/config/read_config_file");
var _cli2 = require("./functional_test_runner/cli");
var _failed_tests_reporter = require("./failed_tests_reporter");
var _junit_report_path = require("./junit_report_path");
var _ci_parallel_process_prefix = require("./ci_parallel_process_prefix");
var _functional_test_runner = require("./functional_test_runner");
Object.keys(_functional_test_runner).forEach(function (key) {
  if (key === "default" || key === "__esModule") return;
  if (Object.prototype.hasOwnProperty.call(_exportNames, key)) return;
  if (key in exports && exports[key] === _functional_test_runner[key]) return;
  Object.defineProperty(exports, key, {
    enumerable: true,
    get: function () {
      return _functional_test_runner[key];
    }
  });
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfY2xpIiwicmVxdWlyZSIsIl90YXNrcyIsIl9wYXRocyIsIl9sZWdhY3lfb3BlbnNlYXJjaCIsIl9vc2QiLCJfcmVhZF9jb25maWdfZmlsZSIsIl9jbGkyIiwiX2ZhaWxlZF90ZXN0c19yZXBvcnRlciIsIl9qdW5pdF9yZXBvcnRfcGF0aCIsIl9jaV9wYXJhbGxlbF9wcm9jZXNzX3ByZWZpeCIsIl9mdW5jdGlvbmFsX3Rlc3RfcnVubmVyIiwiT2JqZWN0Iiwia2V5cyIsImZvckVhY2giLCJrZXkiLCJwcm90b3R5cGUiLCJoYXNPd25Qcm9wZXJ0eSIsImNhbGwiLCJfZXhwb3J0TmFtZXMiLCJleHBvcnRzIiwiZGVmaW5lUHJvcGVydHkiLCJlbnVtZXJhYmxlIiwiZ2V0Il0sInNvdXJjZXMiOlsiLi4vc3JjL2luZGV4LnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuaW1wb3J0IHtcbiAgcnVuVGVzdHNDbGksXG4gIHByb2Nlc3NSdW5UZXN0c0NsaU9wdGlvbnMsXG4gIHN0YXJ0U2VydmVyc0NsaSxcbiAgcHJvY2Vzc1N0YXJ0U2VydmVyc0NsaU9wdGlvbnMsXG4gIC8vIEB0cy1pZ25vcmUgbm90IHR5cGVkIHlldFxufSBmcm9tICcuL2Z1bmN0aW9uYWxfdGVzdHMvY2xpJztcblxuZXhwb3J0IHsgcnVuVGVzdHNDbGksIHByb2Nlc3NSdW5UZXN0c0NsaU9wdGlvbnMsIHN0YXJ0U2VydmVyc0NsaSwgcHJvY2Vzc1N0YXJ0U2VydmVyc0NsaU9wdGlvbnMgfTtcblxuLy8gQHRzLWlnbm9yZSBub3QgdHlwZWQgeWV0XG5leHBvcnQgeyBydW5UZXN0cywgc3RhcnRTZXJ2ZXJzIH0gZnJvbSAnLi9mdW5jdGlvbmFsX3Rlc3RzL3Rhc2tzJztcblxuLy8gQHRzLWlnbm9yZSBub3QgdHlwZWQgeWV0XG5leHBvcnQgeyBPUEVOU0VBUkNIX0RBU0hCT0FSRFNfUk9PVCB9IGZyb20gJy4vZnVuY3Rpb25hbF90ZXN0cy9saWIvcGF0aHMnO1xuXG4vLyBAdHMtaWdub3JlIG5vdCB0eXBlZCB5ZXRcbmV4cG9ydCB7IG9wZW5zZWFyY2hUZXN0Q29uZmlnLCBjcmVhdGVMZWdhY3lPcGVuU2VhcmNoVGVzdENsdXN0ZXIgfSBmcm9tICcuL2xlZ2FjeV9vcGVuc2VhcmNoJztcblxuLy8gQHRzLWlnbm9yZSBub3QgdHlwZWQgeWV0XG5leHBvcnQge1xuICBvc2RUZXN0Q29uZmlnLFxuICBvcGVuc2VhcmNoRGFzaGJvYXJkc1NlcnZlclRlc3RVc2VyLFxuICBvcGVuc2VhcmNoRGFzaGJvYXJkc1Rlc3RVc2VyLFxuICBhZG1pblRlc3RVc2VyLFxufSBmcm9tICcuL29zZCc7XG5cbmV4cG9ydCB7IHJlYWRDb25maWdGaWxlIH0gZnJvbSAnLi9mdW5jdGlvbmFsX3Rlc3RfcnVubmVyL2xpYi9jb25maWcvcmVhZF9jb25maWdfZmlsZSc7XG5cbmV4cG9ydCB7IHJ1bkZ0ckNsaSB9IGZyb20gJy4vZnVuY3Rpb25hbF90ZXN0X3J1bm5lci9jbGknO1xuXG5leHBvcnQgeyBydW5GYWlsZWRUZXN0c1JlcG9ydGVyQ2xpIH0gZnJvbSAnLi9mYWlsZWRfdGVzdHNfcmVwb3J0ZXInO1xuXG5leHBvcnQgeyBnZXRVbmlxdWVKdW5pdFJlcG9ydFBhdGggfSBmcm9tICcuL2p1bml0X3JlcG9ydF9wYXRoJztcblxuZXhwb3J0IHsgQ0lfUEFSQUxMRUxfUFJPQ0VTU19QUkVGSVggfSBmcm9tICcuL2NpX3BhcmFsbGVsX3Byb2Nlc3NfcHJlZml4JztcblxuZXhwb3J0ICogZnJvbSAnLi9mdW5jdGlvbmFsX3Rlc3RfcnVubmVyJztcbiJdLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7OztBQThCQSxJQUFBQSxJQUFBLEdBQUFDLE9BQUE7QUFXQSxJQUFBQyxNQUFBLEdBQUFELE9BQUE7QUFHQSxJQUFBRSxNQUFBLEdBQUFGLE9BQUE7QUFHQSxJQUFBRyxrQkFBQSxHQUFBSCxPQUFBO0FBR0EsSUFBQUksSUFBQSxHQUFBSixPQUFBO0FBT0EsSUFBQUssaUJBQUEsR0FBQUwsT0FBQTtBQUVBLElBQUFNLEtBQUEsR0FBQU4sT0FBQTtBQUVBLElBQUFPLHNCQUFBLEdBQUFQLE9BQUE7QUFFQSxJQUFBUSxrQkFBQSxHQUFBUixPQUFBO0FBRUEsSUFBQVMsMkJBQUEsR0FBQVQsT0FBQTtBQUVBLElBQUFVLHVCQUFBLEdBQUFWLE9BQUE7QUFBQVcsTUFBQSxDQUFBQyxJQUFBLENBQUFGLHVCQUFBLEVBQUFHLE9BQUEsV0FBQUMsR0FBQTtFQUFBLElBQUFBLEdBQUEsa0JBQUFBLEdBQUE7RUFBQSxJQUFBSCxNQUFBLENBQUFJLFNBQUEsQ0FBQUMsY0FBQSxDQUFBQyxJQUFBLENBQUFDLFlBQUEsRUFBQUosR0FBQTtFQUFBLElBQUFBLEdBQUEsSUFBQUssT0FBQSxJQUFBQSxPQUFBLENBQUFMLEdBQUEsTUFBQUosdUJBQUEsQ0FBQUksR0FBQTtFQUFBSCxNQUFBLENBQUFTLGNBQUEsQ0FBQUQsT0FBQSxFQUFBTCxHQUFBO0lBQUFPLFVBQUE7SUFBQUMsR0FBQSxXQUFBQSxDQUFBO01BQUEsT0FBQVosdUJBQUEsQ0FBQUksR0FBQTtJQUFBO0VBQUE7QUFBQSJ9