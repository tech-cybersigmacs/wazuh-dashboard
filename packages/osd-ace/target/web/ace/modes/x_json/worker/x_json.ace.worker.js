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

/* @notice
 *
 * This product includes code that is based on Ace editor, which was available
 * under a "BSD" license.
 *
 * Distributed under the BSD license:
 *
 * Copyright (c) 2010, Ajax.org B.V.
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions are met:
 *     * Redistributions of source code must retain the above copyright
 *       notice, this list of conditions and the following disclaimer.
 *     * Redistributions in binary form must reproduce the above copyright
 *       notice, this list of conditions and the following disclaimer in the
 *       documentation and/or other materials provided with the distribution.
 *     * Neither the name of Ajax.org B.V. nor the
 *       names of its contributors may be used to endorse or promote products
 *       derived from this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND
 * ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED
 * WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
 * DISCLAIMED. IN NO EVENT SHALL AJAX.ORG B.V. BE LIABLE FOR ANY
 * DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES
 * (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES;
 * LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND
 * ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
 * (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
 * SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
 */

/* eslint-disable */
/*
  This file is loaded up as a blob by Brace to hand to Ace to load as Jsonp
  (hence the redefining of everything).  It is based on the json
  mode from the brace distro.

  It is very likely that this file will be removed in future but for now it enables
  extended JSON parsing, like e.g. """{}""" (triple quotes)
*/
"no use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
!function (window) {
  function resolveModuleId(id, paths) {
    for (var testPath = id, tail = ""; testPath;) {
      var alias = paths[testPath];
      if ("string" == typeof alias) return alias + tail;
      if (alias) return alias.location.replace(/\/*$/, "/") + (tail || alias.main || alias.name);
      if (alias === !1) return "";
      var i = testPath.lastIndexOf("/");
      if (-1 === i) break;
      tail = testPath.substr(i) + tail, testPath = testPath.slice(0, i);
    }
    return id;
  }
  if (!(void 0 !== window.window && window.document || window.acequire && window.define)) {
    window.console || (window.console = function () {
      var msgs = Array.prototype.slice.call(arguments, 0);
      postMessage({
        type: "log",
        data: msgs
      });
    }, window.console.error = window.console.warn = window.console.log = window.console.trace = window.console), window.window = window, window.ace = window, window.onerror = function (message, file, line, col, err) {
      postMessage({
        type: "error",
        data: {
          message: message,
          data: err.data,
          file: file,
          line: line,
          col: col,
          stack: err.stack
        }
      });
    }, window.normalizeModule = function (parentId, moduleName) {
      if (-1 !== moduleName.indexOf("!")) {
        var chunks = moduleName.split("!");
        return window.normalizeModule(parentId, chunks[0]) + "!" + window.normalizeModule(parentId, chunks[1]);
      }
      if ("." == moduleName.charAt(0)) {
        var base = parentId.split("/").slice(0, -1).join("/");
        for (moduleName = (base ? base + "/" : "") + moduleName; -1 !== moduleName.indexOf(".") && previous != moduleName;) {
          var previous = moduleName;
          moduleName = moduleName.replace(/^\.\//, "").replace(/\/\.\//, "/").replace(/[^\/]+\/\.\.\//, "");
        }
      }
      return moduleName;
    }, window.acequire = function acequire(parentId, id) {
      if (id || (id = parentId, parentId = null), !id.charAt) throw Error("worker.js acequire() accepts only (parentId, id) as arguments");
      id = window.normalizeModule(parentId, id);
      var module = window.acequire.modules[id];
      if (module) return module.initialized || (module.initialized = !0, module.exports = module.factory().exports), module.exports;
      if (!window.acequire.tlns) return console.log("unable to load " + id);
      var path = resolveModuleId(id, window.acequire.tlns);
      return ".js" != path.slice(-3) && (path += ".js"), window.acequire.id = id, window.acequire.modules[id] = {}, importScripts(path), window.acequire(parentId, id);
    }, window.acequire.modules = {}, window.acequire.tlns = {}, window.define = function (id, deps, _factory) {
      if (2 == arguments.length ? (_factory = deps, "string" != typeof id && (deps = id, id = window.acequire.id)) : 1 == arguments.length && (_factory = id, deps = [], id = window.acequire.id), "function" != typeof _factory) return window.acequire.modules[id] = {
        exports: _factory,
        initialized: !0
      }, void 0;
      deps.length || (deps = ["require", "exports", "module"]);
      var req = function req(childId) {
        return window.acequire(id, childId);
      };
      window.acequire.modules[id] = {
        exports: {},
        factory: function factory() {
          var module = this,
            returnExports = _factory.apply(this, deps.map(function (dep) {
              switch (dep) {
                case "require":
                  return req;
                case "exports":
                  return module.exports;
                case "module":
                  return module;
                default:
                  return req(dep);
              }
            }));
          return returnExports && (module.exports = returnExports), module;
        }
      };
    }, window.define.amd = {}, acequire.tlns = {}, window.initBaseUrls = function (topLevelNamespaces) {
      for (var i in topLevelNamespaces) acequire.tlns[i] = topLevelNamespaces[i];
    }, window.initSender = function () {
      var EventEmitter = window.acequire("ace/lib/event_emitter").EventEmitter,
        oop = window.acequire("ace/lib/oop"),
        Sender = function Sender() {};
      return function () {
        oop.implement(this, EventEmitter), this.callback = function (data, callbackId) {
          postMessage({
            type: "call",
            id: callbackId,
            data: data
          });
        }, this.emit = function (name, data) {
          postMessage({
            type: "event",
            name: name,
            data: data
          });
        };
      }.call(Sender.prototype), new Sender();
    };
    var main = window.main = null,
      sender = window.sender = null;
    window.onmessage = function (e) {
      var msg = e.data;
      if (msg.event && sender) sender._signal(msg.event, msg.data);else if (msg.command) {
        if (main[msg.command]) main[msg.command].apply(main, msg.args);else {
          if (!window[msg.command]) throw Error("Unknown command:" + msg.command);
          window[msg.command].apply(window, msg.args);
        }
      } else if (msg.init) {
        window.initBaseUrls(msg.tlns), acequire("ace/lib/es5-shim"), sender = window.sender = window.initSender();
        var clazz = acequire(msg.module)[msg.classname];
        main = window.main = new clazz(sender);
      }
    };
  }
}(this), ace.define("ace/lib/oop", ["require", "exports", "module"], function (acequire, exports) {
  "use strict";

  exports.inherits = function (ctor, superCtor) {
    ctor.super_ = superCtor, ctor.prototype = Object.create(superCtor.prototype, {
      constructor: {
        value: ctor,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }
    });
  }, exports.mixin = function (obj, mixin) {
    for (var key in mixin) obj[key] = mixin[key];
    return obj;
  }, exports.implement = function (proto, mixin) {
    exports.mixin(proto, mixin);
  };
}), ace.define("ace/range", ["require", "exports", "module"], function (acequire, exports) {
  "use strict";

  var comparePoints = function comparePoints(p1, p2) {
      return p1.row - p2.row || p1.column - p2.column;
    },
    Range = function Range(startRow, startColumn, endRow, endColumn) {
      this.start = {
        row: startRow,
        column: startColumn
      }, this.end = {
        row: endRow,
        column: endColumn
      };
    };
  (function () {
    this.isEqual = function (range) {
      return this.start.row === range.start.row && this.end.row === range.end.row && this.start.column === range.start.column && this.end.column === range.end.column;
    }, this.toString = function () {
      return "Range: [" + this.start.row + "/" + this.start.column + "] -> [" + this.end.row + "/" + this.end.column + "]";
    }, this.contains = function (row, column) {
      return 0 == this.compare(row, column);
    }, this.compareRange = function (range) {
      var cmp,
        end = range.end,
        start = range.start;
      return cmp = this.compare(end.row, end.column), 1 == cmp ? (cmp = this.compare(start.row, start.column), 1 == cmp ? 2 : 0 == cmp ? 1 : 0) : -1 == cmp ? -2 : (cmp = this.compare(start.row, start.column), -1 == cmp ? -1 : 1 == cmp ? 42 : 0);
    }, this.comparePoint = function (p) {
      return this.compare(p.row, p.column);
    }, this.containsRange = function (range) {
      return 0 == this.comparePoint(range.start) && 0 == this.comparePoint(range.end);
    }, this.intersects = function (range) {
      var cmp = this.compareRange(range);
      return -1 == cmp || 0 == cmp || 1 == cmp;
    }, this.isEnd = function (row, column) {
      return this.end.row == row && this.end.column == column;
    }, this.isStart = function (row, column) {
      return this.start.row == row && this.start.column == column;
    }, this.setStart = function (row, column) {
      "object" == _typeof(row) ? (this.start.column = row.column, this.start.row = row.row) : (this.start.row = row, this.start.column = column);
    }, this.setEnd = function (row, column) {
      "object" == _typeof(row) ? (this.end.column = row.column, this.end.row = row.row) : (this.end.row = row, this.end.column = column);
    }, this.inside = function (row, column) {
      return 0 == this.compare(row, column) ? this.isEnd(row, column) || this.isStart(row, column) ? !1 : !0 : !1;
    }, this.insideStart = function (row, column) {
      return 0 == this.compare(row, column) ? this.isEnd(row, column) ? !1 : !0 : !1;
    }, this.insideEnd = function (row, column) {
      return 0 == this.compare(row, column) ? this.isStart(row, column) ? !1 : !0 : !1;
    }, this.compare = function (row, column) {
      return this.isMultiLine() || row !== this.start.row ? this.start.row > row ? -1 : row > this.end.row ? 1 : this.start.row === row ? column >= this.start.column ? 0 : -1 : this.end.row === row ? this.end.column >= column ? 0 : 1 : 0 : this.start.column > column ? -1 : column > this.end.column ? 1 : 0;
    }, this.compareStart = function (row, column) {
      return this.start.row == row && this.start.column == column ? -1 : this.compare(row, column);
    }, this.compareEnd = function (row, column) {
      return this.end.row == row && this.end.column == column ? 1 : this.compare(row, column);
    }, this.compareInside = function (row, column) {
      return this.end.row == row && this.end.column == column ? 1 : this.start.row == row && this.start.column == column ? -1 : this.compare(row, column);
    }, this.clipRows = function (firstRow, lastRow) {
      if (this.end.row > lastRow) var end = {
        row: lastRow + 1,
        column: 0
      };else if (firstRow > this.end.row) var end = {
        row: firstRow,
        column: 0
      };
      if (this.start.row > lastRow) var start = {
        row: lastRow + 1,
        column: 0
      };else if (firstRow > this.start.row) var start = {
        row: firstRow,
        column: 0
      };
      return Range.fromPoints(start || this.start, end || this.end);
    }, this.extend = function (row, column) {
      var cmp = this.compare(row, column);
      if (0 == cmp) return this;
      if (-1 == cmp) var start = {
        row: row,
        column: column
      };else var end = {
        row: row,
        column: column
      };
      return Range.fromPoints(start || this.start, end || this.end);
    }, this.isEmpty = function () {
      return this.start.row === this.end.row && this.start.column === this.end.column;
    }, this.isMultiLine = function () {
      return this.start.row !== this.end.row;
    }, this.clone = function () {
      return Range.fromPoints(this.start, this.end);
    }, this.collapseRows = function () {
      return 0 == this.end.column ? new Range(this.start.row, 0, Math.max(this.start.row, this.end.row - 1), 0) : new Range(this.start.row, 0, this.end.row, 0);
    }, this.toScreenRange = function (session) {
      var screenPosStart = session.documentToScreenPosition(this.start),
        screenPosEnd = session.documentToScreenPosition(this.end);
      return new Range(screenPosStart.row, screenPosStart.column, screenPosEnd.row, screenPosEnd.column);
    }, this.moveBy = function (row, column) {
      this.start.row += row, this.start.column += column, this.end.row += row, this.end.column += column;
    };
  }).call(Range.prototype), Range.fromPoints = function (start, end) {
    return new Range(start.row, start.column, end.row, end.column);
  }, Range.comparePoints = comparePoints, Range.comparePoints = function (p1, p2) {
    return p1.row - p2.row || p1.column - p2.column;
  }, exports.Range = Range;
}), ace.define("ace/apply_delta", ["require", "exports", "module"], function (acequire, exports) {
  "use strict";

  exports.applyDelta = function (docLines, delta) {
    var row = delta.start.row,
      startColumn = delta.start.column,
      line = docLines[row] || "";
    switch (delta.action) {
      case "insert":
        var lines = delta.lines;
        if (1 === lines.length) docLines[row] = line.substring(0, startColumn) + delta.lines[0] + line.substring(startColumn);else {
          var args = [row, 1].concat(delta.lines);
          docLines.splice.apply(docLines, args), docLines[row] = line.substring(0, startColumn) + docLines[row], docLines[row + delta.lines.length - 1] += line.substring(startColumn);
        }
        break;
      case "remove":
        var endColumn = delta.end.column,
          endRow = delta.end.row;
        row === endRow ? docLines[row] = line.substring(0, startColumn) + line.substring(endColumn) : docLines.splice(row, endRow - row + 1, line.substring(0, startColumn) + docLines[endRow].substring(endColumn));
    }
  };
}), ace.define("ace/lib/event_emitter", ["require", "exports", "module"], function (acequire, exports) {
  "use strict";

  var EventEmitter = {},
    stopPropagation = function stopPropagation() {
      this.propagationStopped = !0;
    },
    preventDefault = function preventDefault() {
      this.defaultPrevented = !0;
    };
  EventEmitter._emit = EventEmitter._dispatchEvent = function (eventName, e) {
    this._eventRegistry || (this._eventRegistry = {}), this._defaultHandlers || (this._defaultHandlers = {});
    var listeners = this._eventRegistry[eventName] || [],
      defaultHandler = this._defaultHandlers[eventName];
    if (listeners.length || defaultHandler) {
      "object" == _typeof(e) && e || (e = {}), e.type || (e.type = eventName), e.stopPropagation || (e.stopPropagation = stopPropagation), e.preventDefault || (e.preventDefault = preventDefault), listeners = listeners.slice();
      for (var i = 0; listeners.length > i && (listeners[i](e, this), !e.propagationStopped); i++);
      return defaultHandler && !e.defaultPrevented ? defaultHandler(e, this) : void 0;
    }
  }, EventEmitter._signal = function (eventName, e) {
    var listeners = (this._eventRegistry || {})[eventName];
    if (listeners) {
      listeners = listeners.slice();
      for (var i = 0; listeners.length > i; i++) listeners[i](e, this);
    }
  }, EventEmitter.once = function (eventName, callback) {
    var _self = this;
    callback && this.addEventListener(eventName, function newCallback() {
      _self.removeEventListener(eventName, newCallback), callback.apply(null, arguments);
    });
  }, EventEmitter.setDefaultHandler = function (eventName, callback) {
    var handlers = this._defaultHandlers;
    if (handlers || (handlers = this._defaultHandlers = {
      _disabled_: {}
    }), handlers[eventName]) {
      var old = handlers[eventName],
        disabled = handlers._disabled_[eventName];
      disabled || (handlers._disabled_[eventName] = disabled = []), disabled.push(old);
      var i = disabled.indexOf(callback);
      -1 != i && disabled.splice(i, 1);
    }
    handlers[eventName] = callback;
  }, EventEmitter.removeDefaultHandler = function (eventName, callback) {
    var handlers = this._defaultHandlers;
    if (handlers) {
      var disabled = handlers._disabled_[eventName];
      if (handlers[eventName] == callback) handlers[eventName], disabled && this.setDefaultHandler(eventName, disabled.pop());else if (disabled) {
        var i = disabled.indexOf(callback);
        -1 != i && disabled.splice(i, 1);
      }
    }
  }, EventEmitter.on = EventEmitter.addEventListener = function (eventName, callback, capturing) {
    this._eventRegistry = this._eventRegistry || {};
    var listeners = this._eventRegistry[eventName];
    return listeners || (listeners = this._eventRegistry[eventName] = []), -1 == listeners.indexOf(callback) && listeners[capturing ? "unshift" : "push"](callback), callback;
  }, EventEmitter.off = EventEmitter.removeListener = EventEmitter.removeEventListener = function (eventName, callback) {
    this._eventRegistry = this._eventRegistry || {};
    var listeners = this._eventRegistry[eventName];
    if (listeners) {
      var index = listeners.indexOf(callback);
      -1 !== index && listeners.splice(index, 1);
    }
  }, EventEmitter.removeAllListeners = function (eventName) {
    this._eventRegistry && (this._eventRegistry[eventName] = []);
  }, exports.EventEmitter = EventEmitter;
}), ace.define("ace/anchor", ["require", "exports", "module", "ace/lib/oop", "ace/lib/event_emitter"], function (acequire, exports) {
  "use strict";

  var oop = acequire("./lib/oop"),
    EventEmitter = acequire("./lib/event_emitter").EventEmitter,
    Anchor = exports.Anchor = function (doc, row, column) {
      this.$onChange = this.onChange.bind(this), this.attach(doc), column === void 0 ? this.setPosition(row.row, row.column) : this.setPosition(row, column);
    };
  (function () {
    function $pointsInOrder(point1, point2, equalPointsInOrder) {
      var bColIsAfter = equalPointsInOrder ? point1.column <= point2.column : point1.column < point2.column;
      return point1.row < point2.row || point1.row == point2.row && bColIsAfter;
    }
    function $getTransformedPoint(delta, point, moveIfEqual) {
      var deltaIsInsert = "insert" == delta.action,
        deltaRowShift = (deltaIsInsert ? 1 : -1) * (delta.end.row - delta.start.row),
        deltaColShift = (deltaIsInsert ? 1 : -1) * (delta.end.column - delta.start.column),
        deltaStart = delta.start,
        deltaEnd = deltaIsInsert ? deltaStart : delta.end;
      return $pointsInOrder(point, deltaStart, moveIfEqual) ? {
        row: point.row,
        column: point.column
      } : $pointsInOrder(deltaEnd, point, !moveIfEqual) ? {
        row: point.row + deltaRowShift,
        column: point.column + (point.row == deltaEnd.row ? deltaColShift : 0)
      } : {
        row: deltaStart.row,
        column: deltaStart.column
      };
    }
    oop.implement(this, EventEmitter), this.getPosition = function () {
      return this.$clipPositionToDocument(this.row, this.column);
    }, this.getDocument = function () {
      return this.document;
    }, this.$insertRight = !1, this.onChange = function (delta) {
      if (!(delta.start.row == delta.end.row && delta.start.row != this.row || delta.start.row > this.row)) {
        var point = $getTransformedPoint(delta, {
          row: this.row,
          column: this.column
        }, this.$insertRight);
        this.setPosition(point.row, point.column, !0);
      }
    }, this.setPosition = function (row, column, noClip) {
      var pos;
      if (pos = noClip ? {
        row: row,
        column: column
      } : this.$clipPositionToDocument(row, column), this.row != pos.row || this.column != pos.column) {
        var old = {
          row: this.row,
          column: this.column
        };
        this.row = pos.row, this.column = pos.column, this._signal("change", {
          old: old,
          value: pos
        });
      }
    }, this.detach = function () {
      this.document.removeEventListener("change", this.$onChange);
    }, this.attach = function (doc) {
      this.document = doc || this.document, this.document.on("change", this.$onChange);
    }, this.$clipPositionToDocument = function (row, column) {
      var pos = {};
      return row >= this.document.getLength() ? (pos.row = Math.max(0, this.document.getLength() - 1), pos.column = this.document.getLine(pos.row).length) : 0 > row ? (pos.row = 0, pos.column = 0) : (pos.row = row, pos.column = Math.min(this.document.getLine(pos.row).length, Math.max(0, column))), 0 > column && (pos.column = 0), pos;
    };
  }).call(Anchor.prototype);
}), ace.define("ace/document", ["require", "exports", "module", "ace/lib/oop", "ace/apply_delta", "ace/lib/event_emitter", "ace/range", "ace/anchor"], function (acequire, exports) {
  "use strict";

  var oop = acequire("./lib/oop"),
    applyDelta = acequire("./apply_delta").applyDelta,
    EventEmitter = acequire("./lib/event_emitter").EventEmitter,
    Range = acequire("./range").Range,
    Anchor = acequire("./anchor").Anchor,
    Document = function Document(textOrLines) {
      this.$lines = [""], 0 === textOrLines.length ? this.$lines = [""] : Array.isArray(textOrLines) ? this.insertMergedLines({
        row: 0,
        column: 0
      }, textOrLines) : this.insert({
        row: 0,
        column: 0
      }, textOrLines);
    };
  (function () {
    oop.implement(this, EventEmitter), this.setValue = function (text) {
      var len = this.getLength() - 1;
      this.remove(new Range(0, 0, len, this.getLine(len).length)), this.insert({
        row: 0,
        column: 0
      }, text);
    }, this.getValue = function () {
      return this.getAllLines().join(this.getNewLineCharacter());
    }, this.createAnchor = function (row, column) {
      return new Anchor(this, row, column);
    }, this.$split = 0 === "aaa".split(/a/).length ? function (text) {
      return text.replace(/\r\n|\r/g, "\n").split("\n");
    } : function (text) {
      return text.split(/\r\n|\r|\n/);
    }, this.$detectNewLine = function (text) {
      var match = text.match(/^.*?(\r\n|\r|\n)/m);
      this.$autoNewLine = match ? match[1] : "\n", this._signal("changeNewLineMode");
    }, this.getNewLineCharacter = function () {
      switch (this.$newLineMode) {
        case "windows":
          return "\r\n";
        case "unix":
          return "\n";
        default:
          return this.$autoNewLine || "\n";
      }
    }, this.$autoNewLine = "", this.$newLineMode = "auto", this.setNewLineMode = function (newLineMode) {
      this.$newLineMode !== newLineMode && (this.$newLineMode = newLineMode, this._signal("changeNewLineMode"));
    }, this.getNewLineMode = function () {
      return this.$newLineMode;
    }, this.isNewLine = function (text) {
      return "\r\n" == text || "\r" == text || "\n" == text;
    }, this.getLine = function (row) {
      return this.$lines[row] || "";
    }, this.getLines = function (firstRow, lastRow) {
      return this.$lines.slice(firstRow, lastRow + 1);
    }, this.getAllLines = function () {
      return this.getLines(0, this.getLength());
    }, this.getLength = function () {
      return this.$lines.length;
    }, this.getTextRange = function (range) {
      return this.getLinesForRange(range).join(this.getNewLineCharacter());
    }, this.getLinesForRange = function (range) {
      var lines;
      if (range.start.row === range.end.row) lines = [this.getLine(range.start.row).substring(range.start.column, range.end.column)];else {
        lines = this.getLines(range.start.row, range.end.row), lines[0] = (lines[0] || "").substring(range.start.column);
        var l = lines.length - 1;
        range.end.row - range.start.row == l && (lines[l] = lines[l].substring(0, range.end.column));
      }
      return lines;
    }, this.insertLines = function (row, lines) {
      return console.warn("Use of document.insertLines is deprecated. Use the insertFullLines method instead."), this.insertFullLines(row, lines);
    }, this.removeLines = function (firstRow, lastRow) {
      return console.warn("Use of document.removeLines is deprecated. Use the removeFullLines method instead."), this.removeFullLines(firstRow, lastRow);
    }, this.insertNewLine = function (position) {
      return console.warn("Use of document.insertNewLine is deprecated. Use insertMergedLines(position, ['', '']) instead."), this.insertMergedLines(position, ["", ""]);
    }, this.insert = function (position, text) {
      return 1 >= this.getLength() && this.$detectNewLine(text), this.insertMergedLines(position, this.$split(text));
    }, this.insertInLine = function (position, text) {
      var start = this.clippedPos(position.row, position.column),
        end = this.pos(position.row, position.column + text.length);
      return this.applyDelta({
        start: start,
        end: end,
        action: "insert",
        lines: [text]
      }, !0), this.clonePos(end);
    }, this.clippedPos = function (row, column) {
      var length = this.getLength();
      void 0 === row ? row = length : 0 > row ? row = 0 : row >= length && (row = length - 1, column = void 0);
      var line = this.getLine(row);
      return void 0 == column && (column = line.length), column = Math.min(Math.max(column, 0), line.length), {
        row: row,
        column: column
      };
    }, this.clonePos = function (pos) {
      return {
        row: pos.row,
        column: pos.column
      };
    }, this.pos = function (row, column) {
      return {
        row: row,
        column: column
      };
    }, this.$clipPosition = function (position) {
      var length = this.getLength();
      return position.row >= length ? (position.row = Math.max(0, length - 1), position.column = this.getLine(length - 1).length) : (position.row = Math.max(0, position.row), position.column = Math.min(Math.max(position.column, 0), this.getLine(position.row).length)), position;
    }, this.insertFullLines = function (row, lines) {
      row = Math.min(Math.max(row, 0), this.getLength());
      var column = 0;
      this.getLength() > row ? (lines = lines.concat([""]), column = 0) : (lines = [""].concat(lines), row--, column = this.$lines[row].length), this.insertMergedLines({
        row: row,
        column: column
      }, lines);
    }, this.insertMergedLines = function (position, lines) {
      var start = this.clippedPos(position.row, position.column),
        end = {
          row: start.row + lines.length - 1,
          column: (1 == lines.length ? start.column : 0) + lines[lines.length - 1].length
        };
      return this.applyDelta({
        start: start,
        end: end,
        action: "insert",
        lines: lines
      }), this.clonePos(end);
    }, this.remove = function (range) {
      var start = this.clippedPos(range.start.row, range.start.column),
        end = this.clippedPos(range.end.row, range.end.column);
      return this.applyDelta({
        start: start,
        end: end,
        action: "remove",
        lines: this.getLinesForRange({
          start: start,
          end: end
        })
      }), this.clonePos(start);
    }, this.removeInLine = function (row, startColumn, endColumn) {
      var start = this.clippedPos(row, startColumn),
        end = this.clippedPos(row, endColumn);
      return this.applyDelta({
        start: start,
        end: end,
        action: "remove",
        lines: this.getLinesForRange({
          start: start,
          end: end
        })
      }, !0), this.clonePos(start);
    }, this.removeFullLines = function (firstRow, lastRow) {
      firstRow = Math.min(Math.max(0, firstRow), this.getLength() - 1), lastRow = Math.min(Math.max(0, lastRow), this.getLength() - 1);
      var deleteFirstNewLine = lastRow == this.getLength() - 1 && firstRow > 0,
        deleteLastNewLine = this.getLength() - 1 > lastRow,
        startRow = deleteFirstNewLine ? firstRow - 1 : firstRow,
        startCol = deleteFirstNewLine ? this.getLine(startRow).length : 0,
        endRow = deleteLastNewLine ? lastRow + 1 : lastRow,
        endCol = deleteLastNewLine ? 0 : this.getLine(endRow).length,
        range = new Range(startRow, startCol, endRow, endCol),
        deletedLines = this.$lines.slice(firstRow, lastRow + 1);
      return this.applyDelta({
        start: range.start,
        end: range.end,
        action: "remove",
        lines: this.getLinesForRange(range)
      }), deletedLines;
    }, this.removeNewLine = function (row) {
      this.getLength() - 1 > row && row >= 0 && this.applyDelta({
        start: this.pos(row, this.getLine(row).length),
        end: this.pos(row + 1, 0),
        action: "remove",
        lines: ["", ""]
      });
    }, this.replace = function (range, text) {
      if (range instanceof Range || (range = Range.fromPoints(range.start, range.end)), 0 === text.length && range.isEmpty()) return range.start;
      if (text == this.getTextRange(range)) return range.end;
      this.remove(range);
      var end;
      return end = text ? this.insert(range.start, text) : range.start;
    }, this.applyDeltas = function (deltas) {
      for (var i = 0; deltas.length > i; i++) this.applyDelta(deltas[i]);
    }, this.revertDeltas = function (deltas) {
      for (var i = deltas.length - 1; i >= 0; i--) this.revertDelta(deltas[i]);
    }, this.applyDelta = function (delta, doNotValidate) {
      var isInsert = "insert" == delta.action;
      (isInsert ? 1 >= delta.lines.length && !delta.lines[0] : !Range.comparePoints(delta.start, delta.end)) || (isInsert && delta.lines.length > 2e4 && this.$splitAndapplyLargeDelta(delta, 2e4), applyDelta(this.$lines, delta, doNotValidate), this._signal("change", delta));
    }, this.$splitAndapplyLargeDelta = function (delta, MAX) {
      for (var lines = delta.lines, l = lines.length, row = delta.start.row, column = delta.start.column, from = 0, to = 0;;) {
        from = to, to += MAX - 1;
        var chunk = lines.slice(from, to);
        if (to > l) {
          delta.lines = chunk, delta.start.row = row + from, delta.start.column = column;
          break;
        }
        chunk.push(""), this.applyDelta({
          start: this.pos(row + from, column),
          end: this.pos(row + to, column = 0),
          action: delta.action,
          lines: chunk
        }, !0);
      }
    }, this.revertDelta = function (delta) {
      this.applyDelta({
        start: this.clonePos(delta.start),
        end: this.clonePos(delta.end),
        action: "insert" == delta.action ? "remove" : "insert",
        lines: delta.lines.slice()
      });
    }, this.indexToPosition = function (index, startRow) {
      for (var lines = this.$lines || this.getAllLines(), newlineLength = this.getNewLineCharacter().length, i = startRow || 0, l = lines.length; l > i; i++) if (index -= lines[i].length + newlineLength, 0 > index) return {
        row: i,
        column: index + lines[i].length + newlineLength
      };
      return {
        row: l - 1,
        column: lines[l - 1].length
      };
    }, this.positionToIndex = function (pos, startRow) {
      for (var lines = this.$lines || this.getAllLines(), newlineLength = this.getNewLineCharacter().length, index = 0, row = Math.min(pos.row, lines.length), i = startRow || 0; row > i; ++i) index += lines[i].length + newlineLength;
      return index + pos.column;
    };
  }).call(Document.prototype), exports.Document = Document;
}), ace.define("ace/lib/lang", ["require", "exports", "module"], function (acequire, exports) {
  "use strict";

  exports.last = function (a) {
    return a[a.length - 1];
  }, exports.stringReverse = function (string) {
    return string.split("").reverse().join("");
  }, exports.stringRepeat = function (string, count) {
    for (var result = ""; count > 0;) 1 & count && (result += string), (count >>= 1) && (string += string);
    return result;
  };
  var trimBeginRegexp = /^\s\s*/,
    trimEndRegexp = /\s\s*$/;
  exports.stringTrimLeft = function (string) {
    return string.replace(trimBeginRegexp, "");
  }, exports.stringTrimRight = function (string) {
    return string.replace(trimEndRegexp, "");
  }, exports.copyObject = function (obj) {
    var copy = {};
    for (var key in obj) copy[key] = obj[key];
    return copy;
  }, exports.copyArray = function (array) {
    for (var copy = [], i = 0, l = array.length; l > i; i++) copy[i] = array[i] && "object" == _typeof(array[i]) ? this.copyObject(array[i]) : array[i];
    return copy;
  }, exports.deepCopy = function deepCopy(obj) {
    if ("object" != _typeof(obj) || !obj) return obj;
    var copy;
    if (Array.isArray(obj)) {
      copy = [];
      for (var key = 0; obj.length > key; key++) copy[key] = deepCopy(obj[key]);
      return copy;
    }
    if ("[object Object]" !== Object.prototype.toString.call(obj)) return obj;
    copy = {};
    for (var key in obj) copy[key] = deepCopy(obj[key]);
    return copy;
  }, exports.arrayToMap = function (arr) {
    for (var map = {}, i = 0; arr.length > i; i++) map[arr[i]] = 1;
    return map;
  }, exports.createMap = function (props) {
    var map = Object.create(null);
    for (var i in props) map[i] = props[i];
    return map;
  }, exports.arrayRemove = function (array, value) {
    for (var i = 0; array.length >= i; i++) value === array[i] && array.splice(i, 1);
  }, exports.escapeRegExp = function (str) {
    return str.replace(/([.*+?^${}()|[\]\/\\])/g, "\\$1");
  }, exports.escapeHTML = function (str) {
    return str.replace(/&/g, "&#38;").replace(/"/g, "&#34;").replace(/'/g, "&#39;").replace(/</g, "&#60;");
  }, exports.getMatchOffsets = function (string, regExp) {
    var matches = [];
    return string.replace(regExp, function (str) {
      matches.push({
        offset: arguments[arguments.length - 2],
        length: str.length
      });
    }), matches;
  }, exports.deferredCall = function (fcn) {
    var timer = null,
      callback = function callback() {
        timer = null, fcn();
      },
      deferred = function deferred(timeout) {
        return deferred.cancel(), timer = setTimeout(callback, timeout || 0), deferred;
      };
    return deferred.schedule = deferred, deferred.call = function () {
      return this.cancel(), fcn(), deferred;
    }, deferred.cancel = function () {
      return clearTimeout(timer), timer = null, deferred;
    }, deferred.isPending = function () {
      return timer;
    }, deferred;
  }, exports.delayedCall = function (fcn, defaultTimeout) {
    var timer = null,
      callback = function callback() {
        timer = null, fcn();
      },
      _self = function _self(timeout) {
        null == timer && (timer = setTimeout(callback, timeout || defaultTimeout));
      };
    return _self.delay = function (timeout) {
      timer && clearTimeout(timer), timer = setTimeout(callback, timeout || defaultTimeout);
    }, _self.schedule = _self, _self.call = function () {
      this.cancel(), fcn();
    }, _self.cancel = function () {
      timer && clearTimeout(timer), timer = null;
    }, _self.isPending = function () {
      return timer;
    }, _self;
  };
}), ace.define("ace/worker/mirror", ["require", "exports", "module", "ace/range", "ace/document", "ace/lib/lang"], function (acequire, exports) {
  "use strict";

  acequire("../range").Range;
  var Document = acequire("../document").Document,
    lang = acequire("../lib/lang"),
    Mirror = exports.Mirror = function (sender) {
      this.sender = sender;
      var doc = this.doc = new Document(""),
        deferredUpdate = this.deferredUpdate = lang.delayedCall(this.onUpdate.bind(this)),
        _self = this;
      sender.on("change", function (e) {
        var data = e.data;
        if (data[0].start) doc.applyDeltas(data);else for (var i = 0; data.length > i; i += 2) {
          if (Array.isArray(data[i + 1])) var d = {
            action: "insert",
            start: data[i],
            lines: data[i + 1]
          };else var d = {
            action: "remove",
            start: data[i],
            end: data[i + 1]
          };
          doc.applyDelta(d, !0);
        }
        return _self.$timeout ? deferredUpdate.schedule(_self.$timeout) : (_self.onUpdate(), void 0);
      });
    };
  (function () {
    this.$timeout = 500, this.setTimeout = function (timeout) {
      this.$timeout = timeout;
    }, this.setValue = function (value) {
      this.doc.setValue(value), this.deferredUpdate.schedule(this.$timeout);
    }, this.getValue = function (callbackId) {
      this.sender.callback(this.doc.getValue(), callbackId);
    }, this.onUpdate = function () {}, this.isPending = function () {
      return this.deferredUpdate.isPending();
    };
  }).call(Mirror.prototype);
}), ace.define("ace/mode/json/json_parse", ["require", "exports", "module"], function () {
  "use strict";

  var at,
    ch,
    text,
    value,
    escapee = {
      '"': '"',
      "\\": "\\",
      "/": "/",
      b: "\b",
      f: "\f",
      n: "\n",
      r: "\r",
      t: "	"
    },
    error = function error(m) {
      throw {
        name: "SyntaxError",
        message: m,
        at: at,
        text: text
      };
    },
    reset = function reset(newAt) {
      ch = text.charAt(newAt);
      at = newAt + 1;
    },
    next = function next(c) {
      return c && c !== ch && error("Expected '" + c + "' instead of '" + ch + "'"), ch = text.charAt(at), at += 1, ch;
    },
    nextUpTo = function nextUpTo(upTo, errorMessage) {
      var currentAt = at,
        i = text.indexOf(upTo, currentAt);
      if (i < 0) {
        error(errorMessage || 'Expected \'' + upTo + '\'');
      }
      reset(i + upTo.length);
      return text.substring(currentAt, i);
    },
    peek = function peek(c) {
      return text.substr(at, c.length) === c; // nocommit - double check
    },
    number = function number() {
      var number,
        string = "";
      for ("-" === ch && (string = "-", next("-")); ch >= "0" && "9" >= ch;) string += ch, next();
      if ("." === ch) for (string += "."; next() && ch >= "0" && "9" >= ch;) string += ch;
      if ("e" === ch || "E" === ch) for (string += ch, next(), ("-" === ch || "+" === ch) && (string += ch, next()); ch >= "0" && "9" >= ch;) string += ch, next();
      return number = +string, isNaN(number) ? (error("Bad number"), void 0) : number;
    },
    string = function string() {
      var hex,
        i,
        uffff,
        string = "";
      if ('"' === ch) {
        if (peek('""')) {
          // literal
          next('"');
          next('"');
          return nextUpTo('"""', 'failed to find closing \'"""\'');
        } else {
          for (; next();) {
            if ('"' === ch) return next(), string;
            if ("\\" === ch) {
              if (next(), "u" === ch) {
                for (uffff = 0, i = 0; 4 > i && (hex = parseInt(next(), 16), isFinite(hex)); i += 1) uffff = 16 * uffff + hex;
                string += String.fromCharCode(uffff);
              } else {
                if ("string" != typeof escapee[ch]) break;
                string += escapee[ch];
              }
            } else string += ch;
          }
        }
      }
      error("Bad string");
    },
    white = function white() {
      for (; ch && " " >= ch;) next();
    },
    word = function word() {
      switch (ch) {
        case "t":
          return next("t"), next("r"), next("u"), next("e"), !0;
        case "f":
          return next("f"), next("a"), next("l"), next("s"), next("e"), !1;
        case "n":
          return next("n"), next("u"), next("l"), next("l"), null;
      }
      error("Unexpected '" + ch + "'");
    },
    array = function array() {
      var array = [];
      if ("[" === ch) {
        if (next("["), white(), "]" === ch) return next("]"), array;
        for (; ch;) {
          if (array.push(value()), white(), "]" === ch) return next("]"), array;
          next(","), white();
        }
      }
      error("Bad array");
    },
    object = function object() {
      var key,
        object = {};
      if ("{" === ch) {
        if (next("{"), white(), "}" === ch) return next("}"), object;
        for (; ch;) {
          if (key = string(), white(), next(":"), Object.hasOwnProperty.call(object, key) && error('Duplicate key "' + key + '"'), object[key] = value(), white(), "}" === ch) return next("}"), object;
          next(","), white();
        }
      }
      error("Bad object");
    };
  return value = function value() {
    switch (white(), ch) {
      case "{":
        return object();
      case "[":
        return array();
      case '"':
        return string();
      case "-":
        return number();
      default:
        return ch >= "0" && "9" >= ch ? number() : word();
    }
  }, function (source, reviver) {
    var result;
    return text = source, at = 0, ch = " ", result = value(), white(), ch && error("Syntax error"), "function" == typeof reviver ? function walk(holder, key) {
      var k,
        v,
        value = holder[key];
      if (value && "object" == _typeof(value)) for (k in value) Object.hasOwnProperty.call(value, k) && (v = walk(value, k), void 0 !== v ? value[k] = v : delete value[k]);
      return reviver.call(holder, key, value);
    }({
      "": result
    }, "") : result;
  };
}), ace.define("ace/mode/json_worker", ["require", "exports", "module", "ace/lib/oop", "ace/worker/mirror", "ace/mode/json/json_parse"], function (acequire, exports) {
  "use strict";

  var oop = acequire("../lib/oop"),
    Mirror = acequire("../worker/mirror").Mirror,
    parse = acequire("./json/json_parse"),
    JsonWorker = exports.JsonWorker = function (sender) {
      Mirror.call(this, sender), this.setTimeout(200);
    };
  oop.inherits(JsonWorker, Mirror), function () {
    this.onUpdate = function () {
      var value = this.doc.getValue(),
        errors = [];
      try {
        value && parse(value);
      } catch (e) {
        var pos = this.doc.indexToPosition(e.at - 1);
        errors.push({
          row: pos.row,
          column: pos.column,
          text: e.message,
          type: "error"
        });
      }
      this.sender.emit("annotate", errors);
    };
  }.call(JsonWorker.prototype);
}), ace.define("ace/lib/es5-shim", ["require", "exports", "module"], function () {
  function Empty() {}
  function doesDefinePropertyWork(object) {
    try {
      return Object.defineProperty(object, "sentinel", {}), "sentinel" in object;
    } catch (exception) {}
  }
  function toInteger(n) {
    return n = +n, n !== n ? n = 0 : 0 !== n && n !== 1 / 0 && n !== -(1 / 0) && (n = (n > 0 || -1) * Math.floor(Math.abs(n))), n;
  }
  Function.prototype.bind || (Function.prototype.bind = function (that) {
    var target = this;
    if ("function" != typeof target) throw new TypeError("Function.prototype.bind called on incompatible " + target);
    var args = slice.call(arguments, 1),
      bound = function bound() {
        if (this instanceof bound) {
          var result = target.apply(this, args.concat(slice.call(arguments)));
          return Object(result) === result ? result : this;
        }
        return target.apply(that, args.concat(slice.call(arguments)));
      };
    return target.prototype && (Empty.prototype = target.prototype, bound.prototype = new Empty(), Empty.prototype = null), bound;
  });
  var defineGetter,
    defineSetter,
    lookupGetter,
    lookupSetter,
    supportsAccessors,
    call = Function.prototype.call,
    prototypeOfArray = Array.prototype,
    prototypeOfObject = Object.prototype,
    slice = prototypeOfArray.slice,
    _toString = call.bind(prototypeOfObject.toString),
    owns = call.bind(prototypeOfObject.hasOwnProperty);
  if ((supportsAccessors = owns(prototypeOfObject, "__defineGetter__")) && (defineGetter = call.bind(prototypeOfObject.__defineGetter__), defineSetter = call.bind(prototypeOfObject.__defineSetter__), lookupGetter = call.bind(prototypeOfObject.__lookupGetter__), lookupSetter = call.bind(prototypeOfObject.__lookupSetter__)), 2 != [1, 2].splice(0).length) if (function () {
    function makeArray(l) {
      var a = Array(l + 2);
      return a[0] = a[1] = 0, a;
    }
    var lengthBefore,
      array = [];
    return array.splice.apply(array, makeArray(20)), array.splice.apply(array, makeArray(26)), lengthBefore = array.length, array.splice(5, 0, "XXX"), lengthBefore + 1 == array.length, lengthBefore + 1 == array.length ? !0 : void 0;
  }()) {
    var array_splice = Array.prototype.splice;
    Array.prototype.splice = function (start, deleteCount) {
      return arguments.length ? array_splice.apply(this, [void 0 === start ? 0 : start, void 0 === deleteCount ? this.length - start : deleteCount].concat(slice.call(arguments, 2))) : [];
    };
  } else Array.prototype.splice = function (pos, removeCount) {
    var length = this.length;
    pos > 0 ? pos > length && (pos = length) : void 0 == pos ? pos = 0 : 0 > pos && (pos = Math.max(length + pos, 0)), length > pos + removeCount || (removeCount = length - pos);
    var removed = this.slice(pos, pos + removeCount),
      insert = slice.call(arguments, 2),
      add = insert.length;
    if (pos === length) add && this.push.apply(this, insert);else {
      var remove = Math.min(removeCount, length - pos),
        tailOldPos = pos + remove,
        tailNewPos = tailOldPos + add - remove,
        tailCount = length - tailOldPos,
        lengthAfterRemove = length - remove;
      if (tailOldPos > tailNewPos) for (var i = 0; tailCount > i; ++i) this[tailNewPos + i] = this[tailOldPos + i];else if (tailNewPos > tailOldPos) for (i = tailCount; i--;) this[tailNewPos + i] = this[tailOldPos + i];
      if (add && pos === lengthAfterRemove) this.length = lengthAfterRemove, this.push.apply(this, insert);else for (this.length = lengthAfterRemove + add, i = 0; add > i; ++i) this[pos + i] = insert[i];
    }
    return removed;
  };
  Array.isArray || (Array.isArray = function (obj) {
    return "[object Array]" == _toString(obj);
  });
  var boxedString = Object("a"),
    splitString = "a" != boxedString[0] || !(0 in boxedString);
  if (Array.prototype.forEach || (Array.prototype.forEach = function (fun) {
    var object = toObject(this),
      self = splitString && "[object String]" == _toString(this) ? this.split("") : object,
      thisp = arguments[1],
      i = -1,
      length = self.length >>> 0;
    if ("[object Function]" != _toString(fun)) throw new TypeError();
    for (; length > ++i;) i in self && fun.call(thisp, self[i], i, object);
  }), Array.prototype.map || (Array.prototype.map = function (fun) {
    var object = toObject(this),
      self = splitString && "[object String]" == _toString(this) ? this.split("") : object,
      length = self.length >>> 0,
      result = Array(length),
      thisp = arguments[1];
    if ("[object Function]" != _toString(fun)) throw new TypeError(fun + " is not a function");
    for (var i = 0; length > i; i++) i in self && (result[i] = fun.call(thisp, self[i], i, object));
    return result;
  }), Array.prototype.filter || (Array.prototype.filter = function (fun) {
    var value,
      object = toObject(this),
      self = splitString && "[object String]" == _toString(this) ? this.split("") : object,
      length = self.length >>> 0,
      result = [],
      thisp = arguments[1];
    if ("[object Function]" != _toString(fun)) throw new TypeError(fun + " is not a function");
    for (var i = 0; length > i; i++) i in self && (value = self[i], fun.call(thisp, value, i, object) && result.push(value));
    return result;
  }), Array.prototype.every || (Array.prototype.every = function (fun) {
    var object = toObject(this),
      self = splitString && "[object String]" == _toString(this) ? this.split("") : object,
      length = self.length >>> 0,
      thisp = arguments[1];
    if ("[object Function]" != _toString(fun)) throw new TypeError(fun + " is not a function");
    for (var i = 0; length > i; i++) if (i in self && !fun.call(thisp, self[i], i, object)) return !1;
    return !0;
  }), Array.prototype.some || (Array.prototype.some = function (fun) {
    var object = toObject(this),
      self = splitString && "[object String]" == _toString(this) ? this.split("") : object,
      length = self.length >>> 0,
      thisp = arguments[1];
    if ("[object Function]" != _toString(fun)) throw new TypeError(fun + " is not a function");
    for (var i = 0; length > i; i++) if (i in self && fun.call(thisp, self[i], i, object)) return !0;
    return !1;
  }), Array.prototype.reduce || (Array.prototype.reduce = function (fun) {
    var object = toObject(this),
      self = splitString && "[object String]" == _toString(this) ? this.split("") : object,
      length = self.length >>> 0;
    if ("[object Function]" != _toString(fun)) throw new TypeError(fun + " is not a function");
    if (!length && 1 == arguments.length) throw new TypeError("reduce of empty array with no initial value");
    var result,
      i = 0;
    if (arguments.length >= 2) result = arguments[1];else for (;;) {
      if (i in self) {
        result = self[i++];
        break;
      }
      if (++i >= length) throw new TypeError("reduce of empty array with no initial value");
    }
    for (; length > i; i++) i in self && (result = fun.call(void 0, result, self[i], i, object));
    return result;
  }), Array.prototype.reduceRight || (Array.prototype.reduceRight = function (fun) {
    var object = toObject(this),
      self = splitString && "[object String]" == _toString(this) ? this.split("") : object,
      length = self.length >>> 0;
    if ("[object Function]" != _toString(fun)) throw new TypeError(fun + " is not a function");
    if (!length && 1 == arguments.length) throw new TypeError("reduceRight of empty array with no initial value");
    var result,
      i = length - 1;
    if (arguments.length >= 2) result = arguments[1];else for (;;) {
      if (i in self) {
        result = self[i--];
        break;
      }
      if (0 > --i) throw new TypeError("reduceRight of empty array with no initial value");
    }
    do i in this && (result = fun.call(void 0, result, self[i], i, object)); while (i--);
    return result;
  }), Array.prototype.indexOf && -1 == [0, 1].indexOf(1, 2) || (Array.prototype.indexOf = function (sought) {
    var self = splitString && "[object String]" == _toString(this) ? this.split("") : toObject(this),
      length = self.length >>> 0;
    if (!length) return -1;
    var i = 0;
    for (arguments.length > 1 && (i = toInteger(arguments[1])), i = i >= 0 ? i : Math.max(0, length + i); length > i; i++) if (i in self && self[i] === sought) return i;
    return -1;
  }), Array.prototype.lastIndexOf && -1 == [0, 1].lastIndexOf(0, -3) || (Array.prototype.lastIndexOf = function (sought) {
    var self = splitString && "[object String]" == _toString(this) ? this.split("") : toObject(this),
      length = self.length >>> 0;
    if (!length) return -1;
    var i = length - 1;
    for (arguments.length > 1 && (i = Math.min(i, toInteger(arguments[1]))), i = i >= 0 ? i : length - Math.abs(i); i >= 0; i--) if (i in self && sought === self[i]) return i;
    return -1;
  }), Object.getPrototypeOf || (Object.getPrototypeOf = function (object) {
    return object.__proto__ || (object.constructor ? object.constructor.prototype : prototypeOfObject);
  }), !Object.getOwnPropertyDescriptor) {
    var ERR_NON_OBJECT = "Object.getOwnPropertyDescriptor called on a non-object: ";
    Object.getOwnPropertyDescriptor = function (object, property) {
      if ("object" != _typeof(object) && "function" != typeof object || null === object) throw new TypeError(ERR_NON_OBJECT + object);
      if (owns(object, property)) {
        var descriptor, getter, setter;
        if (descriptor = {
          enumerable: !0,
          configurable: !0
        }, supportsAccessors) {
          var prototype = object.__proto__;
          object.__proto__ = prototypeOfObject;
          var getter = lookupGetter(object, property),
            setter = lookupSetter(object, property);
          if (object.__proto__ = prototype, getter || setter) return getter && (descriptor.get = getter), setter && (descriptor.set = setter), descriptor;
        }
        return descriptor.value = object[property], descriptor;
      }
    };
  }
  if (Object.getOwnPropertyNames || (Object.getOwnPropertyNames = function (object) {
    return Object.keys(object);
  }), !Object.create) {
    var createEmpty;
    createEmpty = null === Object.prototype.__proto__ ? function () {
      return {
        __proto__: null
      };
    } : function () {
      var empty = {};
      for (var i in empty) empty[i] = null;
      return empty.constructor = empty.hasOwnProperty = empty.propertyIsEnumerable = empty.isPrototypeOf = empty.toLocaleString = empty.toString = empty.valueOf = empty.__proto__ = null, empty;
    }, Object.create = function (prototype, properties) {
      var object;
      if (null === prototype) object = createEmpty();else {
        if ("object" != _typeof(prototype)) throw new TypeError("typeof prototype[" + _typeof(prototype) + "] != 'object'");
        var Type = function Type() {};
        Type.prototype = prototype, object = new Type(), object.__proto__ = prototype;
      }
      return void 0 !== properties && Object.defineProperties(object, properties), object;
    };
  }
  if (Object.defineProperty) {
    var definePropertyWorksOnObject = doesDefinePropertyWork({}),
      definePropertyWorksOnDom = "undefined" == typeof document || doesDefinePropertyWork(document.createElement("div"));
    if (!definePropertyWorksOnObject || !definePropertyWorksOnDom) var definePropertyFallback = Object.defineProperty;
  }
  if (!Object.defineProperty || definePropertyFallback) {
    var ERR_NON_OBJECT_DESCRIPTOR = "Property description must be an object: ",
      ERR_NON_OBJECT_TARGET = "Object.defineProperty called on non-object: ",
      ERR_ACCESSORS_NOT_SUPPORTED = "getters & setters can not be defined on this javascript engine";
    Object.defineProperty = function (object, property, descriptor) {
      if ("object" != _typeof(object) && "function" != typeof object || null === object) throw new TypeError(ERR_NON_OBJECT_TARGET + object);
      if ("object" != _typeof(descriptor) && "function" != typeof descriptor || null === descriptor) throw new TypeError(ERR_NON_OBJECT_DESCRIPTOR + descriptor);
      if (definePropertyFallback) try {
        return definePropertyFallback.call(Object, object, property, descriptor);
      } catch (exception) {}
      if (owns(descriptor, "value")) {
        if (supportsAccessors && (lookupGetter(object, property) || lookupSetter(object, property))) {
          var prototype = object.__proto__;
          object.__proto__ = prototypeOfObject, delete object[property], object[property] = descriptor.value, object.__proto__ = prototype;
        } else object[property] = descriptor.value;
      } else {
        if (!supportsAccessors) throw new TypeError(ERR_ACCESSORS_NOT_SUPPORTED);
        owns(descriptor, "get") && defineGetter(object, property, descriptor.get), owns(descriptor, "set") && defineSetter(object, property, descriptor.set);
      }
      return object;
    };
  }
  Object.defineProperties || (Object.defineProperties = function (object, properties) {
    for (var property in properties) owns(properties, property) && Object.defineProperty(object, property, properties[property]);
    return object;
  }), Object.seal || (Object.seal = function (object) {
    return object;
  }), Object.freeze || (Object.freeze = function (object) {
    return object;
  });
  try {
    Object.freeze(function () {});
  } catch (exception) {
    Object.freeze = function (freezeObject) {
      return function (object) {
        return "function" == typeof object ? object : freezeObject(object);
      };
    }(Object.freeze);
  }
  if (Object.preventExtensions || (Object.preventExtensions = function (object) {
    return object;
  }), Object.isSealed || (Object.isSealed = function () {
    return !1;
  }), Object.isFrozen || (Object.isFrozen = function () {
    return !1;
  }), Object.isExtensible || (Object.isExtensible = function (object) {
    if (Object(object) === object) throw new TypeError();
    for (var name = ""; owns(object, name);) name += "?";
    object[name] = !0;
    var returnValue = owns(object, name);
    return delete object[name], returnValue;
  }), !Object.keys) {
    var hasDontEnumBug = !0,
      dontEnums = ["toString", "toLocaleString", "valueOf", "hasOwnProperty", "isPrototypeOf", "propertyIsEnumerable", "constructor"],
      dontEnumsLength = dontEnums.length;
    for (var key in {
      toString: null
    }) hasDontEnumBug = !1;
    Object.keys = function (object) {
      if ("object" != _typeof(object) && "function" != typeof object || null === object) throw new TypeError("Object.keys called on a non-object");
      var keys = [];
      for (var name in object) owns(object, name) && keys.push(name);
      if (hasDontEnumBug) for (var i = 0, ii = dontEnumsLength; ii > i; i++) {
        var dontEnum = dontEnums[i];
        owns(object, dontEnum) && keys.push(dontEnum);
      }
      return keys;
    };
  }
  Date.now || (Date.now = function () {
    return new Date().getTime();
  });
  var ws = "\t\n\x0B\f\r \xA0\u1680\u180E\u2000\u2001\u2002\u2003\u2004\u2005\u2006\u2007\u2008\u2009\u200A\u202F\u205F\u3000\u2028\u2029\uFEFF";
  if (!String.prototype.trim || ws.trim()) {
    ws = "[" + ws + "]";
    var trimBeginRegexp = RegExp("^" + ws + ws + "*"),
      trimEndRegexp = RegExp(ws + ws + "*$");
    String.prototype.trim = function () {
      return (this + "").replace(trimBeginRegexp, "").replace(trimEndRegexp, "");
    };
  }
  var toObject = function toObject(o) {
    if (null == o) throw new TypeError("can't convert " + o + " to object");
    return Object(o);
  };
});
//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJuYW1lcyI6WyJfdHlwZW9mIiwibyIsIlN5bWJvbCIsIml0ZXJhdG9yIiwiY29uc3RydWN0b3IiLCJwcm90b3R5cGUiLCJ3aW5kb3ciLCJyZXNvbHZlTW9kdWxlSWQiLCJpZCIsInBhdGhzIiwidGVzdFBhdGgiLCJ0YWlsIiwiYWxpYXMiLCJsb2NhdGlvbiIsInJlcGxhY2UiLCJtYWluIiwibmFtZSIsImkiLCJsYXN0SW5kZXhPZiIsInN1YnN0ciIsInNsaWNlIiwiZG9jdW1lbnQiLCJhY2VxdWlyZSIsImRlZmluZSIsImNvbnNvbGUiLCJtc2dzIiwiQXJyYXkiLCJjYWxsIiwiYXJndW1lbnRzIiwicG9zdE1lc3NhZ2UiLCJ0eXBlIiwiZGF0YSIsImVycm9yIiwid2FybiIsImxvZyIsInRyYWNlIiwiYWNlIiwib25lcnJvciIsIm1lc3NhZ2UiLCJmaWxlIiwibGluZSIsImNvbCIsImVyciIsInN0YWNrIiwibm9ybWFsaXplTW9kdWxlIiwicGFyZW50SWQiLCJtb2R1bGVOYW1lIiwiaW5kZXhPZiIsImNodW5rcyIsInNwbGl0IiwiY2hhckF0IiwiYmFzZSIsImpvaW4iLCJwcmV2aW91cyIsIkVycm9yIiwibW9kdWxlIiwibW9kdWxlcyIsImluaXRpYWxpemVkIiwiZXhwb3J0cyIsImZhY3RvcnkiLCJ0bG5zIiwicGF0aCIsImltcG9ydFNjcmlwdHMiLCJkZXBzIiwibGVuZ3RoIiwicmVxIiwiY2hpbGRJZCIsInJldHVybkV4cG9ydHMiLCJhcHBseSIsIm1hcCIsImRlcCIsImFtZCIsImluaXRCYXNlVXJscyIsInRvcExldmVsTmFtZXNwYWNlcyIsImluaXRTZW5kZXIiLCJFdmVudEVtaXR0ZXIiLCJvb3AiLCJTZW5kZXIiLCJpbXBsZW1lbnQiLCJjYWxsYmFjayIsImNhbGxiYWNrSWQiLCJlbWl0Iiwic2VuZGVyIiwib25tZXNzYWdlIiwiZSIsIm1zZyIsImV2ZW50IiwiX3NpZ25hbCIsImNvbW1hbmQiLCJhcmdzIiwiaW5pdCIsImNsYXp6IiwiY2xhc3NuYW1lIiwiaW5oZXJpdHMiLCJjdG9yIiwic3VwZXJDdG9yIiwic3VwZXJfIiwiT2JqZWN0IiwiY3JlYXRlIiwidmFsdWUiLCJlbnVtZXJhYmxlIiwid3JpdGFibGUiLCJjb25maWd1cmFibGUiLCJtaXhpbiIsIm9iaiIsImtleSIsInByb3RvIiwiY29tcGFyZVBvaW50cyIsInAxIiwicDIiLCJyb3ciLCJjb2x1bW4iLCJSYW5nZSIsInN0YXJ0Um93Iiwic3RhcnRDb2x1bW4iLCJlbmRSb3ciLCJlbmRDb2x1bW4iLCJzdGFydCIsImVuZCIsImlzRXF1YWwiLCJyYW5nZSIsInRvU3RyaW5nIiwiY29udGFpbnMiLCJjb21wYXJlIiwiY29tcGFyZVJhbmdlIiwiY21wIiwiY29tcGFyZVBvaW50IiwicCIsImNvbnRhaW5zUmFuZ2UiLCJpbnRlcnNlY3RzIiwiaXNFbmQiLCJpc1N0YXJ0Iiwic2V0U3RhcnQiLCJzZXRFbmQiLCJpbnNpZGUiLCJpbnNpZGVTdGFydCIsImluc2lkZUVuZCIsImlzTXVsdGlMaW5lIiwiY29tcGFyZVN0YXJ0IiwiY29tcGFyZUVuZCIsImNvbXBhcmVJbnNpZGUiLCJjbGlwUm93cyIsImZpcnN0Um93IiwibGFzdFJvdyIsImZyb21Qb2ludHMiLCJleHRlbmQiLCJpc0VtcHR5IiwiY2xvbmUiLCJjb2xsYXBzZVJvd3MiLCJNYXRoIiwibWF4IiwidG9TY3JlZW5SYW5nZSIsInNlc3Npb24iLCJzY3JlZW5Qb3NTdGFydCIsImRvY3VtZW50VG9TY3JlZW5Qb3NpdGlvbiIsInNjcmVlblBvc0VuZCIsIm1vdmVCeSIsImFwcGx5RGVsdGEiLCJkb2NMaW5lcyIsImRlbHRhIiwiYWN0aW9uIiwibGluZXMiLCJzdWJzdHJpbmciLCJjb25jYXQiLCJzcGxpY2UiLCJzdG9wUHJvcGFnYXRpb24iLCJwcm9wYWdhdGlvblN0b3BwZWQiLCJwcmV2ZW50RGVmYXVsdCIsImRlZmF1bHRQcmV2ZW50ZWQiLCJfZW1pdCIsIl9kaXNwYXRjaEV2ZW50IiwiZXZlbnROYW1lIiwiX2V2ZW50UmVnaXN0cnkiLCJfZGVmYXVsdEhhbmRsZXJzIiwibGlzdGVuZXJzIiwiZGVmYXVsdEhhbmRsZXIiLCJvbmNlIiwiX3NlbGYiLCJhZGRFdmVudExpc3RlbmVyIiwibmV3Q2FsbGJhY2siLCJyZW1vdmVFdmVudExpc3RlbmVyIiwic2V0RGVmYXVsdEhhbmRsZXIiLCJoYW5kbGVycyIsIl9kaXNhYmxlZF8iLCJvbGQiLCJkaXNhYmxlZCIsInB1c2giLCJyZW1vdmVEZWZhdWx0SGFuZGxlciIsInBvcCIsIm9uIiwiY2FwdHVyaW5nIiwib2ZmIiwicmVtb3ZlTGlzdGVuZXIiLCJpbmRleCIsInJlbW92ZUFsbExpc3RlbmVycyIsIkFuY2hvciIsImRvYyIsIiRvbkNoYW5nZSIsIm9uQ2hhbmdlIiwiYmluZCIsImF0dGFjaCIsInNldFBvc2l0aW9uIiwiJHBvaW50c0luT3JkZXIiLCJwb2ludDEiLCJwb2ludDIiLCJlcXVhbFBvaW50c0luT3JkZXIiLCJiQ29sSXNBZnRlciIsIiRnZXRUcmFuc2Zvcm1lZFBvaW50IiwicG9pbnQiLCJtb3ZlSWZFcXVhbCIsImRlbHRhSXNJbnNlcnQiLCJkZWx0YVJvd1NoaWZ0IiwiZGVsdGFDb2xTaGlmdCIsImRlbHRhU3RhcnQiLCJkZWx0YUVuZCIsImdldFBvc2l0aW9uIiwiJGNsaXBQb3NpdGlvblRvRG9jdW1lbnQiLCJnZXREb2N1bWVudCIsIiRpbnNlcnRSaWdodCIsIm5vQ2xpcCIsInBvcyIsImRldGFjaCIsImdldExlbmd0aCIsImdldExpbmUiLCJtaW4iLCJEb2N1bWVudCIsInRleHRPckxpbmVzIiwiJGxpbmVzIiwiaXNBcnJheSIsImluc2VydE1lcmdlZExpbmVzIiwiaW5zZXJ0Iiwic2V0VmFsdWUiLCJ0ZXh0IiwibGVuIiwicmVtb3ZlIiwiZ2V0VmFsdWUiLCJnZXRBbGxMaW5lcyIsImdldE5ld0xpbmVDaGFyYWN0ZXIiLCJjcmVhdGVBbmNob3IiLCIkc3BsaXQiLCIkZGV0ZWN0TmV3TGluZSIsIm1hdGNoIiwiJGF1dG9OZXdMaW5lIiwiJG5ld0xpbmVNb2RlIiwic2V0TmV3TGluZU1vZGUiLCJuZXdMaW5lTW9kZSIsImdldE5ld0xpbmVNb2RlIiwiaXNOZXdMaW5lIiwiZ2V0TGluZXMiLCJnZXRUZXh0UmFuZ2UiLCJnZXRMaW5lc0ZvclJhbmdlIiwibCIsImluc2VydExpbmVzIiwiaW5zZXJ0RnVsbExpbmVzIiwicmVtb3ZlTGluZXMiLCJyZW1vdmVGdWxsTGluZXMiLCJpbnNlcnROZXdMaW5lIiwicG9zaXRpb24iLCJpbnNlcnRJbkxpbmUiLCJjbGlwcGVkUG9zIiwiY2xvbmVQb3MiLCIkY2xpcFBvc2l0aW9uIiwicmVtb3ZlSW5MaW5lIiwiZGVsZXRlRmlyc3ROZXdMaW5lIiwiZGVsZXRlTGFzdE5ld0xpbmUiLCJzdGFydENvbCIsImVuZENvbCIsImRlbGV0ZWRMaW5lcyIsInJlbW92ZU5ld0xpbmUiLCJhcHBseURlbHRhcyIsImRlbHRhcyIsInJldmVydERlbHRhcyIsInJldmVydERlbHRhIiwiZG9Ob3RWYWxpZGF0ZSIsImlzSW5zZXJ0IiwiJHNwbGl0QW5kYXBwbHlMYXJnZURlbHRhIiwiTUFYIiwiZnJvbSIsInRvIiwiY2h1bmsiLCJpbmRleFRvUG9zaXRpb24iLCJuZXdsaW5lTGVuZ3RoIiwicG9zaXRpb25Ub0luZGV4IiwibGFzdCIsImEiLCJzdHJpbmdSZXZlcnNlIiwic3RyaW5nIiwicmV2ZXJzZSIsInN0cmluZ1JlcGVhdCIsImNvdW50IiwicmVzdWx0IiwidHJpbUJlZ2luUmVnZXhwIiwidHJpbUVuZFJlZ2V4cCIsInN0cmluZ1RyaW1MZWZ0Iiwic3RyaW5nVHJpbVJpZ2h0IiwiY29weU9iamVjdCIsImNvcHkiLCJjb3B5QXJyYXkiLCJhcnJheSIsImRlZXBDb3B5IiwiYXJyYXlUb01hcCIsImFyciIsImNyZWF0ZU1hcCIsInByb3BzIiwiYXJyYXlSZW1vdmUiLCJlc2NhcGVSZWdFeHAiLCJzdHIiLCJlc2NhcGVIVE1MIiwiZ2V0TWF0Y2hPZmZzZXRzIiwicmVnRXhwIiwibWF0Y2hlcyIsIm9mZnNldCIsImRlZmVycmVkQ2FsbCIsImZjbiIsInRpbWVyIiwiZGVmZXJyZWQiLCJ0aW1lb3V0IiwiY2FuY2VsIiwic2V0VGltZW91dCIsInNjaGVkdWxlIiwiY2xlYXJUaW1lb3V0IiwiaXNQZW5kaW5nIiwiZGVsYXllZENhbGwiLCJkZWZhdWx0VGltZW91dCIsImRlbGF5IiwibGFuZyIsIk1pcnJvciIsImRlZmVycmVkVXBkYXRlIiwib25VcGRhdGUiLCJkIiwiJHRpbWVvdXQiLCJhdCIsImNoIiwiZXNjYXBlZSIsImIiLCJmIiwibiIsInIiLCJ0IiwibSIsInJlc2V0IiwibmV3QXQiLCJuZXh0IiwiYyIsIm5leHRVcFRvIiwidXBUbyIsImVycm9yTWVzc2FnZSIsImN1cnJlbnRBdCIsInBlZWsiLCJudW1iZXIiLCJpc05hTiIsImhleCIsInVmZmZmIiwicGFyc2VJbnQiLCJpc0Zpbml0ZSIsIlN0cmluZyIsImZyb21DaGFyQ29kZSIsIndoaXRlIiwid29yZCIsIm9iamVjdCIsImhhc093blByb3BlcnR5Iiwic291cmNlIiwicmV2aXZlciIsIndhbGsiLCJob2xkZXIiLCJrIiwidiIsInBhcnNlIiwiSnNvbldvcmtlciIsImVycm9ycyIsIkVtcHR5IiwiZG9lc0RlZmluZVByb3BlcnR5V29yayIsImRlZmluZVByb3BlcnR5IiwiZXhjZXB0aW9uIiwidG9JbnRlZ2VyIiwiZmxvb3IiLCJhYnMiLCJGdW5jdGlvbiIsInRoYXQiLCJ0YXJnZXQiLCJUeXBlRXJyb3IiLCJib3VuZCIsImRlZmluZUdldHRlciIsImRlZmluZVNldHRlciIsImxvb2t1cEdldHRlciIsImxvb2t1cFNldHRlciIsInN1cHBvcnRzQWNjZXNzb3JzIiwicHJvdG90eXBlT2ZBcnJheSIsInByb3RvdHlwZU9mT2JqZWN0IiwiX3RvU3RyaW5nIiwib3ducyIsIl9fZGVmaW5lR2V0dGVyX18iLCJfX2RlZmluZVNldHRlcl9fIiwiX19sb29rdXBHZXR0ZXJfXyIsIl9fbG9va3VwU2V0dGVyX18iLCJtYWtlQXJyYXkiLCJsZW5ndGhCZWZvcmUiLCJhcnJheV9zcGxpY2UiLCJkZWxldGVDb3VudCIsInJlbW92ZUNvdW50IiwicmVtb3ZlZCIsImFkZCIsInRhaWxPbGRQb3MiLCJ0YWlsTmV3UG9zIiwidGFpbENvdW50IiwibGVuZ3RoQWZ0ZXJSZW1vdmUiLCJib3hlZFN0cmluZyIsInNwbGl0U3RyaW5nIiwiZm9yRWFjaCIsImZ1biIsInRvT2JqZWN0Iiwic2VsZiIsInRoaXNwIiwiZmlsdGVyIiwiZXZlcnkiLCJzb21lIiwicmVkdWNlIiwicmVkdWNlUmlnaHQiLCJzb3VnaHQiLCJnZXRQcm90b3R5cGVPZiIsIl9fcHJvdG9fXyIsImdldE93blByb3BlcnR5RGVzY3JpcHRvciIsIkVSUl9OT05fT0JKRUNUIiwicHJvcGVydHkiLCJkZXNjcmlwdG9yIiwiZ2V0dGVyIiwic2V0dGVyIiwiZ2V0Iiwic2V0IiwiZ2V0T3duUHJvcGVydHlOYW1lcyIsImtleXMiLCJjcmVhdGVFbXB0eSIsImVtcHR5IiwicHJvcGVydHlJc0VudW1lcmFibGUiLCJpc1Byb3RvdHlwZU9mIiwidG9Mb2NhbGVTdHJpbmciLCJ2YWx1ZU9mIiwicHJvcGVydGllcyIsIlR5cGUiLCJkZWZpbmVQcm9wZXJ0aWVzIiwiZGVmaW5lUHJvcGVydHlXb3Jrc09uT2JqZWN0IiwiZGVmaW5lUHJvcGVydHlXb3Jrc09uRG9tIiwiY3JlYXRlRWxlbWVudCIsImRlZmluZVByb3BlcnR5RmFsbGJhY2siLCJFUlJfTk9OX09CSkVDVF9ERVNDUklQVE9SIiwiRVJSX05PTl9PQkpFQ1RfVEFSR0VUIiwiRVJSX0FDQ0VTU09SU19OT1RfU1VQUE9SVEVEIiwic2VhbCIsImZyZWV6ZSIsImZyZWV6ZU9iamVjdCIsInByZXZlbnRFeHRlbnNpb25zIiwiaXNTZWFsZWQiLCJpc0Zyb3plbiIsImlzRXh0ZW5zaWJsZSIsInJldHVyblZhbHVlIiwiaGFzRG9udEVudW1CdWciLCJkb250RW51bXMiLCJkb250RW51bXNMZW5ndGgiLCJpaSIsImRvbnRFbnVtIiwiRGF0ZSIsIm5vdyIsImdldFRpbWUiLCJ3cyIsInRyaW0iLCJSZWdFeHAiXSwic291cmNlcyI6WyIuLi8uLi8uLi8uLi8uLi8uLi9zcmMvYWNlL21vZGVzL3hfanNvbi93b3JrZXIveF9qc29uLmFjZS53b3JrZXIuanMiXSwic291cmNlc0NvbnRlbnQiOlsiLypcbiAqIFNQRFgtTGljZW5zZS1JZGVudGlmaWVyOiBBcGFjaGUtMi4wXG4gKlxuICogVGhlIE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzIHJlcXVpcmUgY29udHJpYnV0aW9ucyBtYWRlIHRvXG4gKiB0aGlzIGZpbGUgYmUgbGljZW5zZWQgdW5kZXIgdGhlIEFwYWNoZS0yLjAgbGljZW5zZSBvciBhXG4gKiBjb21wYXRpYmxlIG9wZW4gc291cmNlIGxpY2Vuc2UuXG4gKlxuICogQW55IG1vZGlmaWNhdGlvbnMgQ29weXJpZ2h0IE9wZW5TZWFyY2ggQ29udHJpYnV0b3JzLiBTZWVcbiAqIEdpdEh1YiBoaXN0b3J5IGZvciBkZXRhaWxzLlxuICovXG5cbi8qXG4gKiBMaWNlbnNlZCB0byBFbGFzdGljc2VhcmNoIEIuVi4gdW5kZXIgb25lIG9yIG1vcmUgY29udHJpYnV0b3JcbiAqIGxpY2Vuc2UgYWdyZWVtZW50cy4gU2VlIHRoZSBOT1RJQ0UgZmlsZSBkaXN0cmlidXRlZCB3aXRoXG4gKiB0aGlzIHdvcmsgZm9yIGFkZGl0aW9uYWwgaW5mb3JtYXRpb24gcmVnYXJkaW5nIGNvcHlyaWdodFxuICogb3duZXJzaGlwLiBFbGFzdGljc2VhcmNoIEIuVi4gbGljZW5zZXMgdGhpcyBmaWxlIHRvIHlvdSB1bmRlclxuICogdGhlIEFwYWNoZSBMaWNlbnNlLCBWZXJzaW9uIDIuMCAodGhlIFwiTGljZW5zZVwiKTsgeW91IG1heVxuICogbm90IHVzZSB0aGlzIGZpbGUgZXhjZXB0IGluIGNvbXBsaWFuY2Ugd2l0aCB0aGUgTGljZW5zZS5cbiAqIFlvdSBtYXkgb2J0YWluIGEgY29weSBvZiB0aGUgTGljZW5zZSBhdFxuICpcbiAqICAgIGh0dHA6Ly93d3cuYXBhY2hlLm9yZy9saWNlbnNlcy9MSUNFTlNFLTIuMFxuICpcbiAqIFVubGVzcyByZXF1aXJlZCBieSBhcHBsaWNhYmxlIGxhdyBvciBhZ3JlZWQgdG8gaW4gd3JpdGluZyxcbiAqIHNvZnR3YXJlIGRpc3RyaWJ1dGVkIHVuZGVyIHRoZSBMaWNlbnNlIGlzIGRpc3RyaWJ1dGVkIG9uIGFuXG4gKiBcIkFTIElTXCIgQkFTSVMsIFdJVEhPVVQgV0FSUkFOVElFUyBPUiBDT05ESVRJT05TIE9GIEFOWVxuICogS0lORCwgZWl0aGVyIGV4cHJlc3Mgb3IgaW1wbGllZC4gIFNlZSB0aGUgTGljZW5zZSBmb3IgdGhlXG4gKiBzcGVjaWZpYyBsYW5ndWFnZSBnb3Zlcm5pbmcgcGVybWlzc2lvbnMgYW5kIGxpbWl0YXRpb25zXG4gKiB1bmRlciB0aGUgTGljZW5zZS5cbiAqL1xuXG4vKiBAbm90aWNlXG4gKlxuICogVGhpcyBwcm9kdWN0IGluY2x1ZGVzIGNvZGUgdGhhdCBpcyBiYXNlZCBvbiBBY2UgZWRpdG9yLCB3aGljaCB3YXMgYXZhaWxhYmxlXG4gKiB1bmRlciBhIFwiQlNEXCIgbGljZW5zZS5cbiAqXG4gKiBEaXN0cmlidXRlZCB1bmRlciB0aGUgQlNEIGxpY2Vuc2U6XG4gKlxuICogQ29weXJpZ2h0IChjKSAyMDEwLCBBamF4Lm9yZyBCLlYuXG4gKiBBbGwgcmlnaHRzIHJlc2VydmVkLlxuICpcbiAqIFJlZGlzdHJpYnV0aW9uIGFuZCB1c2UgaW4gc291cmNlIGFuZCBiaW5hcnkgZm9ybXMsIHdpdGggb3Igd2l0aG91dFxuICogbW9kaWZpY2F0aW9uLCBhcmUgcGVybWl0dGVkIHByb3ZpZGVkIHRoYXQgdGhlIGZvbGxvd2luZyBjb25kaXRpb25zIGFyZSBtZXQ6XG4gKiAgICAgKiBSZWRpc3RyaWJ1dGlvbnMgb2Ygc291cmNlIGNvZGUgbXVzdCByZXRhaW4gdGhlIGFib3ZlIGNvcHlyaWdodFxuICogICAgICAgbm90aWNlLCB0aGlzIGxpc3Qgb2YgY29uZGl0aW9ucyBhbmQgdGhlIGZvbGxvd2luZyBkaXNjbGFpbWVyLlxuICogICAgICogUmVkaXN0cmlidXRpb25zIGluIGJpbmFyeSBmb3JtIG11c3QgcmVwcm9kdWNlIHRoZSBhYm92ZSBjb3B5cmlnaHRcbiAqICAgICAgIG5vdGljZSwgdGhpcyBsaXN0IG9mIGNvbmRpdGlvbnMgYW5kIHRoZSBmb2xsb3dpbmcgZGlzY2xhaW1lciBpbiB0aGVcbiAqICAgICAgIGRvY3VtZW50YXRpb24gYW5kL29yIG90aGVyIG1hdGVyaWFscyBwcm92aWRlZCB3aXRoIHRoZSBkaXN0cmlidXRpb24uXG4gKiAgICAgKiBOZWl0aGVyIHRoZSBuYW1lIG9mIEFqYXgub3JnIEIuVi4gbm9yIHRoZVxuICogICAgICAgbmFtZXMgb2YgaXRzIGNvbnRyaWJ1dG9ycyBtYXkgYmUgdXNlZCB0byBlbmRvcnNlIG9yIHByb21vdGUgcHJvZHVjdHNcbiAqICAgICAgIGRlcml2ZWQgZnJvbSB0aGlzIHNvZnR3YXJlIHdpdGhvdXQgc3BlY2lmaWMgcHJpb3Igd3JpdHRlbiBwZXJtaXNzaW9uLlxuICpcbiAqIFRISVMgU09GVFdBUkUgSVMgUFJPVklERUQgQlkgVEhFIENPUFlSSUdIVCBIT0xERVJTIEFORCBDT05UUklCVVRPUlMgXCJBUyBJU1wiIEFORFxuICogQU5ZIEVYUFJFU1MgT1IgSU1QTElFRCBXQVJSQU5USUVTLCBJTkNMVURJTkcsIEJVVCBOT1QgTElNSVRFRCBUTywgVEhFIElNUExJRURcbiAqIFdBUlJBTlRJRVMgT0YgTUVSQ0hBTlRBQklMSVRZIEFORCBGSVRORVNTIEZPUiBBIFBBUlRJQ1VMQVIgUFVSUE9TRSBBUkVcbiAqIERJU0NMQUlNRUQuIElOIE5PIEVWRU5UIFNIQUxMIEFKQVguT1JHIEIuVi4gQkUgTElBQkxFIEZPUiBBTllcbiAqIERJUkVDVCwgSU5ESVJFQ1QsIElOQ0lERU5UQUwsIFNQRUNJQUwsIEVYRU1QTEFSWSwgT1IgQ09OU0VRVUVOVElBTCBEQU1BR0VTXG4gKiAoSU5DTFVESU5HLCBCVVQgTk9UIExJTUlURUQgVE8sIFBST0NVUkVNRU5UIE9GIFNVQlNUSVRVVEUgR09PRFMgT1IgU0VSVklDRVM7XG4gKiBMT1NTIE9GIFVTRSwgREFUQSwgT1IgUFJPRklUUzsgT1IgQlVTSU5FU1MgSU5URVJSVVBUSU9OKSBIT1dFVkVSIENBVVNFRCBBTkRcbiAqIE9OIEFOWSBUSEVPUlkgT0YgTElBQklMSVRZLCBXSEVUSEVSIElOIENPTlRSQUNULCBTVFJJQ1QgTElBQklMSVRZLCBPUiBUT1JUXG4gKiAoSU5DTFVESU5HIE5FR0xJR0VOQ0UgT1IgT1RIRVJXSVNFKSBBUklTSU5HIElOIEFOWSBXQVkgT1VUIE9GIFRIRSBVU0UgT0YgVEhJU1xuICogU09GVFdBUkUsIEVWRU4gSUYgQURWSVNFRCBPRiBUSEUgUE9TU0lCSUxJVFkgT0YgU1VDSCBEQU1BR0UuXG4gKi9cblxuLyogZXNsaW50LWRpc2FibGUgKi9cbi8qXG4gIFRoaXMgZmlsZSBpcyBsb2FkZWQgdXAgYXMgYSBibG9iIGJ5IEJyYWNlIHRvIGhhbmQgdG8gQWNlIHRvIGxvYWQgYXMgSnNvbnBcbiAgKGhlbmNlIHRoZSByZWRlZmluaW5nIG9mIGV2ZXJ5dGhpbmcpLiAgSXQgaXMgYmFzZWQgb24gdGhlIGpzb25cbiAgbW9kZSBmcm9tIHRoZSBicmFjZSBkaXN0cm8uXG5cbiAgSXQgaXMgdmVyeSBsaWtlbHkgdGhhdCB0aGlzIGZpbGUgd2lsbCBiZSByZW1vdmVkIGluIGZ1dHVyZSBidXQgZm9yIG5vdyBpdCBlbmFibGVzXG4gIGV4dGVuZGVkIEpTT04gcGFyc2luZywgbGlrZSBlLmcuIFwiXCJcInt9XCJcIlwiICh0cmlwbGUgcXVvdGVzKVxuKi9cblwibm8gdXNlIHN0cmljdFwiO1xuISBmdW5jdGlvbih3aW5kb3cpIHtcbiAgZnVuY3Rpb24gcmVzb2x2ZU1vZHVsZUlkKGlkLCBwYXRocykge1xuICAgIGZvciAodmFyIHRlc3RQYXRoID0gaWQsIHRhaWwgPSBcIlwiOyB0ZXN0UGF0aDspIHtcbiAgICAgIHZhciBhbGlhcyA9IHBhdGhzW3Rlc3RQYXRoXTtcbiAgICAgIGlmIChcInN0cmluZ1wiID09IHR5cGVvZiBhbGlhcykgcmV0dXJuIGFsaWFzICsgdGFpbDtcbiAgICAgIGlmIChhbGlhcykgcmV0dXJuIGFsaWFzLmxvY2F0aW9uLnJlcGxhY2UoL1xcLyokLywgXCIvXCIpICsgKHRhaWwgfHwgYWxpYXMubWFpbiB8fCBhbGlhcy5uYW1lKTtcbiAgICAgIGlmIChhbGlhcyA9PT0gITEpIHJldHVybiBcIlwiO1xuICAgICAgdmFyIGkgPSB0ZXN0UGF0aC5sYXN0SW5kZXhPZihcIi9cIik7XG4gICAgICBpZiAoLTEgPT09IGkpIGJyZWFrO1xuICAgICAgdGFpbCA9IHRlc3RQYXRoLnN1YnN0cihpKSArIHRhaWwsIHRlc3RQYXRoID0gdGVzdFBhdGguc2xpY2UoMCwgaSlcbiAgICB9XG4gICAgcmV0dXJuIGlkXG4gIH1cbiAgaWYgKCEodm9pZCAwICE9PSB3aW5kb3cud2luZG93ICYmIHdpbmRvdy5kb2N1bWVudCB8fCB3aW5kb3cuYWNlcXVpcmUgJiYgd2luZG93LmRlZmluZSkpIHtcbiAgICB3aW5kb3cuY29uc29sZSB8fCAod2luZG93LmNvbnNvbGUgPSBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBtc2dzID0gQXJyYXkucHJvdG90eXBlLnNsaWNlLmNhbGwoYXJndW1lbnRzLCAwKTtcbiAgICAgIHBvc3RNZXNzYWdlKHtcbiAgICAgICAgdHlwZTogXCJsb2dcIixcbiAgICAgICAgZGF0YTogbXNnc1xuICAgICAgfSlcbiAgICB9LCB3aW5kb3cuY29uc29sZS5lcnJvciA9IHdpbmRvdy5jb25zb2xlLndhcm4gPSB3aW5kb3cuY29uc29sZS5sb2cgPSB3aW5kb3cuY29uc29sZS50cmFjZSA9IHdpbmRvdy5jb25zb2xlKSwgd2luZG93LndpbmRvdyA9IHdpbmRvdywgd2luZG93LmFjZSA9IHdpbmRvdywgd2luZG93Lm9uZXJyb3IgPSBmdW5jdGlvbihtZXNzYWdlLCBmaWxlLCBsaW5lLCBjb2wsIGVycikge1xuICAgICAgcG9zdE1lc3NhZ2Uoe1xuICAgICAgICB0eXBlOiBcImVycm9yXCIsXG4gICAgICAgIGRhdGE6IHtcbiAgICAgICAgICBtZXNzYWdlOiBtZXNzYWdlLFxuICAgICAgICAgIGRhdGE6IGVyci5kYXRhLFxuICAgICAgICAgIGZpbGU6IGZpbGUsXG4gICAgICAgICAgbGluZTogbGluZSxcbiAgICAgICAgICBjb2w6IGNvbCxcbiAgICAgICAgICBzdGFjazogZXJyLnN0YWNrXG4gICAgICAgIH1cbiAgICAgIH0pXG4gICAgfSwgd2luZG93Lm5vcm1hbGl6ZU1vZHVsZSA9IGZ1bmN0aW9uKHBhcmVudElkLCBtb2R1bGVOYW1lKSB7XG4gICAgICBpZiAoLTEgIT09IG1vZHVsZU5hbWUuaW5kZXhPZihcIiFcIikpIHtcbiAgICAgICAgdmFyIGNodW5rcyA9IG1vZHVsZU5hbWUuc3BsaXQoXCIhXCIpO1xuICAgICAgICByZXR1cm4gd2luZG93Lm5vcm1hbGl6ZU1vZHVsZShwYXJlbnRJZCwgY2h1bmtzWzBdKSArIFwiIVwiICsgd2luZG93Lm5vcm1hbGl6ZU1vZHVsZShwYXJlbnRJZCwgY2h1bmtzWzFdKVxuICAgICAgfVxuICAgICAgaWYgKFwiLlwiID09IG1vZHVsZU5hbWUuY2hhckF0KDApKSB7XG4gICAgICAgIHZhciBiYXNlID0gcGFyZW50SWQuc3BsaXQoXCIvXCIpLnNsaWNlKDAsIC0xKS5qb2luKFwiL1wiKTtcbiAgICAgICAgZm9yIChtb2R1bGVOYW1lID0gKGJhc2UgPyBiYXNlICsgXCIvXCIgOiBcIlwiKSArIG1vZHVsZU5hbWU7IC0gMSAhPT0gbW9kdWxlTmFtZS5pbmRleE9mKFwiLlwiKSAmJiBwcmV2aW91cyAhPSBtb2R1bGVOYW1lOykge1xuICAgICAgICAgIHZhciBwcmV2aW91cyA9IG1vZHVsZU5hbWU7XG4gICAgICAgICAgbW9kdWxlTmFtZSA9IG1vZHVsZU5hbWUucmVwbGFjZSgvXlxcLlxcLy8sIFwiXCIpLnJlcGxhY2UoL1xcL1xcLlxcLy8sIFwiL1wiKS5yZXBsYWNlKC9bXlxcL10rXFwvXFwuXFwuXFwvLywgXCJcIilcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgcmV0dXJuIG1vZHVsZU5hbWVcbiAgICB9LCB3aW5kb3cuYWNlcXVpcmUgPSBmdW5jdGlvbiBhY2VxdWlyZShwYXJlbnRJZCwgaWQpIHtcbiAgICAgIGlmIChpZCB8fCAoaWQgPSBwYXJlbnRJZCwgcGFyZW50SWQgPSBudWxsKSwgIWlkLmNoYXJBdCkgdGhyb3cgRXJyb3IoXCJ3b3JrZXIuanMgYWNlcXVpcmUoKSBhY2NlcHRzIG9ubHkgKHBhcmVudElkLCBpZCkgYXMgYXJndW1lbnRzXCIpO1xuICAgICAgaWQgPSB3aW5kb3cubm9ybWFsaXplTW9kdWxlKHBhcmVudElkLCBpZCk7XG4gICAgICB2YXIgbW9kdWxlID0gd2luZG93LmFjZXF1aXJlLm1vZHVsZXNbaWRdO1xuICAgICAgaWYgKG1vZHVsZSkgcmV0dXJuIG1vZHVsZS5pbml0aWFsaXplZCB8fCAobW9kdWxlLmluaXRpYWxpemVkID0gITAsIG1vZHVsZS5leHBvcnRzID0gbW9kdWxlLmZhY3RvcnkoKS5leHBvcnRzKSwgbW9kdWxlLmV4cG9ydHM7XG4gICAgICBpZiAoIXdpbmRvdy5hY2VxdWlyZS50bG5zKSByZXR1cm4gY29uc29sZS5sb2coXCJ1bmFibGUgdG8gbG9hZCBcIiArIGlkKTtcbiAgICAgIHZhciBwYXRoID0gcmVzb2x2ZU1vZHVsZUlkKGlkLCB3aW5kb3cuYWNlcXVpcmUudGxucyk7XG4gICAgICByZXR1cm4gXCIuanNcIiAhPSBwYXRoLnNsaWNlKC0zKSAmJiAocGF0aCArPSBcIi5qc1wiKSwgd2luZG93LmFjZXF1aXJlLmlkID0gaWQsIHdpbmRvdy5hY2VxdWlyZS5tb2R1bGVzW2lkXSA9IHt9LCBpbXBvcnRTY3JpcHRzKHBhdGgpLCB3aW5kb3cuYWNlcXVpcmUocGFyZW50SWQsIGlkKVxuICAgIH0sIHdpbmRvdy5hY2VxdWlyZS5tb2R1bGVzID0ge30sIHdpbmRvdy5hY2VxdWlyZS50bG5zID0ge30sIHdpbmRvdy5kZWZpbmUgPSBmdW5jdGlvbihpZCwgZGVwcywgZmFjdG9yeSkge1xuICAgICAgaWYgKDIgPT0gYXJndW1lbnRzLmxlbmd0aCA/IChmYWN0b3J5ID0gZGVwcywgXCJzdHJpbmdcIiAhPSB0eXBlb2YgaWQgJiYgKGRlcHMgPSBpZCwgaWQgPSB3aW5kb3cuYWNlcXVpcmUuaWQpKSA6IDEgPT0gYXJndW1lbnRzLmxlbmd0aCAmJiAoZmFjdG9yeSA9IGlkLCBkZXBzID0gW10sIGlkID0gd2luZG93LmFjZXF1aXJlLmlkKSwgXCJmdW5jdGlvblwiICE9IHR5cGVvZiBmYWN0b3J5KSByZXR1cm4gd2luZG93LmFjZXF1aXJlLm1vZHVsZXNbaWRdID0ge1xuICAgICAgICBleHBvcnRzOiBmYWN0b3J5LFxuICAgICAgICBpbml0aWFsaXplZDogITBcbiAgICAgIH0sIHZvaWQgMDtcbiAgICAgIGRlcHMubGVuZ3RoIHx8IChkZXBzID0gW1wicmVxdWlyZVwiLCBcImV4cG9ydHNcIiwgXCJtb2R1bGVcIl0pO1xuICAgICAgdmFyIHJlcSA9IGZ1bmN0aW9uKGNoaWxkSWQpIHtcbiAgICAgICAgcmV0dXJuIHdpbmRvdy5hY2VxdWlyZShpZCwgY2hpbGRJZClcbiAgICAgIH07XG4gICAgICB3aW5kb3cuYWNlcXVpcmUubW9kdWxlc1tpZF0gPSB7XG4gICAgICAgIGV4cG9ydHM6IHt9LFxuICAgICAgICBmYWN0b3J5OiBmdW5jdGlvbigpIHtcbiAgICAgICAgICB2YXIgbW9kdWxlID0gdGhpcyxcbiAgICAgICAgICAgIHJldHVybkV4cG9ydHMgPSBmYWN0b3J5LmFwcGx5KHRoaXMsIGRlcHMubWFwKGZ1bmN0aW9uKGRlcCkge1xuICAgICAgICAgICAgICBzd2l0Y2ggKGRlcCkge1xuICAgICAgICAgICAgICAgIGNhc2UgXCJyZXF1aXJlXCI6XG4gICAgICAgICAgICAgICAgICByZXR1cm4gcmVxO1xuICAgICAgICAgICAgICAgIGNhc2UgXCJleHBvcnRzXCI6XG4gICAgICAgICAgICAgICAgICByZXR1cm4gbW9kdWxlLmV4cG9ydHM7XG4gICAgICAgICAgICAgICAgY2FzZSBcIm1vZHVsZVwiOlxuICAgICAgICAgICAgICAgICAgcmV0dXJuIG1vZHVsZTtcbiAgICAgICAgICAgICAgICBkZWZhdWx0OlxuICAgICAgICAgICAgICAgICAgcmV0dXJuIHJlcShkZXApXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH0pKTtcbiAgICAgICAgICByZXR1cm4gcmV0dXJuRXhwb3J0cyAmJiAobW9kdWxlLmV4cG9ydHMgPSByZXR1cm5FeHBvcnRzKSwgbW9kdWxlXG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9LCB3aW5kb3cuZGVmaW5lLmFtZCA9IHt9LCBhY2VxdWlyZS50bG5zID0ge30sIHdpbmRvdy5pbml0QmFzZVVybHMgPSBmdW5jdGlvbih0b3BMZXZlbE5hbWVzcGFjZXMpIHtcbiAgICAgIGZvciAodmFyIGkgaW4gdG9wTGV2ZWxOYW1lc3BhY2VzKSBhY2VxdWlyZS50bG5zW2ldID0gdG9wTGV2ZWxOYW1lc3BhY2VzW2ldXG4gICAgfSwgd2luZG93LmluaXRTZW5kZXIgPSBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBFdmVudEVtaXR0ZXIgPSB3aW5kb3cuYWNlcXVpcmUoXCJhY2UvbGliL2V2ZW50X2VtaXR0ZXJcIikuRXZlbnRFbWl0dGVyLFxuICAgICAgICBvb3AgPSB3aW5kb3cuYWNlcXVpcmUoXCJhY2UvbGliL29vcFwiKSxcbiAgICAgICAgU2VuZGVyID0gZnVuY3Rpb24oKSB7fTtcbiAgICAgIHJldHVybiBmdW5jdGlvbigpIHtcbiAgICAgICAgb29wLmltcGxlbWVudCh0aGlzLCBFdmVudEVtaXR0ZXIpLCB0aGlzLmNhbGxiYWNrID0gZnVuY3Rpb24oZGF0YSwgY2FsbGJhY2tJZCkge1xuICAgICAgICAgIHBvc3RNZXNzYWdlKHtcbiAgICAgICAgICAgIHR5cGU6IFwiY2FsbFwiLFxuICAgICAgICAgICAgaWQ6IGNhbGxiYWNrSWQsXG4gICAgICAgICAgICBkYXRhOiBkYXRhXG4gICAgICAgICAgfSlcbiAgICAgICAgfSwgdGhpcy5lbWl0ID0gZnVuY3Rpb24obmFtZSwgZGF0YSkge1xuICAgICAgICAgIHBvc3RNZXNzYWdlKHtcbiAgICAgICAgICAgIHR5cGU6IFwiZXZlbnRcIixcbiAgICAgICAgICAgIG5hbWU6IG5hbWUsXG4gICAgICAgICAgICBkYXRhOiBkYXRhXG4gICAgICAgICAgfSlcbiAgICAgICAgfVxuICAgICAgfS5jYWxsKFNlbmRlci5wcm90b3R5cGUpLCBuZXcgU2VuZGVyXG4gICAgfTtcbiAgICB2YXIgbWFpbiA9IHdpbmRvdy5tYWluID0gbnVsbCxcbiAgICAgIHNlbmRlciA9IHdpbmRvdy5zZW5kZXIgPSBudWxsO1xuICAgIHdpbmRvdy5vbm1lc3NhZ2UgPSBmdW5jdGlvbihlKSB7XG4gICAgICB2YXIgbXNnID0gZS5kYXRhO1xuICAgICAgaWYgKG1zZy5ldmVudCAmJiBzZW5kZXIpIHNlbmRlci5fc2lnbmFsKG1zZy5ldmVudCwgbXNnLmRhdGEpO1xuICAgICAgZWxzZSBpZiAobXNnLmNvbW1hbmQpXG4gICAgICAgIGlmIChtYWluW21zZy5jb21tYW5kXSkgbWFpblttc2cuY29tbWFuZF0uYXBwbHkobWFpbiwgbXNnLmFyZ3MpO1xuICAgICAgICBlbHNlIHtcbiAgICAgICAgICBpZiAoIXdpbmRvd1ttc2cuY29tbWFuZF0pIHRocm93IEVycm9yKFwiVW5rbm93biBjb21tYW5kOlwiICsgbXNnLmNvbW1hbmQpO1xuICAgICAgICAgIHdpbmRvd1ttc2cuY29tbWFuZF0uYXBwbHkod2luZG93LCBtc2cuYXJncylcbiAgICAgICAgfVxuICAgICAgZWxzZSBpZiAobXNnLmluaXQpIHtcbiAgICAgICAgd2luZG93LmluaXRCYXNlVXJscyhtc2cudGxucyksIGFjZXF1aXJlKFwiYWNlL2xpYi9lczUtc2hpbVwiKSwgc2VuZGVyID0gd2luZG93LnNlbmRlciA9IHdpbmRvdy5pbml0U2VuZGVyKCk7XG4gICAgICAgIHZhciBjbGF6eiA9IGFjZXF1aXJlKG1zZy5tb2R1bGUpW21zZy5jbGFzc25hbWVdO1xuICAgICAgICBtYWluID0gd2luZG93Lm1haW4gPSBuZXcgY2xhenooc2VuZGVyKVxuICAgICAgfVxuICAgIH1cbiAgfVxufSh0aGlzKSwgYWNlLmRlZmluZShcImFjZS9saWIvb29wXCIsIFtcInJlcXVpcmVcIiwgXCJleHBvcnRzXCIsIFwibW9kdWxlXCJdLCBmdW5jdGlvbihhY2VxdWlyZSwgZXhwb3J0cykge1xuICBcInVzZSBzdHJpY3RcIjtcbiAgZXhwb3J0cy5pbmhlcml0cyA9IGZ1bmN0aW9uKGN0b3IsIHN1cGVyQ3Rvcikge1xuICAgIGN0b3Iuc3VwZXJfID0gc3VwZXJDdG9yLCBjdG9yLnByb3RvdHlwZSA9IE9iamVjdC5jcmVhdGUoc3VwZXJDdG9yLnByb3RvdHlwZSwge1xuICAgICAgY29uc3RydWN0b3I6IHtcbiAgICAgICAgdmFsdWU6IGN0b3IsXG4gICAgICAgIGVudW1lcmFibGU6ICExLFxuICAgICAgICB3cml0YWJsZTogITAsXG4gICAgICAgIGNvbmZpZ3VyYWJsZTogITBcbiAgICAgIH1cbiAgICB9KVxuICB9LCBleHBvcnRzLm1peGluID0gZnVuY3Rpb24ob2JqLCBtaXhpbikge1xuICAgIGZvciAodmFyIGtleSBpbiBtaXhpbikgb2JqW2tleV0gPSBtaXhpbltrZXldO1xuICAgIHJldHVybiBvYmpcbiAgfSwgZXhwb3J0cy5pbXBsZW1lbnQgPSBmdW5jdGlvbihwcm90bywgbWl4aW4pIHtcbiAgICBleHBvcnRzLm1peGluKHByb3RvLCBtaXhpbilcbiAgfVxufSksIGFjZS5kZWZpbmUoXCJhY2UvcmFuZ2VcIiwgW1wicmVxdWlyZVwiLCBcImV4cG9ydHNcIiwgXCJtb2R1bGVcIl0sIGZ1bmN0aW9uKGFjZXF1aXJlLCBleHBvcnRzKSB7XG4gIFwidXNlIHN0cmljdFwiO1xuICB2YXIgY29tcGFyZVBvaW50cyA9IGZ1bmN0aW9uKHAxLCBwMikge1xuICAgICAgcmV0dXJuIHAxLnJvdyAtIHAyLnJvdyB8fCBwMS5jb2x1bW4gLSBwMi5jb2x1bW5cbiAgICB9LFxuICAgIFJhbmdlID0gZnVuY3Rpb24oc3RhcnRSb3csIHN0YXJ0Q29sdW1uLCBlbmRSb3csIGVuZENvbHVtbikge1xuICAgICAgdGhpcy5zdGFydCA9IHtcbiAgICAgICAgcm93OiBzdGFydFJvdyxcbiAgICAgICAgY29sdW1uOiBzdGFydENvbHVtblxuICAgICAgfSwgdGhpcy5lbmQgPSB7XG4gICAgICAgIHJvdzogZW5kUm93LFxuICAgICAgICBjb2x1bW46IGVuZENvbHVtblxuICAgICAgfVxuICAgIH07XG4gIChmdW5jdGlvbigpIHtcbiAgICB0aGlzLmlzRXF1YWwgPSBmdW5jdGlvbihyYW5nZSkge1xuICAgICAgcmV0dXJuIHRoaXMuc3RhcnQucm93ID09PSByYW5nZS5zdGFydC5yb3cgJiYgdGhpcy5lbmQucm93ID09PSByYW5nZS5lbmQucm93ICYmIHRoaXMuc3RhcnQuY29sdW1uID09PSByYW5nZS5zdGFydC5jb2x1bW4gJiYgdGhpcy5lbmQuY29sdW1uID09PSByYW5nZS5lbmQuY29sdW1uXG4gICAgfSwgdGhpcy50b1N0cmluZyA9IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIFwiUmFuZ2U6IFtcIiArIHRoaXMuc3RhcnQucm93ICsgXCIvXCIgKyB0aGlzLnN0YXJ0LmNvbHVtbiArIFwiXSAtPiBbXCIgKyB0aGlzLmVuZC5yb3cgKyBcIi9cIiArIHRoaXMuZW5kLmNvbHVtbiArIFwiXVwiXG4gICAgfSwgdGhpcy5jb250YWlucyA9IGZ1bmN0aW9uKHJvdywgY29sdW1uKSB7XG4gICAgICByZXR1cm4gMCA9PSB0aGlzLmNvbXBhcmUocm93LCBjb2x1bW4pXG4gICAgfSwgdGhpcy5jb21wYXJlUmFuZ2UgPSBmdW5jdGlvbihyYW5nZSkge1xuICAgICAgdmFyIGNtcCwgZW5kID0gcmFuZ2UuZW5kLFxuICAgICAgICBzdGFydCA9IHJhbmdlLnN0YXJ0O1xuICAgICAgcmV0dXJuIGNtcCA9IHRoaXMuY29tcGFyZShlbmQucm93LCBlbmQuY29sdW1uKSwgMSA9PSBjbXAgPyAoY21wID0gdGhpcy5jb21wYXJlKHN0YXJ0LnJvdywgc3RhcnQuY29sdW1uKSwgMSA9PSBjbXAgPyAyIDogMCA9PSBjbXAgPyAxIDogMCkgOiAtMSA9PSBjbXAgPyAtMiA6IChjbXAgPSB0aGlzLmNvbXBhcmUoc3RhcnQucm93LCBzdGFydC5jb2x1bW4pLCAtMSA9PSBjbXAgPyAtMSA6IDEgPT0gY21wID8gNDIgOiAwKVxuICAgIH0sIHRoaXMuY29tcGFyZVBvaW50ID0gZnVuY3Rpb24ocCkge1xuICAgICAgcmV0dXJuIHRoaXMuY29tcGFyZShwLnJvdywgcC5jb2x1bW4pXG4gICAgfSwgdGhpcy5jb250YWluc1JhbmdlID0gZnVuY3Rpb24ocmFuZ2UpIHtcbiAgICAgIHJldHVybiAwID09IHRoaXMuY29tcGFyZVBvaW50KHJhbmdlLnN0YXJ0KSAmJiAwID09IHRoaXMuY29tcGFyZVBvaW50KHJhbmdlLmVuZClcbiAgICB9LCB0aGlzLmludGVyc2VjdHMgPSBmdW5jdGlvbihyYW5nZSkge1xuICAgICAgdmFyIGNtcCA9IHRoaXMuY29tcGFyZVJhbmdlKHJhbmdlKTtcbiAgICAgIHJldHVybiAtMSA9PSBjbXAgfHwgMCA9PSBjbXAgfHwgMSA9PSBjbXBcbiAgICB9LCB0aGlzLmlzRW5kID0gZnVuY3Rpb24ocm93LCBjb2x1bW4pIHtcbiAgICAgIHJldHVybiB0aGlzLmVuZC5yb3cgPT0gcm93ICYmIHRoaXMuZW5kLmNvbHVtbiA9PSBjb2x1bW5cbiAgICB9LCB0aGlzLmlzU3RhcnQgPSBmdW5jdGlvbihyb3csIGNvbHVtbikge1xuICAgICAgcmV0dXJuIHRoaXMuc3RhcnQucm93ID09IHJvdyAmJiB0aGlzLnN0YXJ0LmNvbHVtbiA9PSBjb2x1bW5cbiAgICB9LCB0aGlzLnNldFN0YXJ0ID0gZnVuY3Rpb24ocm93LCBjb2x1bW4pIHtcbiAgICAgIFwib2JqZWN0XCIgPT0gdHlwZW9mIHJvdyA/ICh0aGlzLnN0YXJ0LmNvbHVtbiA9IHJvdy5jb2x1bW4sIHRoaXMuc3RhcnQucm93ID0gcm93LnJvdykgOiAodGhpcy5zdGFydC5yb3cgPSByb3csIHRoaXMuc3RhcnQuY29sdW1uID0gY29sdW1uKVxuICAgIH0sIHRoaXMuc2V0RW5kID0gZnVuY3Rpb24ocm93LCBjb2x1bW4pIHtcbiAgICAgIFwib2JqZWN0XCIgPT0gdHlwZW9mIHJvdyA/ICh0aGlzLmVuZC5jb2x1bW4gPSByb3cuY29sdW1uLCB0aGlzLmVuZC5yb3cgPSByb3cucm93KSA6ICh0aGlzLmVuZC5yb3cgPSByb3csIHRoaXMuZW5kLmNvbHVtbiA9IGNvbHVtbilcbiAgICB9LCB0aGlzLmluc2lkZSA9IGZ1bmN0aW9uKHJvdywgY29sdW1uKSB7XG4gICAgICByZXR1cm4gMCA9PSB0aGlzLmNvbXBhcmUocm93LCBjb2x1bW4pID8gdGhpcy5pc0VuZChyb3csIGNvbHVtbikgfHwgdGhpcy5pc1N0YXJ0KHJvdywgY29sdW1uKSA/ICExIDogITAgOiAhMVxuICAgIH0sIHRoaXMuaW5zaWRlU3RhcnQgPSBmdW5jdGlvbihyb3csIGNvbHVtbikge1xuICAgICAgcmV0dXJuIDAgPT0gdGhpcy5jb21wYXJlKHJvdywgY29sdW1uKSA/IHRoaXMuaXNFbmQocm93LCBjb2x1bW4pID8gITEgOiAhMCA6ICExXG4gICAgfSwgdGhpcy5pbnNpZGVFbmQgPSBmdW5jdGlvbihyb3csIGNvbHVtbikge1xuICAgICAgcmV0dXJuIDAgPT0gdGhpcy5jb21wYXJlKHJvdywgY29sdW1uKSA/IHRoaXMuaXNTdGFydChyb3csIGNvbHVtbikgPyAhMSA6ICEwIDogITFcbiAgICB9LCB0aGlzLmNvbXBhcmUgPSBmdW5jdGlvbihyb3csIGNvbHVtbikge1xuICAgICAgcmV0dXJuIHRoaXMuaXNNdWx0aUxpbmUoKSB8fCByb3cgIT09IHRoaXMuc3RhcnQucm93ID8gdGhpcy5zdGFydC5yb3cgPiByb3cgPyAtMSA6IHJvdyA+IHRoaXMuZW5kLnJvdyA/IDEgOiB0aGlzLnN0YXJ0LnJvdyA9PT0gcm93ID8gY29sdW1uID49IHRoaXMuc3RhcnQuY29sdW1uID8gMCA6IC0xIDogdGhpcy5lbmQucm93ID09PSByb3cgPyB0aGlzLmVuZC5jb2x1bW4gPj0gY29sdW1uID8gMCA6IDEgOiAwIDogdGhpcy5zdGFydC5jb2x1bW4gPiBjb2x1bW4gPyAtMSA6IGNvbHVtbiA+IHRoaXMuZW5kLmNvbHVtbiA/IDEgOiAwXG4gICAgfSwgdGhpcy5jb21wYXJlU3RhcnQgPSBmdW5jdGlvbihyb3csIGNvbHVtbikge1xuICAgICAgcmV0dXJuIHRoaXMuc3RhcnQucm93ID09IHJvdyAmJiB0aGlzLnN0YXJ0LmNvbHVtbiA9PSBjb2x1bW4gPyAtMSA6IHRoaXMuY29tcGFyZShyb3csIGNvbHVtbilcbiAgICB9LCB0aGlzLmNvbXBhcmVFbmQgPSBmdW5jdGlvbihyb3csIGNvbHVtbikge1xuICAgICAgcmV0dXJuIHRoaXMuZW5kLnJvdyA9PSByb3cgJiYgdGhpcy5lbmQuY29sdW1uID09IGNvbHVtbiA/IDEgOiB0aGlzLmNvbXBhcmUocm93LCBjb2x1bW4pXG4gICAgfSwgdGhpcy5jb21wYXJlSW5zaWRlID0gZnVuY3Rpb24ocm93LCBjb2x1bW4pIHtcbiAgICAgIHJldHVybiB0aGlzLmVuZC5yb3cgPT0gcm93ICYmIHRoaXMuZW5kLmNvbHVtbiA9PSBjb2x1bW4gPyAxIDogdGhpcy5zdGFydC5yb3cgPT0gcm93ICYmIHRoaXMuc3RhcnQuY29sdW1uID09IGNvbHVtbiA/IC0xIDogdGhpcy5jb21wYXJlKHJvdywgY29sdW1uKVxuICAgIH0sIHRoaXMuY2xpcFJvd3MgPSBmdW5jdGlvbihmaXJzdFJvdywgbGFzdFJvdykge1xuICAgICAgaWYgKHRoaXMuZW5kLnJvdyA+IGxhc3RSb3cpIHZhciBlbmQgPSB7XG4gICAgICAgIHJvdzogbGFzdFJvdyArIDEsXG4gICAgICAgIGNvbHVtbjogMFxuICAgICAgfTtcbiAgICAgIGVsc2UgaWYgKGZpcnN0Um93ID4gdGhpcy5lbmQucm93KSB2YXIgZW5kID0ge1xuICAgICAgICByb3c6IGZpcnN0Um93LFxuICAgICAgICBjb2x1bW46IDBcbiAgICAgIH07XG4gICAgICBpZiAodGhpcy5zdGFydC5yb3cgPiBsYXN0Um93KSB2YXIgc3RhcnQgPSB7XG4gICAgICAgIHJvdzogbGFzdFJvdyArIDEsXG4gICAgICAgIGNvbHVtbjogMFxuICAgICAgfTtcbiAgICAgIGVsc2UgaWYgKGZpcnN0Um93ID4gdGhpcy5zdGFydC5yb3cpIHZhciBzdGFydCA9IHtcbiAgICAgICAgcm93OiBmaXJzdFJvdyxcbiAgICAgICAgY29sdW1uOiAwXG4gICAgICB9O1xuICAgICAgcmV0dXJuIFJhbmdlLmZyb21Qb2ludHMoc3RhcnQgfHwgdGhpcy5zdGFydCwgZW5kIHx8IHRoaXMuZW5kKVxuICAgIH0sIHRoaXMuZXh0ZW5kID0gZnVuY3Rpb24ocm93LCBjb2x1bW4pIHtcbiAgICAgIHZhciBjbXAgPSB0aGlzLmNvbXBhcmUocm93LCBjb2x1bW4pO1xuICAgICAgaWYgKDAgPT0gY21wKSByZXR1cm4gdGhpcztcbiAgICAgIGlmICgtMSA9PSBjbXApIHZhciBzdGFydCA9IHtcbiAgICAgICAgcm93OiByb3csXG4gICAgICAgIGNvbHVtbjogY29sdW1uXG4gICAgICB9O1xuICAgICAgZWxzZSB2YXIgZW5kID0ge1xuICAgICAgICByb3c6IHJvdyxcbiAgICAgICAgY29sdW1uOiBjb2x1bW5cbiAgICAgIH07XG4gICAgICByZXR1cm4gUmFuZ2UuZnJvbVBvaW50cyhzdGFydCB8fCB0aGlzLnN0YXJ0LCBlbmQgfHwgdGhpcy5lbmQpXG4gICAgfSwgdGhpcy5pc0VtcHR5ID0gZnVuY3Rpb24oKSB7XG4gICAgICByZXR1cm4gdGhpcy5zdGFydC5yb3cgPT09IHRoaXMuZW5kLnJvdyAmJiB0aGlzLnN0YXJ0LmNvbHVtbiA9PT0gdGhpcy5lbmQuY29sdW1uXG4gICAgfSwgdGhpcy5pc011bHRpTGluZSA9IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIHRoaXMuc3RhcnQucm93ICE9PSB0aGlzLmVuZC5yb3dcbiAgICB9LCB0aGlzLmNsb25lID0gZnVuY3Rpb24oKSB7XG4gICAgICByZXR1cm4gUmFuZ2UuZnJvbVBvaW50cyh0aGlzLnN0YXJ0LCB0aGlzLmVuZClcbiAgICB9LCB0aGlzLmNvbGxhcHNlUm93cyA9IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIDAgPT0gdGhpcy5lbmQuY29sdW1uID8gbmV3IFJhbmdlKHRoaXMuc3RhcnQucm93LCAwLCBNYXRoLm1heCh0aGlzLnN0YXJ0LnJvdywgdGhpcy5lbmQucm93IC0gMSksIDApIDogbmV3IFJhbmdlKHRoaXMuc3RhcnQucm93LCAwLCB0aGlzLmVuZC5yb3csIDApXG4gICAgfSwgdGhpcy50b1NjcmVlblJhbmdlID0gZnVuY3Rpb24oc2Vzc2lvbikge1xuICAgICAgdmFyIHNjcmVlblBvc1N0YXJ0ID0gc2Vzc2lvbi5kb2N1bWVudFRvU2NyZWVuUG9zaXRpb24odGhpcy5zdGFydCksXG4gICAgICAgIHNjcmVlblBvc0VuZCA9IHNlc3Npb24uZG9jdW1lbnRUb1NjcmVlblBvc2l0aW9uKHRoaXMuZW5kKTtcbiAgICAgIHJldHVybiBuZXcgUmFuZ2Uoc2NyZWVuUG9zU3RhcnQucm93LCBzY3JlZW5Qb3NTdGFydC5jb2x1bW4sIHNjcmVlblBvc0VuZC5yb3csIHNjcmVlblBvc0VuZC5jb2x1bW4pXG4gICAgfSwgdGhpcy5tb3ZlQnkgPSBmdW5jdGlvbihyb3csIGNvbHVtbikge1xuICAgICAgdGhpcy5zdGFydC5yb3cgKz0gcm93LCB0aGlzLnN0YXJ0LmNvbHVtbiArPSBjb2x1bW4sIHRoaXMuZW5kLnJvdyArPSByb3csIHRoaXMuZW5kLmNvbHVtbiArPSBjb2x1bW5cbiAgICB9XG4gIH0pLmNhbGwoUmFuZ2UucHJvdG90eXBlKSwgUmFuZ2UuZnJvbVBvaW50cyA9IGZ1bmN0aW9uKHN0YXJ0LCBlbmQpIHtcbiAgICByZXR1cm4gbmV3IFJhbmdlKHN0YXJ0LnJvdywgc3RhcnQuY29sdW1uLCBlbmQucm93LCBlbmQuY29sdW1uKVxuICB9LCBSYW5nZS5jb21wYXJlUG9pbnRzID0gY29tcGFyZVBvaW50cywgUmFuZ2UuY29tcGFyZVBvaW50cyA9IGZ1bmN0aW9uKHAxLCBwMikge1xuICAgIHJldHVybiBwMS5yb3cgLSBwMi5yb3cgfHwgcDEuY29sdW1uIC0gcDIuY29sdW1uXG4gIH0sIGV4cG9ydHMuUmFuZ2UgPSBSYW5nZVxufSksIGFjZS5kZWZpbmUoXCJhY2UvYXBwbHlfZGVsdGFcIiwgW1wicmVxdWlyZVwiLCBcImV4cG9ydHNcIiwgXCJtb2R1bGVcIl0sIGZ1bmN0aW9uKGFjZXF1aXJlLCBleHBvcnRzKSB7XG4gIFwidXNlIHN0cmljdFwiO1xuICBleHBvcnRzLmFwcGx5RGVsdGEgPSBmdW5jdGlvbihkb2NMaW5lcywgZGVsdGEpIHtcbiAgICB2YXIgcm93ID0gZGVsdGEuc3RhcnQucm93LFxuICAgICAgc3RhcnRDb2x1bW4gPSBkZWx0YS5zdGFydC5jb2x1bW4sXG4gICAgICBsaW5lID0gZG9jTGluZXNbcm93XSB8fCBcIlwiO1xuICAgIHN3aXRjaCAoZGVsdGEuYWN0aW9uKSB7XG4gICAgICBjYXNlIFwiaW5zZXJ0XCI6XG4gICAgICAgIHZhciBsaW5lcyA9IGRlbHRhLmxpbmVzO1xuICAgICAgICBpZiAoMSA9PT0gbGluZXMubGVuZ3RoKSBkb2NMaW5lc1tyb3ddID0gbGluZS5zdWJzdHJpbmcoMCwgc3RhcnRDb2x1bW4pICsgZGVsdGEubGluZXNbMF0gKyBsaW5lLnN1YnN0cmluZyhzdGFydENvbHVtbik7XG4gICAgICAgIGVsc2Uge1xuICAgICAgICAgIHZhciBhcmdzID0gW3JvdywgMV0uY29uY2F0KGRlbHRhLmxpbmVzKTtcbiAgICAgICAgICBkb2NMaW5lcy5zcGxpY2UuYXBwbHkoZG9jTGluZXMsIGFyZ3MpLCBkb2NMaW5lc1tyb3ddID0gbGluZS5zdWJzdHJpbmcoMCwgc3RhcnRDb2x1bW4pICsgZG9jTGluZXNbcm93XSwgZG9jTGluZXNbcm93ICsgZGVsdGEubGluZXMubGVuZ3RoIC0gMV0gKz0gbGluZS5zdWJzdHJpbmcoc3RhcnRDb2x1bW4pXG4gICAgICAgIH1cbiAgICAgICAgYnJlYWs7XG4gICAgICBjYXNlIFwicmVtb3ZlXCI6XG4gICAgICAgIHZhciBlbmRDb2x1bW4gPSBkZWx0YS5lbmQuY29sdW1uLFxuICAgICAgICAgIGVuZFJvdyA9IGRlbHRhLmVuZC5yb3c7XG4gICAgICAgIHJvdyA9PT0gZW5kUm93ID8gZG9jTGluZXNbcm93XSA9IGxpbmUuc3Vic3RyaW5nKDAsIHN0YXJ0Q29sdW1uKSArIGxpbmUuc3Vic3RyaW5nKGVuZENvbHVtbikgOiBkb2NMaW5lcy5zcGxpY2Uocm93LCBlbmRSb3cgLSByb3cgKyAxLCBsaW5lLnN1YnN0cmluZygwLCBzdGFydENvbHVtbikgKyBkb2NMaW5lc1tlbmRSb3ddLnN1YnN0cmluZyhlbmRDb2x1bW4pKVxuICAgIH1cbiAgfVxufSksIGFjZS5kZWZpbmUoXCJhY2UvbGliL2V2ZW50X2VtaXR0ZXJcIiwgW1wicmVxdWlyZVwiLCBcImV4cG9ydHNcIiwgXCJtb2R1bGVcIl0sIGZ1bmN0aW9uKGFjZXF1aXJlLCBleHBvcnRzKSB7XG4gIFwidXNlIHN0cmljdFwiO1xuICB2YXIgRXZlbnRFbWl0dGVyID0ge30sXG4gICAgc3RvcFByb3BhZ2F0aW9uID0gZnVuY3Rpb24oKSB7XG4gICAgICB0aGlzLnByb3BhZ2F0aW9uU3RvcHBlZCA9ICEwXG4gICAgfSxcbiAgICBwcmV2ZW50RGVmYXVsdCA9IGZ1bmN0aW9uKCkge1xuICAgICAgdGhpcy5kZWZhdWx0UHJldmVudGVkID0gITBcbiAgICB9O1xuICBFdmVudEVtaXR0ZXIuX2VtaXQgPSBFdmVudEVtaXR0ZXIuX2Rpc3BhdGNoRXZlbnQgPSBmdW5jdGlvbihldmVudE5hbWUsIGUpIHtcbiAgICB0aGlzLl9ldmVudFJlZ2lzdHJ5IHx8ICh0aGlzLl9ldmVudFJlZ2lzdHJ5ID0ge30pLCB0aGlzLl9kZWZhdWx0SGFuZGxlcnMgfHwgKHRoaXMuX2RlZmF1bHRIYW5kbGVycyA9IHt9KTtcbiAgICB2YXIgbGlzdGVuZXJzID0gdGhpcy5fZXZlbnRSZWdpc3RyeVtldmVudE5hbWVdIHx8IFtdLFxuICAgICAgZGVmYXVsdEhhbmRsZXIgPSB0aGlzLl9kZWZhdWx0SGFuZGxlcnNbZXZlbnROYW1lXTtcbiAgICBpZiAobGlzdGVuZXJzLmxlbmd0aCB8fCBkZWZhdWx0SGFuZGxlcikge1xuICAgICAgXCJvYmplY3RcIiA9PSB0eXBlb2YgZSAmJiBlIHx8IChlID0ge30pLCBlLnR5cGUgfHwgKGUudHlwZSA9IGV2ZW50TmFtZSksIGUuc3RvcFByb3BhZ2F0aW9uIHx8IChlLnN0b3BQcm9wYWdhdGlvbiA9IHN0b3BQcm9wYWdhdGlvbiksIGUucHJldmVudERlZmF1bHQgfHwgKGUucHJldmVudERlZmF1bHQgPSBwcmV2ZW50RGVmYXVsdCksIGxpc3RlbmVycyA9IGxpc3RlbmVycy5zbGljZSgpO1xuICAgICAgZm9yICh2YXIgaSA9IDA7IGxpc3RlbmVycy5sZW5ndGggPiBpICYmIChsaXN0ZW5lcnNbaV0oZSwgdGhpcyksICFlLnByb3BhZ2F0aW9uU3RvcHBlZCk7IGkrKyk7XG4gICAgICByZXR1cm4gZGVmYXVsdEhhbmRsZXIgJiYgIWUuZGVmYXVsdFByZXZlbnRlZCA/IGRlZmF1bHRIYW5kbGVyKGUsIHRoaXMpIDogdm9pZCAwXG4gICAgfVxuICB9LCBFdmVudEVtaXR0ZXIuX3NpZ25hbCA9IGZ1bmN0aW9uKGV2ZW50TmFtZSwgZSkge1xuICAgIHZhciBsaXN0ZW5lcnMgPSAodGhpcy5fZXZlbnRSZWdpc3RyeSB8fCB7fSlbZXZlbnROYW1lXTtcbiAgICBpZiAobGlzdGVuZXJzKSB7XG4gICAgICBsaXN0ZW5lcnMgPSBsaXN0ZW5lcnMuc2xpY2UoKTtcbiAgICAgIGZvciAodmFyIGkgPSAwOyBsaXN0ZW5lcnMubGVuZ3RoID4gaTsgaSsrKSBsaXN0ZW5lcnNbaV0oZSwgdGhpcylcbiAgICB9XG4gIH0sIEV2ZW50RW1pdHRlci5vbmNlID0gZnVuY3Rpb24oZXZlbnROYW1lLCBjYWxsYmFjaykge1xuICAgIHZhciBfc2VsZiA9IHRoaXM7XG4gICAgY2FsbGJhY2sgJiYgdGhpcy5hZGRFdmVudExpc3RlbmVyKGV2ZW50TmFtZSwgZnVuY3Rpb24gbmV3Q2FsbGJhY2soKSB7XG4gICAgICBfc2VsZi5yZW1vdmVFdmVudExpc3RlbmVyKGV2ZW50TmFtZSwgbmV3Q2FsbGJhY2spLCBjYWxsYmFjay5hcHBseShudWxsLCBhcmd1bWVudHMpXG4gICAgfSlcbiAgfSwgRXZlbnRFbWl0dGVyLnNldERlZmF1bHRIYW5kbGVyID0gZnVuY3Rpb24oZXZlbnROYW1lLCBjYWxsYmFjaykge1xuICAgIHZhciBoYW5kbGVycyA9IHRoaXMuX2RlZmF1bHRIYW5kbGVycztcbiAgICBpZiAoaGFuZGxlcnMgfHwgKGhhbmRsZXJzID0gdGhpcy5fZGVmYXVsdEhhbmRsZXJzID0ge1xuICAgICAgICBfZGlzYWJsZWRfOiB7fVxuICAgICAgfSksIGhhbmRsZXJzW2V2ZW50TmFtZV0pIHtcbiAgICAgIHZhciBvbGQgPSBoYW5kbGVyc1tldmVudE5hbWVdLFxuICAgICAgICBkaXNhYmxlZCA9IGhhbmRsZXJzLl9kaXNhYmxlZF9bZXZlbnROYW1lXTtcbiAgICAgIGRpc2FibGVkIHx8IChoYW5kbGVycy5fZGlzYWJsZWRfW2V2ZW50TmFtZV0gPSBkaXNhYmxlZCA9IFtdKSwgZGlzYWJsZWQucHVzaChvbGQpO1xuICAgICAgdmFyIGkgPSBkaXNhYmxlZC5pbmRleE9mKGNhbGxiYWNrKTsgLSAxICE9IGkgJiYgZGlzYWJsZWQuc3BsaWNlKGksIDEpXG4gICAgfVxuICAgIGhhbmRsZXJzW2V2ZW50TmFtZV0gPSBjYWxsYmFja1xuICB9LCBFdmVudEVtaXR0ZXIucmVtb3ZlRGVmYXVsdEhhbmRsZXIgPSBmdW5jdGlvbihldmVudE5hbWUsIGNhbGxiYWNrKSB7XG4gICAgdmFyIGhhbmRsZXJzID0gdGhpcy5fZGVmYXVsdEhhbmRsZXJzO1xuICAgIGlmIChoYW5kbGVycykge1xuICAgICAgdmFyIGRpc2FibGVkID0gaGFuZGxlcnMuX2Rpc2FibGVkX1tldmVudE5hbWVdO1xuICAgICAgaWYgKGhhbmRsZXJzW2V2ZW50TmFtZV0gPT0gY2FsbGJhY2spIGhhbmRsZXJzW2V2ZW50TmFtZV0sIGRpc2FibGVkICYmIHRoaXMuc2V0RGVmYXVsdEhhbmRsZXIoZXZlbnROYW1lLCBkaXNhYmxlZC5wb3AoKSk7XG4gICAgICBlbHNlIGlmIChkaXNhYmxlZCkge1xuICAgICAgICB2YXIgaSA9IGRpc2FibGVkLmluZGV4T2YoY2FsbGJhY2spOyAtIDEgIT0gaSAmJiBkaXNhYmxlZC5zcGxpY2UoaSwgMSlcbiAgICAgIH1cbiAgICB9XG4gIH0sIEV2ZW50RW1pdHRlci5vbiA9IEV2ZW50RW1pdHRlci5hZGRFdmVudExpc3RlbmVyID0gZnVuY3Rpb24oZXZlbnROYW1lLCBjYWxsYmFjaywgY2FwdHVyaW5nKSB7XG4gICAgdGhpcy5fZXZlbnRSZWdpc3RyeSA9IHRoaXMuX2V2ZW50UmVnaXN0cnkgfHwge307XG4gICAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50UmVnaXN0cnlbZXZlbnROYW1lXTtcbiAgICByZXR1cm4gbGlzdGVuZXJzIHx8IChsaXN0ZW5lcnMgPSB0aGlzLl9ldmVudFJlZ2lzdHJ5W2V2ZW50TmFtZV0gPSBbXSksIC0xID09IGxpc3RlbmVycy5pbmRleE9mKGNhbGxiYWNrKSAmJiBsaXN0ZW5lcnNbY2FwdHVyaW5nID8gXCJ1bnNoaWZ0XCIgOiBcInB1c2hcIl0oY2FsbGJhY2spLCBjYWxsYmFja1xuICB9LCBFdmVudEVtaXR0ZXIub2ZmID0gRXZlbnRFbWl0dGVyLnJlbW92ZUxpc3RlbmVyID0gRXZlbnRFbWl0dGVyLnJlbW92ZUV2ZW50TGlzdGVuZXIgPSBmdW5jdGlvbihldmVudE5hbWUsIGNhbGxiYWNrKSB7XG4gICAgdGhpcy5fZXZlbnRSZWdpc3RyeSA9IHRoaXMuX2V2ZW50UmVnaXN0cnkgfHwge307XG4gICAgdmFyIGxpc3RlbmVycyA9IHRoaXMuX2V2ZW50UmVnaXN0cnlbZXZlbnROYW1lXTtcbiAgICBpZiAobGlzdGVuZXJzKSB7XG4gICAgICB2YXIgaW5kZXggPSBsaXN0ZW5lcnMuaW5kZXhPZihjYWxsYmFjayk7IC0gMSAhPT0gaW5kZXggJiYgbGlzdGVuZXJzLnNwbGljZShpbmRleCwgMSlcbiAgICB9XG4gIH0sIEV2ZW50RW1pdHRlci5yZW1vdmVBbGxMaXN0ZW5lcnMgPSBmdW5jdGlvbihldmVudE5hbWUpIHtcbiAgICB0aGlzLl9ldmVudFJlZ2lzdHJ5ICYmICh0aGlzLl9ldmVudFJlZ2lzdHJ5W2V2ZW50TmFtZV0gPSBbXSlcbiAgfSwgZXhwb3J0cy5FdmVudEVtaXR0ZXIgPSBFdmVudEVtaXR0ZXJcbn0pLCBhY2UuZGVmaW5lKFwiYWNlL2FuY2hvclwiLCBbXCJyZXF1aXJlXCIsIFwiZXhwb3J0c1wiLCBcIm1vZHVsZVwiLCBcImFjZS9saWIvb29wXCIsIFwiYWNlL2xpYi9ldmVudF9lbWl0dGVyXCJdLCBmdW5jdGlvbihhY2VxdWlyZSwgZXhwb3J0cykge1xuICBcInVzZSBzdHJpY3RcIjtcbiAgdmFyIG9vcCA9IGFjZXF1aXJlKFwiLi9saWIvb29wXCIpLFxuICAgIEV2ZW50RW1pdHRlciA9IGFjZXF1aXJlKFwiLi9saWIvZXZlbnRfZW1pdHRlclwiKS5FdmVudEVtaXR0ZXIsXG4gICAgQW5jaG9yID0gZXhwb3J0cy5BbmNob3IgPSBmdW5jdGlvbihkb2MsIHJvdywgY29sdW1uKSB7XG4gICAgICB0aGlzLiRvbkNoYW5nZSA9IHRoaXMub25DaGFuZ2UuYmluZCh0aGlzKSwgdGhpcy5hdHRhY2goZG9jKSwgY29sdW1uID09PSB2b2lkIDAgPyB0aGlzLnNldFBvc2l0aW9uKHJvdy5yb3csIHJvdy5jb2x1bW4pIDogdGhpcy5zZXRQb3NpdGlvbihyb3csIGNvbHVtbilcbiAgICB9O1xuICAoZnVuY3Rpb24oKSB7XG4gICAgZnVuY3Rpb24gJHBvaW50c0luT3JkZXIocG9pbnQxLCBwb2ludDIsIGVxdWFsUG9pbnRzSW5PcmRlcikge1xuICAgICAgdmFyIGJDb2xJc0FmdGVyID0gZXF1YWxQb2ludHNJbk9yZGVyID8gcG9pbnQxLmNvbHVtbiA8PSBwb2ludDIuY29sdW1uIDogcG9pbnQxLmNvbHVtbiA8IHBvaW50Mi5jb2x1bW47XG4gICAgICByZXR1cm4gcG9pbnQxLnJvdyA8IHBvaW50Mi5yb3cgfHwgcG9pbnQxLnJvdyA9PSBwb2ludDIucm93ICYmIGJDb2xJc0FmdGVyXG4gICAgfVxuXG4gICAgZnVuY3Rpb24gJGdldFRyYW5zZm9ybWVkUG9pbnQoZGVsdGEsIHBvaW50LCBtb3ZlSWZFcXVhbCkge1xuICAgICAgdmFyIGRlbHRhSXNJbnNlcnQgPSBcImluc2VydFwiID09IGRlbHRhLmFjdGlvbixcbiAgICAgICAgZGVsdGFSb3dTaGlmdCA9IChkZWx0YUlzSW5zZXJ0ID8gMSA6IC0xKSAqIChkZWx0YS5lbmQucm93IC0gZGVsdGEuc3RhcnQucm93KSxcbiAgICAgICAgZGVsdGFDb2xTaGlmdCA9IChkZWx0YUlzSW5zZXJ0ID8gMSA6IC0xKSAqIChkZWx0YS5lbmQuY29sdW1uIC0gZGVsdGEuc3RhcnQuY29sdW1uKSxcbiAgICAgICAgZGVsdGFTdGFydCA9IGRlbHRhLnN0YXJ0LFxuICAgICAgICBkZWx0YUVuZCA9IGRlbHRhSXNJbnNlcnQgPyBkZWx0YVN0YXJ0IDogZGVsdGEuZW5kO1xuICAgICAgcmV0dXJuICRwb2ludHNJbk9yZGVyKHBvaW50LCBkZWx0YVN0YXJ0LCBtb3ZlSWZFcXVhbCkgPyB7XG4gICAgICAgIHJvdzogcG9pbnQucm93LFxuICAgICAgICBjb2x1bW46IHBvaW50LmNvbHVtblxuICAgICAgfSA6ICRwb2ludHNJbk9yZGVyKGRlbHRhRW5kLCBwb2ludCwgIW1vdmVJZkVxdWFsKSA/IHtcbiAgICAgICAgcm93OiBwb2ludC5yb3cgKyBkZWx0YVJvd1NoaWZ0LFxuICAgICAgICBjb2x1bW46IHBvaW50LmNvbHVtbiArIChwb2ludC5yb3cgPT0gZGVsdGFFbmQucm93ID8gZGVsdGFDb2xTaGlmdCA6IDApXG4gICAgICB9IDoge1xuICAgICAgICByb3c6IGRlbHRhU3RhcnQucm93LFxuICAgICAgICBjb2x1bW46IGRlbHRhU3RhcnQuY29sdW1uXG4gICAgICB9XG4gICAgfVxuICAgIG9vcC5pbXBsZW1lbnQodGhpcywgRXZlbnRFbWl0dGVyKSwgdGhpcy5nZXRQb3NpdGlvbiA9IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIHRoaXMuJGNsaXBQb3NpdGlvblRvRG9jdW1lbnQodGhpcy5yb3csIHRoaXMuY29sdW1uKVxuICAgIH0sIHRoaXMuZ2V0RG9jdW1lbnQgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aGlzLmRvY3VtZW50XG4gICAgfSwgdGhpcy4kaW5zZXJ0UmlnaHQgPSAhMSwgdGhpcy5vbkNoYW5nZSA9IGZ1bmN0aW9uKGRlbHRhKSB7XG4gICAgICBpZiAoIShkZWx0YS5zdGFydC5yb3cgPT0gZGVsdGEuZW5kLnJvdyAmJiBkZWx0YS5zdGFydC5yb3cgIT0gdGhpcy5yb3cgfHwgZGVsdGEuc3RhcnQucm93ID4gdGhpcy5yb3cpKSB7XG4gICAgICAgIHZhciBwb2ludCA9ICRnZXRUcmFuc2Zvcm1lZFBvaW50KGRlbHRhLCB7XG4gICAgICAgICAgcm93OiB0aGlzLnJvdyxcbiAgICAgICAgICBjb2x1bW46IHRoaXMuY29sdW1uXG4gICAgICAgIH0sIHRoaXMuJGluc2VydFJpZ2h0KTtcbiAgICAgICAgdGhpcy5zZXRQb3NpdGlvbihwb2ludC5yb3csIHBvaW50LmNvbHVtbiwgITApXG4gICAgICB9XG4gICAgfSwgdGhpcy5zZXRQb3NpdGlvbiA9IGZ1bmN0aW9uKHJvdywgY29sdW1uLCBub0NsaXApIHtcbiAgICAgIHZhciBwb3M7XG4gICAgICBpZiAocG9zID0gbm9DbGlwID8ge1xuICAgICAgICAgIHJvdzogcm93LFxuICAgICAgICAgIGNvbHVtbjogY29sdW1uXG4gICAgICAgIH0gOiB0aGlzLiRjbGlwUG9zaXRpb25Ub0RvY3VtZW50KHJvdywgY29sdW1uKSwgdGhpcy5yb3cgIT0gcG9zLnJvdyB8fCB0aGlzLmNvbHVtbiAhPSBwb3MuY29sdW1uKSB7XG4gICAgICAgIHZhciBvbGQgPSB7XG4gICAgICAgICAgcm93OiB0aGlzLnJvdyxcbiAgICAgICAgICBjb2x1bW46IHRoaXMuY29sdW1uXG4gICAgICAgIH07XG4gICAgICAgIHRoaXMucm93ID0gcG9zLnJvdywgdGhpcy5jb2x1bW4gPSBwb3MuY29sdW1uLCB0aGlzLl9zaWduYWwoXCJjaGFuZ2VcIiwge1xuICAgICAgICAgIG9sZDogb2xkLFxuICAgICAgICAgIHZhbHVlOiBwb3NcbiAgICAgICAgfSlcbiAgICAgIH1cbiAgICB9LCB0aGlzLmRldGFjaCA9IGZ1bmN0aW9uKCkge1xuICAgICAgdGhpcy5kb2N1bWVudC5yZW1vdmVFdmVudExpc3RlbmVyKFwiY2hhbmdlXCIsIHRoaXMuJG9uQ2hhbmdlKVxuICAgIH0sIHRoaXMuYXR0YWNoID0gZnVuY3Rpb24oZG9jKSB7XG4gICAgICB0aGlzLmRvY3VtZW50ID0gZG9jIHx8IHRoaXMuZG9jdW1lbnQsIHRoaXMuZG9jdW1lbnQub24oXCJjaGFuZ2VcIiwgdGhpcy4kb25DaGFuZ2UpXG4gICAgfSwgdGhpcy4kY2xpcFBvc2l0aW9uVG9Eb2N1bWVudCA9IGZ1bmN0aW9uKHJvdywgY29sdW1uKSB7XG4gICAgICB2YXIgcG9zID0ge307XG4gICAgICByZXR1cm4gcm93ID49IHRoaXMuZG9jdW1lbnQuZ2V0TGVuZ3RoKCkgPyAocG9zLnJvdyA9IE1hdGgubWF4KDAsIHRoaXMuZG9jdW1lbnQuZ2V0TGVuZ3RoKCkgLSAxKSwgcG9zLmNvbHVtbiA9IHRoaXMuZG9jdW1lbnQuZ2V0TGluZShwb3Mucm93KS5sZW5ndGgpIDogMCA+IHJvdyA/IChwb3Mucm93ID0gMCwgcG9zLmNvbHVtbiA9IDApIDogKHBvcy5yb3cgPSByb3csIHBvcy5jb2x1bW4gPSBNYXRoLm1pbih0aGlzLmRvY3VtZW50LmdldExpbmUocG9zLnJvdykubGVuZ3RoLCBNYXRoLm1heCgwLCBjb2x1bW4pKSksIDAgPiBjb2x1bW4gJiYgKHBvcy5jb2x1bW4gPSAwKSwgcG9zXG4gICAgfVxuICB9KS5jYWxsKEFuY2hvci5wcm90b3R5cGUpXG59KSwgYWNlLmRlZmluZShcImFjZS9kb2N1bWVudFwiLCBbXCJyZXF1aXJlXCIsIFwiZXhwb3J0c1wiLCBcIm1vZHVsZVwiLCBcImFjZS9saWIvb29wXCIsIFwiYWNlL2FwcGx5X2RlbHRhXCIsIFwiYWNlL2xpYi9ldmVudF9lbWl0dGVyXCIsIFwiYWNlL3JhbmdlXCIsIFwiYWNlL2FuY2hvclwiXSwgZnVuY3Rpb24oYWNlcXVpcmUsIGV4cG9ydHMpIHtcbiAgXCJ1c2Ugc3RyaWN0XCI7XG4gIHZhciBvb3AgPSBhY2VxdWlyZShcIi4vbGliL29vcFwiKSxcbiAgICBhcHBseURlbHRhID0gYWNlcXVpcmUoXCIuL2FwcGx5X2RlbHRhXCIpLmFwcGx5RGVsdGEsXG4gICAgRXZlbnRFbWl0dGVyID0gYWNlcXVpcmUoXCIuL2xpYi9ldmVudF9lbWl0dGVyXCIpLkV2ZW50RW1pdHRlcixcbiAgICBSYW5nZSA9IGFjZXF1aXJlKFwiLi9yYW5nZVwiKS5SYW5nZSxcbiAgICBBbmNob3IgPSBhY2VxdWlyZShcIi4vYW5jaG9yXCIpLkFuY2hvcixcbiAgICBEb2N1bWVudCA9IGZ1bmN0aW9uKHRleHRPckxpbmVzKSB7XG4gICAgICB0aGlzLiRsaW5lcyA9IFtcIlwiXSwgMCA9PT0gdGV4dE9yTGluZXMubGVuZ3RoID8gdGhpcy4kbGluZXMgPSBbXCJcIl0gOiBBcnJheS5pc0FycmF5KHRleHRPckxpbmVzKSA/IHRoaXMuaW5zZXJ0TWVyZ2VkTGluZXMoe1xuICAgICAgICByb3c6IDAsXG4gICAgICAgIGNvbHVtbjogMFxuICAgICAgfSwgdGV4dE9yTGluZXMpIDogdGhpcy5pbnNlcnQoe1xuICAgICAgICByb3c6IDAsXG4gICAgICAgIGNvbHVtbjogMFxuICAgICAgfSwgdGV4dE9yTGluZXMpXG4gICAgfTtcbiAgKGZ1bmN0aW9uKCkge1xuICAgIG9vcC5pbXBsZW1lbnQodGhpcywgRXZlbnRFbWl0dGVyKSwgdGhpcy5zZXRWYWx1ZSA9IGZ1bmN0aW9uKHRleHQpIHtcbiAgICAgIHZhciBsZW4gPSB0aGlzLmdldExlbmd0aCgpIC0gMTtcbiAgICAgIHRoaXMucmVtb3ZlKG5ldyBSYW5nZSgwLCAwLCBsZW4sIHRoaXMuZ2V0TGluZShsZW4pLmxlbmd0aCkpLCB0aGlzLmluc2VydCh7XG4gICAgICAgIHJvdzogMCxcbiAgICAgICAgY29sdW1uOiAwXG4gICAgICB9LCB0ZXh0KVxuICAgIH0sIHRoaXMuZ2V0VmFsdWUgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aGlzLmdldEFsbExpbmVzKCkuam9pbih0aGlzLmdldE5ld0xpbmVDaGFyYWN0ZXIoKSlcbiAgICB9LCB0aGlzLmNyZWF0ZUFuY2hvciA9IGZ1bmN0aW9uKHJvdywgY29sdW1uKSB7XG4gICAgICByZXR1cm4gbmV3IEFuY2hvcih0aGlzLCByb3csIGNvbHVtbilcbiAgICB9LCB0aGlzLiRzcGxpdCA9IDAgPT09IFwiYWFhXCIuc3BsaXQoL2EvKS5sZW5ndGggPyBmdW5jdGlvbih0ZXh0KSB7XG4gICAgICByZXR1cm4gdGV4dC5yZXBsYWNlKC9cXHJcXG58XFxyL2csIFwiXFxuXCIpLnNwbGl0KFwiXFxuXCIpXG4gICAgfSA6IGZ1bmN0aW9uKHRleHQpIHtcbiAgICAgIHJldHVybiB0ZXh0LnNwbGl0KC9cXHJcXG58XFxyfFxcbi8pXG4gICAgfSwgdGhpcy4kZGV0ZWN0TmV3TGluZSA9IGZ1bmN0aW9uKHRleHQpIHtcbiAgICAgIHZhciBtYXRjaCA9IHRleHQubWF0Y2goL14uKj8oXFxyXFxufFxccnxcXG4pL20pO1xuICAgICAgdGhpcy4kYXV0b05ld0xpbmUgPSBtYXRjaCA/IG1hdGNoWzFdIDogXCJcXG5cIiwgdGhpcy5fc2lnbmFsKFwiY2hhbmdlTmV3TGluZU1vZGVcIilcbiAgICB9LCB0aGlzLmdldE5ld0xpbmVDaGFyYWN0ZXIgPSBmdW5jdGlvbigpIHtcbiAgICAgIHN3aXRjaCAodGhpcy4kbmV3TGluZU1vZGUpIHtcbiAgICAgICAgY2FzZSBcIndpbmRvd3NcIjpcbiAgICAgICAgICByZXR1cm4gXCJcXHJcXG5cIjtcbiAgICAgICAgY2FzZSBcInVuaXhcIjpcbiAgICAgICAgICByZXR1cm4gXCJcXG5cIjtcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICByZXR1cm4gdGhpcy4kYXV0b05ld0xpbmUgfHwgXCJcXG5cIlxuICAgICAgfVxuICAgIH0sIHRoaXMuJGF1dG9OZXdMaW5lID0gXCJcIiwgdGhpcy4kbmV3TGluZU1vZGUgPSBcImF1dG9cIiwgdGhpcy5zZXROZXdMaW5lTW9kZSA9IGZ1bmN0aW9uKG5ld0xpbmVNb2RlKSB7XG4gICAgICB0aGlzLiRuZXdMaW5lTW9kZSAhPT0gbmV3TGluZU1vZGUgJiYgKHRoaXMuJG5ld0xpbmVNb2RlID0gbmV3TGluZU1vZGUsIHRoaXMuX3NpZ25hbChcImNoYW5nZU5ld0xpbmVNb2RlXCIpKVxuICAgIH0sIHRoaXMuZ2V0TmV3TGluZU1vZGUgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aGlzLiRuZXdMaW5lTW9kZVxuICAgIH0sIHRoaXMuaXNOZXdMaW5lID0gZnVuY3Rpb24odGV4dCkge1xuICAgICAgcmV0dXJuIFwiXFxyXFxuXCIgPT0gdGV4dCB8fCBcIlxcclwiID09IHRleHQgfHwgXCJcXG5cIiA9PSB0ZXh0XG4gICAgfSwgdGhpcy5nZXRMaW5lID0gZnVuY3Rpb24ocm93KSB7XG4gICAgICByZXR1cm4gdGhpcy4kbGluZXNbcm93XSB8fCBcIlwiXG4gICAgfSwgdGhpcy5nZXRMaW5lcyA9IGZ1bmN0aW9uKGZpcnN0Um93LCBsYXN0Um93KSB7XG4gICAgICByZXR1cm4gdGhpcy4kbGluZXMuc2xpY2UoZmlyc3RSb3csIGxhc3RSb3cgKyAxKVxuICAgIH0sIHRoaXMuZ2V0QWxsTGluZXMgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aGlzLmdldExpbmVzKDAsIHRoaXMuZ2V0TGVuZ3RoKCkpXG4gICAgfSwgdGhpcy5nZXRMZW5ndGggPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aGlzLiRsaW5lcy5sZW5ndGhcbiAgICB9LCB0aGlzLmdldFRleHRSYW5nZSA9IGZ1bmN0aW9uKHJhbmdlKSB7XG4gICAgICByZXR1cm4gdGhpcy5nZXRMaW5lc0ZvclJhbmdlKHJhbmdlKS5qb2luKHRoaXMuZ2V0TmV3TGluZUNoYXJhY3RlcigpKVxuICAgIH0sIHRoaXMuZ2V0TGluZXNGb3JSYW5nZSA9IGZ1bmN0aW9uKHJhbmdlKSB7XG4gICAgICB2YXIgbGluZXM7XG4gICAgICBpZiAocmFuZ2Uuc3RhcnQucm93ID09PSByYW5nZS5lbmQucm93KSBsaW5lcyA9IFt0aGlzLmdldExpbmUocmFuZ2Uuc3RhcnQucm93KS5zdWJzdHJpbmcocmFuZ2Uuc3RhcnQuY29sdW1uLCByYW5nZS5lbmQuY29sdW1uKV07XG4gICAgICBlbHNlIHtcbiAgICAgICAgbGluZXMgPSB0aGlzLmdldExpbmVzKHJhbmdlLnN0YXJ0LnJvdywgcmFuZ2UuZW5kLnJvdyksIGxpbmVzWzBdID0gKGxpbmVzWzBdIHx8IFwiXCIpLnN1YnN0cmluZyhyYW5nZS5zdGFydC5jb2x1bW4pO1xuICAgICAgICB2YXIgbCA9IGxpbmVzLmxlbmd0aCAtIDE7XG4gICAgICAgIHJhbmdlLmVuZC5yb3cgLSByYW5nZS5zdGFydC5yb3cgPT0gbCAmJiAobGluZXNbbF0gPSBsaW5lc1tsXS5zdWJzdHJpbmcoMCwgcmFuZ2UuZW5kLmNvbHVtbikpXG4gICAgICB9XG4gICAgICByZXR1cm4gbGluZXNcbiAgICB9LCB0aGlzLmluc2VydExpbmVzID0gZnVuY3Rpb24ocm93LCBsaW5lcykge1xuICAgICAgcmV0dXJuIGNvbnNvbGUud2FybihcIlVzZSBvZiBkb2N1bWVudC5pbnNlcnRMaW5lcyBpcyBkZXByZWNhdGVkLiBVc2UgdGhlIGluc2VydEZ1bGxMaW5lcyBtZXRob2QgaW5zdGVhZC5cIiksIHRoaXMuaW5zZXJ0RnVsbExpbmVzKHJvdywgbGluZXMpXG4gICAgfSwgdGhpcy5yZW1vdmVMaW5lcyA9IGZ1bmN0aW9uKGZpcnN0Um93LCBsYXN0Um93KSB7XG4gICAgICByZXR1cm4gY29uc29sZS53YXJuKFwiVXNlIG9mIGRvY3VtZW50LnJlbW92ZUxpbmVzIGlzIGRlcHJlY2F0ZWQuIFVzZSB0aGUgcmVtb3ZlRnVsbExpbmVzIG1ldGhvZCBpbnN0ZWFkLlwiKSwgdGhpcy5yZW1vdmVGdWxsTGluZXMoZmlyc3RSb3csIGxhc3RSb3cpXG4gICAgfSwgdGhpcy5pbnNlcnROZXdMaW5lID0gZnVuY3Rpb24ocG9zaXRpb24pIHtcbiAgICAgIHJldHVybiBjb25zb2xlLndhcm4oXCJVc2Ugb2YgZG9jdW1lbnQuaW5zZXJ0TmV3TGluZSBpcyBkZXByZWNhdGVkLiBVc2UgaW5zZXJ0TWVyZ2VkTGluZXMocG9zaXRpb24sIFsnJywgJyddKSBpbnN0ZWFkLlwiKSwgdGhpcy5pbnNlcnRNZXJnZWRMaW5lcyhwb3NpdGlvbiwgW1wiXCIsIFwiXCJdKVxuICAgIH0sIHRoaXMuaW5zZXJ0ID0gZnVuY3Rpb24ocG9zaXRpb24sIHRleHQpIHtcbiAgICAgIHJldHVybiAxID49IHRoaXMuZ2V0TGVuZ3RoKCkgJiYgdGhpcy4kZGV0ZWN0TmV3TGluZSh0ZXh0KSwgdGhpcy5pbnNlcnRNZXJnZWRMaW5lcyhwb3NpdGlvbiwgdGhpcy4kc3BsaXQodGV4dCkpXG4gICAgfSwgdGhpcy5pbnNlcnRJbkxpbmUgPSBmdW5jdGlvbihwb3NpdGlvbiwgdGV4dCkge1xuICAgICAgdmFyIHN0YXJ0ID0gdGhpcy5jbGlwcGVkUG9zKHBvc2l0aW9uLnJvdywgcG9zaXRpb24uY29sdW1uKSxcbiAgICAgICAgZW5kID0gdGhpcy5wb3MocG9zaXRpb24ucm93LCBwb3NpdGlvbi5jb2x1bW4gKyB0ZXh0Lmxlbmd0aCk7XG4gICAgICByZXR1cm4gdGhpcy5hcHBseURlbHRhKHtcbiAgICAgICAgc3RhcnQ6IHN0YXJ0LFxuICAgICAgICBlbmQ6IGVuZCxcbiAgICAgICAgYWN0aW9uOiBcImluc2VydFwiLFxuICAgICAgICBsaW5lczogW3RleHRdXG4gICAgICB9LCAhMCksIHRoaXMuY2xvbmVQb3MoZW5kKVxuICAgIH0sIHRoaXMuY2xpcHBlZFBvcyA9IGZ1bmN0aW9uKHJvdywgY29sdW1uKSB7XG4gICAgICB2YXIgbGVuZ3RoID0gdGhpcy5nZXRMZW5ndGgoKTtcbiAgICAgIHZvaWQgMCA9PT0gcm93ID8gcm93ID0gbGVuZ3RoIDogMCA+IHJvdyA/IHJvdyA9IDAgOiByb3cgPj0gbGVuZ3RoICYmIChyb3cgPSBsZW5ndGggLSAxLCBjb2x1bW4gPSB2b2lkIDApO1xuICAgICAgdmFyIGxpbmUgPSB0aGlzLmdldExpbmUocm93KTtcbiAgICAgIHJldHVybiB2b2lkIDAgPT0gY29sdW1uICYmIChjb2x1bW4gPSBsaW5lLmxlbmd0aCksIGNvbHVtbiA9IE1hdGgubWluKE1hdGgubWF4KGNvbHVtbiwgMCksIGxpbmUubGVuZ3RoKSwge1xuICAgICAgICByb3c6IHJvdyxcbiAgICAgICAgY29sdW1uOiBjb2x1bW5cbiAgICAgIH1cbiAgICB9LCB0aGlzLmNsb25lUG9zID0gZnVuY3Rpb24ocG9zKSB7XG4gICAgICByZXR1cm4ge1xuICAgICAgICByb3c6IHBvcy5yb3csXG4gICAgICAgIGNvbHVtbjogcG9zLmNvbHVtblxuICAgICAgfVxuICAgIH0sIHRoaXMucG9zID0gZnVuY3Rpb24ocm93LCBjb2x1bW4pIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHJvdzogcm93LFxuICAgICAgICBjb2x1bW46IGNvbHVtblxuICAgICAgfVxuICAgIH0sIHRoaXMuJGNsaXBQb3NpdGlvbiA9IGZ1bmN0aW9uKHBvc2l0aW9uKSB7XG4gICAgICB2YXIgbGVuZ3RoID0gdGhpcy5nZXRMZW5ndGgoKTtcbiAgICAgIHJldHVybiBwb3NpdGlvbi5yb3cgPj0gbGVuZ3RoID8gKHBvc2l0aW9uLnJvdyA9IE1hdGgubWF4KDAsIGxlbmd0aCAtIDEpLCBwb3NpdGlvbi5jb2x1bW4gPSB0aGlzLmdldExpbmUobGVuZ3RoIC0gMSkubGVuZ3RoKSA6IChwb3NpdGlvbi5yb3cgPSBNYXRoLm1heCgwLCBwb3NpdGlvbi5yb3cpLCBwb3NpdGlvbi5jb2x1bW4gPSBNYXRoLm1pbihNYXRoLm1heChwb3NpdGlvbi5jb2x1bW4sIDApLCB0aGlzLmdldExpbmUocG9zaXRpb24ucm93KS5sZW5ndGgpKSwgcG9zaXRpb25cbiAgICB9LCB0aGlzLmluc2VydEZ1bGxMaW5lcyA9IGZ1bmN0aW9uKHJvdywgbGluZXMpIHtcbiAgICAgIHJvdyA9IE1hdGgubWluKE1hdGgubWF4KHJvdywgMCksIHRoaXMuZ2V0TGVuZ3RoKCkpO1xuICAgICAgdmFyIGNvbHVtbiA9IDA7XG4gICAgICB0aGlzLmdldExlbmd0aCgpID4gcm93ID8gKGxpbmVzID0gbGluZXMuY29uY2F0KFtcIlwiXSksIGNvbHVtbiA9IDApIDogKGxpbmVzID0gW1wiXCJdLmNvbmNhdChsaW5lcyksIHJvdy0tLCBjb2x1bW4gPSB0aGlzLiRsaW5lc1tyb3ddLmxlbmd0aCksIHRoaXMuaW5zZXJ0TWVyZ2VkTGluZXMoe1xuICAgICAgICByb3c6IHJvdyxcbiAgICAgICAgY29sdW1uOiBjb2x1bW5cbiAgICAgIH0sIGxpbmVzKVxuICAgIH0sIHRoaXMuaW5zZXJ0TWVyZ2VkTGluZXMgPSBmdW5jdGlvbihwb3NpdGlvbiwgbGluZXMpIHtcbiAgICAgIHZhciBzdGFydCA9IHRoaXMuY2xpcHBlZFBvcyhwb3NpdGlvbi5yb3csIHBvc2l0aW9uLmNvbHVtbiksXG4gICAgICAgIGVuZCA9IHtcbiAgICAgICAgICByb3c6IHN0YXJ0LnJvdyArIGxpbmVzLmxlbmd0aCAtIDEsXG4gICAgICAgICAgY29sdW1uOiAoMSA9PSBsaW5lcy5sZW5ndGggPyBzdGFydC5jb2x1bW4gOiAwKSArIGxpbmVzW2xpbmVzLmxlbmd0aCAtIDFdLmxlbmd0aFxuICAgICAgICB9O1xuICAgICAgcmV0dXJuIHRoaXMuYXBwbHlEZWx0YSh7XG4gICAgICAgIHN0YXJ0OiBzdGFydCxcbiAgICAgICAgZW5kOiBlbmQsXG4gICAgICAgIGFjdGlvbjogXCJpbnNlcnRcIixcbiAgICAgICAgbGluZXM6IGxpbmVzXG4gICAgICB9KSwgdGhpcy5jbG9uZVBvcyhlbmQpXG4gICAgfSwgdGhpcy5yZW1vdmUgPSBmdW5jdGlvbihyYW5nZSkge1xuICAgICAgdmFyIHN0YXJ0ID0gdGhpcy5jbGlwcGVkUG9zKHJhbmdlLnN0YXJ0LnJvdywgcmFuZ2Uuc3RhcnQuY29sdW1uKSxcbiAgICAgICAgZW5kID0gdGhpcy5jbGlwcGVkUG9zKHJhbmdlLmVuZC5yb3csIHJhbmdlLmVuZC5jb2x1bW4pO1xuICAgICAgcmV0dXJuIHRoaXMuYXBwbHlEZWx0YSh7XG4gICAgICAgIHN0YXJ0OiBzdGFydCxcbiAgICAgICAgZW5kOiBlbmQsXG4gICAgICAgIGFjdGlvbjogXCJyZW1vdmVcIixcbiAgICAgICAgbGluZXM6IHRoaXMuZ2V0TGluZXNGb3JSYW5nZSh7XG4gICAgICAgICAgc3RhcnQ6IHN0YXJ0LFxuICAgICAgICAgIGVuZDogZW5kXG4gICAgICAgIH0pXG4gICAgICB9KSwgdGhpcy5jbG9uZVBvcyhzdGFydClcbiAgICB9LCB0aGlzLnJlbW92ZUluTGluZSA9IGZ1bmN0aW9uKHJvdywgc3RhcnRDb2x1bW4sIGVuZENvbHVtbikge1xuICAgICAgdmFyIHN0YXJ0ID0gdGhpcy5jbGlwcGVkUG9zKHJvdywgc3RhcnRDb2x1bW4pLFxuICAgICAgICBlbmQgPSB0aGlzLmNsaXBwZWRQb3Mocm93LCBlbmRDb2x1bW4pO1xuICAgICAgcmV0dXJuIHRoaXMuYXBwbHlEZWx0YSh7XG4gICAgICAgIHN0YXJ0OiBzdGFydCxcbiAgICAgICAgZW5kOiBlbmQsXG4gICAgICAgIGFjdGlvbjogXCJyZW1vdmVcIixcbiAgICAgICAgbGluZXM6IHRoaXMuZ2V0TGluZXNGb3JSYW5nZSh7XG4gICAgICAgICAgc3RhcnQ6IHN0YXJ0LFxuICAgICAgICAgIGVuZDogZW5kXG4gICAgICAgIH0pXG4gICAgICB9LCAhMCksIHRoaXMuY2xvbmVQb3Moc3RhcnQpXG4gICAgfSwgdGhpcy5yZW1vdmVGdWxsTGluZXMgPSBmdW5jdGlvbihmaXJzdFJvdywgbGFzdFJvdykge1xuICAgICAgZmlyc3RSb3cgPSBNYXRoLm1pbihNYXRoLm1heCgwLCBmaXJzdFJvdyksIHRoaXMuZ2V0TGVuZ3RoKCkgLSAxKSwgbGFzdFJvdyA9IE1hdGgubWluKE1hdGgubWF4KDAsIGxhc3RSb3cpLCB0aGlzLmdldExlbmd0aCgpIC0gMSk7XG4gICAgICB2YXIgZGVsZXRlRmlyc3ROZXdMaW5lID0gbGFzdFJvdyA9PSB0aGlzLmdldExlbmd0aCgpIC0gMSAmJiBmaXJzdFJvdyA+IDAsXG4gICAgICAgIGRlbGV0ZUxhc3ROZXdMaW5lID0gdGhpcy5nZXRMZW5ndGgoKSAtIDEgPiBsYXN0Um93LFxuICAgICAgICBzdGFydFJvdyA9IGRlbGV0ZUZpcnN0TmV3TGluZSA/IGZpcnN0Um93IC0gMSA6IGZpcnN0Um93LFxuICAgICAgICBzdGFydENvbCA9IGRlbGV0ZUZpcnN0TmV3TGluZSA/IHRoaXMuZ2V0TGluZShzdGFydFJvdykubGVuZ3RoIDogMCxcbiAgICAgICAgZW5kUm93ID0gZGVsZXRlTGFzdE5ld0xpbmUgPyBsYXN0Um93ICsgMSA6IGxhc3RSb3csXG4gICAgICAgIGVuZENvbCA9IGRlbGV0ZUxhc3ROZXdMaW5lID8gMCA6IHRoaXMuZ2V0TGluZShlbmRSb3cpLmxlbmd0aCxcbiAgICAgICAgcmFuZ2UgPSBuZXcgUmFuZ2Uoc3RhcnRSb3csIHN0YXJ0Q29sLCBlbmRSb3csIGVuZENvbCksXG4gICAgICAgIGRlbGV0ZWRMaW5lcyA9IHRoaXMuJGxpbmVzLnNsaWNlKGZpcnN0Um93LCBsYXN0Um93ICsgMSk7XG4gICAgICByZXR1cm4gdGhpcy5hcHBseURlbHRhKHtcbiAgICAgICAgc3RhcnQ6IHJhbmdlLnN0YXJ0LFxuICAgICAgICBlbmQ6IHJhbmdlLmVuZCxcbiAgICAgICAgYWN0aW9uOiBcInJlbW92ZVwiLFxuICAgICAgICBsaW5lczogdGhpcy5nZXRMaW5lc0ZvclJhbmdlKHJhbmdlKVxuICAgICAgfSksIGRlbGV0ZWRMaW5lc1xuICAgIH0sIHRoaXMucmVtb3ZlTmV3TGluZSA9IGZ1bmN0aW9uKHJvdykge1xuICAgICAgdGhpcy5nZXRMZW5ndGgoKSAtIDEgPiByb3cgJiYgcm93ID49IDAgJiYgdGhpcy5hcHBseURlbHRhKHtcbiAgICAgICAgc3RhcnQ6IHRoaXMucG9zKHJvdywgdGhpcy5nZXRMaW5lKHJvdykubGVuZ3RoKSxcbiAgICAgICAgZW5kOiB0aGlzLnBvcyhyb3cgKyAxLCAwKSxcbiAgICAgICAgYWN0aW9uOiBcInJlbW92ZVwiLFxuICAgICAgICBsaW5lczogW1wiXCIsIFwiXCJdXG4gICAgICB9KVxuICAgIH0sIHRoaXMucmVwbGFjZSA9IGZ1bmN0aW9uKHJhbmdlLCB0ZXh0KSB7XG4gICAgICBpZiAocmFuZ2UgaW5zdGFuY2VvZiBSYW5nZSB8fCAocmFuZ2UgPSBSYW5nZS5mcm9tUG9pbnRzKHJhbmdlLnN0YXJ0LCByYW5nZS5lbmQpKSwgMCA9PT0gdGV4dC5sZW5ndGggJiYgcmFuZ2UuaXNFbXB0eSgpKSByZXR1cm4gcmFuZ2Uuc3RhcnQ7XG4gICAgICBpZiAodGV4dCA9PSB0aGlzLmdldFRleHRSYW5nZShyYW5nZSkpIHJldHVybiByYW5nZS5lbmQ7XG4gICAgICB0aGlzLnJlbW92ZShyYW5nZSk7XG4gICAgICB2YXIgZW5kO1xuICAgICAgcmV0dXJuIGVuZCA9IHRleHQgPyB0aGlzLmluc2VydChyYW5nZS5zdGFydCwgdGV4dCkgOiByYW5nZS5zdGFydFxuICAgIH0sIHRoaXMuYXBwbHlEZWx0YXMgPSBmdW5jdGlvbihkZWx0YXMpIHtcbiAgICAgIGZvciAodmFyIGkgPSAwOyBkZWx0YXMubGVuZ3RoID4gaTsgaSsrKSB0aGlzLmFwcGx5RGVsdGEoZGVsdGFzW2ldKVxuICAgIH0sIHRoaXMucmV2ZXJ0RGVsdGFzID0gZnVuY3Rpb24oZGVsdGFzKSB7XG4gICAgICBmb3IgKHZhciBpID0gZGVsdGFzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB0aGlzLnJldmVydERlbHRhKGRlbHRhc1tpXSlcbiAgICB9LCB0aGlzLmFwcGx5RGVsdGEgPSBmdW5jdGlvbihkZWx0YSwgZG9Ob3RWYWxpZGF0ZSkge1xuICAgICAgdmFyIGlzSW5zZXJ0ID0gXCJpbnNlcnRcIiA9PSBkZWx0YS5hY3Rpb247XG4gICAgICAoaXNJbnNlcnQgPyAxID49IGRlbHRhLmxpbmVzLmxlbmd0aCAmJiAhZGVsdGEubGluZXNbMF0gOiAhUmFuZ2UuY29tcGFyZVBvaW50cyhkZWx0YS5zdGFydCwgZGVsdGEuZW5kKSkgfHwgKGlzSW5zZXJ0ICYmIGRlbHRhLmxpbmVzLmxlbmd0aCA+IDJlNCAmJiB0aGlzLiRzcGxpdEFuZGFwcGx5TGFyZ2VEZWx0YShkZWx0YSwgMmU0KSwgYXBwbHlEZWx0YSh0aGlzLiRsaW5lcywgZGVsdGEsIGRvTm90VmFsaWRhdGUpLCB0aGlzLl9zaWduYWwoXCJjaGFuZ2VcIiwgZGVsdGEpKVxuICAgIH0sIHRoaXMuJHNwbGl0QW5kYXBwbHlMYXJnZURlbHRhID0gZnVuY3Rpb24oZGVsdGEsIE1BWCkge1xuICAgICAgZm9yICh2YXIgbGluZXMgPSBkZWx0YS5saW5lcywgbCA9IGxpbmVzLmxlbmd0aCwgcm93ID0gZGVsdGEuc3RhcnQucm93LCBjb2x1bW4gPSBkZWx0YS5zdGFydC5jb2x1bW4sIGZyb20gPSAwLCB0byA9IDA7Oykge1xuICAgICAgICBmcm9tID0gdG8sIHRvICs9IE1BWCAtIDE7XG4gICAgICAgIHZhciBjaHVuayA9IGxpbmVzLnNsaWNlKGZyb20sIHRvKTtcbiAgICAgICAgaWYgKHRvID4gbCkge1xuICAgICAgICAgIGRlbHRhLmxpbmVzID0gY2h1bmssIGRlbHRhLnN0YXJ0LnJvdyA9IHJvdyArIGZyb20sIGRlbHRhLnN0YXJ0LmNvbHVtbiA9IGNvbHVtbjtcbiAgICAgICAgICBicmVha1xuICAgICAgICB9XG4gICAgICAgIGNodW5rLnB1c2goXCJcIiksIHRoaXMuYXBwbHlEZWx0YSh7XG4gICAgICAgICAgc3RhcnQ6IHRoaXMucG9zKHJvdyArIGZyb20sIGNvbHVtbiksXG4gICAgICAgICAgZW5kOiB0aGlzLnBvcyhyb3cgKyB0bywgY29sdW1uID0gMCksXG4gICAgICAgICAgYWN0aW9uOiBkZWx0YS5hY3Rpb24sXG4gICAgICAgICAgbGluZXM6IGNodW5rXG4gICAgICAgIH0sICEwKVxuICAgICAgfVxuICAgIH0sIHRoaXMucmV2ZXJ0RGVsdGEgPSBmdW5jdGlvbihkZWx0YSkge1xuICAgICAgdGhpcy5hcHBseURlbHRhKHtcbiAgICAgICAgc3RhcnQ6IHRoaXMuY2xvbmVQb3MoZGVsdGEuc3RhcnQpLFxuICAgICAgICBlbmQ6IHRoaXMuY2xvbmVQb3MoZGVsdGEuZW5kKSxcbiAgICAgICAgYWN0aW9uOiBcImluc2VydFwiID09IGRlbHRhLmFjdGlvbiA/IFwicmVtb3ZlXCIgOiBcImluc2VydFwiLFxuICAgICAgICBsaW5lczogZGVsdGEubGluZXMuc2xpY2UoKVxuICAgICAgfSlcbiAgICB9LCB0aGlzLmluZGV4VG9Qb3NpdGlvbiA9IGZ1bmN0aW9uKGluZGV4LCBzdGFydFJvdykge1xuICAgICAgZm9yICh2YXIgbGluZXMgPSB0aGlzLiRsaW5lcyB8fCB0aGlzLmdldEFsbExpbmVzKCksIG5ld2xpbmVMZW5ndGggPSB0aGlzLmdldE5ld0xpbmVDaGFyYWN0ZXIoKS5sZW5ndGgsIGkgPSBzdGFydFJvdyB8fCAwLCBsID0gbGluZXMubGVuZ3RoOyBsID4gaTsgaSsrKVxuICAgICAgICBpZiAoaW5kZXggLT0gbGluZXNbaV0ubGVuZ3RoICsgbmV3bGluZUxlbmd0aCwgMCA+IGluZGV4KSByZXR1cm4ge1xuICAgICAgICAgIHJvdzogaSxcbiAgICAgICAgICBjb2x1bW46IGluZGV4ICsgbGluZXNbaV0ubGVuZ3RoICsgbmV3bGluZUxlbmd0aFxuICAgICAgICB9O1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgcm93OiBsIC0gMSxcbiAgICAgICAgY29sdW1uOiBsaW5lc1tsIC0gMV0ubGVuZ3RoXG4gICAgICB9XG4gICAgfSwgdGhpcy5wb3NpdGlvblRvSW5kZXggPSBmdW5jdGlvbihwb3MsIHN0YXJ0Um93KSB7XG4gICAgICBmb3IgKHZhciBsaW5lcyA9IHRoaXMuJGxpbmVzIHx8IHRoaXMuZ2V0QWxsTGluZXMoKSwgbmV3bGluZUxlbmd0aCA9IHRoaXMuZ2V0TmV3TGluZUNoYXJhY3RlcigpLmxlbmd0aCwgaW5kZXggPSAwLCByb3cgPSBNYXRoLm1pbihwb3Mucm93LCBsaW5lcy5sZW5ndGgpLCBpID0gc3RhcnRSb3cgfHwgMDsgcm93ID4gaTsgKytpKSBpbmRleCArPSBsaW5lc1tpXS5sZW5ndGggKyBuZXdsaW5lTGVuZ3RoO1xuICAgICAgcmV0dXJuIGluZGV4ICsgcG9zLmNvbHVtblxuICAgIH1cbiAgfSkuY2FsbChEb2N1bWVudC5wcm90b3R5cGUpLCBleHBvcnRzLkRvY3VtZW50ID0gRG9jdW1lbnRcbn0pLCBhY2UuZGVmaW5lKFwiYWNlL2xpYi9sYW5nXCIsIFtcInJlcXVpcmVcIiwgXCJleHBvcnRzXCIsIFwibW9kdWxlXCJdLCBmdW5jdGlvbihhY2VxdWlyZSwgZXhwb3J0cykge1xuICBcInVzZSBzdHJpY3RcIjtcbiAgZXhwb3J0cy5sYXN0ID0gZnVuY3Rpb24oYSkge1xuICAgIHJldHVybiBhW2EubGVuZ3RoIC0gMV1cbiAgfSwgZXhwb3J0cy5zdHJpbmdSZXZlcnNlID0gZnVuY3Rpb24oc3RyaW5nKSB7XG4gICAgcmV0dXJuIHN0cmluZy5zcGxpdChcIlwiKS5yZXZlcnNlKCkuam9pbihcIlwiKVxuICB9LCBleHBvcnRzLnN0cmluZ1JlcGVhdCA9IGZ1bmN0aW9uKHN0cmluZywgY291bnQpIHtcbiAgICBmb3IgKHZhciByZXN1bHQgPSBcIlwiOyBjb3VudCA+IDA7KSAxICYgY291bnQgJiYgKHJlc3VsdCArPSBzdHJpbmcpLCAoY291bnQgPj49IDEpICYmIChzdHJpbmcgKz0gc3RyaW5nKTtcbiAgICByZXR1cm4gcmVzdWx0XG4gIH07XG4gIHZhciB0cmltQmVnaW5SZWdleHAgPSAvXlxcc1xccyovLFxuICAgIHRyaW1FbmRSZWdleHAgPSAvXFxzXFxzKiQvO1xuICBleHBvcnRzLnN0cmluZ1RyaW1MZWZ0ID0gZnVuY3Rpb24oc3RyaW5nKSB7XG4gICAgcmV0dXJuIHN0cmluZy5yZXBsYWNlKHRyaW1CZWdpblJlZ2V4cCwgXCJcIilcbiAgfSwgZXhwb3J0cy5zdHJpbmdUcmltUmlnaHQgPSBmdW5jdGlvbihzdHJpbmcpIHtcbiAgICByZXR1cm4gc3RyaW5nLnJlcGxhY2UodHJpbUVuZFJlZ2V4cCwgXCJcIilcbiAgfSwgZXhwb3J0cy5jb3B5T2JqZWN0ID0gZnVuY3Rpb24ob2JqKSB7XG4gICAgdmFyIGNvcHkgPSB7fTtcbiAgICBmb3IgKHZhciBrZXkgaW4gb2JqKSBjb3B5W2tleV0gPSBvYmpba2V5XTtcbiAgICByZXR1cm4gY29weVxuICB9LCBleHBvcnRzLmNvcHlBcnJheSA9IGZ1bmN0aW9uKGFycmF5KSB7XG4gICAgZm9yICh2YXIgY29weSA9IFtdLCBpID0gMCwgbCA9IGFycmF5Lmxlbmd0aDsgbCA+IGk7IGkrKykgY29weVtpXSA9IGFycmF5W2ldICYmIFwib2JqZWN0XCIgPT0gdHlwZW9mIGFycmF5W2ldID8gdGhpcy5jb3B5T2JqZWN0KGFycmF5W2ldKSA6IGFycmF5W2ldO1xuICAgIHJldHVybiBjb3B5XG4gIH0sIGV4cG9ydHMuZGVlcENvcHkgPSBmdW5jdGlvbiBkZWVwQ29weShvYmopIHtcbiAgICBpZiAoXCJvYmplY3RcIiAhPSB0eXBlb2Ygb2JqIHx8ICFvYmopIHJldHVybiBvYmo7XG4gICAgdmFyIGNvcHk7XG4gICAgaWYgKEFycmF5LmlzQXJyYXkob2JqKSkge1xuICAgICAgY29weSA9IFtdO1xuICAgICAgZm9yICh2YXIga2V5ID0gMDsgb2JqLmxlbmd0aCA+IGtleTsga2V5KyspIGNvcHlba2V5XSA9IGRlZXBDb3B5KG9ialtrZXldKTtcbiAgICAgIHJldHVybiBjb3B5XG4gICAgfVxuICAgIGlmIChcIltvYmplY3QgT2JqZWN0XVwiICE9PSBPYmplY3QucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwob2JqKSkgcmV0dXJuIG9iajtcbiAgICBjb3B5ID0ge307XG4gICAgZm9yICh2YXIga2V5IGluIG9iaikgY29weVtrZXldID0gZGVlcENvcHkob2JqW2tleV0pO1xuICAgIHJldHVybiBjb3B5XG4gIH0sIGV4cG9ydHMuYXJyYXlUb01hcCA9IGZ1bmN0aW9uKGFycikge1xuICAgIGZvciAodmFyIG1hcCA9IHt9LCBpID0gMDsgYXJyLmxlbmd0aCA+IGk7IGkrKykgbWFwW2FycltpXV0gPSAxO1xuICAgIHJldHVybiBtYXBcbiAgfSwgZXhwb3J0cy5jcmVhdGVNYXAgPSBmdW5jdGlvbihwcm9wcykge1xuICAgIHZhciBtYXAgPSBPYmplY3QuY3JlYXRlKG51bGwpO1xuICAgIGZvciAodmFyIGkgaW4gcHJvcHMpIG1hcFtpXSA9IHByb3BzW2ldO1xuICAgIHJldHVybiBtYXBcbiAgfSwgZXhwb3J0cy5hcnJheVJlbW92ZSA9IGZ1bmN0aW9uKGFycmF5LCB2YWx1ZSkge1xuICAgIGZvciAodmFyIGkgPSAwOyBhcnJheS5sZW5ndGggPj0gaTsgaSsrKSB2YWx1ZSA9PT0gYXJyYXlbaV0gJiYgYXJyYXkuc3BsaWNlKGksIDEpXG4gIH0sIGV4cG9ydHMuZXNjYXBlUmVnRXhwID0gZnVuY3Rpb24oc3RyKSB7XG4gICAgcmV0dXJuIHN0ci5yZXBsYWNlKC8oWy4qKz9eJHt9KCl8W1xcXVxcL1xcXFxdKS9nLCBcIlxcXFwkMVwiKVxuICB9LCBleHBvcnRzLmVzY2FwZUhUTUwgPSBmdW5jdGlvbihzdHIpIHtcbiAgICByZXR1cm4gc3RyLnJlcGxhY2UoLyYvZywgXCImIzM4O1wiKS5yZXBsYWNlKC9cIi9nLCBcIiYjMzQ7XCIpLnJlcGxhY2UoLycvZywgXCImIzM5O1wiKS5yZXBsYWNlKC88L2csIFwiJiM2MDtcIilcbiAgfSwgZXhwb3J0cy5nZXRNYXRjaE9mZnNldHMgPSBmdW5jdGlvbihzdHJpbmcsIHJlZ0V4cCkge1xuICAgIHZhciBtYXRjaGVzID0gW107XG4gICAgcmV0dXJuIHN0cmluZy5yZXBsYWNlKHJlZ0V4cCwgZnVuY3Rpb24oc3RyKSB7XG4gICAgICBtYXRjaGVzLnB1c2goe1xuICAgICAgICBvZmZzZXQ6IGFyZ3VtZW50c1thcmd1bWVudHMubGVuZ3RoIC0gMl0sXG4gICAgICAgIGxlbmd0aDogc3RyLmxlbmd0aFxuICAgICAgfSlcbiAgICB9KSwgbWF0Y2hlc1xuICB9LCBleHBvcnRzLmRlZmVycmVkQ2FsbCA9IGZ1bmN0aW9uKGZjbikge1xuICAgIHZhciB0aW1lciA9IG51bGwsXG4gICAgICBjYWxsYmFjayA9IGZ1bmN0aW9uKCkge1xuICAgICAgICB0aW1lciA9IG51bGwsIGZjbigpXG4gICAgICB9LFxuICAgICAgZGVmZXJyZWQgPSBmdW5jdGlvbih0aW1lb3V0KSB7XG4gICAgICAgIHJldHVybiBkZWZlcnJlZC5jYW5jZWwoKSwgdGltZXIgPSBzZXRUaW1lb3V0KGNhbGxiYWNrLCB0aW1lb3V0IHx8IDApLCBkZWZlcnJlZFxuICAgICAgfTtcbiAgICByZXR1cm4gZGVmZXJyZWQuc2NoZWR1bGUgPSBkZWZlcnJlZCwgZGVmZXJyZWQuY2FsbCA9IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIHRoaXMuY2FuY2VsKCksIGZjbigpLCBkZWZlcnJlZFxuICAgIH0sIGRlZmVycmVkLmNhbmNlbCA9IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIGNsZWFyVGltZW91dCh0aW1lciksIHRpbWVyID0gbnVsbCwgZGVmZXJyZWRcbiAgICB9LCBkZWZlcnJlZC5pc1BlbmRpbmcgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aW1lclxuICAgIH0sIGRlZmVycmVkXG4gIH0sIGV4cG9ydHMuZGVsYXllZENhbGwgPSBmdW5jdGlvbihmY24sIGRlZmF1bHRUaW1lb3V0KSB7XG4gICAgdmFyIHRpbWVyID0gbnVsbCxcbiAgICAgIGNhbGxiYWNrID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIHRpbWVyID0gbnVsbCwgZmNuKClcbiAgICAgIH0sXG4gICAgICBfc2VsZiA9IGZ1bmN0aW9uKHRpbWVvdXQpIHtcbiAgICAgICAgbnVsbCA9PSB0aW1lciAmJiAodGltZXIgPSBzZXRUaW1lb3V0KGNhbGxiYWNrLCB0aW1lb3V0IHx8IGRlZmF1bHRUaW1lb3V0KSlcbiAgICAgIH07XG4gICAgcmV0dXJuIF9zZWxmLmRlbGF5ID0gZnVuY3Rpb24odGltZW91dCkge1xuICAgICAgdGltZXIgJiYgY2xlYXJUaW1lb3V0KHRpbWVyKSwgdGltZXIgPSBzZXRUaW1lb3V0KGNhbGxiYWNrLCB0aW1lb3V0IHx8IGRlZmF1bHRUaW1lb3V0KVxuICAgIH0sIF9zZWxmLnNjaGVkdWxlID0gX3NlbGYsIF9zZWxmLmNhbGwgPSBmdW5jdGlvbigpIHtcbiAgICAgIHRoaXMuY2FuY2VsKCksIGZjbigpXG4gICAgfSwgX3NlbGYuY2FuY2VsID0gZnVuY3Rpb24oKSB7XG4gICAgICB0aW1lciAmJiBjbGVhclRpbWVvdXQodGltZXIpLCB0aW1lciA9IG51bGxcbiAgICB9LCBfc2VsZi5pc1BlbmRpbmcgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aW1lclxuICAgIH0sIF9zZWxmXG4gIH1cbn0pLCBhY2UuZGVmaW5lKFwiYWNlL3dvcmtlci9taXJyb3JcIiwgW1wicmVxdWlyZVwiLCBcImV4cG9ydHNcIiwgXCJtb2R1bGVcIiwgXCJhY2UvcmFuZ2VcIiwgXCJhY2UvZG9jdW1lbnRcIiwgXCJhY2UvbGliL2xhbmdcIl0sIGZ1bmN0aW9uKGFjZXF1aXJlLCBleHBvcnRzKSB7XG4gIFwidXNlIHN0cmljdFwiO1xuICBhY2VxdWlyZShcIi4uL3JhbmdlXCIpLlJhbmdlO1xuICB2YXIgRG9jdW1lbnQgPSBhY2VxdWlyZShcIi4uL2RvY3VtZW50XCIpLkRvY3VtZW50LFxuICAgIGxhbmcgPSBhY2VxdWlyZShcIi4uL2xpYi9sYW5nXCIpLFxuICAgIE1pcnJvciA9IGV4cG9ydHMuTWlycm9yID0gZnVuY3Rpb24oc2VuZGVyKSB7XG4gICAgICB0aGlzLnNlbmRlciA9IHNlbmRlcjtcbiAgICAgIHZhciBkb2MgPSB0aGlzLmRvYyA9IG5ldyBEb2N1bWVudChcIlwiKSxcbiAgICAgICAgZGVmZXJyZWRVcGRhdGUgPSB0aGlzLmRlZmVycmVkVXBkYXRlID0gbGFuZy5kZWxheWVkQ2FsbCh0aGlzLm9uVXBkYXRlLmJpbmQodGhpcykpLFxuICAgICAgICBfc2VsZiA9IHRoaXM7XG4gICAgICBzZW5kZXIub24oXCJjaGFuZ2VcIiwgZnVuY3Rpb24oZSkge1xuICAgICAgICB2YXIgZGF0YSA9IGUuZGF0YTtcbiAgICAgICAgaWYgKGRhdGFbMF0uc3RhcnQpIGRvYy5hcHBseURlbHRhcyhkYXRhKTtcbiAgICAgICAgZWxzZVxuICAgICAgICAgIGZvciAodmFyIGkgPSAwOyBkYXRhLmxlbmd0aCA+IGk7IGkgKz0gMikge1xuICAgICAgICAgICAgaWYgKEFycmF5LmlzQXJyYXkoZGF0YVtpICsgMV0pKSB2YXIgZCA9IHtcbiAgICAgICAgICAgICAgYWN0aW9uOiBcImluc2VydFwiLFxuICAgICAgICAgICAgICBzdGFydDogZGF0YVtpXSxcbiAgICAgICAgICAgICAgbGluZXM6IGRhdGFbaSArIDFdXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgZWxzZSB2YXIgZCA9IHtcbiAgICAgICAgICAgICAgYWN0aW9uOiBcInJlbW92ZVwiLFxuICAgICAgICAgICAgICBzdGFydDogZGF0YVtpXSxcbiAgICAgICAgICAgICAgZW5kOiBkYXRhW2kgKyAxXVxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGRvYy5hcHBseURlbHRhKGQsICEwKVxuICAgICAgICAgIH1cbiAgICAgICAgcmV0dXJuIF9zZWxmLiR0aW1lb3V0ID8gZGVmZXJyZWRVcGRhdGUuc2NoZWR1bGUoX3NlbGYuJHRpbWVvdXQpIDogKF9zZWxmLm9uVXBkYXRlKCksIHZvaWQgMClcbiAgICAgIH0pXG4gICAgfTtcbiAgKGZ1bmN0aW9uKCkge1xuICAgIHRoaXMuJHRpbWVvdXQgPSA1MDAsIHRoaXMuc2V0VGltZW91dCA9IGZ1bmN0aW9uKHRpbWVvdXQpIHtcbiAgICAgIHRoaXMuJHRpbWVvdXQgPSB0aW1lb3V0XG4gICAgfSwgdGhpcy5zZXRWYWx1ZSA9IGZ1bmN0aW9uKHZhbHVlKSB7XG4gICAgICB0aGlzLmRvYy5zZXRWYWx1ZSh2YWx1ZSksIHRoaXMuZGVmZXJyZWRVcGRhdGUuc2NoZWR1bGUodGhpcy4kdGltZW91dClcbiAgICB9LCB0aGlzLmdldFZhbHVlID0gZnVuY3Rpb24oY2FsbGJhY2tJZCkge1xuICAgICAgdGhpcy5zZW5kZXIuY2FsbGJhY2sodGhpcy5kb2MuZ2V0VmFsdWUoKSwgY2FsbGJhY2tJZClcbiAgICB9LCB0aGlzLm9uVXBkYXRlID0gZnVuY3Rpb24oKSB7fSwgdGhpcy5pc1BlbmRpbmcgPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiB0aGlzLmRlZmVycmVkVXBkYXRlLmlzUGVuZGluZygpXG4gICAgfVxuICB9KS5jYWxsKE1pcnJvci5wcm90b3R5cGUpXG59KSwgYWNlLmRlZmluZShcImFjZS9tb2RlL2pzb24vanNvbl9wYXJzZVwiLCBbXCJyZXF1aXJlXCIsIFwiZXhwb3J0c1wiLCBcIm1vZHVsZVwiXSwgZnVuY3Rpb24oKSB7XG4gIFwidXNlIHN0cmljdFwiO1xuICB2YXIgYXQsIGNoLCB0ZXh0LCB2YWx1ZSwgZXNjYXBlZSA9IHtcbiAgICAgICdcIic6ICdcIicsXG4gICAgICBcIlxcXFxcIjogXCJcXFxcXCIsXG4gICAgICBcIi9cIjogXCIvXCIsXG4gICAgICBiOiBcIlxcYlwiLFxuICAgICAgZjogXCJcXGZcIixcbiAgICAgIG46IFwiXFxuXCIsXG4gICAgICByOiBcIlxcclwiLFxuICAgICAgdDogXCJcdFwiXG4gICAgfSxcbiAgICBlcnJvciA9IGZ1bmN0aW9uKG0pIHtcbiAgICAgIHRocm93IHtcbiAgICAgICAgbmFtZTogXCJTeW50YXhFcnJvclwiLFxuICAgICAgICBtZXNzYWdlOiBtLFxuICAgICAgICBhdDogYXQsXG4gICAgICAgIHRleHQ6IHRleHRcbiAgICAgIH1cbiAgICB9LFxuICAgIHJlc2V0ID0gZnVuY3Rpb24gKG5ld0F0KSB7XG4gICAgICBjaCA9IHRleHQuY2hhckF0KG5ld0F0KTtcbiAgICAgIGF0ID0gbmV3QXQgKyAxO1xuICAgIH0sXG4gICAgbmV4dCA9IGZ1bmN0aW9uKGMpIHtcbiAgICAgIHJldHVybiBjICYmIGMgIT09IGNoICYmIGVycm9yKFwiRXhwZWN0ZWQgJ1wiICsgYyArIFwiJyBpbnN0ZWFkIG9mICdcIiArIGNoICsgXCInXCIpLCBjaCA9IHRleHQuY2hhckF0KGF0KSwgYXQgKz0gMSwgY2hcbiAgICB9LFxuICAgIG5leHRVcFRvID0gZnVuY3Rpb24gKHVwVG8sIGVycm9yTWVzc2FnZSkge1xuICAgICAgbGV0IGN1cnJlbnRBdCA9IGF0LFxuICAgICAgICBpID0gdGV4dC5pbmRleE9mKHVwVG8sIGN1cnJlbnRBdCk7XG4gICAgICBpZiAoaSA8IDApIHtcbiAgICAgICAgZXJyb3IoZXJyb3JNZXNzYWdlIHx8ICdFeHBlY3RlZCBcXCcnICsgdXBUbyArICdcXCcnKTtcbiAgICAgIH1cbiAgICAgIHJlc2V0KGkgKyB1cFRvLmxlbmd0aCk7XG4gICAgICByZXR1cm4gdGV4dC5zdWJzdHJpbmcoY3VycmVudEF0LCBpKTtcbiAgICB9LFxuICAgIHBlZWsgPSBmdW5jdGlvbiAoYykge1xuICAgICAgcmV0dXJuIHRleHQuc3Vic3RyKGF0LCBjLmxlbmd0aCkgPT09IGM7IC8vIG5vY29tbWl0IC0gZG91YmxlIGNoZWNrXG4gICAgfSxcbiAgICBudW1iZXIgPSBmdW5jdGlvbigpIHtcbiAgICAgIHZhciBudW1iZXIsIHN0cmluZyA9IFwiXCI7XG4gICAgICBmb3IgKFwiLVwiID09PSBjaCAmJiAoc3RyaW5nID0gXCItXCIsIG5leHQoXCItXCIpKTsgY2ggPj0gXCIwXCIgJiYgXCI5XCIgPj0gY2g7KSBzdHJpbmcgKz0gY2gsIG5leHQoKTtcbiAgICAgIGlmIChcIi5cIiA9PT0gY2gpXG4gICAgICAgIGZvciAoc3RyaW5nICs9IFwiLlwiOyBuZXh0KCkgJiYgY2ggPj0gXCIwXCIgJiYgXCI5XCIgPj0gY2g7KSBzdHJpbmcgKz0gY2g7XG4gICAgICBpZiAoXCJlXCIgPT09IGNoIHx8IFwiRVwiID09PSBjaClcbiAgICAgICAgZm9yIChzdHJpbmcgKz0gY2gsIG5leHQoKSwgKFwiLVwiID09PSBjaCB8fCBcIitcIiA9PT0gY2gpICYmIChzdHJpbmcgKz0gY2gsIG5leHQoKSk7IGNoID49IFwiMFwiICYmIFwiOVwiID49IGNoOykgc3RyaW5nICs9IGNoLCBuZXh0KCk7XG4gICAgICByZXR1cm4gbnVtYmVyID0gK3N0cmluZywgaXNOYU4obnVtYmVyKSA/IChlcnJvcihcIkJhZCBudW1iZXJcIiksIHZvaWQgMCkgOiBudW1iZXJcbiAgICB9LFxuICAgIHN0cmluZyA9IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIGhleCwgaSwgdWZmZmYsIHN0cmluZyA9IFwiXCI7XG4gICAgICBpZiAoJ1wiJyA9PT0gY2gpIHtcbiAgICAgICAgaWYgKHBlZWsoJ1wiXCInKSkge1xuICAgICAgICAgIC8vIGxpdGVyYWxcbiAgICAgICAgICBuZXh0KCdcIicpO1xuICAgICAgICAgIG5leHQoJ1wiJyk7XG4gICAgICAgICAgcmV0dXJuIG5leHRVcFRvKCdcIlwiXCInLCAnZmFpbGVkIHRvIGZpbmQgY2xvc2luZyBcXCdcIlwiXCJcXCcnKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICBmb3IgKDsgbmV4dCgpOykge1xuICAgICAgICAgICAgaWYgKCdcIicgPT09IGNoKSByZXR1cm4gbmV4dCgpLCBzdHJpbmc7XG4gICAgICAgICAgICBpZiAoXCJcXFxcXCIgPT09IGNoKVxuICAgICAgICAgICAgICBpZiAobmV4dCgpLCBcInVcIiA9PT0gY2gpIHtcbiAgICAgICAgICAgICAgICBmb3IgKHVmZmZmID0gMCwgaSA9IDA7IDQgPiBpICYmIChoZXggPSBwYXJzZUludChuZXh0KCksIDE2KSwgaXNGaW5pdGUoaGV4KSk7IGkgKz0gMSkgdWZmZmYgPSAxNiAqIHVmZmZmICsgaGV4O1xuICAgICAgICAgICAgICAgIHN0cmluZyArPSBTdHJpbmcuZnJvbUNoYXJDb2RlKHVmZmZmKVxuICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGlmIChcInN0cmluZ1wiICE9IHR5cGVvZiBlc2NhcGVlW2NoXSkgYnJlYWs7XG4gICAgICAgICAgICAgICAgc3RyaW5nICs9IGVzY2FwZWVbY2hdXG4gICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2Ugc3RyaW5nICs9IGNoXG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBlcnJvcihcIkJhZCBzdHJpbmdcIilcbiAgICB9LFxuICAgIHdoaXRlID0gZnVuY3Rpb24oKSB7XG4gICAgICBmb3IgKDsgY2ggJiYgXCIgXCIgPj0gY2g7KSBuZXh0KClcbiAgICB9LFxuICAgIHdvcmQgPSBmdW5jdGlvbigpIHtcbiAgICAgIHN3aXRjaCAoY2gpIHtcbiAgICAgICAgY2FzZSBcInRcIjpcbiAgICAgICAgICByZXR1cm4gbmV4dChcInRcIiksIG5leHQoXCJyXCIpLCBuZXh0KFwidVwiKSwgbmV4dChcImVcIiksICEwO1xuICAgICAgICBjYXNlIFwiZlwiOlxuICAgICAgICAgIHJldHVybiBuZXh0KFwiZlwiKSwgbmV4dChcImFcIiksIG5leHQoXCJsXCIpLCBuZXh0KFwic1wiKSwgbmV4dChcImVcIiksICExO1xuICAgICAgICBjYXNlIFwiblwiOlxuICAgICAgICAgIHJldHVybiBuZXh0KFwiblwiKSwgbmV4dChcInVcIiksIG5leHQoXCJsXCIpLCBuZXh0KFwibFwiKSwgbnVsbFxuICAgICAgfVxuICAgICAgZXJyb3IoXCJVbmV4cGVjdGVkICdcIiArIGNoICsgXCInXCIpXG4gICAgfSxcbiAgICBhcnJheSA9IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIGFycmF5ID0gW107XG4gICAgICBpZiAoXCJbXCIgPT09IGNoKSB7XG4gICAgICAgIGlmIChuZXh0KFwiW1wiKSwgd2hpdGUoKSwgXCJdXCIgPT09IGNoKSByZXR1cm4gbmV4dChcIl1cIiksIGFycmF5O1xuICAgICAgICBmb3IgKDsgY2g7KSB7XG4gICAgICAgICAgaWYgKGFycmF5LnB1c2godmFsdWUoKSksIHdoaXRlKCksIFwiXVwiID09PSBjaCkgcmV0dXJuIG5leHQoXCJdXCIpLCBhcnJheTtcbiAgICAgICAgICBuZXh0KFwiLFwiKSwgd2hpdGUoKVxuICAgICAgICB9XG4gICAgICB9XG4gICAgICBlcnJvcihcIkJhZCBhcnJheVwiKVxuICAgIH0sXG4gICAgb2JqZWN0ID0gZnVuY3Rpb24oKSB7XG4gICAgICB2YXIga2V5LCBvYmplY3QgPSB7fTtcbiAgICAgIGlmIChcIntcIiA9PT0gY2gpIHtcbiAgICAgICAgaWYgKG5leHQoXCJ7XCIpLCB3aGl0ZSgpLCBcIn1cIiA9PT0gY2gpIHJldHVybiBuZXh0KFwifVwiKSwgb2JqZWN0O1xuICAgICAgICBmb3IgKDsgY2g7KSB7XG4gICAgICAgICAgaWYgKGtleSA9IHN0cmluZygpLCB3aGl0ZSgpLCBuZXh0KFwiOlwiKSwgT2JqZWN0Lmhhc093blByb3BlcnR5LmNhbGwob2JqZWN0LCBrZXkpICYmIGVycm9yKCdEdXBsaWNhdGUga2V5IFwiJyArIGtleSArICdcIicpLCBvYmplY3Rba2V5XSA9IHZhbHVlKCksIHdoaXRlKCksIFwifVwiID09PSBjaCkgcmV0dXJuIG5leHQoXCJ9XCIpLCBvYmplY3Q7XG4gICAgICAgICAgbmV4dChcIixcIiksIHdoaXRlKClcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgZXJyb3IoXCJCYWQgb2JqZWN0XCIpXG4gICAgfTtcbiAgcmV0dXJuIHZhbHVlID0gZnVuY3Rpb24oKSB7XG4gICAgICBzd2l0Y2ggKHdoaXRlKCksIGNoKSB7XG4gICAgICAgIGNhc2UgXCJ7XCI6XG4gICAgICAgICAgcmV0dXJuIG9iamVjdCgpO1xuICAgICAgICBjYXNlIFwiW1wiOlxuICAgICAgICAgIHJldHVybiBhcnJheSgpO1xuICAgICAgICBjYXNlICdcIic6XG4gICAgICAgICAgcmV0dXJuIHN0cmluZygpO1xuICAgICAgICBjYXNlIFwiLVwiOlxuICAgICAgICAgIHJldHVybiBudW1iZXIoKTtcbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICByZXR1cm4gY2ggPj0gXCIwXCIgJiYgXCI5XCIgPj0gY2ggPyBudW1iZXIoKSA6IHdvcmQoKVxuICAgICAgfVxuICAgIH0sXG4gICAgZnVuY3Rpb24oc291cmNlLCByZXZpdmVyKSB7XG4gICAgICB2YXIgcmVzdWx0O1xuICAgICAgcmV0dXJuIHRleHQgPSBzb3VyY2UsIGF0ID0gMCwgY2ggPSBcIiBcIiwgcmVzdWx0ID0gdmFsdWUoKSwgd2hpdGUoKSwgY2ggJiYgZXJyb3IoXCJTeW50YXggZXJyb3JcIiksIFwiZnVuY3Rpb25cIiA9PSB0eXBlb2YgcmV2aXZlciA/IGZ1bmN0aW9uIHdhbGsoaG9sZGVyLCBrZXkpIHtcbiAgICAgICAgdmFyIGssIHYsIHZhbHVlID0gaG9sZGVyW2tleV07XG4gICAgICAgIGlmICh2YWx1ZSAmJiBcIm9iamVjdFwiID09IHR5cGVvZiB2YWx1ZSlcbiAgICAgICAgICBmb3IgKGsgaW4gdmFsdWUpIE9iamVjdC5oYXNPd25Qcm9wZXJ0eS5jYWxsKHZhbHVlLCBrKSAmJiAodiA9IHdhbGsodmFsdWUsIGspLCB2b2lkIDAgIT09IHYgPyB2YWx1ZVtrXSA9IHYgOiBkZWxldGUgdmFsdWVba10pO1xuICAgICAgICByZXR1cm4gcmV2aXZlci5jYWxsKGhvbGRlciwga2V5LCB2YWx1ZSlcbiAgICAgIH0oe1xuICAgICAgICBcIlwiOiByZXN1bHRcbiAgICAgIH0sIFwiXCIpIDogcmVzdWx0XG4gICAgfVxufSksIGFjZS5kZWZpbmUoXCJhY2UvbW9kZS9qc29uX3dvcmtlclwiLCBbXCJyZXF1aXJlXCIsIFwiZXhwb3J0c1wiLCBcIm1vZHVsZVwiLCBcImFjZS9saWIvb29wXCIsIFwiYWNlL3dvcmtlci9taXJyb3JcIiwgXCJhY2UvbW9kZS9qc29uL2pzb25fcGFyc2VcIl0sIGZ1bmN0aW9uKGFjZXF1aXJlLCBleHBvcnRzKSB7XG4gIFwidXNlIHN0cmljdFwiO1xuICB2YXIgb29wID0gYWNlcXVpcmUoXCIuLi9saWIvb29wXCIpLFxuICAgIE1pcnJvciA9IGFjZXF1aXJlKFwiLi4vd29ya2VyL21pcnJvclwiKS5NaXJyb3IsXG4gICAgcGFyc2UgPSBhY2VxdWlyZShcIi4vanNvbi9qc29uX3BhcnNlXCIpLFxuICAgIEpzb25Xb3JrZXIgPSBleHBvcnRzLkpzb25Xb3JrZXIgPSBmdW5jdGlvbihzZW5kZXIpIHtcbiAgICAgIE1pcnJvci5jYWxsKHRoaXMsIHNlbmRlciksIHRoaXMuc2V0VGltZW91dCgyMDApXG4gICAgfTtcbiAgb29wLmluaGVyaXRzKEpzb25Xb3JrZXIsIE1pcnJvciksXG4gICAgZnVuY3Rpb24oKSB7XG4gICAgICB0aGlzLm9uVXBkYXRlID0gZnVuY3Rpb24oKSB7XG4gICAgICAgIHZhciB2YWx1ZSA9IHRoaXMuZG9jLmdldFZhbHVlKCksXG4gICAgICAgICAgZXJyb3JzID0gW107XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgdmFsdWUgJiYgcGFyc2UodmFsdWUpXG4gICAgICAgIH0gY2F0Y2ggKGUpIHtcbiAgICAgICAgICB2YXIgcG9zID0gdGhpcy5kb2MuaW5kZXhUb1Bvc2l0aW9uKGUuYXQgLSAxKTtcbiAgICAgICAgICBlcnJvcnMucHVzaCh7XG4gICAgICAgICAgICByb3c6IHBvcy5yb3csXG4gICAgICAgICAgICBjb2x1bW46IHBvcy5jb2x1bW4sXG4gICAgICAgICAgICB0ZXh0OiBlLm1lc3NhZ2UsXG4gICAgICAgICAgICB0eXBlOiBcImVycm9yXCJcbiAgICAgICAgICB9KVxuICAgICAgICB9XG4gICAgICAgIHRoaXMuc2VuZGVyLmVtaXQoXCJhbm5vdGF0ZVwiLCBlcnJvcnMpXG4gICAgICB9XG4gICAgfS5jYWxsKEpzb25Xb3JrZXIucHJvdG90eXBlKVxufSksIGFjZS5kZWZpbmUoXCJhY2UvbGliL2VzNS1zaGltXCIsIFtcInJlcXVpcmVcIiwgXCJleHBvcnRzXCIsIFwibW9kdWxlXCJdLCBmdW5jdGlvbigpIHtcbiAgZnVuY3Rpb24gRW1wdHkoKSB7fVxuXG4gIGZ1bmN0aW9uIGRvZXNEZWZpbmVQcm9wZXJ0eVdvcmsob2JqZWN0KSB7XG4gICAgdHJ5IHtcbiAgICAgIHJldHVybiBPYmplY3QuZGVmaW5lUHJvcGVydHkob2JqZWN0LCBcInNlbnRpbmVsXCIsIHt9KSwgXCJzZW50aW5lbFwiIGluIG9iamVjdFxuICAgIH0gY2F0Y2ggKGV4Y2VwdGlvbikge31cbiAgfVxuXG4gIGZ1bmN0aW9uIHRvSW50ZWdlcihuKSB7XG4gICAgcmV0dXJuIG4gPSArbiwgbiAhPT0gbiA/IG4gPSAwIDogMCAhPT0gbiAmJiBuICE9PSAxIC8gMCAmJiBuICE9PSAtKDEgLyAwKSAmJiAobiA9IChuID4gMCB8fCAtMSkgKiBNYXRoLmZsb29yKE1hdGguYWJzKG4pKSksIG5cbiAgfVxuICBGdW5jdGlvbi5wcm90b3R5cGUuYmluZCB8fCAoRnVuY3Rpb24ucHJvdG90eXBlLmJpbmQgPSBmdW5jdGlvbih0aGF0KSB7XG4gICAgdmFyIHRhcmdldCA9IHRoaXM7XG4gICAgaWYgKFwiZnVuY3Rpb25cIiAhPSB0eXBlb2YgdGFyZ2V0KSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiRnVuY3Rpb24ucHJvdG90eXBlLmJpbmQgY2FsbGVkIG9uIGluY29tcGF0aWJsZSBcIiArIHRhcmdldCk7XG4gICAgdmFyIGFyZ3MgPSBzbGljZS5jYWxsKGFyZ3VtZW50cywgMSksXG4gICAgICBib3VuZCA9IGZ1bmN0aW9uKCkge1xuICAgICAgICBpZiAodGhpcyBpbnN0YW5jZW9mIGJvdW5kKSB7XG4gICAgICAgICAgdmFyIHJlc3VsdCA9IHRhcmdldC5hcHBseSh0aGlzLCBhcmdzLmNvbmNhdChzbGljZS5jYWxsKGFyZ3VtZW50cykpKTtcbiAgICAgICAgICByZXR1cm4gT2JqZWN0KHJlc3VsdCkgPT09IHJlc3VsdCA/IHJlc3VsdCA6IHRoaXNcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdGFyZ2V0LmFwcGx5KHRoYXQsIGFyZ3MuY29uY2F0KHNsaWNlLmNhbGwoYXJndW1lbnRzKSkpXG4gICAgICB9O1xuICAgIHJldHVybiB0YXJnZXQucHJvdG90eXBlICYmIChFbXB0eS5wcm90b3R5cGUgPSB0YXJnZXQucHJvdG90eXBlLCBib3VuZC5wcm90b3R5cGUgPSBuZXcgRW1wdHksIEVtcHR5LnByb3RvdHlwZSA9IG51bGwpLCBib3VuZFxuICB9KTtcbiAgdmFyIGRlZmluZUdldHRlciwgZGVmaW5lU2V0dGVyLCBsb29rdXBHZXR0ZXIsIGxvb2t1cFNldHRlciwgc3VwcG9ydHNBY2Nlc3NvcnMsIGNhbGwgPSBGdW5jdGlvbi5wcm90b3R5cGUuY2FsbCxcbiAgICBwcm90b3R5cGVPZkFycmF5ID0gQXJyYXkucHJvdG90eXBlLFxuICAgIHByb3RvdHlwZU9mT2JqZWN0ID0gT2JqZWN0LnByb3RvdHlwZSxcbiAgICBzbGljZSA9IHByb3RvdHlwZU9mQXJyYXkuc2xpY2UsXG4gICAgX3RvU3RyaW5nID0gY2FsbC5iaW5kKHByb3RvdHlwZU9mT2JqZWN0LnRvU3RyaW5nKSxcbiAgICBvd25zID0gY2FsbC5iaW5kKHByb3RvdHlwZU9mT2JqZWN0Lmhhc093blByb3BlcnR5KTtcbiAgaWYgKChzdXBwb3J0c0FjY2Vzc29ycyA9IG93bnMocHJvdG90eXBlT2ZPYmplY3QsIFwiX19kZWZpbmVHZXR0ZXJfX1wiKSkgJiYgKGRlZmluZUdldHRlciA9IGNhbGwuYmluZChwcm90b3R5cGVPZk9iamVjdC5fX2RlZmluZUdldHRlcl9fKSwgZGVmaW5lU2V0dGVyID0gY2FsbC5iaW5kKHByb3RvdHlwZU9mT2JqZWN0Ll9fZGVmaW5lU2V0dGVyX18pLCBsb29rdXBHZXR0ZXIgPSBjYWxsLmJpbmQocHJvdG90eXBlT2ZPYmplY3QuX19sb29rdXBHZXR0ZXJfXyksIGxvb2t1cFNldHRlciA9IGNhbGwuYmluZChwcm90b3R5cGVPZk9iamVjdC5fX2xvb2t1cFNldHRlcl9fKSksIDIgIT0gWzEsIDJdLnNwbGljZSgwKS5sZW5ndGgpXG4gICAgaWYgKGZ1bmN0aW9uKCkge1xuICAgICAgICBmdW5jdGlvbiBtYWtlQXJyYXkobCkge1xuICAgICAgICAgIHZhciBhID0gQXJyYXkobCArIDIpO1xuICAgICAgICAgIHJldHVybiBhWzBdID0gYVsxXSA9IDAsIGFcbiAgICAgICAgfVxuICAgICAgICB2YXIgbGVuZ3RoQmVmb3JlLCBhcnJheSA9IFtdO1xuICAgICAgICByZXR1cm4gYXJyYXkuc3BsaWNlLmFwcGx5KGFycmF5LCBtYWtlQXJyYXkoMjApKSwgYXJyYXkuc3BsaWNlLmFwcGx5KGFycmF5LCBtYWtlQXJyYXkoMjYpKSwgbGVuZ3RoQmVmb3JlID0gYXJyYXkubGVuZ3RoLCBhcnJheS5zcGxpY2UoNSwgMCwgXCJYWFhcIiksIGxlbmd0aEJlZm9yZSArIDEgPT0gYXJyYXkubGVuZ3RoLCBsZW5ndGhCZWZvcmUgKyAxID09IGFycmF5Lmxlbmd0aCA/ICEwIDogdm9pZCAwXG4gICAgICB9KCkpIHtcbiAgICAgIHZhciBhcnJheV9zcGxpY2UgPSBBcnJheS5wcm90b3R5cGUuc3BsaWNlO1xuICAgICAgQXJyYXkucHJvdG90eXBlLnNwbGljZSA9IGZ1bmN0aW9uKHN0YXJ0LCBkZWxldGVDb3VudCkge1xuICAgICAgICByZXR1cm4gYXJndW1lbnRzLmxlbmd0aCA/IGFycmF5X3NwbGljZS5hcHBseSh0aGlzLCBbdm9pZCAwID09PSBzdGFydCA/IDAgOiBzdGFydCwgdm9pZCAwID09PSBkZWxldGVDb3VudCA/IHRoaXMubGVuZ3RoIC0gc3RhcnQgOiBkZWxldGVDb3VudF0uY29uY2F0KHNsaWNlLmNhbGwoYXJndW1lbnRzLCAyKSkpIDogW11cbiAgICAgIH1cbiAgICB9IGVsc2UgQXJyYXkucHJvdG90eXBlLnNwbGljZSA9IGZ1bmN0aW9uKHBvcywgcmVtb3ZlQ291bnQpIHtcbiAgICAgIHZhciBsZW5ndGggPSB0aGlzLmxlbmd0aDtcbiAgICAgIHBvcyA+IDAgPyBwb3MgPiBsZW5ndGggJiYgKHBvcyA9IGxlbmd0aCkgOiB2b2lkIDAgPT0gcG9zID8gcG9zID0gMCA6IDAgPiBwb3MgJiYgKHBvcyA9IE1hdGgubWF4KGxlbmd0aCArIHBvcywgMCkpLCBsZW5ndGggPiBwb3MgKyByZW1vdmVDb3VudCB8fCAocmVtb3ZlQ291bnQgPSBsZW5ndGggLSBwb3MpO1xuICAgICAgdmFyIHJlbW92ZWQgPSB0aGlzLnNsaWNlKHBvcywgcG9zICsgcmVtb3ZlQ291bnQpLFxuICAgICAgICBpbnNlcnQgPSBzbGljZS5jYWxsKGFyZ3VtZW50cywgMiksXG4gICAgICAgIGFkZCA9IGluc2VydC5sZW5ndGg7XG4gICAgICBpZiAocG9zID09PSBsZW5ndGgpIGFkZCAmJiB0aGlzLnB1c2guYXBwbHkodGhpcywgaW5zZXJ0KTtcbiAgICAgIGVsc2Uge1xuICAgICAgICB2YXIgcmVtb3ZlID0gTWF0aC5taW4ocmVtb3ZlQ291bnQsIGxlbmd0aCAtIHBvcyksXG4gICAgICAgICAgdGFpbE9sZFBvcyA9IHBvcyArIHJlbW92ZSxcbiAgICAgICAgICB0YWlsTmV3UG9zID0gdGFpbE9sZFBvcyArIGFkZCAtIHJlbW92ZSxcbiAgICAgICAgICB0YWlsQ291bnQgPSBsZW5ndGggLSB0YWlsT2xkUG9zLFxuICAgICAgICAgIGxlbmd0aEFmdGVyUmVtb3ZlID0gbGVuZ3RoIC0gcmVtb3ZlO1xuICAgICAgICBpZiAodGFpbE9sZFBvcyA+IHRhaWxOZXdQb3MpXG4gICAgICAgICAgZm9yICh2YXIgaSA9IDA7IHRhaWxDb3VudCA+IGk7ICsraSkgdGhpc1t0YWlsTmV3UG9zICsgaV0gPSB0aGlzW3RhaWxPbGRQb3MgKyBpXTtcbiAgICAgICAgZWxzZSBpZiAodGFpbE5ld1BvcyA+IHRhaWxPbGRQb3MpXG4gICAgICAgICAgZm9yIChpID0gdGFpbENvdW50OyBpLS07KSB0aGlzW3RhaWxOZXdQb3MgKyBpXSA9IHRoaXNbdGFpbE9sZFBvcyArIGldO1xuICAgICAgICBpZiAoYWRkICYmIHBvcyA9PT0gbGVuZ3RoQWZ0ZXJSZW1vdmUpIHRoaXMubGVuZ3RoID0gbGVuZ3RoQWZ0ZXJSZW1vdmUsIHRoaXMucHVzaC5hcHBseSh0aGlzLCBpbnNlcnQpO1xuICAgICAgICBlbHNlXG4gICAgICAgICAgZm9yICh0aGlzLmxlbmd0aCA9IGxlbmd0aEFmdGVyUmVtb3ZlICsgYWRkLCBpID0gMDsgYWRkID4gaTsgKytpKSB0aGlzW3BvcyArIGldID0gaW5zZXJ0W2ldXG4gICAgICB9XG4gICAgICByZXR1cm4gcmVtb3ZlZFxuICAgIH07XG4gIEFycmF5LmlzQXJyYXkgfHwgKEFycmF5LmlzQXJyYXkgPSBmdW5jdGlvbihvYmopIHtcbiAgICByZXR1cm4gXCJbb2JqZWN0IEFycmF5XVwiID09IF90b1N0cmluZyhvYmopXG4gIH0pO1xuICB2YXIgYm94ZWRTdHJpbmcgPSBPYmplY3QoXCJhXCIpLFxuICAgIHNwbGl0U3RyaW5nID0gXCJhXCIgIT0gYm94ZWRTdHJpbmdbMF0gfHwgISgwIGluIGJveGVkU3RyaW5nKTtcbiAgaWYgKEFycmF5LnByb3RvdHlwZS5mb3JFYWNoIHx8IChBcnJheS5wcm90b3R5cGUuZm9yRWFjaCA9IGZ1bmN0aW9uKGZ1bikge1xuICAgICAgdmFyIG9iamVjdCA9IHRvT2JqZWN0KHRoaXMpLFxuICAgICAgICBzZWxmID0gc3BsaXRTdHJpbmcgJiYgXCJbb2JqZWN0IFN0cmluZ11cIiA9PSBfdG9TdHJpbmcodGhpcykgPyB0aGlzLnNwbGl0KFwiXCIpIDogb2JqZWN0LFxuICAgICAgICB0aGlzcCA9IGFyZ3VtZW50c1sxXSxcbiAgICAgICAgaSA9IC0xLFxuICAgICAgICBsZW5ndGggPSBzZWxmLmxlbmd0aCA+Pj4gMDtcbiAgICAgIGlmIChcIltvYmplY3QgRnVuY3Rpb25dXCIgIT0gX3RvU3RyaW5nKGZ1bikpIHRocm93IG5ldyBUeXBlRXJyb3I7XG4gICAgICBmb3IgKDsgbGVuZ3RoID4gKytpOykgaSBpbiBzZWxmICYmIGZ1bi5jYWxsKHRoaXNwLCBzZWxmW2ldLCBpLCBvYmplY3QpXG4gICAgfSksIEFycmF5LnByb3RvdHlwZS5tYXAgfHwgKEFycmF5LnByb3RvdHlwZS5tYXAgPSBmdW5jdGlvbihmdW4pIHtcbiAgICAgIHZhciBvYmplY3QgPSB0b09iamVjdCh0aGlzKSxcbiAgICAgICAgc2VsZiA9IHNwbGl0U3RyaW5nICYmIFwiW29iamVjdCBTdHJpbmddXCIgPT0gX3RvU3RyaW5nKHRoaXMpID8gdGhpcy5zcGxpdChcIlwiKSA6IG9iamVjdCxcbiAgICAgICAgbGVuZ3RoID0gc2VsZi5sZW5ndGggPj4+IDAsXG4gICAgICAgIHJlc3VsdCA9IEFycmF5KGxlbmd0aCksXG4gICAgICAgIHRoaXNwID0gYXJndW1lbnRzWzFdO1xuICAgICAgaWYgKFwiW29iamVjdCBGdW5jdGlvbl1cIiAhPSBfdG9TdHJpbmcoZnVuKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihmdW4gKyBcIiBpcyBub3QgYSBmdW5jdGlvblwiKTtcbiAgICAgIGZvciAodmFyIGkgPSAwOyBsZW5ndGggPiBpOyBpKyspIGkgaW4gc2VsZiAmJiAocmVzdWx0W2ldID0gZnVuLmNhbGwodGhpc3AsIHNlbGZbaV0sIGksIG9iamVjdCkpO1xuICAgICAgcmV0dXJuIHJlc3VsdFxuICAgIH0pLCBBcnJheS5wcm90b3R5cGUuZmlsdGVyIHx8IChBcnJheS5wcm90b3R5cGUuZmlsdGVyID0gZnVuY3Rpb24oZnVuKSB7XG4gICAgICB2YXIgdmFsdWUsIG9iamVjdCA9IHRvT2JqZWN0KHRoaXMpLFxuICAgICAgICBzZWxmID0gc3BsaXRTdHJpbmcgJiYgXCJbb2JqZWN0IFN0cmluZ11cIiA9PSBfdG9TdHJpbmcodGhpcykgPyB0aGlzLnNwbGl0KFwiXCIpIDogb2JqZWN0LFxuICAgICAgICBsZW5ndGggPSBzZWxmLmxlbmd0aCA+Pj4gMCxcbiAgICAgICAgcmVzdWx0ID0gW10sXG4gICAgICAgIHRoaXNwID0gYXJndW1lbnRzWzFdO1xuICAgICAgaWYgKFwiW29iamVjdCBGdW5jdGlvbl1cIiAhPSBfdG9TdHJpbmcoZnVuKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihmdW4gKyBcIiBpcyBub3QgYSBmdW5jdGlvblwiKTtcbiAgICAgIGZvciAodmFyIGkgPSAwOyBsZW5ndGggPiBpOyBpKyspIGkgaW4gc2VsZiAmJiAodmFsdWUgPSBzZWxmW2ldLCBmdW4uY2FsbCh0aGlzcCwgdmFsdWUsIGksIG9iamVjdCkgJiYgcmVzdWx0LnB1c2godmFsdWUpKTtcbiAgICAgIHJldHVybiByZXN1bHRcbiAgICB9KSwgQXJyYXkucHJvdG90eXBlLmV2ZXJ5IHx8IChBcnJheS5wcm90b3R5cGUuZXZlcnkgPSBmdW5jdGlvbihmdW4pIHtcbiAgICAgIHZhciBvYmplY3QgPSB0b09iamVjdCh0aGlzKSxcbiAgICAgICAgc2VsZiA9IHNwbGl0U3RyaW5nICYmIFwiW29iamVjdCBTdHJpbmddXCIgPT0gX3RvU3RyaW5nKHRoaXMpID8gdGhpcy5zcGxpdChcIlwiKSA6IG9iamVjdCxcbiAgICAgICAgbGVuZ3RoID0gc2VsZi5sZW5ndGggPj4+IDAsXG4gICAgICAgIHRoaXNwID0gYXJndW1lbnRzWzFdO1xuICAgICAgaWYgKFwiW29iamVjdCBGdW5jdGlvbl1cIiAhPSBfdG9TdHJpbmcoZnVuKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihmdW4gKyBcIiBpcyBub3QgYSBmdW5jdGlvblwiKTtcbiAgICAgIGZvciAodmFyIGkgPSAwOyBsZW5ndGggPiBpOyBpKyspXG4gICAgICAgIGlmIChpIGluIHNlbGYgJiYgIWZ1bi5jYWxsKHRoaXNwLCBzZWxmW2ldLCBpLCBvYmplY3QpKSByZXR1cm4gITE7XG4gICAgICByZXR1cm4gITBcbiAgICB9KSwgQXJyYXkucHJvdG90eXBlLnNvbWUgfHwgKEFycmF5LnByb3RvdHlwZS5zb21lID0gZnVuY3Rpb24oZnVuKSB7XG4gICAgICB2YXIgb2JqZWN0ID0gdG9PYmplY3QodGhpcyksXG4gICAgICAgIHNlbGYgPSBzcGxpdFN0cmluZyAmJiBcIltvYmplY3QgU3RyaW5nXVwiID09IF90b1N0cmluZyh0aGlzKSA/IHRoaXMuc3BsaXQoXCJcIikgOiBvYmplY3QsXG4gICAgICAgIGxlbmd0aCA9IHNlbGYubGVuZ3RoID4+PiAwLFxuICAgICAgICB0aGlzcCA9IGFyZ3VtZW50c1sxXTtcbiAgICAgIGlmIChcIltvYmplY3QgRnVuY3Rpb25dXCIgIT0gX3RvU3RyaW5nKGZ1bikpIHRocm93IG5ldyBUeXBlRXJyb3IoZnVuICsgXCIgaXMgbm90IGEgZnVuY3Rpb25cIik7XG4gICAgICBmb3IgKHZhciBpID0gMDsgbGVuZ3RoID4gaTsgaSsrKVxuICAgICAgICBpZiAoaSBpbiBzZWxmICYmIGZ1bi5jYWxsKHRoaXNwLCBzZWxmW2ldLCBpLCBvYmplY3QpKSByZXR1cm4gITA7XG4gICAgICByZXR1cm4gITFcbiAgICB9KSwgQXJyYXkucHJvdG90eXBlLnJlZHVjZSB8fCAoQXJyYXkucHJvdG90eXBlLnJlZHVjZSA9IGZ1bmN0aW9uKGZ1bikge1xuICAgICAgdmFyIG9iamVjdCA9IHRvT2JqZWN0KHRoaXMpLFxuICAgICAgICBzZWxmID0gc3BsaXRTdHJpbmcgJiYgXCJbb2JqZWN0IFN0cmluZ11cIiA9PSBfdG9TdHJpbmcodGhpcykgPyB0aGlzLnNwbGl0KFwiXCIpIDogb2JqZWN0LFxuICAgICAgICBsZW5ndGggPSBzZWxmLmxlbmd0aCA+Pj4gMDtcbiAgICAgIGlmIChcIltvYmplY3QgRnVuY3Rpb25dXCIgIT0gX3RvU3RyaW5nKGZ1bikpIHRocm93IG5ldyBUeXBlRXJyb3IoZnVuICsgXCIgaXMgbm90IGEgZnVuY3Rpb25cIik7XG4gICAgICBpZiAoIWxlbmd0aCAmJiAxID09IGFyZ3VtZW50cy5sZW5ndGgpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJyZWR1Y2Ugb2YgZW1wdHkgYXJyYXkgd2l0aCBubyBpbml0aWFsIHZhbHVlXCIpO1xuICAgICAgdmFyIHJlc3VsdCwgaSA9IDA7XG4gICAgICBpZiAoYXJndW1lbnRzLmxlbmd0aCA+PSAyKSByZXN1bHQgPSBhcmd1bWVudHNbMV07XG4gICAgICBlbHNlXG4gICAgICAgIGZvciAoOzspIHtcbiAgICAgICAgICBpZiAoaSBpbiBzZWxmKSB7XG4gICAgICAgICAgICByZXN1bHQgPSBzZWxmW2krK107XG4gICAgICAgICAgICBicmVha1xuICAgICAgICAgIH1cbiAgICAgICAgICBpZiAoKytpID49IGxlbmd0aCkgdGhyb3cgbmV3IFR5cGVFcnJvcihcInJlZHVjZSBvZiBlbXB0eSBhcnJheSB3aXRoIG5vIGluaXRpYWwgdmFsdWVcIilcbiAgICAgICAgfVxuICAgICAgZm9yICg7IGxlbmd0aCA+IGk7IGkrKykgaSBpbiBzZWxmICYmIChyZXN1bHQgPSBmdW4uY2FsbCh2b2lkIDAsIHJlc3VsdCwgc2VsZltpXSwgaSwgb2JqZWN0KSk7XG4gICAgICByZXR1cm4gcmVzdWx0XG4gICAgfSksIEFycmF5LnByb3RvdHlwZS5yZWR1Y2VSaWdodCB8fCAoQXJyYXkucHJvdG90eXBlLnJlZHVjZVJpZ2h0ID0gZnVuY3Rpb24oZnVuKSB7XG4gICAgICB2YXIgb2JqZWN0ID0gdG9PYmplY3QodGhpcyksXG4gICAgICAgIHNlbGYgPSBzcGxpdFN0cmluZyAmJiBcIltvYmplY3QgU3RyaW5nXVwiID09IF90b1N0cmluZyh0aGlzKSA/IHRoaXMuc3BsaXQoXCJcIikgOiBvYmplY3QsXG4gICAgICAgIGxlbmd0aCA9IHNlbGYubGVuZ3RoID4+PiAwO1xuICAgICAgaWYgKFwiW29iamVjdCBGdW5jdGlvbl1cIiAhPSBfdG9TdHJpbmcoZnVuKSkgdGhyb3cgbmV3IFR5cGVFcnJvcihmdW4gKyBcIiBpcyBub3QgYSBmdW5jdGlvblwiKTtcbiAgICAgIGlmICghbGVuZ3RoICYmIDEgPT0gYXJndW1lbnRzLmxlbmd0aCkgdGhyb3cgbmV3IFR5cGVFcnJvcihcInJlZHVjZVJpZ2h0IG9mIGVtcHR5IGFycmF5IHdpdGggbm8gaW5pdGlhbCB2YWx1ZVwiKTtcbiAgICAgIHZhciByZXN1bHQsIGkgPSBsZW5ndGggLSAxO1xuICAgICAgaWYgKGFyZ3VtZW50cy5sZW5ndGggPj0gMikgcmVzdWx0ID0gYXJndW1lbnRzWzFdO1xuICAgICAgZWxzZVxuICAgICAgICBmb3IgKDs7KSB7XG4gICAgICAgICAgaWYgKGkgaW4gc2VsZikge1xuICAgICAgICAgICAgcmVzdWx0ID0gc2VsZltpLS1dO1xuICAgICAgICAgICAgYnJlYWtcbiAgICAgICAgICB9XG4gICAgICAgICAgaWYgKDAgPiAtLWkpIHRocm93IG5ldyBUeXBlRXJyb3IoXCJyZWR1Y2VSaWdodCBvZiBlbXB0eSBhcnJheSB3aXRoIG5vIGluaXRpYWwgdmFsdWVcIilcbiAgICAgICAgfVxuICAgICAgZG8gaSBpbiB0aGlzICYmIChyZXN1bHQgPSBmdW4uY2FsbCh2b2lkIDAsIHJlc3VsdCwgc2VsZltpXSwgaSwgb2JqZWN0KSk7IHdoaWxlIChpLS0pO1xuICAgICAgcmV0dXJuIHJlc3VsdFxuICAgIH0pLCBBcnJheS5wcm90b3R5cGUuaW5kZXhPZiAmJiAtMSA9PSBbMCwgMV0uaW5kZXhPZigxLCAyKSB8fCAoQXJyYXkucHJvdG90eXBlLmluZGV4T2YgPSBmdW5jdGlvbihzb3VnaHQpIHtcbiAgICAgIHZhciBzZWxmID0gc3BsaXRTdHJpbmcgJiYgXCJbb2JqZWN0IFN0cmluZ11cIiA9PSBfdG9TdHJpbmcodGhpcykgPyB0aGlzLnNwbGl0KFwiXCIpIDogdG9PYmplY3QodGhpcyksXG4gICAgICAgIGxlbmd0aCA9IHNlbGYubGVuZ3RoID4+PiAwO1xuICAgICAgaWYgKCFsZW5ndGgpIHJldHVybiAtMTtcbiAgICAgIHZhciBpID0gMDtcbiAgICAgIGZvciAoYXJndW1lbnRzLmxlbmd0aCA+IDEgJiYgKGkgPSB0b0ludGVnZXIoYXJndW1lbnRzWzFdKSksIGkgPSBpID49IDAgPyBpIDogTWF0aC5tYXgoMCwgbGVuZ3RoICsgaSk7IGxlbmd0aCA+IGk7IGkrKylcbiAgICAgICAgaWYgKGkgaW4gc2VsZiAmJiBzZWxmW2ldID09PSBzb3VnaHQpIHJldHVybiBpO1xuICAgICAgcmV0dXJuIC0xXG4gICAgfSksIEFycmF5LnByb3RvdHlwZS5sYXN0SW5kZXhPZiAmJiAtMSA9PSBbMCwgMV0ubGFzdEluZGV4T2YoMCwgLTMpIHx8IChBcnJheS5wcm90b3R5cGUubGFzdEluZGV4T2YgPSBmdW5jdGlvbihzb3VnaHQpIHtcbiAgICAgIHZhciBzZWxmID0gc3BsaXRTdHJpbmcgJiYgXCJbb2JqZWN0IFN0cmluZ11cIiA9PSBfdG9TdHJpbmcodGhpcykgPyB0aGlzLnNwbGl0KFwiXCIpIDogdG9PYmplY3QodGhpcyksXG4gICAgICAgIGxlbmd0aCA9IHNlbGYubGVuZ3RoID4+PiAwO1xuICAgICAgaWYgKCFsZW5ndGgpIHJldHVybiAtMTtcbiAgICAgIHZhciBpID0gbGVuZ3RoIC0gMTtcbiAgICAgIGZvciAoYXJndW1lbnRzLmxlbmd0aCA+IDEgJiYgKGkgPSBNYXRoLm1pbihpLCB0b0ludGVnZXIoYXJndW1lbnRzWzFdKSkpLCBpID0gaSA+PSAwID8gaSA6IGxlbmd0aCAtIE1hdGguYWJzKGkpOyBpID49IDA7IGktLSlcbiAgICAgICAgaWYgKGkgaW4gc2VsZiAmJiBzb3VnaHQgPT09IHNlbGZbaV0pIHJldHVybiBpO1xuICAgICAgcmV0dXJuIC0xXG4gICAgfSksIE9iamVjdC5nZXRQcm90b3R5cGVPZiB8fCAoT2JqZWN0LmdldFByb3RvdHlwZU9mID0gZnVuY3Rpb24ob2JqZWN0KSB7XG4gICAgICByZXR1cm4gb2JqZWN0Ll9fcHJvdG9fXyB8fCAob2JqZWN0LmNvbnN0cnVjdG9yID8gb2JqZWN0LmNvbnN0cnVjdG9yLnByb3RvdHlwZSA6IHByb3RvdHlwZU9mT2JqZWN0KVxuICAgIH0pLCAhT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcikge1xuICAgIHZhciBFUlJfTk9OX09CSkVDVCA9IFwiT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvciBjYWxsZWQgb24gYSBub24tb2JqZWN0OiBcIjtcbiAgICBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0eSkge1xuICAgICAgaWYgKFwib2JqZWN0XCIgIT0gdHlwZW9mIG9iamVjdCAmJiBcImZ1bmN0aW9uXCIgIT0gdHlwZW9mIG9iamVjdCB8fCBudWxsID09PSBvYmplY3QpIHRocm93IG5ldyBUeXBlRXJyb3IoRVJSX05PTl9PQkpFQ1QgKyBvYmplY3QpO1xuICAgICAgaWYgKG93bnMob2JqZWN0LCBwcm9wZXJ0eSkpIHtcbiAgICAgICAgdmFyIGRlc2NyaXB0b3IsIGdldHRlciwgc2V0dGVyO1xuICAgICAgICBpZiAoZGVzY3JpcHRvciA9IHtcbiAgICAgICAgICAgIGVudW1lcmFibGU6ICEwLFxuICAgICAgICAgICAgY29uZmlndXJhYmxlOiAhMFxuICAgICAgICAgIH0sIHN1cHBvcnRzQWNjZXNzb3JzKSB7XG4gICAgICAgICAgdmFyIHByb3RvdHlwZSA9IG9iamVjdC5fX3Byb3RvX187XG4gICAgICAgICAgb2JqZWN0Ll9fcHJvdG9fXyA9IHByb3RvdHlwZU9mT2JqZWN0O1xuICAgICAgICAgIHZhciBnZXR0ZXIgPSBsb29rdXBHZXR0ZXIob2JqZWN0LCBwcm9wZXJ0eSksXG4gICAgICAgICAgICBzZXR0ZXIgPSBsb29rdXBTZXR0ZXIob2JqZWN0LCBwcm9wZXJ0eSk7XG4gICAgICAgICAgaWYgKG9iamVjdC5fX3Byb3RvX18gPSBwcm90b3R5cGUsIGdldHRlciB8fCBzZXR0ZXIpIHJldHVybiBnZXR0ZXIgJiYgKGRlc2NyaXB0b3IuZ2V0ID0gZ2V0dGVyKSwgc2V0dGVyICYmIChkZXNjcmlwdG9yLnNldCA9IHNldHRlciksIGRlc2NyaXB0b3JcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gZGVzY3JpcHRvci52YWx1ZSA9IG9iamVjdFtwcm9wZXJ0eV0sIGRlc2NyaXB0b3JcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgaWYgKE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzIHx8IChPYmplY3QuZ2V0T3duUHJvcGVydHlOYW1lcyA9IGZ1bmN0aW9uKG9iamVjdCkge1xuICAgICAgcmV0dXJuIE9iamVjdC5rZXlzKG9iamVjdClcbiAgICB9KSwgIU9iamVjdC5jcmVhdGUpIHtcbiAgICB2YXIgY3JlYXRlRW1wdHk7XG4gICAgY3JlYXRlRW1wdHkgPSBudWxsID09PSBPYmplY3QucHJvdG90eXBlLl9fcHJvdG9fXyA/IGZ1bmN0aW9uKCkge1xuICAgICAgcmV0dXJuIHtcbiAgICAgICAgX19wcm90b19fOiBudWxsXG4gICAgICB9XG4gICAgfSA6IGZ1bmN0aW9uKCkge1xuICAgICAgdmFyIGVtcHR5ID0ge307XG4gICAgICBmb3IgKHZhciBpIGluIGVtcHR5KSBlbXB0eVtpXSA9IG51bGw7XG4gICAgICByZXR1cm4gZW1wdHkuY29uc3RydWN0b3IgPSBlbXB0eS5oYXNPd25Qcm9wZXJ0eSA9IGVtcHR5LnByb3BlcnR5SXNFbnVtZXJhYmxlID0gZW1wdHkuaXNQcm90b3R5cGVPZiA9IGVtcHR5LnRvTG9jYWxlU3RyaW5nID0gZW1wdHkudG9TdHJpbmcgPSBlbXB0eS52YWx1ZU9mID0gZW1wdHkuX19wcm90b19fID0gbnVsbCwgZW1wdHlcbiAgICB9LCBPYmplY3QuY3JlYXRlID0gZnVuY3Rpb24ocHJvdG90eXBlLCBwcm9wZXJ0aWVzKSB7XG4gICAgICB2YXIgb2JqZWN0O1xuICAgICAgaWYgKG51bGwgPT09IHByb3RvdHlwZSkgb2JqZWN0ID0gY3JlYXRlRW1wdHkoKTtcbiAgICAgIGVsc2Uge1xuICAgICAgICBpZiAoXCJvYmplY3RcIiAhPSB0eXBlb2YgcHJvdG90eXBlKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwidHlwZW9mIHByb3RvdHlwZVtcIiArIHR5cGVvZiBwcm90b3R5cGUgKyBcIl0gIT0gJ29iamVjdCdcIik7XG4gICAgICAgIHZhciBUeXBlID0gZnVuY3Rpb24oKSB7fTtcbiAgICAgICAgVHlwZS5wcm90b3R5cGUgPSBwcm90b3R5cGUsIG9iamVjdCA9IG5ldyBUeXBlLCBvYmplY3QuX19wcm90b19fID0gcHJvdG90eXBlXG4gICAgICB9XG4gICAgICByZXR1cm4gdm9pZCAwICE9PSBwcm9wZXJ0aWVzICYmIE9iamVjdC5kZWZpbmVQcm9wZXJ0aWVzKG9iamVjdCwgcHJvcGVydGllcyksIG9iamVjdFxuICAgIH1cbiAgfVxuICBpZiAoT2JqZWN0LmRlZmluZVByb3BlcnR5KSB7XG4gICAgdmFyIGRlZmluZVByb3BlcnR5V29ya3NPbk9iamVjdCA9IGRvZXNEZWZpbmVQcm9wZXJ0eVdvcmsoe30pLFxuICAgICAgZGVmaW5lUHJvcGVydHlXb3Jrc09uRG9tID0gXCJ1bmRlZmluZWRcIiA9PSB0eXBlb2YgZG9jdW1lbnQgfHwgZG9lc0RlZmluZVByb3BlcnR5V29yayhkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpKTtcbiAgICBpZiAoIWRlZmluZVByb3BlcnR5V29ya3NPbk9iamVjdCB8fCAhZGVmaW5lUHJvcGVydHlXb3Jrc09uRG9tKSB2YXIgZGVmaW5lUHJvcGVydHlGYWxsYmFjayA9IE9iamVjdC5kZWZpbmVQcm9wZXJ0eVxuICB9XG4gIGlmICghT2JqZWN0LmRlZmluZVByb3BlcnR5IHx8IGRlZmluZVByb3BlcnR5RmFsbGJhY2spIHtcbiAgICB2YXIgRVJSX05PTl9PQkpFQ1RfREVTQ1JJUFRPUiA9IFwiUHJvcGVydHkgZGVzY3JpcHRpb24gbXVzdCBiZSBhbiBvYmplY3Q6IFwiLFxuICAgICAgRVJSX05PTl9PQkpFQ1RfVEFSR0VUID0gXCJPYmplY3QuZGVmaW5lUHJvcGVydHkgY2FsbGVkIG9uIG5vbi1vYmplY3Q6IFwiLFxuICAgICAgRVJSX0FDQ0VTU09SU19OT1RfU1VQUE9SVEVEID0gXCJnZXR0ZXJzICYgc2V0dGVycyBjYW4gbm90IGJlIGRlZmluZWQgb24gdGhpcyBqYXZhc2NyaXB0IGVuZ2luZVwiO1xuICAgIE9iamVjdC5kZWZpbmVQcm9wZXJ0eSA9IGZ1bmN0aW9uKG9iamVjdCwgcHJvcGVydHksIGRlc2NyaXB0b3IpIHtcbiAgICAgIGlmIChcIm9iamVjdFwiICE9IHR5cGVvZiBvYmplY3QgJiYgXCJmdW5jdGlvblwiICE9IHR5cGVvZiBvYmplY3QgfHwgbnVsbCA9PT0gb2JqZWN0KSB0aHJvdyBuZXcgVHlwZUVycm9yKEVSUl9OT05fT0JKRUNUX1RBUkdFVCArIG9iamVjdCk7XG4gICAgICBpZiAoXCJvYmplY3RcIiAhPSB0eXBlb2YgZGVzY3JpcHRvciAmJiBcImZ1bmN0aW9uXCIgIT0gdHlwZW9mIGRlc2NyaXB0b3IgfHwgbnVsbCA9PT0gZGVzY3JpcHRvcikgdGhyb3cgbmV3IFR5cGVFcnJvcihFUlJfTk9OX09CSkVDVF9ERVNDUklQVE9SICsgZGVzY3JpcHRvcik7XG4gICAgICBpZiAoZGVmaW5lUHJvcGVydHlGYWxsYmFjaykgdHJ5IHtcbiAgICAgICAgcmV0dXJuIGRlZmluZVByb3BlcnR5RmFsbGJhY2suY2FsbChPYmplY3QsIG9iamVjdCwgcHJvcGVydHksIGRlc2NyaXB0b3IpXG4gICAgICB9IGNhdGNoIChleGNlcHRpb24pIHt9XG4gICAgICBpZiAob3ducyhkZXNjcmlwdG9yLCBcInZhbHVlXCIpKVxuICAgICAgICBpZiAoc3VwcG9ydHNBY2Nlc3NvcnMgJiYgKGxvb2t1cEdldHRlcihvYmplY3QsIHByb3BlcnR5KSB8fCBsb29rdXBTZXR0ZXIob2JqZWN0LCBwcm9wZXJ0eSkpKSB7XG4gICAgICAgICAgdmFyIHByb3RvdHlwZSA9IG9iamVjdC5fX3Byb3RvX187XG4gICAgICAgICAgb2JqZWN0Ll9fcHJvdG9fXyA9IHByb3RvdHlwZU9mT2JqZWN0LCBkZWxldGUgb2JqZWN0W3Byb3BlcnR5XSwgb2JqZWN0W3Byb3BlcnR5XSA9IGRlc2NyaXB0b3IudmFsdWUsIG9iamVjdC5fX3Byb3RvX18gPSBwcm90b3R5cGVcbiAgICAgICAgfSBlbHNlIG9iamVjdFtwcm9wZXJ0eV0gPSBkZXNjcmlwdG9yLnZhbHVlO1xuICAgICAgZWxzZSB7XG4gICAgICAgIGlmICghc3VwcG9ydHNBY2Nlc3NvcnMpIHRocm93IG5ldyBUeXBlRXJyb3IoRVJSX0FDQ0VTU09SU19OT1RfU1VQUE9SVEVEKTtcbiAgICAgICAgb3ducyhkZXNjcmlwdG9yLCBcImdldFwiKSAmJiBkZWZpbmVHZXR0ZXIob2JqZWN0LCBwcm9wZXJ0eSwgZGVzY3JpcHRvci5nZXQpLCBvd25zKGRlc2NyaXB0b3IsIFwic2V0XCIpICYmIGRlZmluZVNldHRlcihvYmplY3QsIHByb3BlcnR5LCBkZXNjcmlwdG9yLnNldClcbiAgICAgIH1cbiAgICAgIHJldHVybiBvYmplY3RcbiAgICB9XG4gIH1cbiAgT2JqZWN0LmRlZmluZVByb3BlcnRpZXMgfHwgKE9iamVjdC5kZWZpbmVQcm9wZXJ0aWVzID0gZnVuY3Rpb24ob2JqZWN0LCBwcm9wZXJ0aWVzKSB7XG4gICAgZm9yICh2YXIgcHJvcGVydHkgaW4gcHJvcGVydGllcykgb3ducyhwcm9wZXJ0aWVzLCBwcm9wZXJ0eSkgJiYgT2JqZWN0LmRlZmluZVByb3BlcnR5KG9iamVjdCwgcHJvcGVydHksIHByb3BlcnRpZXNbcHJvcGVydHldKTtcbiAgICByZXR1cm4gb2JqZWN0XG4gIH0pLCBPYmplY3Quc2VhbCB8fCAoT2JqZWN0LnNlYWwgPSBmdW5jdGlvbihvYmplY3QpIHtcbiAgICByZXR1cm4gb2JqZWN0XG4gIH0pLCBPYmplY3QuZnJlZXplIHx8IChPYmplY3QuZnJlZXplID0gZnVuY3Rpb24ob2JqZWN0KSB7XG4gICAgcmV0dXJuIG9iamVjdFxuICB9KTtcbiAgdHJ5IHtcbiAgICBPYmplY3QuZnJlZXplKGZ1bmN0aW9uKCkge30pXG4gIH0gY2F0Y2ggKGV4Y2VwdGlvbikge1xuICAgIE9iamVjdC5mcmVlemUgPSBmdW5jdGlvbihmcmVlemVPYmplY3QpIHtcbiAgICAgIHJldHVybiBmdW5jdGlvbihvYmplY3QpIHtcbiAgICAgICAgcmV0dXJuIFwiZnVuY3Rpb25cIiA9PSB0eXBlb2Ygb2JqZWN0ID8gb2JqZWN0IDogZnJlZXplT2JqZWN0KG9iamVjdClcbiAgICAgIH1cbiAgICB9KE9iamVjdC5mcmVlemUpXG4gIH1cbiAgaWYgKE9iamVjdC5wcmV2ZW50RXh0ZW5zaW9ucyB8fCAoT2JqZWN0LnByZXZlbnRFeHRlbnNpb25zID0gZnVuY3Rpb24ob2JqZWN0KSB7XG4gICAgICByZXR1cm4gb2JqZWN0XG4gICAgfSksIE9iamVjdC5pc1NlYWxlZCB8fCAoT2JqZWN0LmlzU2VhbGVkID0gZnVuY3Rpb24oKSB7XG4gICAgICByZXR1cm4gITFcbiAgICB9KSwgT2JqZWN0LmlzRnJvemVuIHx8IChPYmplY3QuaXNGcm96ZW4gPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiAhMVxuICAgIH0pLCBPYmplY3QuaXNFeHRlbnNpYmxlIHx8IChPYmplY3QuaXNFeHRlbnNpYmxlID0gZnVuY3Rpb24ob2JqZWN0KSB7XG4gICAgICBpZiAoT2JqZWN0KG9iamVjdCkgPT09IG9iamVjdCkgdGhyb3cgbmV3IFR5cGVFcnJvcjtcbiAgICAgIGZvciAodmFyIG5hbWUgPSBcIlwiOyBvd25zKG9iamVjdCwgbmFtZSk7KSBuYW1lICs9IFwiP1wiO1xuICAgICAgb2JqZWN0W25hbWVdID0gITA7XG4gICAgICB2YXIgcmV0dXJuVmFsdWUgPSBvd25zKG9iamVjdCwgbmFtZSk7XG4gICAgICByZXR1cm4gZGVsZXRlIG9iamVjdFtuYW1lXSwgcmV0dXJuVmFsdWVcbiAgICB9KSwgIU9iamVjdC5rZXlzKSB7XG4gICAgdmFyIGhhc0RvbnRFbnVtQnVnID0gITAsXG4gICAgICBkb250RW51bXMgPSBbXCJ0b1N0cmluZ1wiLCBcInRvTG9jYWxlU3RyaW5nXCIsIFwidmFsdWVPZlwiLCBcImhhc093blByb3BlcnR5XCIsIFwiaXNQcm90b3R5cGVPZlwiLCBcInByb3BlcnR5SXNFbnVtZXJhYmxlXCIsIFwiY29uc3RydWN0b3JcIl0sXG4gICAgICBkb250RW51bXNMZW5ndGggPSBkb250RW51bXMubGVuZ3RoO1xuICAgIGZvciAodmFyIGtleSBpbiB7XG4gICAgICAgIHRvU3RyaW5nOiBudWxsXG4gICAgICB9KSBoYXNEb250RW51bUJ1ZyA9ICExO1xuICAgIE9iamVjdC5rZXlzID0gZnVuY3Rpb24ob2JqZWN0KSB7XG4gICAgICBpZiAoXCJvYmplY3RcIiAhPSB0eXBlb2Ygb2JqZWN0ICYmIFwiZnVuY3Rpb25cIiAhPSB0eXBlb2Ygb2JqZWN0IHx8IG51bGwgPT09IG9iamVjdCkgdGhyb3cgbmV3IFR5cGVFcnJvcihcIk9iamVjdC5rZXlzIGNhbGxlZCBvbiBhIG5vbi1vYmplY3RcIik7XG4gICAgICB2YXIga2V5cyA9IFtdO1xuICAgICAgZm9yICh2YXIgbmFtZSBpbiBvYmplY3QpIG93bnMob2JqZWN0LCBuYW1lKSAmJiBrZXlzLnB1c2gobmFtZSk7XG4gICAgICBpZiAoaGFzRG9udEVudW1CdWcpXG4gICAgICAgIGZvciAodmFyIGkgPSAwLCBpaSA9IGRvbnRFbnVtc0xlbmd0aDsgaWkgPiBpOyBpKyspIHtcbiAgICAgICAgICB2YXIgZG9udEVudW0gPSBkb250RW51bXNbaV07XG4gICAgICAgICAgb3ducyhvYmplY3QsIGRvbnRFbnVtKSAmJiBrZXlzLnB1c2goZG9udEVudW0pXG4gICAgICAgIH1cbiAgICAgIHJldHVybiBrZXlzXG4gICAgfVxuICB9XG4gIERhdGUubm93IHx8IChEYXRlLm5vdyA9IGZ1bmN0aW9uKCkge1xuICAgIHJldHVybiAobmV3IERhdGUpLmdldFRpbWUoKVxuICB9KTtcbiAgdmFyIHdzID0gXCJcdFxcblx1MDAwYlxcZlxcciDCoOGagOGgjuKAgOKAgeKAguKAg+KAhOKAheKAhuKAh+KAiOKAieKAiuKAr+KBn+OAgFxcdTIwMjhcXHUyMDI577u/XCI7XG4gIGlmICghU3RyaW5nLnByb3RvdHlwZS50cmltIHx8IHdzLnRyaW0oKSkge1xuICAgIHdzID0gXCJbXCIgKyB3cyArIFwiXVwiO1xuICAgIHZhciB0cmltQmVnaW5SZWdleHAgPSBSZWdFeHAoXCJeXCIgKyB3cyArIHdzICsgXCIqXCIpLFxuICAgICAgdHJpbUVuZFJlZ2V4cCA9IFJlZ0V4cCh3cyArIHdzICsgXCIqJFwiKTtcbiAgICBTdHJpbmcucHJvdG90eXBlLnRyaW0gPSBmdW5jdGlvbigpIHtcbiAgICAgIHJldHVybiAodGhpcyArIFwiXCIpLnJlcGxhY2UodHJpbUJlZ2luUmVnZXhwLCBcIlwiKS5yZXBsYWNlKHRyaW1FbmRSZWdleHAsIFwiXCIpXG4gICAgfVxuICB9XG4gIHZhciB0b09iamVjdCA9IGZ1bmN0aW9uKG8pIHtcbiAgICBpZiAobnVsbCA9PSBvKSB0aHJvdyBuZXcgVHlwZUVycm9yKFwiY2FuJ3QgY29udmVydCBcIiArIG8gKyBcIiB0byBvYmplY3RcIik7XG4gICAgcmV0dXJuIE9iamVjdChvKVxuICB9XG59KTtcbiJdLCJtYXBwaW5ncyI6IkFBQUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFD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