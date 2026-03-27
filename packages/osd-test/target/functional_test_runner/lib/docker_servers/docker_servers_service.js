"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.DockerServersService = void 0;
var _url = _interopRequireDefault(require("url"));
var _execa = _interopRequireDefault(require("execa"));
var Rx = _interopRequireWildcard(require("rxjs"));
var _operators = require("rxjs/operators");
var _container_running = require("./container_running");
var _container_logs = require("./container_logs");
function _getRequireWildcardCache(e) { if ("function" != typeof WeakMap) return null; var r = new WeakMap(), t = new WeakMap(); return (_getRequireWildcardCache = function (e) { return e ? t : r; })(e); }
function _interopRequireWildcard(e, r) { if (!r && e && e.__esModule) return e; if (null === e || "object" != typeof e && "function" != typeof e) return { default: e }; var t = _getRequireWildcardCache(r); if (t && t.has(e)) return t.get(e); var n = { __proto__: null }, a = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var u in e) if ("default" !== u && Object.prototype.hasOwnProperty.call(e, u)) { var i = a ? Object.getOwnPropertyDescriptor(e, u) : null; i && (i.get || i.set) ? Object.defineProperty(n, u, i) : n[u] = e[u]; } return n.default = e, t && t.set(e, n), n; }
function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { default: obj }; }
function _defineProperty(obj, key, value) { key = _toPropertyKey(key); if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return typeof key === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (typeof input !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (typeof res !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); } /*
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
const SECOND = 1000;
class DockerServersService {
  constructor(configs, log, lifecycle) {
    this.log = log;
    this.lifecycle = lifecycle;
    _defineProperty(this, "servers", void 0);
    this.servers = Object.entries(configs).map(([name, config]) => ({
      ...config,
      name,
      url: _url.default.format({
        protocol: 'http:',
        hostname: 'localhost',
        port: config.port
      })
    }));
    this.lifecycle.beforeTests.add(async () => {
      await this.startServers();
    });
  }
  isEnabled(name) {
    return this.get(name).enabled;
  }
  has(name) {
    return this.servers.some(s => s.name === name);
  }
  get(name) {
    const server = this.servers.find(s => s.name === name);
    if (!server) {
      throw new Error(`no server with name "${name}"`);
    }
    return {
      ...server
    };
  }
  async dockerRun(server) {
    const {
      args
    } = server;
    try {
      this.log.info(`[docker:${server.name}] running image "${server.image}"`);
      const dockerArgs = ['run', '-dit', args || [], '-p', `${server.port}:${server.portInContainer}`, server.image].flat();
      const res = await (0, _execa.default)('docker', dockerArgs);
      return res.stdout.trim();
    } catch (error) {
      if ((error === null || error === void 0 ? void 0 : error.exitCode) === 125 && error !== null && error !== void 0 && error.message.includes('port is already allocated')) {
        throw new Error(`
          [docker:${server.name}] Another process is already listening on port ${server.port}.

          When this happens on CI it is usually because the port number isn't taking into
          account parallel workers running on the same machine.

          When this happens locally it is usually because the functional test runner didn't
          have a chance to cleanup the running docker containers before being killed.

          To see if this is the case:

           1. make sure that there aren't other instances of the functional test runner running
           2. run \`docker ps\` to see the containers running
           3. if one of them lists that it is using port ${server.port} then kill it with \`docker kill "container ID"\`
        `);
      }
      throw error;
    }
  }
  async startServer(server) {
    const {
      log,
      lifecycle
    } = this;
    const {
      image,
      name,
      waitFor,
      waitForLogLine
    } = server;

    // pull image from registry
    log.info(`[docker:${name}] pulling docker image "${image}"`);
    await (0, _execa.default)('docker', ['pull', image]);

    // run the image that we just pulled
    const containerId = await this.dockerRun(server);
    lifecycle.cleanup.add(() => {
      try {
        _execa.default.sync('docker', ['kill', containerId]);
        // we don't remove the containers on CI because removing them causes the
        // network list to be updated and aborts all in-flight requests in Chrome
        if (!process.env.CI) {
          _execa.default.sync('docker', ['rm', containerId]);
        }
      } catch (error) {
        if (error.message.includes(`Container ${containerId} is not running`) || error.message.includes(`No such container: ${containerId}`)) {
          return;
        }
        throw error;
      }
    });

    // push the logs from the container to our logger, and expose an observable of those lines for testing
    const logLine$ = (0, _container_logs.observeContainerLogs)(name, containerId, log);
    lifecycle.cleanup.add(async () => {
      await logLine$.toPromise();
    });

    // ensure container stays running, error if it exits
    lifecycle.cleanup.addSub((0, _container_running.observeContainerRunning)(name, containerId, log).subscribe({
      error: error => {
        lifecycle.cleanup.after$.subscribe(() => {
          log.error(`[docker:${name}] Error ensuring that the container is running`);
          log.error(error);
          process.exit(1);
        });
        if (!lifecycle.cleanup.triggered) {
          lifecycle.cleanup.trigger();
        }
      }
    }));

    // wait for conditions before completing
    if (waitForLogLine instanceof RegExp) {
      log.info(`[docker:${name}] Waiting for log line matching /${waitForLogLine.source}/`);
    }
    if (typeof waitForLogLine === 'string') {
      log.info(`[docker:${name}] Waiting for log line containing "${waitForLogLine}"`);
    }
    if (waitFor !== undefined) {
      log.info(`[docker:${name}] Waiting for waitFor() promise to resolve`);
    }
    if (waitForLogLine === undefined && waitFor === undefined) {
      log.warning(`
        [docker:${name}] No "waitFor*" condition defined, you should always
          define a wait condition to avoid race conditions that are more likely
          to fail on CI because we're not waiting for the contained server to be ready.
      `);
    }
    function firstWithTimeout(source$, errorMsg, ms = 30 * SECOND) {
      return Rx.race(source$.pipe((0, _operators.take)(1)), Rx.timer(ms).pipe((0, _operators.map)(() => {
        throw new Error(`[docker:${name}] ${errorMsg} within ${ms / SECOND} seconds`);
      })));
    }
    await Rx.merge(waitFor === undefined ? Rx.EMPTY : firstWithTimeout(waitFor(server, logLine$), `didn't find a line containing "${waitForLogLine}"`), waitForLogLine === undefined ? Rx.EMPTY : firstWithTimeout(logLine$.pipe((0, _operators.filter)(line => waitForLogLine instanceof RegExp ? waitForLogLine.test(line) : line.includes(waitForLogLine))), `waitForLogLine didn't emit anything`)).toPromise();
  }
  async startServers() {
    await Promise.all(this.servers.map(async server => {
      if (server.enabled) {
        await this.startServer(server);
      }
    }));
  }
}
exports.DockerServersService = DockerServersService;
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfdXJsIiwiX2ludGVyb3BSZXF1aXJlRGVmYXVsdCIsInJlcXVpcmUiLCJfZXhlY2EiLCJSeCIsIl9pbnRlcm9wUmVxdWlyZVdpbGRjYXJkIiwiX29wZXJhdG9ycyIsIl9jb250YWluZXJfcnVubmluZyIsIl9jb250YWluZXJfbG9ncyIsIl9nZXRSZXF1aXJlV2lsZGNhcmRDYWNoZSIsImUiLCJXZWFrTWFwIiwiciIsInQiLCJfX2VzTW9kdWxlIiwiZGVmYXVsdCIsImhhcyIsImdldCIsIm4iLCJfX3Byb3RvX18iLCJhIiwiT2JqZWN0IiwiZGVmaW5lUHJvcGVydHkiLCJnZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IiLCJ1IiwicHJvdG90eXBlIiwiaGFzT3duUHJvcGVydHkiLCJjYWxsIiwiaSIsInNldCIsIm9iaiIsIl9kZWZpbmVQcm9wZXJ0eSIsImtleSIsInZhbHVlIiwiX3RvUHJvcGVydHlLZXkiLCJlbnVtZXJhYmxlIiwiY29uZmlndXJhYmxlIiwid3JpdGFibGUiLCJhcmciLCJfdG9QcmltaXRpdmUiLCJTdHJpbmciLCJpbnB1dCIsImhpbnQiLCJwcmltIiwiU3ltYm9sIiwidG9QcmltaXRpdmUiLCJ1bmRlZmluZWQiLCJyZXMiLCJUeXBlRXJyb3IiLCJOdW1iZXIiLCJTRUNPTkQiLCJEb2NrZXJTZXJ2ZXJzU2VydmljZSIsImNvbnN0cnVjdG9yIiwiY29uZmlncyIsImxvZyIsImxpZmVjeWNsZSIsInNlcnZlcnMiLCJlbnRyaWVzIiwibWFwIiwibmFtZSIsImNvbmZpZyIsInVybCIsIlVybCIsImZvcm1hdCIsInByb3RvY29sIiwiaG9zdG5hbWUiLCJwb3J0IiwiYmVmb3JlVGVzdHMiLCJhZGQiLCJzdGFydFNlcnZlcnMiLCJpc0VuYWJsZWQiLCJlbmFibGVkIiwic29tZSIsInMiLCJzZXJ2ZXIiLCJmaW5kIiwiRXJyb3IiLCJkb2NrZXJSdW4iLCJhcmdzIiwiaW5mbyIsImltYWdlIiwiZG9ja2VyQXJncyIsInBvcnRJbkNvbnRhaW5lciIsImZsYXQiLCJleGVjYSIsInN0ZG91dCIsInRyaW0iLCJlcnJvciIsImV4aXRDb2RlIiwibWVzc2FnZSIsImluY2x1ZGVzIiwic3RhcnRTZXJ2ZXIiLCJ3YWl0Rm9yIiwid2FpdEZvckxvZ0xpbmUiLCJjb250YWluZXJJZCIsImNsZWFudXAiLCJzeW5jIiwicHJvY2VzcyIsImVudiIsIkNJIiwibG9nTGluZSQiLCJvYnNlcnZlQ29udGFpbmVyTG9ncyIsInRvUHJvbWlzZSIsImFkZFN1YiIsIm9ic2VydmVDb250YWluZXJSdW5uaW5nIiwic3Vic2NyaWJlIiwiYWZ0ZXIkIiwiZXhpdCIsInRyaWdnZXJlZCIsInRyaWdnZXIiLCJSZWdFeHAiLCJzb3VyY2UiLCJ3YXJuaW5nIiwiZmlyc3RXaXRoVGltZW91dCIsInNvdXJjZSQiLCJlcnJvck1zZyIsIm1zIiwicmFjZSIsInBpcGUiLCJ0YWtlIiwidGltZXIiLCJtZXJnZSIsIkVNUFRZIiwiZmlsdGVyIiwibGluZSIsInRlc3QiLCJQcm9taXNlIiwiYWxsIiwiZXhwb3J0cyJdLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uL3NyYy9mdW5jdGlvbmFsX3Rlc3RfcnVubmVyL2xpYi9kb2NrZXJfc2VydmVycy9kb2NrZXJfc2VydmVyc19zZXJ2aWNlLnRzIl0sInNvdXJjZXNDb250ZW50IjpbIi8qXG4gKiBTUERYLUxpY2Vuc2UtSWRlbnRpZmllcjogQXBhY2hlLTIuMFxuICpcbiAqIFRoZSBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycyByZXF1aXJlIGNvbnRyaWJ1dGlvbnMgbWFkZSB0b1xuICogdGhpcyBmaWxlIGJlIGxpY2Vuc2VkIHVuZGVyIHRoZSBBcGFjaGUtMi4wIGxpY2Vuc2Ugb3IgYVxuICogY29tcGF0aWJsZSBvcGVuIHNvdXJjZSBsaWNlbnNlLlxuICpcbiAqIEFueSBtb2RpZmljYXRpb25zIENvcHlyaWdodCBPcGVuU2VhcmNoIENvbnRyaWJ1dG9ycy4gU2VlXG4gKiBHaXRIdWIgaGlzdG9yeSBmb3IgZGV0YWlscy5cbiAqL1xuXG4vKlxuICogTGljZW5zZWQgdG8gRWxhc3RpY3NlYXJjaCBCLlYuIHVuZGVyIG9uZSBvciBtb3JlIGNvbnRyaWJ1dG9yXG4gKiBsaWNlbnNlIGFncmVlbWVudHMuIFNlZSB0aGUgTk9USUNFIGZpbGUgZGlzdHJpYnV0ZWQgd2l0aFxuICogdGhpcyB3b3JrIGZvciBhZGRpdGlvbmFsIGluZm9ybWF0aW9uIHJlZ2FyZGluZyBjb3B5cmlnaHRcbiAqIG93bmVyc2hpcC4gRWxhc3RpY3NlYXJjaCBCLlYuIGxpY2Vuc2VzIHRoaXMgZmlsZSB0byB5b3UgdW5kZXJcbiAqIHRoZSBBcGFjaGUgTGljZW5zZSwgVmVyc2lvbiAyLjAgKHRoZSBcIkxpY2Vuc2VcIik7IHlvdSBtYXlcbiAqIG5vdCB1c2UgdGhpcyBmaWxlIGV4Y2VwdCBpbiBjb21wbGlhbmNlIHdpdGggdGhlIExpY2Vuc2UuXG4gKiBZb3UgbWF5IG9idGFpbiBhIGNvcHkgb2YgdGhlIExpY2Vuc2UgYXRcbiAqXG4gKiAgICBodHRwOi8vd3d3LmFwYWNoZS5vcmcvbGljZW5zZXMvTElDRU5TRS0yLjBcbiAqXG4gKiBVbmxlc3MgcmVxdWlyZWQgYnkgYXBwbGljYWJsZSBsYXcgb3IgYWdyZWVkIHRvIGluIHdyaXRpbmcsXG4gKiBzb2Z0d2FyZSBkaXN0cmlidXRlZCB1bmRlciB0aGUgTGljZW5zZSBpcyBkaXN0cmlidXRlZCBvbiBhblxuICogXCJBUyBJU1wiIEJBU0lTLCBXSVRIT1VUIFdBUlJBTlRJRVMgT1IgQ09ORElUSU9OUyBPRiBBTllcbiAqIEtJTkQsIGVpdGhlciBleHByZXNzIG9yIGltcGxpZWQuICBTZWUgdGhlIExpY2Vuc2UgZm9yIHRoZVxuICogc3BlY2lmaWMgbGFuZ3VhZ2UgZ292ZXJuaW5nIHBlcm1pc3Npb25zIGFuZCBsaW1pdGF0aW9uc1xuICogdW5kZXIgdGhlIExpY2Vuc2UuXG4gKi9cblxuaW1wb3J0IFVybCBmcm9tICd1cmwnO1xuaW1wb3J0IGV4ZWNhIGZyb20gJ2V4ZWNhJztcbmltcG9ydCAqIGFzIFJ4IGZyb20gJ3J4anMnO1xuaW1wb3J0IHsgZmlsdGVyLCB0YWtlLCBtYXAgfSBmcm9tICdyeGpzL29wZXJhdG9ycyc7XG5pbXBvcnQgeyBUb29saW5nTG9nIH0gZnJvbSAnQG9zZC9kZXYtdXRpbHMnO1xuXG5pbXBvcnQgeyBMaWZlY3ljbGUgfSBmcm9tICcuLi9saWZlY3ljbGUnO1xuaW1wb3J0IHsgb2JzZXJ2ZUNvbnRhaW5lclJ1bm5pbmcgfSBmcm9tICcuL2NvbnRhaW5lcl9ydW5uaW5nJztcbmltcG9ydCB7IG9ic2VydmVDb250YWluZXJMb2dzIH0gZnJvbSAnLi9jb250YWluZXJfbG9ncyc7XG5pbXBvcnQgeyBEb2NrZXJTZXJ2ZXIsIERvY2tlclNlcnZlclNwZWMgfSBmcm9tICcuL2RlZmluZV9kb2NrZXJfc2VydmVyc19jb25maWcnO1xuXG5jb25zdCBTRUNPTkQgPSAxMDAwO1xuXG5leHBvcnQgY2xhc3MgRG9ja2VyU2VydmVyc1NlcnZpY2Uge1xuICBwcml2YXRlIHNlcnZlcnM6IERvY2tlclNlcnZlcltdO1xuXG4gIGNvbnN0cnVjdG9yKFxuICAgIGNvbmZpZ3M6IHtcbiAgICAgIFtuYW1lOiBzdHJpbmddOiBEb2NrZXJTZXJ2ZXJTcGVjO1xuICAgIH0sXG4gICAgcHJpdmF0ZSBsb2c6IFRvb2xpbmdMb2csXG4gICAgcHJpdmF0ZSBsaWZlY3ljbGU6IExpZmVjeWNsZVxuICApIHtcbiAgICB0aGlzLnNlcnZlcnMgPSBPYmplY3QuZW50cmllcyhjb25maWdzKS5tYXAoKFtuYW1lLCBjb25maWddKSA9PiAoe1xuICAgICAgLi4uY29uZmlnLFxuICAgICAgbmFtZSxcbiAgICAgIHVybDogVXJsLmZvcm1hdCh7XG4gICAgICAgIHByb3RvY29sOiAnaHR0cDonLFxuICAgICAgICBob3N0bmFtZTogJ2xvY2FsaG9zdCcsXG4gICAgICAgIHBvcnQ6IGNvbmZpZy5wb3J0LFxuICAgICAgfSksXG4gICAgfSkpO1xuXG4gICAgdGhpcy5saWZlY3ljbGUuYmVmb3JlVGVzdHMuYWRkKGFzeW5jICgpID0+IHtcbiAgICAgIGF3YWl0IHRoaXMuc3RhcnRTZXJ2ZXJzKCk7XG4gICAgfSk7XG4gIH1cblxuICBpc0VuYWJsZWQobmFtZTogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXMuZ2V0KG5hbWUpLmVuYWJsZWQ7XG4gIH1cblxuICBoYXMobmFtZTogc3RyaW5nKSB7XG4gICAgcmV0dXJuIHRoaXMuc2VydmVycy5zb21lKChzKSA9PiBzLm5hbWUgPT09IG5hbWUpO1xuICB9XG5cbiAgZ2V0KG5hbWU6IHN0cmluZykge1xuICAgIGNvbnN0IHNlcnZlciA9IHRoaXMuc2VydmVycy5maW5kKChzKSA9PiBzLm5hbWUgPT09IG5hbWUpO1xuICAgIGlmICghc2VydmVyKSB7XG4gICAgICB0aHJvdyBuZXcgRXJyb3IoYG5vIHNlcnZlciB3aXRoIG5hbWUgXCIke25hbWV9XCJgKTtcbiAgICB9XG4gICAgcmV0dXJuIHsgLi4uc2VydmVyIH07XG4gIH1cblxuICBwcml2YXRlIGFzeW5jIGRvY2tlclJ1bihzZXJ2ZXI6IERvY2tlclNlcnZlcikge1xuICAgIGNvbnN0IHsgYXJncyB9ID0gc2VydmVyO1xuICAgIHRyeSB7XG4gICAgICB0aGlzLmxvZy5pbmZvKGBbZG9ja2VyOiR7c2VydmVyLm5hbWV9XSBydW5uaW5nIGltYWdlIFwiJHtzZXJ2ZXIuaW1hZ2V9XCJgKTtcblxuICAgICAgY29uc3QgZG9ja2VyQXJncyA9IFtcbiAgICAgICAgJ3J1bicsXG4gICAgICAgICctZGl0JyxcbiAgICAgICAgYXJncyB8fCBbXSxcbiAgICAgICAgJy1wJyxcbiAgICAgICAgYCR7c2VydmVyLnBvcnR9OiR7c2VydmVyLnBvcnRJbkNvbnRhaW5lcn1gLFxuICAgICAgICBzZXJ2ZXIuaW1hZ2UsXG4gICAgICBdLmZsYXQoKTtcbiAgICAgIGNvbnN0IHJlcyA9IGF3YWl0IGV4ZWNhKCdkb2NrZXInLCBkb2NrZXJBcmdzKTtcblxuICAgICAgcmV0dXJuIHJlcy5zdGRvdXQudHJpbSgpO1xuICAgIH0gY2F0Y2ggKGVycm9yKSB7XG4gICAgICBpZiAoZXJyb3I/LmV4aXRDb2RlID09PSAxMjUgJiYgZXJyb3I/Lm1lc3NhZ2UuaW5jbHVkZXMoJ3BvcnQgaXMgYWxyZWFkeSBhbGxvY2F0ZWQnKSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFxuICAgICAgICAgIFtkb2NrZXI6JHtzZXJ2ZXIubmFtZX1dIEFub3RoZXIgcHJvY2VzcyBpcyBhbHJlYWR5IGxpc3RlbmluZyBvbiBwb3J0ICR7c2VydmVyLnBvcnR9LlxuXG4gICAgICAgICAgV2hlbiB0aGlzIGhhcHBlbnMgb24gQ0kgaXQgaXMgdXN1YWxseSBiZWNhdXNlIHRoZSBwb3J0IG51bWJlciBpc24ndCB0YWtpbmcgaW50b1xuICAgICAgICAgIGFjY291bnQgcGFyYWxsZWwgd29ya2VycyBydW5uaW5nIG9uIHRoZSBzYW1lIG1hY2hpbmUuXG5cbiAgICAgICAgICBXaGVuIHRoaXMgaGFwcGVucyBsb2NhbGx5IGl0IGlzIHVzdWFsbHkgYmVjYXVzZSB0aGUgZnVuY3Rpb25hbCB0ZXN0IHJ1bm5lciBkaWRuJ3RcbiAgICAgICAgICBoYXZlIGEgY2hhbmNlIHRvIGNsZWFudXAgdGhlIHJ1bm5pbmcgZG9ja2VyIGNvbnRhaW5lcnMgYmVmb3JlIGJlaW5nIGtpbGxlZC5cblxuICAgICAgICAgIFRvIHNlZSBpZiB0aGlzIGlzIHRoZSBjYXNlOlxuXG4gICAgICAgICAgIDEuIG1ha2Ugc3VyZSB0aGF0IHRoZXJlIGFyZW4ndCBvdGhlciBpbnN0YW5jZXMgb2YgdGhlIGZ1bmN0aW9uYWwgdGVzdCBydW5uZXIgcnVubmluZ1xuICAgICAgICAgICAyLiBydW4gXFxgZG9ja2VyIHBzXFxgIHRvIHNlZSB0aGUgY29udGFpbmVycyBydW5uaW5nXG4gICAgICAgICAgIDMuIGlmIG9uZSBvZiB0aGVtIGxpc3RzIHRoYXQgaXQgaXMgdXNpbmcgcG9ydCAke3NlcnZlci5wb3J0fSB0aGVuIGtpbGwgaXQgd2l0aCBcXGBkb2NrZXIga2lsbCBcImNvbnRhaW5lciBJRFwiXFxgXG4gICAgICAgIGApO1xuICAgICAgfVxuXG4gICAgICB0aHJvdyBlcnJvcjtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGFzeW5jIHN0YXJ0U2VydmVyKHNlcnZlcjogRG9ja2VyU2VydmVyKSB7XG4gICAgY29uc3QgeyBsb2csIGxpZmVjeWNsZSB9ID0gdGhpcztcbiAgICBjb25zdCB7IGltYWdlLCBuYW1lLCB3YWl0Rm9yLCB3YWl0Rm9yTG9nTGluZSB9ID0gc2VydmVyO1xuXG4gICAgLy8gcHVsbCBpbWFnZSBmcm9tIHJlZ2lzdHJ5XG4gICAgbG9nLmluZm8oYFtkb2NrZXI6JHtuYW1lfV0gcHVsbGluZyBkb2NrZXIgaW1hZ2UgXCIke2ltYWdlfVwiYCk7XG4gICAgYXdhaXQgZXhlY2EoJ2RvY2tlcicsIFsncHVsbCcsIGltYWdlXSk7XG5cbiAgICAvLyBydW4gdGhlIGltYWdlIHRoYXQgd2UganVzdCBwdWxsZWRcbiAgICBjb25zdCBjb250YWluZXJJZCA9IGF3YWl0IHRoaXMuZG9ja2VyUnVuKHNlcnZlcik7XG5cbiAgICBsaWZlY3ljbGUuY2xlYW51cC5hZGQoKCkgPT4ge1xuICAgICAgdHJ5IHtcbiAgICAgICAgZXhlY2Euc3luYygnZG9ja2VyJywgWydraWxsJywgY29udGFpbmVySWRdKTtcbiAgICAgICAgLy8gd2UgZG9uJ3QgcmVtb3ZlIHRoZSBjb250YWluZXJzIG9uIENJIGJlY2F1c2UgcmVtb3ZpbmcgdGhlbSBjYXVzZXMgdGhlXG4gICAgICAgIC8vIG5ldHdvcmsgbGlzdCB0byBiZSB1cGRhdGVkIGFuZCBhYm9ydHMgYWxsIGluLWZsaWdodCByZXF1ZXN0cyBpbiBDaHJvbWVcbiAgICAgICAgaWYgKCFwcm9jZXNzLmVudi5DSSkge1xuICAgICAgICAgIGV4ZWNhLnN5bmMoJ2RvY2tlcicsIFsncm0nLCBjb250YWluZXJJZF0pO1xuICAgICAgICB9XG4gICAgICB9IGNhdGNoIChlcnJvcikge1xuICAgICAgICBpZiAoXG4gICAgICAgICAgZXJyb3IubWVzc2FnZS5pbmNsdWRlcyhgQ29udGFpbmVyICR7Y29udGFpbmVySWR9IGlzIG5vdCBydW5uaW5nYCkgfHxcbiAgICAgICAgICBlcnJvci5tZXNzYWdlLmluY2x1ZGVzKGBObyBzdWNoIGNvbnRhaW5lcjogJHtjb250YWluZXJJZH1gKVxuICAgICAgICApIHtcbiAgICAgICAgICByZXR1cm47XG4gICAgICAgIH1cblxuICAgICAgICB0aHJvdyBlcnJvcjtcbiAgICAgIH1cbiAgICB9KTtcblxuICAgIC8vIHB1c2ggdGhlIGxvZ3MgZnJvbSB0aGUgY29udGFpbmVyIHRvIG91ciBsb2dnZXIsIGFuZCBleHBvc2UgYW4gb2JzZXJ2YWJsZSBvZiB0aG9zZSBsaW5lcyBmb3IgdGVzdGluZ1xuICAgIGNvbnN0IGxvZ0xpbmUkID0gb2JzZXJ2ZUNvbnRhaW5lckxvZ3MobmFtZSwgY29udGFpbmVySWQsIGxvZyk7XG4gICAgbGlmZWN5Y2xlLmNsZWFudXAuYWRkKGFzeW5jICgpID0+IHtcbiAgICAgIGF3YWl0IGxvZ0xpbmUkLnRvUHJvbWlzZSgpO1xuICAgIH0pO1xuXG4gICAgLy8gZW5zdXJlIGNvbnRhaW5lciBzdGF5cyBydW5uaW5nLCBlcnJvciBpZiBpdCBleGl0c1xuICAgIGxpZmVjeWNsZS5jbGVhbnVwLmFkZFN1YihcbiAgICAgIG9ic2VydmVDb250YWluZXJSdW5uaW5nKG5hbWUsIGNvbnRhaW5lcklkLCBsb2cpLnN1YnNjcmliZSh7XG4gICAgICAgIGVycm9yOiAoZXJyb3IpID0+IHtcbiAgICAgICAgICBsaWZlY3ljbGUuY2xlYW51cC5hZnRlciQuc3Vic2NyaWJlKCgpID0+IHtcbiAgICAgICAgICAgIGxvZy5lcnJvcihgW2RvY2tlcjoke25hbWV9XSBFcnJvciBlbnN1cmluZyB0aGF0IHRoZSBjb250YWluZXIgaXMgcnVubmluZ2ApO1xuICAgICAgICAgICAgbG9nLmVycm9yKGVycm9yKTtcbiAgICAgICAgICAgIHByb2Nlc3MuZXhpdCgxKTtcbiAgICAgICAgICB9KTtcblxuICAgICAgICAgIGlmICghbGlmZWN5Y2xlLmNsZWFudXAudHJpZ2dlcmVkKSB7XG4gICAgICAgICAgICBsaWZlY3ljbGUuY2xlYW51cC50cmlnZ2VyKCk7XG4gICAgICAgICAgfVxuICAgICAgICB9LFxuICAgICAgfSlcbiAgICApO1xuXG4gICAgLy8gd2FpdCBmb3IgY29uZGl0aW9ucyBiZWZvcmUgY29tcGxldGluZ1xuICAgIGlmICh3YWl0Rm9yTG9nTGluZSBpbnN0YW5jZW9mIFJlZ0V4cCkge1xuICAgICAgbG9nLmluZm8oYFtkb2NrZXI6JHtuYW1lfV0gV2FpdGluZyBmb3IgbG9nIGxpbmUgbWF0Y2hpbmcgLyR7d2FpdEZvckxvZ0xpbmUuc291cmNlfS9gKTtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiB3YWl0Rm9yTG9nTGluZSA9PT0gJ3N0cmluZycpIHtcbiAgICAgIGxvZy5pbmZvKGBbZG9ja2VyOiR7bmFtZX1dIFdhaXRpbmcgZm9yIGxvZyBsaW5lIGNvbnRhaW5pbmcgXCIke3dhaXRGb3JMb2dMaW5lfVwiYCk7XG4gICAgfVxuICAgIGlmICh3YWl0Rm9yICE9PSB1bmRlZmluZWQpIHtcbiAgICAgIGxvZy5pbmZvKGBbZG9ja2VyOiR7bmFtZX1dIFdhaXRpbmcgZm9yIHdhaXRGb3IoKSBwcm9taXNlIHRvIHJlc29sdmVgKTtcbiAgICB9XG4gICAgaWYgKHdhaXRGb3JMb2dMaW5lID09PSB1bmRlZmluZWQgJiYgd2FpdEZvciA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBsb2cud2FybmluZyhgXG4gICAgICAgIFtkb2NrZXI6JHtuYW1lfV0gTm8gXCJ3YWl0Rm9yKlwiIGNvbmRpdGlvbiBkZWZpbmVkLCB5b3Ugc2hvdWxkIGFsd2F5c1xuICAgICAgICAgIGRlZmluZSBhIHdhaXQgY29uZGl0aW9uIHRvIGF2b2lkIHJhY2UgY29uZGl0aW9ucyB0aGF0IGFyZSBtb3JlIGxpa2VseVxuICAgICAgICAgIHRvIGZhaWwgb24gQ0kgYmVjYXVzZSB3ZSdyZSBub3Qgd2FpdGluZyBmb3IgdGhlIGNvbnRhaW5lZCBzZXJ2ZXIgdG8gYmUgcmVhZHkuXG4gICAgICBgKTtcbiAgICB9XG5cbiAgICBmdW5jdGlvbiBmaXJzdFdpdGhUaW1lb3V0KHNvdXJjZSQ6IFJ4Lk9ic2VydmFibGU8YW55PiwgZXJyb3JNc2c6IHN0cmluZywgbXMgPSAzMCAqIFNFQ09ORCkge1xuICAgICAgcmV0dXJuIFJ4LnJhY2UoXG4gICAgICAgIHNvdXJjZSQucGlwZSh0YWtlKDEpKSxcbiAgICAgICAgUngudGltZXIobXMpLnBpcGUoXG4gICAgICAgICAgbWFwKCgpID0+IHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgW2RvY2tlcjoke25hbWV9XSAke2Vycm9yTXNnfSB3aXRoaW4gJHttcyAvIFNFQ09ORH0gc2Vjb25kc2ApO1xuICAgICAgICAgIH0pXG4gICAgICAgIClcbiAgICAgICk7XG4gICAgfVxuXG4gICAgYXdhaXQgUngubWVyZ2UoXG4gICAgICB3YWl0Rm9yID09PSB1bmRlZmluZWRcbiAgICAgICAgPyBSeC5FTVBUWVxuICAgICAgICA6IGZpcnN0V2l0aFRpbWVvdXQoXG4gICAgICAgICAgICB3YWl0Rm9yKHNlcnZlciwgbG9nTGluZSQpLFxuICAgICAgICAgICAgYGRpZG4ndCBmaW5kIGEgbGluZSBjb250YWluaW5nIFwiJHt3YWl0Rm9yTG9nTGluZX1cImBcbiAgICAgICAgICApLFxuXG4gICAgICB3YWl0Rm9yTG9nTGluZSA9PT0gdW5kZWZpbmVkXG4gICAgICAgID8gUnguRU1QVFlcbiAgICAgICAgOiBmaXJzdFdpdGhUaW1lb3V0KFxuICAgICAgICAgICAgbG9nTGluZSQucGlwZShcbiAgICAgICAgICAgICAgZmlsdGVyKChsaW5lKSA9PlxuICAgICAgICAgICAgICAgIHdhaXRGb3JMb2dMaW5lIGluc3RhbmNlb2YgUmVnRXhwXG4gICAgICAgICAgICAgICAgICA/IHdhaXRGb3JMb2dMaW5lLnRlc3QobGluZSlcbiAgICAgICAgICAgICAgICAgIDogbGluZS5pbmNsdWRlcyh3YWl0Rm9yTG9nTGluZSlcbiAgICAgICAgICAgICAgKVxuICAgICAgICAgICAgKSxcbiAgICAgICAgICAgIGB3YWl0Rm9yTG9nTGluZSBkaWRuJ3QgZW1pdCBhbnl0aGluZ2BcbiAgICAgICAgICApXG4gICAgKS50b1Byb21pc2UoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXN5bmMgc3RhcnRTZXJ2ZXJzKCkge1xuICAgIGF3YWl0IFByb21pc2UuYWxsKFxuICAgICAgdGhpcy5zZXJ2ZXJzLm1hcChhc3luYyAoc2VydmVyKSA9PiB7XG4gICAgICAgIGlmIChzZXJ2ZXIuZW5hYmxlZCkge1xuICAgICAgICAgIGF3YWl0IHRoaXMuc3RhcnRTZXJ2ZXIoc2VydmVyKTtcbiAgICAgICAgfVxuICAgICAgfSlcbiAgICApO1xuICB9XG59XG4iXSwibWFwcGluZ3MiOiI7Ozs7OztBQThCQSxJQUFBQSxJQUFBLEdBQUFDLHNCQUFBLENBQUFDLE9BQUE7QUFDQSxJQUFBQyxNQUFBLEdBQUFGLHNCQUFBLENBQUFDLE9BQUE7QUFDQSxJQUFBRSxFQUFBLEdBQUFDLHVCQUFBLENBQUFILE9BQUE7QUFDQSxJQUFBSSxVQUFBLEdBQUFKLE9BQUE7QUFJQSxJQUFBSyxrQkFBQSxHQUFBTCxPQUFBO0FBQ0EsSUFBQU0sZUFBQSxHQUFBTixPQUFBO0FBQXdELFNBQUFPLHlCQUFBQyxDQUFBLDZCQUFBQyxPQUFBLG1CQUFBQyxDQUFBLE9BQUFELE9BQUEsSUFBQUUsQ0FBQSxPQUFBRixPQUFBLFlBQUFGLHdCQUFBLFlBQUFBLENBQUFDLENBQUEsV0FBQUEsQ0FBQSxHQUFBRyxDQUFBLEdBQUFELENBQUEsS0FBQUYsQ0FBQTtBQUFBLFNBQUFMLHdCQUFBSyxDQUFBLEVBQUFFLENBQUEsU0FBQUEsQ0FBQSxJQUFBRixDQUFBLElBQUFBLENBQUEsQ0FBQUksVUFBQSxTQUFBSixDQUFBLGVBQUFBLENBQUEsdUJBQUFBLENBQUEseUJBQUFBLENBQUEsV0FBQUssT0FBQSxFQUFBTCxDQUFBLFFBQUFHLENBQUEsR0FBQUosd0JBQUEsQ0FBQUcsQ0FBQSxPQUFBQyxDQUFBLElBQUFBLENBQUEsQ0FBQUcsR0FBQSxDQUFBTixDQUFBLFVBQUFHLENBQUEsQ0FBQUksR0FBQSxDQUFBUCxDQUFBLE9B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